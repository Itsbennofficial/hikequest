-- HikeQuest Tours and Safaris — initial schema
--
-- Written to co-exist with Supabase's "automatic RLS" event trigger: every
-- statement here is idempotent, and RLS is enabled explicitly rather than
-- assumed. Read access is public but narrow. Write access is service-role only,
-- with two deliberate exceptions: anonymous visitors may INSERT a booking or an
-- enquiry, and may never read either table back.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- helpers

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

-- SECURITY DEFINER so the policy check can read admins without the caller
-- needing access to it. search_path is pinned to stop it being hijacked.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

-- ---------------------------------------------------------------- content

create table if not exists public.site_settings (
  id         boolean primary key default true check (id),
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.hero_slides (
  id        uuid primary key default gen_random_uuid(),
  image     text not null,
  eyebrow   text,
  title     text not null,
  highlight text,
  body      text,
  sort      integer not null default 0,
  active    boolean not null default true
);

create table if not exists public.adventures (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  icon        text,
  summary     text,
  description text,
  price_ksh   integer not null default 0 check (price_ksh >= 0),
  duration    text,
  difficulty  text,
  group_size  text,
  location    text,
  image       text,
  includes    text[] not null default '{}',
  highlights  jsonb  not null default '[]'::jsonb,
  featured    boolean not null default false,
  active      boolean not null default true,
  sort        integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.events (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  subtitle      text,
  description   text,
  starts_at     timestamptz not null,
  location_from text,
  location_to   text,
  distance_km   integer,
  fee_ksh       integer check (fee_ksh >= 0),
  fee_label     text default 'Per person',
  image         text,
  status        text not null default 'upcoming'
                check (status in ('upcoming', 'past', 'cancelled')),
  featured      boolean not null default false,
  active        boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id       uuid primary key default gen_random_uuid(),
  slug     text not null unique,
  title    text not null,
  category text,
  sort     integer not null default 0,
  active   boolean not null default true
);

create table if not exists public.merchandise (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  description text,
  price_ksh   integer not null default 0 check (price_ksh >= 0),
  image       text,
  sizes       text[] not null default '{}',
  in_stock    boolean not null default true,
  sort        integer not null default 0,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  excerpt      text,
  body         text,
  image        text,
  author       text default 'HikeQuest Team',
  category     text,
  published_at date,
  status       text not null default 'published'
               check (status in ('draft', 'published')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  location   text,
  quote      text not null,
  rating     integer default 5 check (rating between 1 and 5),
  -- Seeded rows are illustrative, not real customer reviews. The UI badges any
  -- row with this flag set so a demo can never be mistaken for real feedback.
  is_sample  boolean not null default false,
  approved   boolean not null default false,
  sort       integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id       uuid primary key default gen_random_uuid(),
  question text not null,
  answer   text not null,
  sort     integer not null default 0,
  active   boolean not null default true
);

-- ---------------------------------------------------------------- capture

create table if not exists public.bookings (
  id             uuid primary key default gen_random_uuid(),
  adventure_slug text,
  event_slug     text,
  full_name      text not null check (length(trim(full_name)) between 2 and 120),
  email          text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone          text not null check (length(trim(phone)) between 7 and 30),
  participants   integer not null default 1 check (participants between 1 and 200),
  preferred_date date,
  notes          text check (notes is null or length(notes) <= 2000),
  status         text not null default 'new'
                 check (status in ('new', 'confirmed', 'cancelled', 'completed')),
  source         text default 'website',
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.inquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (length(trim(name)) between 2 and 120),
  email      text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone      text,
  subject    text,
  message    text not null check (length(trim(message)) between 5 and 4000),
  status     text not null default 'new' check (status in ('new', 'read', 'replied')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- indexes

create index if not exists adventures_sort_idx     on public.adventures (active, sort);
create index if not exists events_starts_at_idx    on public.events (status, starts_at desc);
create index if not exists gallery_sort_idx        on public.gallery_images (active, sort);
create index if not exists merchandise_sort_idx    on public.merchandise (active, sort);
create index if not exists posts_published_idx     on public.posts (status, published_at desc);
create index if not exists bookings_created_idx    on public.bookings (created_at desc);
create index if not exists inquiries_created_idx   on public.inquiries (created_at desc);

-- ---------------------------------------------------------------- triggers

do $$
declare t text;
begin
  foreach t in array array['adventures','events','merchandise','posts','bookings','site_settings']
  loop
    execute format('drop trigger if exists touch_%1$s on public.%1$s', t);
    execute format(
      'create trigger touch_%1$s before update on public.%1$s
       for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- ---------------------------------------------------------------- RLS

do $$
declare t text;
begin
  foreach t in array array[
    'admins','site_settings','hero_slides','adventures','events','gallery_images',
    'merchandise','posts','testimonials','faqs','bookings','inquiries']
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- Public read, scoped to rows that are meant to be visible.
drop policy if exists "public read settings"   on public.site_settings;
create policy "public read settings"   on public.site_settings   for select using (true);

drop policy if exists "public read slides"     on public.hero_slides;
create policy "public read slides"     on public.hero_slides     for select using (active);

drop policy if exists "public read adventures" on public.adventures;
create policy "public read adventures" on public.adventures      for select using (active);

drop policy if exists "public read events"     on public.events;
create policy "public read events"     on public.events          for select using (active);

drop policy if exists "public read gallery"    on public.gallery_images;
create policy "public read gallery"    on public.gallery_images  for select using (active);

drop policy if exists "public read merch"      on public.merchandise;
create policy "public read merch"      on public.merchandise     for select using (active);

drop policy if exists "public read posts"      on public.posts;
create policy "public read posts"      on public.posts           for select using (status = 'published');

drop policy if exists "public read testimonials" on public.testimonials;
create policy "public read testimonials" on public.testimonials  for select using (approved);

drop policy if exists "public read faqs"       on public.faqs;
create policy "public read faqs"       on public.faqs            for select using (active);

-- Anonymous visitors may submit, and may not read anything back.
drop policy if exists "anon submit booking" on public.bookings;
create policy "anon submit booking" on public.bookings for insert
  with check (status = 'new' and source = 'website');

drop policy if exists "anon submit inquiry" on public.inquiries;
create policy "anon submit inquiry" on public.inquiries for insert
  with check (status = 'new');

-- Admins get everything, including the two capture tables.
do $$
declare t text;
begin
  foreach t in array array[
    'site_settings','hero_slides','adventures','events','gallery_images',
    'merchandise','posts','testimonials','faqs','bookings','inquiries']
  loop
    execute format('drop policy if exists "admin all" on public.%I', t);
    execute format(
      'create policy "admin all" on public.%I for all
       using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

drop policy if exists "admin read admins" on public.admins;
create policy "admin read admins" on public.admins for select using (public.is_admin());
