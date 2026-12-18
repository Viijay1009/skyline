# Video Asset Report

## Source

| | |
| --- | --- |
| Found in | Elementor `background_video_link` of the homepage hero section on skylinehealthcare.in (the video was not in an `<video>` tag; Elementor injects it with JS) |
| URL | https://skylinehealthcare.in/wp-content/uploads/2026/01/Facility-Video-Dr.-Asvatha.V3.With-text-1.mp4 |
| Format | H.264 3840×2160, 30 fps, AAC audio, 67.0 s, 44 MB |
| Content | Facility tour with burned-in captions: Welcome (exterior) → gold "SKYLINE" wall → Waiting area → Pre-op/Post-op recovery → Operation theatre → NICU → Inpatient room → Monitoring area → Labour room → Pharmacy → Front reception → Baby resuscitation area → Paediatric OPD → logo card "Skyline Healthcare — Infinite Care" |
| Rights | Published by Skyline Healthcare on its own website as its hero video. Its use on the redesigned site is on the basis that it is the client's asset. **The hospital should confirm it holds release/consent for the identifiable people in the footage** (see below). |

## Processing (FFmpeg 9.0.2)

1. **Inspection.** `ffprobe` for format; contact sheet (`fps=1/2.5,tile=6x5`) to review every scene; scene-cut detection (`select='gt(scene,0.2)'`) to time captions. Cuts at 2.6, 5.52, 8.96, 14.8, 20.16, 27.04, 32.88, 35.92, 42.04, 45.28, 51.16, 56.8 and 64.24 s.
2. **Caption removal by cropping.** The burned-in captions sit at 78–85% of frame height, so every derivative keeps only the top 75% (`crop=iw:ih*0.75:0:0`). The result is a 2.37:1 cinematic frame; nothing is stretched or altered.
3. **Web video** (faststart). The hero uses no video (client request); the only encode is:
   - `public/videos/skyline-facility-tour.mp4`: 1600×676, CRF 25, **with the original soundtrack** (AAC 128 kbps), **8.9 MB**. Used by the "Discover Skyline" film section; `preload="none"`, so it only downloads when the section scrolls into view.
4. **Stills.** Full-resolution 4K frames from 12 scenes (`-ss <t> -frames:v 1 -q:v 2`), then cropped and encoded by `scripts/process-media.mjs` (sharp):
   - `public/images/hero-frames/<scene>.webp` (2400w) and `<scene>-sm.webp` (960w)
   - Scenes: exterior, skyline-wordmark, waiting-area, recovery-ward, operation-theatre, nicu, inpatient-room, monitoring-area, labour-room, pharmacy, reception, logo-end
   - `poster.jpg` (1920w, the exterior frame, which matches video frame 0) and `public/images/site/og-default.jpg` (1200×630)

## How it is used

| Context | Asset |
| --- | --- |
| Intro animation | The expanding window opens onto the hero photo of the doctors, then fades to the hero |
| Hero | Photo of three consultants (AI-composed from their own portraits, IMAGE_REPLACEMENT_PROMPTS.md §0c). The building frame (`public/images/site/hospital-exterior.webp`) is kept for later use; 4K reference in `media-source/` |
| "Who we are" section (directly below the hero) | Rounded, still frame with the "Skyline at a glance" figures joined to its foot (no scroll effect); opens on the gold SKYLINE wall (2.6 s) so it doesn't repeat the hero's exterior shot; autoplays muted only while on screen; "Sound on" plays the original soundtrack; Pause control; no autoplay under reduced motion |
| Elsewhere | NICU spotlight, mother & child, infrastructure bento, gallery filmstrip, facilities page, department heroes, About |

## Privacy decisions

- **Not extracted as stills:** "Baby resuscitation area" (an identifiable newborn) and "Paediatric OPD" (an identifiable family). Both remain in the client's own video, as on the original site, but we did not multiply their use.
- Reception frames show a staff member and a visitor's back; they are used at moderate size.
- Recommended: the hospital confirms consent for everyone visible, or supplies a re-cut without those scenes. Swapping the video is a file replacement only; then re-run the stills step.

## Re-running

```bash
# Frames (adjust timestamps if the video changes)
ffmpeg -ss 24.5 -i source.mp4 -frames:v 1 -q:v 2 frames/nicu.jpg
node scripts/process-media.mjs <frames-dir> <originals-dir>
# Film-section video (with soundtrack)
ffmpeg -i source.mp4 -vf "crop=iw:ih*0.75:0:0,scale=1600:-2:flags=lanczos,fps=25" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart public/videos/skyline-facility-tour.mp4
```
