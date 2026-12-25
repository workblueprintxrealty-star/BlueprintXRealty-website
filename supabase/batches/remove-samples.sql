-- Removes the 7 demo properties that came with the original seed (not from any real batch).
-- Run once in the Supabase SQL Editor. Your real properties and resale drafts are untouched.

-- 1) Preview: should list exactly 7 rows.
select kind, slug, name from public.properties
where slug in ('birla-niyaara','worli-sea-view-4bhk','lower-parel-3bhk','powai-2bhk','bandra-west-3bhk','juhu-4bhk','vashi-3bhk');

-- 2) Delete them.
delete from public.properties
where slug in ('birla-niyaara','worli-sea-view-4bhk','lower-parel-3bhk','powai-2bhk','bandra-west-3bhk','juhu-4bhk','vashi-3bhk');

-- 3) Your hidden resale drafts (should show 4: Tridhaatu Aranya + Ajmera Aeon, Zeon, Treon).
select kind, slug, name, published from public.properties where published = false order by slug;
