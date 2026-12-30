-- 002: security hardening. Run once in the Supabase SQL Editor. Safe to re-run.
-- Anyone holding the public (anon) key can insert into leads, page_views and events.
-- These checks keep those inserts honest even if someone bypasses the website.

-- ------------------------------------------------------------------ leads ----
alter table public.leads drop constraint if exists leads_page_len;
alter table public.leads add constraint leads_page_len check (page is null or char_length(page) <= 300) not valid;
alter table public.leads drop constraint if exists leads_details_size;
alter table public.leads add constraint leads_details_size check (jsonb_typeof(details) = 'object' and pg_column_size(details) <= 8000) not valid;
create index if not exists leads_phone_created_idx on public.leads (phone, created_at desc);

create or replace function public.guard_lead_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- the website decides none of these; nobody can backdate or pre-triage a lead
  new.created_at := now();
  new.status := 'new';
  new.notes := null;

  -- same phone number: at most 5 submissions an hour
  if (select count(*) from public.leads
      where phone = new.phone and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too many submissions' using errcode = 'P0001';
  end if;

  -- whole site: at most 300 new leads an hour (a flood, not real buyers)
  if (select count(*) from public.leads where created_at > now() - interval '1 hour') >= 300 then
    raise exception 'too many submissions' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists guard_lead_insert on public.leads;
create trigger guard_lead_insert before insert on public.leads
  for each row execute function public.guard_lead_insert();

-- -------------------------------------------------------------- analytics ----
alter table public.page_views drop constraint if exists page_views_lengths;
alter table public.page_views add constraint page_views_lengths check (
  char_length(path) <= 300
  and coalesce(char_length(property_slug), 0) <= 120
  and coalesce(char_length(visitor_id), 0) <= 64
  and coalesce(char_length(session_id), 0) <= 64
  and coalesce(char_length(source), 0) <= 40
  and coalesce(char_length(referrer), 0) <= 300
  and coalesce(char_length(utm_source), 0) <= 100
  and coalesce(char_length(utm_medium), 0) <= 100
  and coalesce(char_length(utm_campaign), 0) <= 100
  and coalesce(char_length(device), 0) <= 20
) not valid;

alter table public.events drop constraint if exists events_lengths;
alter table public.events add constraint events_lengths check (
  char_length(type) <= 40
  and coalesce(char_length(path), 0) <= 300
  and coalesce(char_length(property_slug), 0) <= 120
  and coalesce(char_length(label), 0) <= 200
  and coalesce(char_length(visitor_id), 0) <= 64
  and coalesce(char_length(session_id), 0) <= 64
) not valid;

create or replace function public.stamp_now()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.created_at := now();
  return new;
end;
$$;

drop trigger if exists stamp_page_views on public.page_views;
create trigger stamp_page_views before insert on public.page_views for each row execute function public.stamp_now();
drop trigger if exists stamp_events on public.events;
create trigger stamp_events before insert on public.events for each row execute function public.stamp_now();

-- trigger helpers are not callable from the API
revoke execute on function public.guard_lead_insert() from public, anon, authenticated;
revoke execute on function public.stamp_now() from public, anon, authenticated;
