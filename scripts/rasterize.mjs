// Rasterizes the journey stills to WebP. The SVGs in assets/world stay as the
// editable source; the site serves WebP because complex SVGs cost seconds of
// software raster on phones (measured with Lighthouse mobile: Performance
// 66 -> 80 with the SVGs blocked).
//   scene-N(-m).webp        composite, flattened on Deep Black: hero poster + no-JS list
//   scene-N-base(-m).webp   engine layer, transparent (the vignette is CSS)
//   scene-N-float(-m).webp  engine layer, transparent (2.5D: moves faster than the base)
// Run after scripts/scenes.mjs:  node scripts/rasterize.mjs
import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "assets/world");
const out = resolve(root, "public/world");
mkdirSync(out, { recursive: true });

let total = 0;
for (const f of readdirSync(src).filter((x) => /^scene-\d(-base|-float)?(-m)?\.svg$/.test(x))) {
  const mobile = f.endsWith("-m.svg");
  const isLayer = /-(base|float)/.test(f);
  // Desktop frame 1600x1000 -> 2000 px wide; mobile window 600x1000 -> 1080 px wide.
  const width = mobile ? 1080 : 2000;
  const density = (72 * width) / (mobile ? 600 : 1600);
  const file = resolve(out, f.replace(".svg", ".webp"));
  let img = sharp(resolve(src, f), { density }).resize({ width });
  img = isLayer
    ? img.webp({ quality: 76, alphaQuality: 70, effort: 6 })
    : img.flatten({ background: "#0B0F0D" }).webp({ quality: 80, effort: 6 }); // areas outside the scene frame blend into the page
  await img.toFile(file);
  const kb = statSync(file).size / 1024;
  total += kb;
  console.log(`${f} -> world/${f.replace(".svg", ".webp")} ${kb.toFixed(0)} KB`);
}
console.log(`total ${total.toFixed(0)} KB`);
