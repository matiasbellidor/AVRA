// Responsive audit + delivery screenshots.
// For every page and width: horizontal overflow, elements wider than the viewport
// (ignoring clipped/hidden containers), and tap targets under 24 px. Saves the
// first viewport of every page at the four delivery sizes in docs/screenshots.
// Usage: BASE_URL=http://localhost:3101 PLAYWRIGHT_DIR=<node_modules> node scripts/qa/responsive.cjs
const path = require("path");
const fs = require("fs");
const req = (m) => require(process.env.PLAYWRIGHT_DIR ? path.join(process.env.PLAYWRIGHT_DIR, m) : m);
const { chromium } = req("playwright");
const BASE = process.env.BASE_URL || "http://localhost:3100";
const PAGES = ["/", "/planes", "/contacto", "/servicios-personales", "/privacidad", "/servicios/digital-experience", "/servicios/growth-marketing", "/servicios/vision-intelligence"];
const WIDTHS = [320, 360, 390, 768, 1024, 1280, 1440];
const DELIVERY = [[1440, 900], [1024, 768], [390, 844], [360, 800]];
const OUT = path.join(__dirname, "../../docs/screenshots");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, isMobile: w < 768, hasTouch: w < 1024 });
    await ctx.addInitScript(() => sessionStorage.setItem("avra-intro", "1"));
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(BASE + p, { waitUntil: "networkidle" });
      // walk down so every reveal and the journey are laid out
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 700) await page.evaluate((yy) => scrollTo(0, yy), y);
      await page.waitForTimeout(500);
      const r = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (el) => {
          for (let a = el.parentElement; a; a = a.parentElement) {
            const s = getComputedStyle(a);
            if ((s.overflowX !== "visible" && s.overflowX !== "clip") || s.overflow === "hidden" || s.clip !== "auto") return true;
            if (s.overflowX === "clip" && a !== document.documentElement && a !== document.body) return true;
          }
          return false;
        };
        const wide = [...document.querySelectorAll("body *")].filter((el) => {
          const b = el.getBoundingClientRect();
          return b.width > 0 && (b.right > vw + 1 || b.left < -1) && !clipped(el) && getComputedStyle(el).visibility !== "hidden";
        }).slice(0, 4).map((el) => el.tagName.toLowerCase() + "." + String(el.className).slice(0, 50));
        const small = [...document.querySelectorAll("a[href], button, summary, input, select, textarea")].filter((el) => {
          const b = el.getBoundingClientRect();
          if (b.width === 0 || getComputedStyle(el).visibility === "hidden" || el.closest("[aria-hidden='true']")) return false;
          if (el.matches("input[type=radio].sr-only-soft, input[name=sitio_web]")) return false;
          const inline = el.tagName === "A" && getComputedStyle(el).display === "inline"; // links inside running text
          return !inline && (b.width < 24 || b.height < 24);
        }).slice(0, 4).map((el) => `${el.tagName.toLowerCase()}:${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 20)}`);
        // Controls cut by the screen edge count even when a parent clips them (a clipped CTA is still cut for the person).
        const cut = [...document.querySelectorAll("a[href], button")].filter((el) => {
          const b = el.getBoundingClientRect();
          if (b.width === 0 || el.closest("[aria-hidden='true'], [data-carousel], .marquee, .sw-root")) return false;
          return b.right > vw + 1 || b.left < -1;
        }).slice(0, 4).map((el) => `${el.tagName.toLowerCase()}:${(el.textContent || "").trim().slice(0, 24)}`);
        return { overflow: document.documentElement.scrollWidth - vw, wide, small, cut };
      });
      if (r.cut.length) r.wide.push(...r.cut.map((c) => "cut " + c));
      const bad = r.overflow > 0 || r.wide.length || r.small.length;
      if (bad) problems++;
      console.log(`${bad ? "FAIL" : "ok  "} ${String(w).padStart(4)} ${p.padEnd(32)} overflow=${r.overflow} ${r.wide.length ? "wide=" + r.wide.join(",") : ""} ${r.small.length ? "small=" + r.small.join(",") : ""}`);
    }
    await ctx.close();
  }
  // Delivery screenshots (first viewport of each page, plus the journey on Home).
  for (const [w, hgt] of DELIVERY) {
    const ctx = await browser.newContext({ viewport: { width: w, height: hgt }, isMobile: w < 768, hasTouch: w < 1024 });
    await ctx.addInitScript(() => sessionStorage.setItem("avra-intro", "1"));
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(BASE + p, { waitUntil: "networkidle" });
      await page.waitForTimeout(600);
      const name = (p === "/" ? "home" : p.slice(1).replace(/\//g, "-")) + `-${w}x${hgt}.png`;
      await page.screenshot({ path: path.join(OUT, name), timeout: 40000 });
      if (p === "/") {
        // The growth story (stage and card), the pillars one row at a time (on touch screens each
        // image plays once in view) and the price cards.
        for (const sel of ["#historia .st-wrap", "#servicio-webs", "#servicio-redes", "#servicio-tablero", "#servicio-vision", "#inversion .pc-wrap"]) {
          await page.evaluate((s) => {
            const el = document.querySelector(s);
            const r = el.getBoundingClientRect();
            scrollTo({ top: Math.round(r.top + scrollY - 90), behavior: "instant" });
          }, sel);
          await page.waitForTimeout(700);
          await page.screenshot({ path: path.join(OUT, `home-${sel.replace(/[^a-z]+/gi, "-")}-${w}x${hgt}.png`), timeout: 40000 });
        }
      }
    }
    await ctx.close();
  }
  await browser.close();
  console.log(problems ? `\n${problems} page/width combinations with problems` : "\nno responsive problems");
  process.exit(problems ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
