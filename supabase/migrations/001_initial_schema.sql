-- =====================================================
-- QUINIELA MUNDIALERA - Schema inicial
-- Mundial 2026 - USA / Canadá / México
-- =====================================================

-- Habilitar extensiones útiles
create extension if not exists "uuid-ossp";
create extension if not exists "pg_cron";

-- =====================================================
-- TABLA: users (perfiles)
-- Extiende auth.users de Supabase Auth
-- =====================================================
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  username text unique not null check (char_length(username) between 3 and 24),
  full_name text,
  avatar_url text,
  email text unique not null,
  country_code text,
  total_points integer not null default 0,
  exact_results integer not null default 0,
  correct_winners integer not null default 0,
  current_streak integer not null default 0,
  best_streak integer not null default 0,
  is_admin boolean not null default false,
  paid boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_users_total_points on public.users (total_points desc);
create index idx_users_paid on public.users (paid);

-- =====================================================
-- TABLA: matches (partidos del Mundial)
-- =====================================================
create type match_status as enum ('scheduled', 'live', 'finished', 'cancelled');
create type match_stage as enum (
  'group',
  'round_of_32',
  'round_of_16',
  'quarter_final',
  'semi_final',
  'third_place',
  'final'
);

create table if not exists public.matches (
  id uuid primary key default uuid_generate_v4(),
  stage match_stage not null default 'group',
  group_name text,
  local_team text not null,
  local_flag text,
  away_team text not null,
  away_flag text,
  local_score integer,
  away_score integer,
  match_date timestamptz not null,
  venue text,
  status match_status not null default 'scheduled',
  -- Multiplicador de puntos: semifinal/final = 2x
  points_multiplier numeric(3,1) not null default 1.0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_matches_date on public.matches (match_date);
create index idx_matches_status on public.matches (status);

-- =====================================================
-- TABLA: predictions
-- =====================================================
create table if not exists public.predictions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade not null,
  match_id uuid references public.matches(id) on delete cascade not null,
  predicted_local integer not null check (predicted_local >= 0 and predicted_local <= 20),
  predicted_away integer not null check (predicted_away >= 0 and predicted_away <= 20),
  points_earned integer not null default 0,
  is_exact boolean not null default false,
  is_correct_winner boolean not null default false,
  locked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, match_id)
);

create index idx_predictions_user on public.predictions (user_id);
create index idx_predictions_match on public.predictions (match_id);

-- =====================================================
-- TABLA: payments
-- =====================================================
create type payment_status as enum ('pending', 'succeeded', 'failed', 'refunded');

create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade not null,
  amount_cents integer not null,
  currency text not null default 'USD',
  status payment_status not null default 'pending',
  stripe_session_id text unique,
  stripe_payment_intent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_payments_user on public.payments (user_id);
create index idx_payments_status on public.payments (status);

-- =====================================================
-- VISTA: leaderboard
-- =====================================================
create or replace view public.leaderboard as
select
  u.id as user_id,
  u.username,
  u.avatar_url,
  u.country_code,
  u.total_points,
  u.exact_results,
  u.correct_winners,
  u.current_streak,
  u.best_streak,
  (
    select count(*) from public.predictions p
    where p.user_id = u.id and p.points_earned > 0
  ) as total_hits,
  (
    select count(*) from public.predictions p
    where p.user_id = u.id
  ) as total_predictions,
  rank() over (order by u.total_points desc, u.exact_results desc) as position
from public.users u
where u.paid = true
order by u.total_points desc, u.exact_results desc;

-- =====================================================
-- FUNCIÓN: Cálculo de puntos por predicción
-- Reglas:
--   Resultado exacto         -> 10 puntos
--   Ganador correcto         -> 5 puntos
--   Empate correcto          -> 5 puntos
--   Goles exactos un equipo  -> 2 puntos cada uno
--   Multiplicador (semi/final) -> x2
-- =====================================================
create or replace function public.calculate_prediction_points(
  p_predicted_local int,
  p_predicted_away int,
  p_actual_local int,
  p_actual_away int,
  p_multiplier numeric default 1.0
) returns table (
  points int,
  is_exact boolean,
  is_correct_winner boolean
) language plpgsql immutable as $$
declare
  v_points int := 0;
  v_exact boolean := false;
  v_winner boolean := false;
