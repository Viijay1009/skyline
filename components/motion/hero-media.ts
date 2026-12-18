// Scene captions for the facility film section. Source: Skyline's facility tour
// video (see VIDEO_ASSET_REPORT.md). Scene timings come from FFmpeg scene detection on the encode.

/** Caption shown while each scene of the tour plays (replaces the burned-in captions we cropped out). */
export const HERO_SCENES = [
  { from: 0, label: "Welcome to Skyline Healthcare" },
  { from: 5.5, label: "Waiting area" },
  { from: 8.96, label: "Pre-op & post-op recovery" },
  { from: 14.8, label: "Operation theatre" },
  { from: 20.16, label: "Level 3 Neonatal ICU" },
  { from: 27.04, label: "Inpatient room" },
  { from: 32.88, label: "Monitoring area" },
  { from: 35.92, label: "Labour room" },
  { from: 42.04, label: "Pharmacy" },
  { from: 45.28, label: "Front reception" },
  { from: 51.16, label: "Baby resuscitation area" },
  { from: 56.8, label: "Paediatric OPD" },
  { from: 64.24, label: "Skyline Healthcare · Infinite Care" },
] as const;

export const sceneAt = (time: number) => {
  let label: string = HERO_SCENES[0].label;
  for (const scene of HERO_SCENES) if (time >= scene.from) label = scene.label;
  return label;
};

/**
 * Home hero photo: Dr. Niveditha Amilthan, Dr. Asvatha V C and Dr. Vijay Balaji M (AI-composed from
 * their own portraits; see IMAGE_REPLACEMENT_PROMPTS.md §0c). The doctors stand in the right
 * two-thirds; the left third is clear ivory for the headline. `position` keeps all three in
 * frame when the photo is cropped narrower (phones).
 */
export const HERO_IMAGE = {
  src: "/images/site/hero-doctors.webp",
  width: 1672,
  height: 941,
  alt: "Dr. Niveditha Amilthan, Dr. Asvatha V C and Dr. Vijay Balaji M of Skyline Healthcare, in white coats with arms folded",
  position: "object-[100%_40%]",
};
