# Skyline Healthcare Design System

Tokens live in `app/globals.css` (`@theme`). Components live in `components/`.

## Brand rationale

- **Logo:** the original artwork, split into transparent layers by `scripts/process-logo.mjs`:
  - `public/brand/skyline-logo.png` (full lock-up, light backgrounds)
  - `skyline-symbol.png` and `skyline-wordmark.png` (used by the intro animation)
  - `skyline-symbol-solid.png` and `skyline-wordmark-white.png` (dark backgrounds)
- **Teal** is the midpoint of the logo's green (#7AB929) → blue (#3C8DD1) gradient, so it reads as Skyline without competing with the mark.
- **Champagne** comes from the gold "SKYLINE" letters at the hospital reception (seen in the facility video).

## Colour

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `teal-700` | #087F83 | Primary actions, links, eyebrows | 4.8:1 on white (AA) |
| `teal-800` | #06676A | Hover, 24/7 band | 6.6:1 |
| `navy-800` | #102F43 | Text, dark surfaces | 13.5:1 |
| `navy-900/950` | #0B2333 / #071824 | Footer, NICU, hero shade | — |
| `aqua` | #E6F5F3 | Soft surfaces, chips | — |
| `mist` | #F6F9FA | Alternate sections | — |
| `ivory` | #FBF9F4 | Page canvas | — |
| `slate` | #64748B | Secondary text | 4.6:1 on ivory (AA) |
| `champagne` | #D5B879 | Accent **on dark only**, CTA on dark | 9:1 on navy-900 |
| `leaf` / `sky` | #7AB929 / #3C8DD1 | Logo colours; reserved | — |

Champagne is never used for text on light backgrounds (it fails contrast there).

## Typography

| Role | Font | Notes |
| --- | --- | --- |
| Display / headings / navigation | **Montserrat** 500–800 | The geometric capitals of the Skyline logo and the sign on the building. `.hero-heading`, `.display-xl`, `.display-lg`, `.display-md`; tight negative tracking |
| Body / UI / forms | **Source Sans 3** 400–700 | Open, highly legible text face for long clinical content; 16–20px, line-height 1.6–1.8 |
| Accent | Same face, brand colour | Emphasis words written as `*asterisks*` in `TextReveal` take teal-700 (champagne on dark); no third typeface |

All fonts are self-hosted by `next/font` (no third-party requests, `display: swap`).

## Layout and shape

- Container: `.container-x`, max 90rem, gutters of 16 / 24 / 40px.
- Section rhythm: `py-24 md:py-32/36`.
- Radii: cards use 1.25–1.75rem. Feature media uses 2rem plus **one** oversized corner (5–8rem), and which corner varies by section.
- Surfaces alternate between ivory, mist and navy/teal to pace the long homepage.
- Hairline lists (`.hairline-list`) are used for numbered content.

## Components

| Area | Components |
| --- | --- |
| UI primitives (shadcn pattern, `components.json` present) | `Button`/`buttonVariants` (primary, dark, light, champagne, outline, outline-light, ghost, link), `Input`, `Select`, `Textarea`, `Label`, `FieldError` |
| Layout | `SiteHeader` (utility row, departments mega-menu, mobile panel), `SiteFooter`, `FloatingCall` |
| Shared | `PageHero` (media / editorial variants), `SectionHeading`, `DoctorCard`, `DoctorDirectory`, `AppointmentBand`, `LocationBlock`, `LegalPage` |
| Motion (GSAP + ScrollTrigger) | `IntroAnimation`, `SkylineLogoReveal` + `logoRevealTimeline`, `CinematicHero`, `HeroFrameSequence`, `PageReveal`, `ScrollReveal`, `ImageMaskReveal`, `TextReveal`, `StaggerAnimation`, `Parallax`, `CountUp` |
| SEO | `JsonLd`, `Breadcrumbs` (visible trail + BreadcrumbList) |

## Motion principles

- Easing: `expo.out` for entrances, `expo.inOut` for masks, `power4.inOut` for the intro window expansion.
- Durations: 0.8–1.5s for reveals, staggers of 0.05–0.1s.
- What moves: masks open, words rise from a clipping line, images settle from 1.12–1.18× scale, and parallax drifts subtly (8–14%).
- **Gating:** an inline boot script adds `js-motion` before first paint, which pre-hides reveal targets. A 4s fail-safe removes it, so content never stays hidden. With no JavaScript, or with `prefers-reduced-motion`, nothing is hidden and nothing animates.
- The facility film has Pause/Play and Sound controls (WCAG 2.2.2). The hero heartbeat draws once and its end points pulse for about 5 seconds, then stop; under reduced motion it is shown complete and static.
- Hero: photo of three consultants (`public/images/site/hero-doctors.webp`) running to the right edge on xl, its clear ivory left third holding the headline (`.hero-heading`, Montserrat 700); a booking bar (department, doctor, date → `/appointment?…`) overlaps the photo's lower edge. Below xl the order is headline → photo (4:3 / 16:9, cropped right to keep all three doctors) → booking card → call button and facts. Header: white bar with a teal-950 utility strip (emergency number first).
