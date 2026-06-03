-- =====================================================
-- QUINIELA MUNDIALERA - Ligas privadas (grupos cerrados)
-- Capa 1: funcional (ranking + pozo por grupo, código de invitación)
-- =====================================================
-- Modelo: predicción compartida (un usuario predice una vez y cuenta
-- en todas sus ligas). Cada liga ordena a SUS miembros por el puntaje
-- global del usuario (public.users.total_points), así que NO hay que
-- recalcular puntos por grupo.
-- =====================================================

-- =====================================================
-- TABLA: leagues (grupos / ligas privadas)
-- =====================================================
create table if not exists public.leagues (
  id uuid primary key default uuid_generate_v4(),
  name text not null check (char_length(name) between 3 and 60),
  description text,
  owner_id uuid references public.users(id) on delete cascade not null,
  invite_code text unique not null,
  is_public boolean not null default false,
  -- Pozo independiente por grupo
  entry_fee_cents integer not null default 0,
  currency text not null default 'USD',
  -- Reparto del pozo (porcentajes). Default 55/30/15 (90% a ganadores)
  prize_split jsonb not null default '{"first":55,"second":30,"third":15}'::jsonb,
  max_members integer,
  status text not null default 'active' check (status in ('active','closed','archived')),
  -- Capa 2 (skin) — reservado para v1.1, no se usa todavía
  logo_url text,
  primary_color text,
  accent_color text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_leagues_owner on public.leagues (owner_id);
create index idx_leagues_invite on public.leagues (invite_code);
create index idx_leagues_public on public.leagues (is_public);

-- =====================================================
-- TABLA: league_members
-- =====================================================
create table if not exists public.league_members (
  id uuid primary key default uuid_generate_v4(),
  league_id uuid references public.leagues(id) on delete cascade not null,
  user_id uuid references public.users(id) on delete cascade not null,
  role text not null default 'member' check (role in ('owner','member')),
  -- Pago por grupo: cada miembro paga la inscripción de SU liga
  paid boolean not null default false,
  joined_at timestamptz not null default now(),
  unique (league_id, user_id)
);

create index idx_league_members_league on public.league_members (league_id);
create index idx_league_members_user on public.league_members (user_id);

-- =====================================================
-- payments: vincular cada pago a una liga (nullable = pago global legacy)
-- =====================================================
alter table public.payments
  add column if not exists league_id uuid references public.leagues(id) on delete set null;

create index if not exists idx_payments_league on public.payments (league_id);

-- =====================================================
-- FUNCIÓN: generar código de invitación único (6 caracteres)
-- Usa un charset sin caracteres ambiguos (sin I, L, O, 0, 1).
-- No depende de extensiones externas.
-- =====================================================
create or replace function public.gen_invite_code()
returns text language plpgsql as $$
declare
  v_chars text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_code text;
  v_exists boolean;
  i int;
begin
  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_chars, floor(random() * length(v_chars))::int + 1, 1);
    end loop;
    select exists(select 1 from public.leagues where invite_code = v_code) into v_exists;
    exit when not v_exists;
  end loop;
  return v_code;
end;
$$;

-- Default del código de invitación
alter table public.leagues
  alter column invite_code set default public.gen_invite_code();

-- =====================================================
-- TRIGGER: al crear liga, agregar al dueño como miembro (rol owner)
-- =====================================================
create or replace function public.on_league_created()
returns trigger language plpgsql security definer as $$
begin
  insert into public.league_members (league_id, user_id, role, paid)
  values (NEW.id, NEW.owner_id, 'owner', false)
  on conflict (league_id, user_id) do nothing;
  return NEW;
end;
$$;

drop trigger if exists trg_league_created on public.leagues;
create trigger trg_league_created
after insert on public.leagues
for each row execute function public.on_league_created();

-- =====================================================
-- updated_at automático en leagues
-- =====================================================
create trigger set_leagues_updated_at before update on public.leagues
  for each row execute function public.set_updated_at();

