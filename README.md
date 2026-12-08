# Blueprint X Realty: website

Front end for Blueprint X Realty, a South Bombay real estate advisory (primary residences, plus resale and rentals across Mumbai and Navi Mumbai).

Built with Next.js (App Router), plain CSS and no UI library.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

The opening animation plays once per browser tab. Add `?intro` to the URL to replay it.

## Where to edit content

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, stats, menu | `lib/site.ts` |
| Projects, developers, neighbourhoods, resale/rental listings, FAQs | `lib/data.ts` |
| Colours, fonts, layout | `app/globals.css` |
| Logo files | `public/brand/` |
| Developer logos | `public/developers/<developer-slug>.svg` (or `.png`) |
| Project photos | `public/projects/<project-slug>/hero.jpg`, `gallery-1.jpg`, `gallery-2.jpg`… |
| Listing photos | `public/listings/<listing-slug>/hero.jpg`, `gallery-1.jpg`… |
| Brochures | `public/brochures/<project-slug>.pdf` (the brochure form then downloads it) |
| Hero video | `public/video/hero.mp4` (muted, looping; keep it under ~8 MB) |

Drop-in files are found by `scripts/scan-media.mjs`, which runs automatically before `npm run dev` and `npm run build` and writes `lib/media.json`. Restart the dev server after adding files.

Everything marked `PLACEHOLDER` (stats, prices, RERA numbers, testimonial, address, stock photos) must be replaced before launch.

## Admin panel (`/admin`)

Supabase stores properties, leads and analytics; ImageKit stores the photos (only their URLs are saved in Supabase). Until the Supabase keys are set, the public site runs on the sample content in `lib/data.ts` and forms only log to the server console.

### One-time setup
1. **Supabase project** (supabase.com): create a project, then **SQL Editor → New query**, paste all of `supabase/schema.sql`, **Run**.
2. **Admin login**: **Authentication → Users → Add user** (email + password, tick *Auto confirm*).
3. **Make that user an admin**: in the SQL Editor run
   `insert into public.admins (user_id, email) select id, email from auth.users where email = 'you@example.com';`
4. **ImageKit** (imagekit.io): copy the URL endpoint, public key and private key from **Developer options**.
5. Fill in `.env.local` (template in `.env.example`), restart `npm run dev`, open `/admin/login`.
6. On **Properties**, use **Import sample content** to copy the current site's projects and listings into Supabase, then edit them.
7. On Vercel, add the same variables under **Settings → Environment Variables** and redeploy.

### What's where
| Area | Path |
| --- | --- |
| Dashboard (views, visitors, sources, top properties, leads) | `/admin` |
| Leads from every form, with status, notes and CSV export | `/admin/leads` (filter with `?source=`) |
| Primary / resale / rental properties with photos | `/admin/properties` |
| Database schema, security rules, dashboard SQL | `supabase/schema.sql` |
| Route guard (session refresh, redirect to login) | `proxy.ts` |
| Admin checks for every page and action | `lib/supabase/server.ts` (`requireAdmin`) |
| Admin actions (save / delete / publish / leads) | `app/admin/actions.ts` |
| Signed ImageKit uploads | `app/api/imagekit-auth/route.ts` |
| Page-view and click tracking | `components/Tracker.tsx` → `app/api/track/route.ts` |

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap and structured data, e.g. `https://www.blueprintxrealty.com` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` only at launch. Until then the site tells search engines not to index it. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project URL and anon (publishable) key |
| `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT`, `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY` | ImageKit endpoint and public key |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key (server only) |

## Not built yet

- Instant notification to the team (email / WhatsApp) when a new lead arrives. Leads are saved and visible in `/admin/leads`.
- The projects map uses OpenStreetMap tiles. For heavy production traffic, switch to a keyed tile provider in `components/ProjectsMap.tsx`.
