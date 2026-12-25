-- ============================================================================
-- Blueprint X Realty: database schema
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Safe to re-run (uses IF NOT EXISTS / OR REPLACE where possible).
-- ============================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- admins ----
-- Only users listed here can use /admin. Add yourself after creating your
-- login (see README): insert into public.admins (user_id, email) ...
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ------------------------------------------------------------ properties ----
-- One table for every listing type: primary (new projects), resale, rental.
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('primary', 'resale', 'rental')),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,                 -- project name, or listing title
  developer text,                     -- developer slug (primary)
  location text,                      -- neighbourhood slug (primary)
  area text,                          -- locality shown on resale / rental
  city text not null default 'Mumbai',
  address text,
  status text,                        -- New Launch / Under Construction / Ready to Move
  configurations text,                -- "3 & 4 BHK Residences" or "3 BHK"
  carpet text,                        -- "1,800 to 3,600 sq. ft."
  possession text,
  price text,                         -- "On request", "₹ 7.8 Cr", "₹ 4.2 L / month"
  rera text,
  tagline text,
  summary text,
  description text,
  highlights text[] not null default '{}',
  amenities text[] not null default '{}',
  floor text,
  furnishing text,
  parking text,
  facing text,
  images jsonb not null default '[]', -- [{ "url": "...", "fileId": "..." }], first = cover
  ribbon text,
  featured boolean not null default false,
  published boolean not null default true,
  lat double precision,
  lng double precision,
  sort integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists properties_kind_idx on public.properties (kind, published, sort);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists properties_touch on public.properties;
create trigger properties_touch before update on public.properties
for each row execute function public.touch_updated_at();

-- ----------------------------------------------------------------- leads ----
-- Every form on the public site lands here.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in (
    'enquiry', 'brochure', 'site-visit', 'quote', 'shortlist', 'listing', 'launch-circle'
  )),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 6 and 30),
  email text check (email is null or char_length(email) <= 200),
  project text check (project is null or char_length(project) <= 200),
  message text check (message is null or char_length(message) <= 2000),
  details jsonb not null default '{}',  -- form-specific fields (date, slot, neighbourhoods…)
  page text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_source_idx on public.leads (source, created_at desc);

-- ------------------------------------------------------------- analytics ----
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null,
  property_slug text,
  visitor_id text,
  session_id text,
  source text,          -- Direct, Google, Instagram, WhatsApp, Facebook, LinkedIn, Referral, Paid…
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  device text,          -- mobile / desktop
  created_at timestamptz not null default now()
);

create index if not exists page_views_created_idx on public.page_views (created_at desc);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  type text not null,   -- whatsapp, call, email, brochure_open, visit_open, shortlist_add, map_open…
  path text,
  property_slug text,
  label text,
  visitor_id text,
  session_id text,
  created_at timestamptz not null default now()
);

create index if not exists events_created_idx on public.events (created_at desc);

-- ------------------------------------------------------------------- RLS ----
alter table public.admins enable row level security;
alter table public.properties enable row level security;
alter table public.leads enable row level security;
alter table public.page_views enable row level security;
alter table public.events enable row level security;

drop policy if exists "admins read" on public.admins;
create policy "admins read" on public.admins for select using (public.is_admin());

-- properties: anyone can read published ones; admins do everything
drop policy if exists "public read published" on public.properties;
create policy "public read published" on public.properties for select using (published or public.is_admin());
drop policy if exists "admin write properties" on public.properties;
create policy "admin write properties" on public.properties for all using (public.is_admin()) with check (public.is_admin());

-- leads: anyone may submit, only admins may read / change
drop policy if exists "public insert leads" on public.leads;
create policy "public insert leads" on public.leads for insert with check (status = 'new' and notes is null);
drop policy if exists "admin read leads" on public.leads;
create policy "admin read leads" on public.leads for select using (public.is_admin());
drop policy if exists "admin update leads" on public.leads;
create policy "admin update leads" on public.leads for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete leads" on public.leads;
create policy "admin delete leads" on public.leads for delete using (public.is_admin());

-- analytics: anyone may write a row, only admins may read
drop policy if exists "public insert views" on public.page_views;
create policy "public insert views" on public.page_views for insert with check (char_length(path) <= 300);
drop policy if exists "admin read views" on public.page_views;
create policy "admin read views" on public.page_views for select using (public.is_admin());

