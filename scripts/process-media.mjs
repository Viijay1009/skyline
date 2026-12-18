// Builds the optimised image set in public/images from the original Skyline assets.
//   node scripts/process-media.mjs <frames-dir> <originals-dir>
// <frames-dir>    full-resolution stills extracted from the hero video with FFmpeg
// <originals-dir> images downloaded from skylinehealthcare.in/wp-content/uploads
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [framesDir, originalsDir] = process.argv.slice(2);
if (!framesDir || !originalsDir) throw new Error("Usage: process-media.mjs <frames-dir> <originals-dir>");

const root = path.resolve("public/images");
for (const d of ["hero-frames", "doctors", "departments", "site"]) fs.mkdirSync(path.join(root, d), { recursive: true });

// The source video has burned-in captions in the lower quarter; keep the top 75 % only.
const CAPTION_FREE = 0.75;
const frames = [
  "exterior", "skyline-wordmark", "waiting-area", "recovery-ward", "operation-theatre", "nicu",
  "inpatient-room", "monitoring-area", "labour-room", "pharmacy", "reception", "logo-end",
];
for (const name of frames) {
  const src = path.join(framesDir, `${name}.jpg`);
  const { width, height } = await sharp(src).metadata();
  const img = sharp(src).extract({ left: 0, top: 0, width, height: Math.round(height * CAPTION_FREE) });
  await img.clone().resize({ width: 2400 }).webp({ quality: 80 }).toFile(path.join(root, "hero-frames", `${name}.webp`));
  await img.clone().resize({ width: 960 }).webp({ quality: 74 }).toFile(path.join(root, "hero-frames", `${name}-sm.webp`));
}
// Poster: exterior frame as a JPEG for maximum compatibility (video poster attribute, OG image).
{
  const src = path.join(framesDir, "exterior.jpg");
  const { width, height } = await sharp(src).metadata();
  const crop = sharp(src).extract({ left: 0, top: 0, width, height: Math.round(height * CAPTION_FREE) });
  await crop.clone().resize({ width: 1920 }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(root, "hero-frames", "poster.jpg"));
  await crop.clone().resize(1200, 630, { fit: "cover", position: "top" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(root, "site", "og-default.jpg"));
}

const map = {
  doctors: {
    "2026_06_asvatha.jpeg": "dr-asvatha-v-c.webp",
    "2026_06_asvatha.webp": "dr-asvatha-v-c-clinic.webp",
    "2026_06_amilthan-1-e1782928902122.jpeg": "dr-amilthan-k.webp",
    "2026_07_amilthan-removebg-preview-e1784543072549.png": "dr-amilthan-k-cutout.webp",
    "2026_06_vijay-e1782928927798.jpeg": "dr-vijay-balaji-m.webp",
    "2026_06_pavithra.jpeg": "dr-niveditha-amilthan.webp",
    "2026_06_senthl-e1782928973393.jpeg": "dr-senthil-mohan.webp",
    "2026_06_sidharth-e1782929000575.jpeg": "dr-siddharth.webp",
    "2026_06_abinash.jpeg": "dr-abnish.webp",
    "2026_06_saikarthik.jpeg": "dr-saikarthik.webp",
    "2026_06_monjoj.webp": "dr-manoj.webp",
  },
  departments: {
    "2026_02_Obstetrics-Gynaecology.jpg": "obstetrics-gynaecology.webp",
    "2026_02_Paediatrics-Neonatology.jpg": "paediatrics-neonatology.webp",
    "2026_02_Gastroenterology.jpg": "gastroenterology.webp",
    "2026_02_General-GI-Surgery.jpg": "general-gi-surgery.webp",
    "2026_02_Orthopaedics-Trauma.jpg": "orthopaedics-trauma.webp",
    "2026_02_Nephrology.jpg": "nephrology.webp",
    "2026_02_Cardiology.jpg": "cardiology.webp",
    "2026_02_Anesthesiology.jpg": "anesthesiology.webp",
    "2026_06_portrait-newborn-baby-with-female-nurse-hospital-1-1024x574.webp": "paediatrics-neonatology-banner.webp",
  },
  site: {
    "2026_07_portrait-female-pediatrician-work_23-2151686700.avif": "paediatric-care.webp",
  },
};
for (const [dir, files] of Object.entries(map)) {
  for (const [from, to] of Object.entries(files)) {
    await sharp(path.join(originalsDir, from)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(root, dir, to));
  }
}
console.log("Media written to", root);
