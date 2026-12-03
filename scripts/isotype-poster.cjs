// Poster of the footer's 3D isotype (shown before the canvas is live, without WebGL or on Save-Data):
// renders components/Isotype3D in its starting pose and saves the canvas with its transparency.
// Usage: BASE_URL=http://localhost:3101 PLAYWRIGHT_DIR=<node_modules with playwright> node scripts/isotype-poster.cjs
const path = require("path");
const req = (m) => require(process.env.PLAYWRIGHT_DIR ? path.join(process.env.PLAYWRIGHT_DIR, m) : m);
const { chromium } = req("playwright");
const sharp = require("sharp");
const BASE = process.env.BASE_URL || "http://localhost:3100";
const OUT = path.join(__dirname, "../public/brand/isotype-3d.webp");

(async () => {
  const browser = await chromium.launch();
  // reduced motion: no idle spin, so the canvas stays in the starting pose
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await ctx.addInitScript(() => sessionStorage.setItem("avra-intro", "1"));
  const page = await ctx.newPage();
  await page.goto(BASE + "/?debug-iso", { waitUntil: "networkidle" });
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => document.querySelector(".iso3d")?.dataset.state === "live", null, { timeout: 60000 });
  const url = await page.evaluate(() => window.__isoPng());
  const png = Buffer.from(url.split(",")[1], "base64");
  await sharp(png).resize(720, 720).webp({ quality: 86, alphaQuality: 90 }).toFile(OUT);
  const m = await sharp(OUT).metadata();
  console.log(`public/brand/isotype-3d.webp ${m.width}x${m.height} alpha=${m.hasAlpha}`);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
