-- 003: two-step admin login (password, then a 6-digit code emailed to the admin).
-- Run once in the Supabase SQL Editor after 002. Safe to re-run.
--
-- A password alone is no longer enough to read leads or edit properties: is_admin() is
-- only true for a login session that has also passed the emailed code. The code tables
-- can only be written by the website's server (service-role key), never from a browser.

-- Membership only (used by the website to decide whether to send a code).
create or replace function public.is_admin_member()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Codes waiting to be entered. Only a hash is stored.
create table if not exists public.admin_otps (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id uuid not null,
  code_hash text not null,
  attempts integer not null default 0,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists admin_otps_session_idx on public.admin_otps (session_id, created_at desc);

-- Login sessions that passed the code, valid for 12 hours.
create table if not exists public.admin_mfa_sessions (
  session_id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  verified_at timestamptz not null default now(),
  expires_at timestamptz not null
);

alter table public.admin_otps enable row level security;
alter table public.admin_mfa_sessions enable row level security;
-- no policies: browsers (anon / authenticated) can neither read nor write these tables
revoke all on public.admin_otps, public.admin_mfa_sessions from anon, authenticated;
grant select, insert, update, delete on public.admin_otps, public.admin_mfa_sessions to service_role;
grant usage, select on all sequences in schema public to service_role;

-- Full admin = on the list AND this login session passed the emailed code.
-- Every row-level security policy and the dashboard already use is_admin().
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
     and exists (
       select 1 from public.admin_mfa_sessions m
       where m.user_id = auth.uid()
         and m.session_id = nullif(auth.jwt() ->> 'session_id', '')::uuid
         and m.expires_at > now()
     );
$$;

grant execute on function public.is_admin_member() to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
