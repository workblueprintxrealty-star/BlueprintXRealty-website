-- ============================================================================
-- Table access for the website's roles. Newer Supabase projects do not grant
-- these automatically for tables created in the SQL Editor.
-- Row-level security (in schema.sql) still decides which rows each role sees:
-- visitors can only add leads/visits and read published properties; admins
-- (users in public.admins) can read and change everything.
-- Safe to re-run.
-- ============================================================================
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