-- =====================================================
-- FUNCIÓN: ranking de una liga (miembros ordenados por puntaje global)
-- Solo cuenta miembros que pagaron la inscripción de esa liga.
-- =====================================================
create or replace function public.league_leaderboard(p_league_id uuid)
returns table (
  user_id uuid,
  username text,
  avatar_url text,
  country_code text,
  total_points integer,
  exact_results integer,
  correct_winners integer,
  current_streak integer,
  best_streak integer,
  position bigint
) language sql stable as $$
  select
    u.id,
    u.username,
    u.avatar_url,
    u.country_code,
    u.total_points,
    u.exact_results,
    u.correct_winners,
    u.current_streak,
    u.best_streak,
    rank() over (order by u.total_points desc, u.exact_results desc) as position
  from public.league_members lm
  join public.users u on u.id = lm.user_id
  where lm.league_id = p_league_id and lm.paid = true
  order by u.total_points desc, u.exact_results desc;
$$;

-- =====================================================
-- FUNCIÓN auxiliar: total del pozo de una liga (miembros pagados x cuota)
-- =====================================================
create or replace function public.league_pot_cents(p_league_id uuid)
returns integer language sql stable as $$
  select coalesce(
    (select count(*) from public.league_members lm
     where lm.league_id = p_league_id and lm.paid = true)
    * (select entry_fee_cents from public.leagues where id = p_league_id),
    0
  )::integer;
$$;

-- =====================================================
-- FUNCIÓN: unirse a liga por código de invitación (segura)
-- =====================================================
create or replace function public.join_league_by_code(p_code text)
returns uuid language plpgsql security definer as $$
declare
  v_league_id uuid;
begin
  select id into v_league_id from public.leagues
  where upper(invite_code) = upper(p_code) and status = 'active';

  if v_league_id is null then
    raise exception 'Código de invitación inválido o liga cerrada';
  end if;

  insert into public.league_members (league_id, user_id, role, paid)
  values (v_league_id, auth.uid(), 'member', false)
  on conflict (league_id, user_id) do nothing;

  return v_league_id;
end;
$$;

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================
alter table public.leagues enable row level security;
alter table public.league_members enable row level security;

-- LEAGUES
-- Lectura: ligas públicas, o ligas donde el usuario es miembro, o el dueño
create policy "leagues_read" on public.leagues
  for select using (
    is_public = true
    or owner_id = auth.uid()
    or exists (
      select 1 from public.league_members lm
      where lm.league_id = id and lm.user_id = auth.uid()
    )
  );

-- Crear: cualquier usuario autenticado, siendo él mismo el dueño
create policy "leagues_insert" on public.leagues
  for insert with check (owner_id = auth.uid());

-- Actualizar/eliminar: solo el dueño (o admin global)
create policy "leagues_owner_update" on public.leagues
  for update using (
    owner_id = auth.uid()
    or exists (select 1 from public.users where id = auth.uid() and is_admin = true)
  );
create policy "leagues_owner_delete" on public.leagues
  for delete using (
    owner_id = auth.uid()
    or exists (select 1 from public.users where id = auth.uid() and is_admin = true)
  );

-- LEAGUE_MEMBERS
-- Lectura: ver miembros de ligas a las que perteneces (o públicas)
create policy "members_read" on public.league_members
  for select using (
    user_id = auth.uid()
    or exists (
      select 1 from public.league_members me
      where me.league_id = league_members.league_id and me.user_id = auth.uid()
    )
    or exists (
      select 1 from public.leagues l
      where l.id = league_members.league_id and l.is_public = true
    )
  );

-- Insertar: unirte tú mismo (o el trigger del dueño)
create policy "members_self_join" on public.league_members
  for insert with check (user_id = auth.uid());

-- Salirte tú mismo
create policy "members_self_leave" on public.league_members
  for delete using (user_id = auth.uid());

-- =====================================================
-- ACTUALIZAR gate de predicciones:
-- permitir predecir si pagó la liga global (users.paid) O es miembro
-- pagado de al menos una liga privada.
-- =====================================================
drop policy if exists "predictions_self_insert" on public.predictions;
create policy "predictions_self_insert" on public.predictions
  for insert with check (
    auth.uid() = user_id
    and (
      exists (select 1 from public.users where id = auth.uid() and paid = true)
      or exists (select 1 from public.league_members where user_id = auth.uid() and paid = true)
    )
  );

-- =====================================================
-- FIN MIGRACIÓN 003
-- =====================================================
