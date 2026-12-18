# Page & Route Inventory

## New routes (all statically prerendered unless noted)

| Route | Purpose | Data source |
| --- | --- | --- |
| `/` | Cinematic intro + homepage (14 sections) | `lib/data/*` |
| `/about` | Who we are, values, services, team | `site.ts`, `doctors.ts` |
| `/departments` | All 8 departments | `departments.ts` |
| `/departments/[slug]` × 8 | Hero, intro, specialists, services, conditions, diagnostics, facilities, patient info, CTA | `departments.ts` |
| `/doctors` | Filterable directory (department chips + search) | `doctors.ts` |
| `/doctors/[slug]` × 9 | Profile, Physician schema, booking CTA | `doctors.ts` |
| `/facilities` | Facility tour built from video frames | `facilities.ts` |
| `/blogs` | Health library | `blogs.ts` |
| `/blogs/[slug]` × 3 | Article, BlogPosting schema | `blogs.ts` |
| `/contact` | Contact channels, map | `site.ts` |
| `/appointment` | Enquiry form; accepts `?department=` and `?doctor=` | — |
| `/privacy-policy`, `/terms-and-conditions` | Legal (new) | — |
| `/api/appointments` | POST only (dynamic) | — |
| `/sitemap.xml`, `/robots.txt`, `/icon.png`, `/apple-icon.png` | SEO / icons | — |

Unknown slugs return the custom 404 (`app/not-found.tsx`).

## Legacy URL redirects (308, `next.config.ts`)

| Old WordPress URL | New URL |
| --- | --- |
| `/about-us/` | `/about` |
| `/contact-us/` | `/contact` |
| `/services/` | `/departments` |
| `/services/<slug>/` (all 8) | `/departments/<slug>` (slugs unchanged) |
| `/paediatrics-neonatology/` | `/departments/paediatrics-neonatology` |
| `/doctor/<slug>/` (all 9) | `/doctors/<slug>` (slugs unchanged) |
| `/5-simple-tips-to-keep-your-heart-healthy/` (and the other 2 posts) | `/blogs/<same-slug>` |
| `/hello-world/`, `/category/*`, `/feed/` | `/blogs` |
| `/pricing/` | `/contact` |
| `/coming-soon/` | `/` |
| `/appointment/`, `/blogs/`, `/doctors/` | same path (trailing slash normalised) |

Original routes `/privacy-policy`, `/terms-and-conditions` and `/facilities` returned 404 on the old site. They now exist.
