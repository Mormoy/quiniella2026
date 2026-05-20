-- =====================================================
-- SEED: Mundial 2026 - Equipos clasificados (parcial / demo)
-- NOTA: A mayo de 2026 los grupos definitivos aún se están confirmando.
-- Este seed inserta partidos de muestra para la fase de grupos.
-- Edítalos desde el panel admin cuando se confirme el calendario oficial.
-- =====================================================

-- Limpiar partidos previos (opcional)
-- delete from public.matches;

insert into public.matches (stage, group_name, local_team, local_flag, away_team, away_flag, match_date, venue, status) values
  -- Grupo A
  ('group', 'A', 'México', 'mx', 'Canadá', 'ca', '2026-06-11 20:00:00-05', 'Estadio Azteca', 'scheduled'),
  ('group', 'A', 'Estados Unidos', 'us', 'México', 'mx', '2026-06-16 19:00:00-05', 'SoFi Stadium', 'scheduled'),
  ('group', 'A', 'Canadá', 'ca', 'Estados Unidos', 'us', '2026-06-21 18:00:00-05', 'BMO Field', 'scheduled'),

  -- Grupo B
  ('group', 'B', 'Argentina', 'ar', 'Brasil', 'br', '2026-06-12 20:00:00-05', 'MetLife Stadium', 'scheduled'),
  ('group', 'B', 'Uruguay', 'uy', 'Colombia', 'co', '2026-06-13 17:00:00-05', 'AT&T Stadium', 'scheduled'),
  ('group', 'B', 'Argentina', 'ar', 'Uruguay', 'uy', '2026-06-18 19:00:00-05', 'NRG Stadium', 'scheduled'),

  -- Grupo C
  ('group', 'C', 'Francia', 'fr', 'Inglaterra', 'gb-eng', '2026-06-14 15:00:00-05', 'Mercedes-Benz Stadium', 'scheduled'),
  ('group', 'C', 'España', 'es', 'Alemania', 'de', '2026-06-15 18:00:00-05', 'Lincoln Financial Field', 'scheduled'),

  -- Grupo D
  ('group', 'D', 'Portugal', 'pt', 'Países Bajos', 'nl', '2026-06-17 16:00:00-05', 'Hard Rock Stadium', 'scheduled'),
  ('group', 'D', 'Italia', 'it', 'Croacia', 'hr', '2026-06-19 20:00:00-05', 'Levi''s Stadium', 'scheduled'),

  -- Octavos (ejemplos)
  ('round_of_16', null, 'TBD A1', null, 'TBD B2', null, '2026-06-30 19:00:00-05', 'Lumen Field', 'scheduled'),
  ('round_of_16', null, 'TBD C1', null, 'TBD D2', null, '2026-07-01 19:00:00-05', 'Arrowhead Stadium', 'scheduled'),

  -- Cuartos
  ('quarter_final', null, 'TBD', null, 'TBD', null, '2026-07-09 19:00:00-05', 'MetLife Stadium', 'scheduled'),

  -- Semis (multiplicador x2)
  ('semi_final', null, 'TBD', null, 'TBD', null, '2026-07-14 19:00:00-05', 'AT&T Stadium', 'scheduled'),
  ('semi_final', null, 'TBD', null, 'TBD', null, '2026-07-15 19:00:00-05', 'Mercedes-Benz Stadium', 'scheduled'),

  -- Tercer lugar
  ('third_place', null, 'TBD', null, 'TBD', null, '2026-07-18 16:00:00-05', 'Hard Rock Stadium', 'scheduled'),

  -- Final (multiplicador x2)
  ('final', null, 'TBD', null, 'TBD', null, '2026-07-19 15:00:00-05', 'MetLife Stadium', 'scheduled');

-- Aplicar multiplicador a semis y final
update public.matches set points_multiplier = 2.0
where stage in ('semi_final', 'final');
