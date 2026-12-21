# Image Replacement Prompts & Shoot Brief

The site launches using only real Skyline assets, with no visible placeholders. The items below replace the weakest assets (740px stock department images, inconsistent doctor portraits). **Never generate images of doctors, patients or staff presented as real Skyline people.** Use AI generation only for abstract or environmental imagery, and label it internally as illustrative.

## 0. Home "Who we are" photo (in use: `public/images/site/hospital-front.webp`)

An AI-enhanced front view of the real building, made from `media-source/hospital-exterior-reference.jpg`; the source PNG is `media-source/Skyline Healthcare Façade.png`. 1200 × 1500 px (4:5), WebP.

- **Retouched:** the generator invented a phone number on the lower sign ("+91 90088 81920 / 95133 19532") and changed the logo tagline to "SKYLINE CARES". Both were painted out with the sign colour. Check any re-export letter by letter against the real signage.
- **To confirm on site:** the ground floor (glass entrance, steps, planters) was not in the reference and was drawn by the generator. Replace it, or crop above it, if it doesn't match the real entrance.
- **Labelling:** note internally that this is an AI-enhanced image of the real building.
- The earlier brief for this slot (a maternity room, real photograph taken on site) is still a good alternative.

## 0b. Home hero — the hospital building (AI-enhanced from the real building)

The hero currently uses a frame captured from Skyline's own facility film (`public/images/site/hospital-exterior.webp`). The full-resolution 4K reference frame is `media-source/hospital-exterior-reference.jpg`. Use it as the **image reference** (image-to-image, "structure/reference strength" high) so the result is the same building, only photographed properly.

**Prompt**

> Professional architectural photograph of the exact building in the reference image: Skyline Healthcare, a multi-storey hospital in Kolathur, Chennai, with a flat white façade of large square tiles. Keep the building's shape, proportions and every façade detail exactly as in the reference: the white tile grid, the wide printed banner across the upper façade, the row of flood lights beneath it, and the maroon sign reading "SKYLINE HEALTHCARE" with the blue-and-green "S" logo and the Tamil lettering. Camera at eye level from across the street, straight-on, verticals corrected with no keystone distortion, 24mm tilt-shift look, the whole building in frame with a strip of clean street and pavement at the bottom. Clear morning light, soft warm sun from the left, pale blue sky with a few thin clouds. Tidy scene: no overhead cables, poles, traffic or people; neighbouring buildings soft and muted. Photorealistic, crisp, natural colour, high dynamic range, calm and welcoming.

**Negative prompt:** extra floors, glass curtain walls, changed or misspelt sign text, invented logos, warped lettering, people, cars, cables, lens flare, HDR halos, cartoon or 3D-render look.

- **Size:** 16:10 landscape, 3200 × 2000 px (the site crops to about 2.2:1 on desktop and 16:10 on phones). Keep the SKYLINE sign in the lower-middle third.
- **Accuracy:** check the signage letter by letter against the reference; regenerate or retouch if the text, logo or façade differ. The ground floor carries another tenant's sign; leave it out by framing above it rather than painting it out.
- **Labelling:** keep the file name `hospital-exterior.webp` and note internally that it is an AI-enhanced photograph of the real building.
- **To swap:** export WebP at 2000 px wide (`hospital-exterior.webp`) and 960 px (`hospital-exterior-sm.webp`) into `public/images/site/`. If the sign sits elsewhere in the frame, adjust `object-[50%_88%]` in `CinematicHero.tsx` and `IntroAnimation.tsx`.

## 0c. Home hero — group of doctors (in use: `public/images/site/hero-doctors.webp`)

