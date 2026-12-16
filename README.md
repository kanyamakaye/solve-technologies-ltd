# Solve Technologies website

Website for Solve Technologies Ltd (Kigali, Rwanda), built to the specification in `enhance.md` with Next.js 16 (App Router), React 19 and Tailwind CSS 4.

The homepage opens with "What do you need to solve?" and a list of common problems; choosing one shows the matching service.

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

- Company details, navigation, stages, values and registration facts: `lib/site.ts`.
- Service copy (list, service pages, homepage problems, form topics): `lib/services.ts`.
- Design tokens (colours, type sizes, spacing): the `@theme` block in `app/globals.css`.

## Configuration

- `NEXT_PUBLIC_SITE_URL`: the live site's URL, used for canonical links, the sitemap and sharing metadata. Defaults to `http://localhost:3000`.
- `NEXT_PUBLIC_FORM_ENDPOINT`: where the contact form posts (a form service or a server function that emails the company inbox). Any 2xx reply counts as sent. It is visible in the browser, so never put a secret in it. Until it is set, the form always shows its "not sent" message with the phone number.
- `/contact/?topic=<service slug>` (or `partnership`, `other`) opens the form with that topic chosen.

## Before launch

See "Confirm before launch" and "Launch checks" in `enhance.md`: the legal name, registration date, a company-domain email address, the street address, the logo as SVG, hosting readiness, the domain and the form inbox.
