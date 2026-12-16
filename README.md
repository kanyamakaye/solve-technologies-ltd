# Solve Technologies website

Website for Solve Technologies Ltd (Kigali, Rwanda), built with Next.js 16 (App Router), React 19 and Tailwind CSS 4.

- **Structure and copy** follow `enhance.md`: the homepage opens with "What do you need to solve?" and a problem picker that shows the matching service.
- **Visual design** is modelled on oncg.rw: navy-to-blue sections with a star texture, centred headings with pill labels, gradient accent words (the logo's blue to green), icon tiles, rounded cards and buttons, dropdown navigation and curved section edges.
- **Content** expands the company profile (`Documentation.md`) and makes no claims about clients, results or prices.

## Pages

| Route                | Content                                                      |
| -------------------- | ------------------------------------------------------------ |
| `/`                  | Problem picker, services, stages, who we work with, contact  |
| `/services/`         | All seven services                                           |
| `/services/[slug]/`  | One service: what it includes, how a project runs            |
| `/how-we-work/`      | The six delivery stages                                      |
| `/about/`            | Company, vision, leadership, values, partnerships, registration |
| `/contact/`          | Enquiry form, phone, email, address                          |
| `/privacy/`          | Privacy notice (draft: have it checked before launch)        |

`/approach`, `/partnerships` and `/investors` from the previous site redirect to their new homes.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Editing content

All copy lives in `content/`, so wording changes never touch components:

- `content/company.ts`: company facts, navigation, client types, registration table
- `content/services.ts`: each service's summary, introduction, inclusions, fit, deliverables, questions and related services; homepage problems; form topics
- `content/process.ts`: the six delivery stages, working principles and general questions
- `content/about.ts`: overview, vision, mission, values, differences, priorities, governance, partnerships
- `content/privacy.ts`: privacy notice (draft)

Code is organised as:

- `lib/routes.ts` (every internal URL) and `lib/config.ts` (environment settings)
- `components/layout` (header, footer), `components/sections` (page sections), `components/forms` (contact form), `components/ui.tsx` (container, buttons, links)
- Design tokens (colours, fonts) and the space background, gradient text and no-JS rules: `app/globals.css`

## Configuration

- `NEXT_PUBLIC_SITE_URL`: the live site's URL, used for canonical links, the sitemap and sharing metadata. Defaults to `http://localhost:3000`.
- `NEXT_PUBLIC_FORM_ENDPOINT`: where the contact form posts (a form service or a server function that emails the company inbox). Any 2xx reply counts as sent. It is visible in the browser, so never put a secret in it. Until it is set, the form always shows its "not sent" message with the phone number.
- `/contact/?topic=<service slug>` (or `partnership`, `other`) opens the form with that topic chosen.

## Before launch

See "Confirm before launch" and "Launch checks" in `enhance.md`: the legal name, registration date, a company-domain email address, the street address, the logo as SVG, hosting readiness, the domain and the form inbox.
