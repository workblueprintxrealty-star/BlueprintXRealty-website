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

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap and structured data, e.g. `https://www.blueprintxrealty.com` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` only at launch. Until then the site tells search engines not to index it. |

## Not built yet

- Forms (enquiry, brochure, site visit, shortlist) validate and confirm, but do not send anywhere yet. All of them go through `lib/leads.ts` (`submitLead`): connect that one function to the backend.
- The projects map uses OpenStreetMap tiles. For heavy production traffic, switch to a keyed tile provider in `components/ProjectsMap.tsx`.
