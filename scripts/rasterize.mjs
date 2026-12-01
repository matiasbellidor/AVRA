// Rasterizes the journey stills to WebP. The SVGs in assets/world stay as the
// editable source; the site serves WebP because complex SVGs cost seconds of
// software raster on phones (measured with Lighthouse mobile: Performance
// 66 -> 80 with the SVGs blocked).
// Run after scripts/scenes.mjs:  node scripts/rasterize.mjs
import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "assets/world");
const out = resolve(root, "public/world");
mkdirSync(out, { recursive: true });

for (const f of readdirSync(src).filter((x) => /^scene-\d(-m)?\.svg$/.test(x))) {
  const mobile = f.endsWith("-m.svg");
  // Desktop frame 1600x1000 -> 2000 px wide; mobile window 600x1000 -> 1080 px wide.
  const width = mobile ? 1080 : 2000;
  const density = (72 * width) / (mobile ? 600 : 1600);
  const file = resolve(out, f.replace(".svg", ".webp"));
  await sharp(resolve(src, f), { density })
    .resize({ width })
    .flatten({ background: "#0B0F0D" }) // areas outside the scene frame blend into the page
    .webp({ quality: 80, effort: 6 })
    .toFile(file);
  console.log(`${f} -> world/${f.replace(".svg", ".webp")} ${(statSync(file).size / 1024).toFixed(0)} KB`);
}
