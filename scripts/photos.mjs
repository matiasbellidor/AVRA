// Photo treatment for the Home (stand-ins listed in assets/photos/CREDITS.md):
//   1. blur legible signage of real shops (they must not read as AVRA clients) and faces that could be recognised;
//   2. crop (chapter visuals are 4:5, so the HTML overlays can be placed in % of the image);
//   3. one colour grammar for every photo: a duotone from Deep Black to Cream. Mint never goes in a photo:
//      it is reserved for the data and action layers drawn on top.
// Run: node scripts/photos.mjs  -> public/photos/<name>-<w>.(avif|webp)
import sharp from "sharp";
import { mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = resolve(root, "assets/photos/src");
const OUT = resolve(root, "public/photos");
mkdirSync(OUT, { recursive: true });

// Rectangles are [x, y, w, h] in % of the source image.
const JOBS = [
  { name: "hero", src: "hero.jpg", crop: [0, 0, 100, 100], widths: [1280, 1600, 1920], contrast: 1.05, lift: -6, q: 44 },
  { name: "hero-m", src: "hero.jpg", crop: [15, 0, 50, 100], widths: [640, 960], contrast: 1.05, lift: -6, q: 44 },
  {
    name: "local", src: "local.jpg", crop: [23.3, 0, 53.4, 100], widths: [600, 900, 1200], contrast: 1.12, lift: -4, q: 44, soften: 0.6,
    blur: [[21.5, 37.8, 5.5, 4.4], [39.8, 40.6, 13.2, 5.6], [51.6, 48.2, 7.2, 4], [71.2, 37.8, 11.6, 4.6], [28.2, 60.4, 5.6, 10.6], [17.2, 55, 11.6, 6.6], [60.5, 40.6, 3.4, 2.8]],
  },
  { name: "landing", src: "landing.jpg", crop: [24, 0, 53.33, 100], widths: [600, 900, 1200], contrast: 1.25, lift: -48, vignette: 0.6 },
  { name: "reel", src: "reel.jpg", crop: [0, 0, 100, 85.9], widths: [600, 900, 1200], contrast: 1.2, lift: -40, vignette: 0.55 },
  { name: "vision", src: "vision.jpg", crop: [15, 0, 60, 100], widths: [600, 900, 1200], contrast: 1.15, lift: -10, vignette: 0.35 },
];

const SH = [11, 15, 13]; // Deep Black
const HI = [248, 248, 246]; // Cream
const px = (pct, total) => Math.round((pct / 100) * total);

let total = 0;
for (const j of JOBS) {
  const input = resolve(SRC, j.src);
  const { width: W, height: H } = await sharp(input).metadata();
  // 1. blur regions
  const overlays = [];
  for (const [x, y, w, h] of j.blur ?? []) {
    const rect = { left: px(x, W), top: px(y, H), width: px(w, W), height: px(h, H) };
    overlays.push({ input: await sharp(input).extract(rect).blur(Math.max(6, rect.height / 4)).toBuffer(), left: rect.left, top: rect.top });
  }
  const blurred = overlays.length ? await sharp(input).composite(overlays).toBuffer() : await sharp(input).toBuffer();
  // 2. crop
  const [cx, cy, cw, ch] = j.crop;
  const cropped = await sharp(blurred).extract({ left: px(cx, W), top: px(cy, H), width: px(cw, W), height: px(ch, H) }).toBuffer();
  // 3. luminance -> contrast -> duotone (per channel: out = SH + L * (HI - SH) / 255)
  const softened = j.soften ? await sharp(cropped).blur(j.soften).toBuffer() : cropped;
  let graded = await sharp(softened)
    .recomb([[0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722]])
    .linear(j.contrast, j.lift)
    .linear(HI.map((h, i) => (h - SH[i]) / 255), SH)
    .toBuffer();
  // 4. optional vignette (Deep Black towards the edges) so light backgrounds sit on the dark page
  if (j.vignette) {
    const m = await sharp(graded).metadata();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${m.width}" height="${m.height}"><defs><radialGradient id="v" cx="50%" cy="45%" r="75%"><stop offset="0.35" stop-color="#0B0F0D" stop-opacity="0"/><stop offset="1" stop-color="#0B0F0D" stop-opacity="${j.vignette}"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/></svg>`;
    graded = await sharp(graded).composite([{ input: Buffer.from(svg) }]).toBuffer();
  }
  for (const w of j.widths) {
    for (const [ext, enc] of [["avif", (s) => s.avif({ quality: j.q ?? 52, effort: 6 })], ["webp", (s) => s.webp({ quality: (j.q ?? 52) + 24, effort: 6 })]]) {
      const file = resolve(OUT, `${j.name}-${w}.${ext}`);
      await enc(sharp(graded).resize({ width: w })).toFile(file);
      total += statSync(file).size;
    }
  }
  const meta = await sharp(graded).metadata();
  console.log(`${j.name}: ${meta.width}x${meta.height} (aspect ${(meta.width / meta.height).toFixed(3)})`);
}
console.log(`total ${(total / 1024).toFixed(0)} KB`);
