-- 0002 — the client's real material needs columns the initial schema lacked.
--
-- Idempotent, like 0001: every statement uses "if not exists" so re-running is
-- safe. Applied through the Management API rather than psql, because the direct
-- database host is IPv6-only and this machine has no IPv6 route.

begin;

-- Events -------------------------------------------------------------------
-- The client works in posters. A poster is portrait artwork meant to be read
-- whole, which is a different job from the landscape `image` used behind the
-- page hero and cropped onto cards, so it gets its own column rather than
-- overloading one.
alter table public.events add column if not exists poster    text;
alter table public.events add column if not exists includes  text[] not null default '{}';
alter table public.events add column if not exists pay_note  text;

-- Adventures ---------------------------------------------------------------
-- A single price cannot express what this client charges: cycling is a 300-500
-- band and hiking is "from 200, depends where you are going". price_ksh stays
-- the floor so existing sorting and filtering keep working untouched.
alter table public.adventures add column if not exists price_to_ksh integer
  check (price_to_ksh is null or price_to_ksh >= 0);
alter table public.adventures add column if not exists price_note   text;

-- Merchandise --------------------------------------------------------------
-- The garments are branded front and back, and the back is where the name is.
alter table public.merchandise add column if not exists image_back text;

commit;