begin
  if p_actual_local is null or p_actual_away is null then
    return query select 0, false, false;
    return;
  end if;

  -- Resultado exacto
  if p_predicted_local = p_actual_local and p_predicted_away = p_actual_away then
    v_points := 10;
    v_exact := true;
    v_winner := true;
  else
    -- Ganador correcto / Empate correcto
    if (p_predicted_local > p_predicted_away and p_actual_local > p_actual_away)
       or (p_predicted_local < p_predicted_away and p_actual_local < p_actual_away)
       or (p_predicted_local = p_predicted_away and p_actual_local = p_actual_away) then
      v_points := 5;
      v_winner := true;
    end if;

    -- Goles exactos por equipo (acumulables)
    if p_predicted_local = p_actual_local then
      v_points := v_points + 2;
    end if;
    if p_predicted_away = p_actual_away then
      v_points := v_points + 2;
    end if;
  end if;

  -- Aplicar multiplicador (semi/final)
  v_points := floor(v_points * p_multiplier);

  return query select v_points, v_exact, v_winner;
end;
$$;

-- =====================================================
-- FUNCIÓN: Recalcular puntos de todas las predicciones de un partido
-- =====================================================
create or replace function public.recalculate_match_points(p_match_id uuid)
returns void language plpgsql security definer as $$
declare
  v_match record;
  v_pred record;
  v_calc record;
begin
  select * into v_match from public.matches where id = p_match_id;

  if v_match.status <> 'finished' or v_match.local_score is null or v_match.away_score is null then
    return;
  end if;

  for v_pred in
    select * from public.predictions where match_id = p_match_id
  loop
    select * into v_calc from public.calculate_prediction_points(
      v_pred.predicted_local,
      v_pred.predicted_away,
      v_match.local_score,
      v_match.away_score,
      v_match.points_multiplier
    );

    update public.predictions
    set
      points_earned = v_calc.points,
      is_exact = v_calc.is_exact,
      is_correct_winner = v_calc.is_correct_winner,
      updated_at = now()
    where id = v_pred.id;
  end loop;

  -- Refrescar totales y rachas de cada usuario afectado
  perform public.refresh_user_stats(user_id)
  from (select distinct user_id from public.predictions where match_id = p_match_id) u;
end;
$$;

-- =====================================================
-- FUNCIÓN: Refrescar stats de un usuario (rachas, totales, bonus)
-- =====================================================
create or replace function public.refresh_user_stats(p_user_id uuid)
returns void language plpgsql security definer as $$
declare
  v_total int;
  v_exact int;
  v_winners int;
  v_current_streak int := 0;
  v_best_streak int := 0;
  v_pred record;
  v_bonus int := 0;
begin
  -- Totales base
  select
    coalesce(sum(p.points_earned), 0),
    coalesce(sum(case when p.is_exact then 1 else 0 end), 0),
    coalesce(sum(case when p.is_correct_winner then 1 else 0 end), 0)
  into v_total, v_exact, v_winners
  from public.predictions p
  join public.matches m on m.id = p.match_id
  where p.user_id = p_user_id and m.status = 'finished';

  -- Calcular racha
  for v_pred in
    select p.is_correct_winner
    from public.predictions p
    join public.matches m on m.id = p.match_id
    where p.user_id = p_user_id and m.status = 'finished'
    order by m.match_date asc
  loop
    if v_pred.is_correct_winner then
      v_current_streak := v_current_streak + 1;
      if v_current_streak > v_best_streak then
        v_best_streak := v_current_streak;
      end if;
      -- Bonus por rachas
      if v_current_streak = 3 then
        v_bonus := v_bonus + 5;
      end if;
      if v_current_streak = 5 then
        v_bonus := v_bonus + 10;
      end if;
    else
      v_current_streak := 0;
    end if;
  end loop;

  update public.users
  set
    total_points = v_total + v_bonus,
    exact_results = v_exact,
    correct_winners = v_winners,
    current_streak = v_current_streak,
    best_streak = v_best_streak,
    updated_at = now()
  where id = p_user_id;
