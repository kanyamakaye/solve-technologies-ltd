# SOLVE TECHNOLOGIES LTD — Corporate Website

Official website for SOLVE TECHNOLOGIES LTD (Kigali, Rwanda), built with Next.js 16 (App Router), React 19 and Tailwind CSS 4. Content is based on the company profile in `Documentation.md`.

## Pages

| Route           | Content                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| `/`             | Hero, highlights, vision & mission, services, approach, sectors, values |
| `/about`        | Overview, company registration details, values, governance, objectives  |
| `/services`     | The seven registered business areas in detail                           |
| `/approach`     | Six-stage delivery process, positioning, target markets, why us         |
| `/partnerships` | Partnership types and collaboration benefits                            |
| `/investors`    | Investment thesis, revenue streams, growth roadmap, governance          |
| `/contact`      | Contact channels and enquiry form                                       |

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Editing content

All company text (services, values, contact details, registration info) lives in one file: `lib/site.ts`. Update it there and every page reflects the change.

## Images & infographics

- Logo, favicon and brand mark: `public/logo.png`, `public/logo-header.png` (no tagline, for small sizes), `public/mark.png`, `app/icon.png`, `app/apple-icon.png`.
- Background photos are stored locally in `public/images/`. They come from Unsplash under the Unsplash License, which allows free commercial use. Replace them with your own photos using the same file names.
- Infographics (process trace, capability hub, delivery lifecycle, value chain, company facts) are in `components/infographics.tsx`. They are drawn in code, so they stay sharp and match the brand colours.

## Configuration

- `NEXT_PUBLIC_SITE_URL`: the public URL of the live site (for example `https://www.example.rw`). It is used for the sitemap, robots.txt and social sharing metadata. Defaults to `http://localhost:3000`.
- Link to `/contact?topic=<service slug>#enquiry` (or `topic=partnership`) to open the form with that topic selected.
- The enquiry form opens the visitor's email app with a pre-filled message to the company address. To receive submissions directly instead, connect an email service.
