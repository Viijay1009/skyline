# Design Reference Analysis — Naruvi Hospitals → Skyline Healthcare

Inspected 15 December 2026: https://www.naruvihospitals.com/ (inspiration, client taste reference) and https://skylinehealthcare.in/ (the site being redesigned). Naruvi was studied visually and through computed styles only. No Naruvi code, text, imagery, logo or layout was copied.

## 1. What makes Naruvi feel premium

- **Restraint.** The palette is small: warm cream, deep blue and one brand accent (pink). Almost every surface is cream or white, so the photography and headlines stand out.
- **Big type with a lot of space around it.** The hero headline is about 90px. Sections open with a 55px statement and leave a lot of empty space around it.
- **Real-world imagery.** Large rounded photographs of families, an aerial view of the campus, a 360° tour. The site shows the place rather than describing it.
- **Confident information design.** An "at a glance" panel (stats beside an image), numbered service lists with thin dividers, and pill-shaped "featured topics".
- **Consistent geometry.** One very large corner radius on images and panels. The deep-blue footer has a large rounded top corner too.

## 2. Design language

Calm and editorial, closer to a hospitality brand than a clinical one. It has few borders and shadows, uses hairline separators, and puts emphasis words in the brand colour inside an otherwise single-colour headline ("Fragrance *of care*").

## 3. Image treatment

Full-bleed and large-format crops with soft colour grading. Asymmetric radii: one oversized corner, the rest modest. Doctor cards sit on coloured pill backgrounds, and some images have overlaid captions.

## 4. Hero experience

A typographic hero on cream (logo mark + two-tone headline + small supporting line + "Scroll down" cue), followed by a wide rounded image. It is quiet rather than cinematic.

## 5. Navigation

Two tiers: a utility row (360° tour, Quick Appointment, Find a Doctor) above the main menu (About, Facilities, Medical Services, International Patients…). A floating WhatsApp button stays on screen.

## 6. Typography and spacing

A single geometric sans (Gordita), with medium weight for headings and regular for body. Large headings get tight tracking, and vertical rhythm is generous (120px+ between sections).

## 7. Animation style

Gentle carousels (Slick) for doctors and stats, and soft fades. Motion is limited and mostly reveals content. It is not a scroll-driven experience.

## 8. What we adapted for Skyline

| Naruvi quality | Skyline translation |
| --- | --- |
| Cream canvas + deep blue | Ivory `#FBF9F4` canvas + midnight navy `#102F43`, with deep teal `#087F83` as the brand colour (it bridges the logo's green→blue gradient) |
| Two-tone headline emphasis | Emphasis words in brand teal, same Montserrat face as the logo and building sign (no third typeface) |
| One oversized corner radius | `rounded-[2rem]` plus a single 5–8rem corner that varies by section, so layouts feel asymmetric |
| Utility row navigation | Utility row with the hospital's real 24/7 and tele-consultation numbers and opening hours, collapsing on scroll |
| "At a glance" stats panel | Verified facts only: 50 beds, 15-bed Level 3 NICU, 24/7, 8 specialities |
| Numbered hairline lists | Department index (01–08), "why choose us" list, care journey |
| Deep-blue rounded footer | Navy footer with a large top-left radius and the motto "Trust us with your health." |
| Floating contact button | Floating "Call 24/7" on phones (Skyline publishes no WhatsApp number) |

## 9. What stays unique to Skyline

- **The cinematic opening.** Naruvi has none. Skyline opens with its real logo assembling (symbol, then wordmark, then a champagne rule), then a window into its own facility footage that expands to full screen.
- **Its own signature.** The hero shows Skyline's real building (captured from its own facility film) beside a short appointment request, so the first screen answers "where is it?" and "how do I see a doctor?" at once. Skyline's facility tour plays in a dedicated "Discover Skyline" film section below the hero, with a live scene caption that replaces the burned-in captions we cropped out.
- **Brand assets.** The actual green/blue "S" logo, and champagne gold taken from the gold "SKYLINE" lettering at the hospital reception.
- **Content focus.** A maternity and children's hospital story: mother and child care journey, NICU spotlight, 24/7 care for pregnant women, newborns, children and GI emergencies.
- **Scroll storytelling.** Masked image reveals, word-by-word headline reveals, a pinned horizontal "walk through our hospital" filmstrip and an interactive department index with an image preview. These are original layouts.
- **Kolathur, Chennai identity.** The address, map and local SEO are specific to Skyline.
