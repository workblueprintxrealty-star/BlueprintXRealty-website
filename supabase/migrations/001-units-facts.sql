-- Flat-wise details and "at a glance" facts for property pages.
-- Run once in Supabase > SQL Editor. Safe to re-run.
alter table public.properties add column if not exists units jsonb not null default '[]'; -- [{ "type": "3 BHK", "carpet": "1,218 sq. ft.", "price": "₹ 6.2 Cr onwards" }]
alter table public.properties add column if not exists facts jsonb not null default '[]'; -- [{ "label": "Towers", "value": "4" }]