Live version: Dr. Niveditha Amilthan, Dr. Asvatha V C (centre) and Dr. Vijay Balaji M, 1672 × 941, AI-composed from their own portraits. Before launch: (1) each of the three doctors approves the image in writing; (2) fix the bindis (they should be tiny matte black dots, as in the doctors' own photos); (3) re-export at 2× (about 3344 × 1882) for sharpness on large screens. Original kept in `media-source/hero-doctors/hero-doctors-original.png`.


A group portrait of the first four consultants for the right side of the hero. **A real group photo taken on site is strongly preferred**: AI tools tend to alter faces, and these are real, named doctors. If it is generated, every doctor must approve the final image and consent to its use.

Reference pack: `media-source/hero-doctors/`. Files 1–4 are the doctors' own portraits, numbered in the order they are named in the prompt. `0-layout-reference.webp` is a stock image (iStock) used for pose and layout only. Do not upload it to an AI tool unless its licence allows that, and never publish it.

**Single-upload option:** `media-source/hero-doctors/doctors-reference-sheet.jpg` combines the four portraits side by side, numbered 1–4 left to right, for tools that accept only one reference image. Use the "single reference sheet" prompt below with it.

> Using the attached reference sheet of four separate portraits, numbered 1 to 4 from left to right, create one photorealistic group portrait of these same four real doctors standing together. Keep every face exactly as it appears in its panel: same face shape, eyes, nose, lips, skin tone, hairline, hairstyle, facial hair and age. Do not beautify, slim, lighten, de-age or restyle anyone. Person 1 (far left panel): woman with long dark hair worn loose, a small bindi, gentle smile. Person 2: woman with dark hair tied back, round face, warm smile. Person 3: man with short black-and-grey hair and a thick moustache. Person 4 (far right panel): man with thick curly black hair, light stubble. Arrangement: a confident staggered group, waist-up; Person 3 in the centre with arms folded, Person 4 just behind his left shoulder, Person 1 at the front left and Person 2 at the front right; everyone facing the camera with a natural, warm smile. Clothing: all four in crisp white doctor's coats; Person 1 over a muted saree blouse, Person 2 over a deep-maroon kurta, Person 3 over a teal checked shirt, Person 4 over a navy shirt; stethoscopes around the necks of Persons 1 and 3. Background: a bright, clean, softly blurred modern hospital corridor in white and pale teal with large windows, high-key natural daylight. Soft, even light from the front left, true-to-life skin texture. 50mm lens at f/2.8, eye level, all four faces in sharp focus. Clean editorial medical photography. Do not include the numbers, names, white borders or panel layout from the reference sheet.

**Prompt** (multi-image reference, e.g. Gemini image / GPT image / Flux Kontext; attach images 1–4):

> Photorealistic group portrait of four real doctors, using the attached reference photos for their faces. Image 1 is Dr. Asvatha (woman, neonatologist), image 2 is Dr. Niveditha (woman, gynaecologist), image 3 is Dr. Amilthan (man, surgeon), image 4 is Dr. Vijay Balaji (man, gastroenterologist). Reproduce each person's face exactly as in their own reference: same face shape, eyes, nose, lips, skin tone, hairline, hairstyle, facial hair, glasses and age. Do not beautify, slim, whiten, de-age or restyle anyone. Arrangement: a confident staggered group, waist-up, the two men slightly behind and between the two women, Dr. Amilthan at the centre with arms folded, everyone facing the camera with a warm, natural smile. Clothing: crisp white doctor's coats over their own everyday clinical clothes; Dr. Asvatha and Dr. Niveditha in coats over a simple saree blouse or kurta in soft muted tones, a stethoscope around two of the doctors' necks. Background: a bright, clean, softly blurred modern hospital corridor in white and pale teal, large windows, high-key natural daylight. Lighting: soft, even studio-quality light from the front left, gentle shadows, true-to-life skin texture. Shot on a 50mm lens at f/2.8, eye level, sharp focus on all four faces. Clean editorial medical photography.

**Negative prompt:** changed facial features, different ethnicity or skin tone, smoothed plastic skin, extra people, extra fingers or hands, mismatched eyes, text, logos, name badges with readable text, stock-photo cheesiness, cartoon or 3D-render look.

- **Size:** 2400 × 2400 px (1:1), waist-up, with headroom; a second version with a transparent background (PNG cut-out) lets it sit on the hero's ivory background.
- **Keeping faces exact:** generate the group first, then fix each face with a face-reference / face-swap pass (e.g. InstantID, PuLID or the tool's "face reference" option) using that doctor's own photo, then upscale. Compare each face side by side with the original before use.
- **Better source photos:** the current portraits are only about 900–1080 px; higher-resolution headshots from each doctor will give noticeably more accurate faces.

## A. Professional photo shoot (recommended over AI) — doctor portraits

Brief for the photographer, for all 9 consultants:
- Location: the reception wall with the gold "SKYLINE" lettering, or a plain warm-white wall in an inpatient room. Two set-ups.
- Framing: vertical 4:5, chest-up, eyes in the top third, 20% headroom. Plus one 3:2 environmental shot at work.
- Wardrobe: white coat or the doctor's usual clinical attire. Consistent across all doctors.
- Light: soft key from 45°, gentle fill; colour temperature 5200K; no harsh flash.
- Grade: natural skin tones, slightly lifted shadows, teal/ivory environment.
- Deliver: ≥ 3000px long edge, sRGB JPEG, with signed releases.

## B. Department imagery shoot (real spaces) — replaces 740px stock

| Department | Shot list |
| --- | --- |
| Obstetrics & Gynaecology | Labour room in daylight, wide; consult room with ultrasound (no patient faces) |
| Paediatrics & Neonatology | NICU wide with warmers; a hand on an incubator (staff only) |
| Gastroenterology | Endoscopy suite / scope tower (if available) |
| General & GI Surgery | OT with lights on, surgical team masked, back-lit |
| Orthopaedics & Trauma | X-ray viewing, plaster room / fracture clinic |
| Nephrology | Dialysis unit (only if Skyline provides dialysis on site — confirm first) |
| Cardiology | ECG / echo machine in the monitoring area |
| Anesthesiology | Anaesthesia workstation detail, recovery bay |

## C. AI prompts — environmental / abstract only (optional, clearly illustrative)

Use these where a real photo is not yet available. Generate at 3:2, 3000px or larger.

1. **Department card — Nephrology (illustrative):**
   "Soft-focus close-up of a clean hospital dialysis machine control panel in a bright modern Indian hospital, mint-green and white palette, morning daylight, shallow depth of field, editorial healthcare photography, no people, no text, no logos."

2. **Department card — Cardiology (illustrative):**
   "Macro detail of an ECG trace on a bedside monitor in a calm hospital room, teal and ivory tones, gentle bokeh, premium medical editorial style, no people, no readable text."

3. **Health library — check-ups:**
   "Flat-lay of a stethoscope, blood-pressure cuff and a notebook on a warm ivory linen surface, soft window light, muted teal accents, minimal, premium healthcare editorial, no text."

4. **Health library — diabetes:**
   "A glucometer and a bowl of fresh vegetables on a light stone kitchen counter, natural daylight, calm teal and ivory palette, lifestyle healthcare photography, no faces, no brand names."

5. **Health library — heart health:**
   "Morning walk path through a green park in Chennai, soft golden light, shallow depth of field, hopeful and calm, no identifiable faces, editorial style."

6. **Background texture (optional):**
   "Abstract flowing S-shaped ribbon of light in teal and champagne gold on an ivory background, very subtle, elegant, high resolution, suitable as a website section background, no text."

## D. Logo

Request the original vector artwork (SVG/AI/PDF) from the designer. Do not redraw the logo with AI.
