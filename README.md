# Skyline Healthcare — website

Premium redesign of [skylinehealthcare.in](https://skylinehealthcare.in), a 50-bedded maternity and children’s hospital with a Level 3 NICU in Kolathur, Chennai. It opens with a cinematic GSAP intro built from Skyline’s real logo and facility footage.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · strict TypeScript · Tailwind CSS 4 · shadcn/ui patterns · Lucide · GSAP + ScrollTrigger · React Hook Form + Zod · Nodemailer · Upstash Ratelimit · Playwright.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in SMTP + Upstash (optional for local browsing)
npm run dev                  # http://localhost:3000
```

Useful URL flags: `/?intro=0` skips the intro, `/?intro=1` forces it. The intro normally plays once per browser session.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript + React Compiler rules) |
| `npx tsc --noEmit` | Type-check |
| `npx playwright test` | E2E: every route × 5 breakpoints, SEO, redirects, intro, hero media, navigation, doctor filters, appointment form and API |
| `node scripts/smtp-sink.mjs` | Local SMTP server for testing email (writes to `.smtp-sink/`) |
| `node scripts/process-logo.mjs <logo.jpg>` | Rebuild transparent logo layers |
| `node scripts/process-media.mjs <frames> <originals>` | Rebuild optimised images and video frames |

### Testing

```bash
npm run build
node scripts/smtp-sink.mjs &            # terminal 1
npx playwright install chromium         # first time only
npx playwright test                     # starts `next start -p 3100` wired to the sink
```

## Project structure

```
app/                     routes (see PAGE_ROUTE_INVENTORY.md), api/appointments, sitemap, robots
components/
  motion/                IntroAnimation, SkylineLogoReveal, CinematicHero media, HeroFrameSequence,
                         PageReveal, ScrollReveal, ImageMaskReveal, TextReveal, StaggerAnimation, Parallax
  home/                  homepage sections
  layout/ shared/ ui/ forms/ seo/
lib/
  data/                  typed, verified content: site, departments, doctors, facilities, blogs
  validations/           Zod schema shared by client and server
  mail/                  mailer.ts (server-only Nodemailer), templates.ts
  security/              rate limiting, origin/body checks
public/brand, images/hero-frames, images/doctors, images/departments, videos/
tests/e2e/               Playwright
```

Server Components by default; Client Components only for animation, the header, filters and the form.

## Editing content

All hospital content is in `lib/data/*.ts`. Add a doctor by appending to `doctors.ts` (put the photo in `public/images/doctors/`); routes, sitemap, schema and filters update automatically. **Only add information the hospital has verified** (see WEBSITE_CONTENT_INVENTORY.md for open items).

## Documentation

DESIGN_REFERENCE_ANALYSIS.md · DESIGN_SYSTEM.md · WEBSITE_CONTENT_INVENTORY.md · PAGE_ROUTE_INVENTORY.md · IMAGE_ASSET_INVENTORY.md · IMAGE_REPLACEMENT_PROMPTS.md · VIDEO_ASSET_REPORT.md · DEPLOYMENT.md · SECURITY_CHECKLIST.md
