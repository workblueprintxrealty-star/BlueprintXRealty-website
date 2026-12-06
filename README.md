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
| Developer logos (optional) | `public/developers/<developer-slug>.svg` or `.png`, picked up automatically |

Everything marked `PLACEHOLDER` (stats, prices, RERA numbers, testimonial, address, stock photos) must be replaced before launch.

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap and structured data, e.g. `https://www.blueprintxrealty.com` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` only at launch. Until then the site tells search engines not to index it. |

## Not built yet

- Enquiry forms validate and show a confirmation, but do not send anywhere yet (`components/EnquiryForm.tsx`, `submitLead`).
- Resale and rental listings open WhatsApp; they have no detail pages yet.
