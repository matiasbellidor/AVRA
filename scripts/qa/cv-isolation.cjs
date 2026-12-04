// Computer Vision isolation: the overlay canvas and HUD must be hidden everywhere except inside the CV beat
// of the journey (p 0.6 to 0.82), and nothing CV-related may exist in the page outside the journey / CV pillar.
// Usage: BASE_URL=http://localhost:3100 PLAYWRIGHT_DIR=<node_modules> node scripts/qa/cv-isolation.cjs
const path = require("path");
const req = (m) => require(process.env.PLAYWRIGHT_DIR ? path.join(process.env.PLAYWRIGHT_DIR, m) : m);
const { chromium } = req("playwright");
const BASE = process.env.BASE_URL || "http://localhost:3100";
let fail = 0;
const ok = (n, c, d = "") => { if (!c) fail++; console.log(`${c ? "PASS" : "FAIL"} ${n}${d ? "  [" + d + "]" : ""}`); };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => sessionStorage.setItem("avra-intro", "1"));
  const page = await ctx.newPage();
  await page.goto(BASE + "/?debug-journey", { waitUntil: "networkidle" });
  await page.evaluate(() => document.getElementById("recorrido").scrollIntoView({ behavior: "instant" }));
  await page.waitForFunction(() => window.__journey, null, { timeout: 25000 }).catch(() => {});
  const has = await page.evaluate(() => !!window.__journey);
  ok("Journey debug hook available (3D running)", has);
  if (has) {
    const state = async (p) => {
      await page.evaluate((v) => window.__journey.set(v), p);
      await page.waitForTimeout(350);
      return page.evaluate(() => {
        const cv = document.querySelector(".journey__cv"), hud = document.querySelector(".journey__hud");
        const c = cv.getContext("2d"); const d = c.getImageData(0, 0, cv.width, cv.height).data;
        let px = 0; for (let i = 3; i < d.length; i += 4 * 97) if (d[i] > 0) px++;
        return { cv: getComputedStyle(cv).visibility, hud: getComputedStyle(hud).visibility, px };
      });
    };
    for (const p of [0.05, 0.2, 0.3, 0.45, 0.55, 0.9, 0.98]) {
      const s = await state(p);
      ok(`p=${p}: no CV overlay, no HUD, canvas empty`, s.cv === "hidden" && s.hud === "hidden" && s.px === 0, JSON.stringify(s));
    }
    const on = await state(0.7);
    ok("p=0.7: overlay and HUD present, with drawn pixels", on.cv === "visible" && on.hud === "visible" && on.px > 0, JSON.stringify(on));
    const back = await state(0.3);
    ok("Back to p=0.3: overlay gone again", back.cv === "hidden" && back.px === 0, JSON.stringify(back));
  }
  const outside = await page.evaluate(() => [...document.querySelectorAll(".journey__cv, .journey__hud")].filter((el) => !el.closest(".journey")).length);
  ok("No CV canvas or HUD outside the journey container", outside === 0);
  const footer = await page.evaluate(() => { const f = document.querySelector(".site-footer"); return f ? f.querySelectorAll("canvas:not(.iso3d__canvas)").length : -1; });
  ok("Footer isotype container has no extra canvases (no CV layer)", footer === 0, String(footer));
  await b.close();
  console.log(fail ? `\n${fail} failed` : "\nall passed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