drop policy if exists "public insert events" on public.events;
create policy "public insert events" on public.events for insert with check (char_length(type) <= 40);
drop policy if exists "admin read events" on public.events;
create policy "admin read events" on public.events for select using (public.is_admin());

-- ------------------------------------------------------- dashboard stats ----
-- One call returns everything the dashboard needs, aggregated in SQL.
create or replace function public.dashboard_stats(days integer default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  result jsonb;
  since timestamptz := now() - make_interval(days => greatest(1, least(days, 366)));
begin
  if not public.is_admin() then
    raise exception 'not authorised';
  end if;

  select jsonb_build_object(
    'views',            (select count(*) from page_views where created_at >= since),
    'visitors',         (select count(distinct visitor_id) from page_views where created_at >= since),
    'sessions',         (select count(distinct session_id) from page_views where created_at >= since),
    'property_views',   (select count(*) from page_views where created_at >= since and property_slug is not null),
    'interactions',     (select count(*) from events where created_at >= since),
    'leads',            (select count(*) from leads where created_at >= since),
    'new_leads',        (select count(*) from leads where status = 'new'),
    'sources', coalesce((
      select jsonb_agg(jsonb_build_object('source', source, 'count', c) order by c desc)
      from (select coalesce(source, 'Direct') as source, count(*) c
            from page_views where created_at >= since group by 1) s), '[]'),
    'devices', coalesce((
      select jsonb_agg(jsonb_build_object('device', device, 'count', c) order by c desc)
      from (select coalesce(device, 'unknown') as device, count(distinct visitor_id) c
            from page_views where created_at >= since group by 1) d), '[]'),
    'daily', coalesce((
      select jsonb_agg(jsonb_build_object('day', day, 'views', views, 'visitors', visitors) order by day)
      from (select date_trunc('day', created_at)::date as day, count(*) views, count(distinct visitor_id) visitors
            from page_views where created_at >= since group by 1) x), '[]'),
    'top_properties', coalesce((
      select jsonb_agg(jsonb_build_object('slug', slug, 'views', views, 'clicks', clicks, 'leads', lead_count) order by views + clicks desc)
      from (
        select v.slug, v.views,
               coalesce((select count(*) from events e where e.property_slug = v.slug and e.created_at >= since), 0) clicks,
               coalesce((select count(*) from leads l where l.page like '%/' || v.slug and l.created_at >= since), 0) lead_count
        from (select property_slug as slug, count(*) views from page_views
              where created_at >= since and property_slug is not null group by 1
              order by 2 desc limit 8) v
      ) t), '[]'),
    'top_pages', coalesce((
      select jsonb_agg(jsonb_build_object('path', path, 'views', c) order by c desc)
      from (select path, count(*) c from page_views where created_at >= since
            group by 1 order by 2 desc limit 8) p), '[]'),
    'events', coalesce((
      select jsonb_agg(jsonb_build_object('type', type, 'count', c) order by c desc)
      from (select type, count(*) c from events where created_at >= since group by 1) e), '[]'),
    'leads_by_source', coalesce((
      select jsonb_agg(jsonb_build_object('source', source, 'count', c) order by c desc)
      from (select source, count(*) c from leads where created_at >= since group by 1) l), '[]')
  ) into result;

  return result;
end $$;

grant execute on function public.dashboard_stats(integer) to authenticated;

-- ------------------------------------------------------------ grants ----
-- (same as supabase/grants.sql)
grant usage on schema public to anon, authenticated;

grant select on public.properties to anon, authenticated;
grant insert, update, delete on public.properties to authenticated;

grant insert on public.leads to anon, authenticated;
grant select, update, delete on public.leads to authenticated;

grant insert on public.page_views, public.events to anon, authenticated;
grant select on public.page_views, public.events to authenticated;

grant select on public.admins to authenticated;

grant usage, select on all sequences in schema public to anon, authenticated;

grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.dashboard_stats(integer) to authenticated;
-- Flat-wise details and "at a glance" facts for property pages.
-- Run once in Supabase > SQL Editor. Safe to re-run.
alter table public.properties add column if not exists units jsonb not null default '[]'; -- [{ "type": "3 BHK", "carpet": "1,218 sq. ft.", "price": "₹ 6.2 Cr onwards" }]
alter table public.properties add column if not exists facts jsonb not null default '[]'; -- [{ "label": "Towers", "value": "4" }]