end;
$$;

-- =====================================================
-- TRIGGER: Al finalizar partido, recalcular puntos automáticamente
-- =====================================================
create or replace function public.on_match_finished()
returns trigger language plpgsql as $$
begin
  if NEW.status = 'finished'
     and NEW.local_score is not null
     and NEW.away_score is not null
     and (OLD.status <> 'finished' or OLD.local_score is distinct from NEW.local_score or OLD.away_score is distinct from NEW.away_score) then
    perform public.recalculate_match_points(NEW.id);
  end if;
  return NEW;
end;
$$;

drop trigger if exists trg_match_finished on public.matches;
create trigger trg_match_finished
after update on public.matches
for each row execute function public.on_match_finished();

-- =====================================================
-- TRIGGER: Lock predicciones 5 min antes del partido
-- =====================================================
create or replace function public.lock_predictions_if_locked()
returns trigger language plpgsql as $$
declare
  v_match_date timestamptz;
begin
  select match_date into v_match_date from public.matches where id = NEW.match_id;
  if v_match_date is not null and v_match_date - interval '5 minutes' <= now() then
    raise exception 'Predicciones cerradas: el partido empieza en menos de 5 minutos';
  end if;
  return NEW;
end;
$$;

drop trigger if exists trg_lock_predictions on public.predictions;
create trigger trg_lock_predictions
before insert or update on public.predictions
for each row execute function public.lock_predictions_if_locked();

-- =====================================================
-- TRIGGER: Crear perfil al registrarse en Auth
-- =====================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
declare
  v_username text;
begin
  v_username := coalesce(
    NEW.raw_user_meta_data->>'username',
    split_part(NEW.email, '@', 1)
  );

  -- Garantizar unicidad agregando sufijo si choca
  while exists (select 1 from public.users where username = v_username) loop
    v_username := v_username || floor(random() * 1000)::text;
  end loop;

  insert into public.users (id, email, username, full_name, avatar_url)
  values (
    NEW.id,
    NEW.email,
    v_username,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  ) on conflict (id) do nothing;

  return NEW;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- =====================================================
-- TRIGGER: updated_at automático
-- =====================================================
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  NEW.updated_at = now();
  return NEW;
end;
$$;

create trigger set_users_updated_at before update on public.users
  for each row execute function public.set_updated_at();
create trigger set_matches_updated_at before update on public.matches
  for each row execute function public.set_updated_at();
create trigger set_predictions_updated_at before update on public.predictions
  for each row execute function public.set_updated_at();
create trigger set_payments_updated_at before update on public.payments
  for each row execute function public.set_updated_at();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================
alter table public.users enable row level security;
alter table public.matches enable row level security;
alter table public.predictions enable row level security;
alter table public.payments enable row level security;

-- USERS: cualquiera puede ver perfiles públicos, solo el dueño edita
create policy "users_public_read" on public.users
  for select using (true);
create policy "users_self_update" on public.users
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- MATCHES: lectura pública, solo admin escribe
create policy "matches_public_read" on public.matches
  for select using (true);
create policy "matches_admin_write" on public.matches
  for all using (
    exists (select 1 from public.users where id = auth.uid() and is_admin = true)
  );

-- PREDICTIONS: cualquiera puede leer (ranking público), solo dueño escribe
create policy "predictions_public_read" on public.predictions
  for select using (true);
create policy "predictions_self_insert" on public.predictions
  for insert with check (
    auth.uid() = user_id
    and exists (select 1 from public.users where id = auth.uid() and paid = true)
  );
create policy "predictions_self_update" on public.predictions
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- PAYMENTS: el usuario ve sus pagos, admin ve todos
create policy "payments_self_read" on public.payments
  for select using (
    auth.uid() = user_id
    or exists (select 1 from public.users where id = auth.uid() and is_admin = true)
  );
create policy "payments_admin_write" on public.payments
  for all using (
    exists (select 1 from public.users where id = auth.uid() and is_admin = true)
  );

-- =====================================================
-- FIN MIGRACIÓN
-- =====================================================
