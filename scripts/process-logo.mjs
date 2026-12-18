// Converts the original white-background Skyline logo JPG into transparent PNG layers
// (full lock-up, symbol, wordmark, and a white wordmark for dark backgrounds).
// Usage: node scripts/process-logo.mjs <path-to-Skyline-Logo.jpg>
import sharp from "sharp";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the path to the original Skyline-Logo.jpg");
const out = path.resolve("public/brand");
const SCALE = 2;

const { data, info } = await sharp(src)
  .resize({ width: 913 * SCALE, kernel: "lanczos3" })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

function whiteToAlpha(buf, mono, boost = 1) {
  const outBuf = Buffer.alloc(buf.length);
  for (let i = 0; i < buf.length; i += 4) {
    const r = buf[i], g = buf[i + 1], b = buf[i + 2];
    const min = Math.min(r, g, b);
    let a = 1 - min / 255;
    a = Math.min(1, Math.max(0, (a - 0.04) / 0.96));
    if (mono) {
      outBuf[i] = outBuf[i + 1] = outBuf[i + 2] = 255;
      outBuf[i + 3] = Math.round(Math.min(1, a * 1.6) * 255);
    } else {
      const un = (c) => (a > 0 ? Math.round(Math.min(255, Math.max(0, (c - (1 - a) * 255) / a))) : 0);
      outBuf[i] = un(r); outBuf[i + 1] = un(g); outBuf[i + 2] = un(b);
      outBuf[i + 3] = Math.round(Math.min(1, a * boost) * 255);
    }
  }
  return outBuf;
}

const raw = { raw: { width: info.width, height: info.height, channels: 4 } };
const colour = whiteToAlpha(data, false);
const white = whiteToAlpha(data, true);
// Solid symbol for dark backgrounds: the unmultiplied colours at near-full opacity.
const solid = whiteToAlpha(data, false, 2.2);

const crops = {
  full: { left: 28, top: 18, width: 852, height: 270 },
  symbol: { left: 28, top: 18, width: 172, height: 270 },
  wordmark: { left: 205, top: 18, width: 675, height: 270 },
};
const sc = (c) => Object.fromEntries(Object.entries(c).map(([k, v]) => [k, v * SCALE]));

await sharp(colour, raw).extract(sc(crops.full)).png({ compressionLevel: 9 }).toFile(`${out}/skyline-logo.png`);
await sharp(colour, raw).extract(sc(crops.symbol)).png({ compressionLevel: 9 }).toFile(`${out}/skyline-symbol.png`);
await sharp(colour, raw).extract(sc(crops.wordmark)).png({ compressionLevel: 9 }).toFile(`${out}/skyline-wordmark.png`);
await sharp(white, raw).extract(sc(crops.wordmark)).png({ compressionLevel: 9 }).toFile(`${out}/skyline-wordmark-white.png`);
await sharp(solid, raw).extract(sc(crops.symbol)).png({ compressionLevel: 9 }).toFile(`${out}/skyline-symbol-solid.png`);
await sharp(src).resize(512, 512, { fit: "contain", background: "#ffffff" }).png().toFile(`${out}/skyline-logo-square.png`);
console.log("Logo layers written to", out);
