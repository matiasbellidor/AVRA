// Social preview (Open Graph 1200x630) rendered with the real fonts, lockup and scene 1.
// Usage: PLAYWRIGHT_DIR=<node_modules with playwright> node scripts/og.cjs  ->  public/og.png
const path = require("path");
const fs = require("fs");
const req = (m) => require(process.env.PLAYWRIGHT_DIR ? path.join(process.env.PLAYWRIGHT_DIR, m) : m);
const { chromium } = req("playwright");
const root = path.join(__dirname, "..");
const b64 = (p) => fs.readFileSync(path.join(root, p)).toString("base64");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const lockup = fs.readFileSync(path.join(root, "public/brand/avra-lockup-dark.svg"), "utf8").replace("<svg", '<svg height="44"');
  await page.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:Satoshi;font-weight:700;src:url(data:font/woff2;base64,${b64("app/fonts/Satoshi-Bold.woff2")}) format("woff2")}
    @font-face{font-family:Satoshi;font-weight:700;font-style:italic;src:url(data:font/woff2;base64,${b64("app/fonts/Satoshi-BoldItalic.woff2")}) format("woff2")}
    @font-face{font-family:Satoshi;font-weight:500;src:url(data:font/woff2;base64,${b64("app/fonts/Satoshi-Medium.woff2")}) format("woff2")}
    body{margin:0;width:1200px;height:630px;background:#0B0F0D;color:#F8F8F6;font-family:Satoshi;overflow:hidden;position:relative}
    .bg{position:absolute;inset:0;background:url(data:image/webp;base64,${b64("public/world/scene-1.webp")}) 70% 50%/cover;opacity:.55}
    .fade{position:absolute;inset:0;background:linear-gradient(90deg,#0B0F0D 0%,rgba(11,15,13,.9) 45%,rgba(11,15,13,.2) 100%)}
    .c{position:absolute;left:72px;top:64px;bottom:64px;display:flex;flex-direction:column;justify-content:space-between}
    h1{font-size:104px;line-height:.95;letter-spacing:-.035em;margin:0}
    em{color:#00E676}
    p{font-weight:500;font-size:16px;letter-spacing:.2em;text-transform:uppercase;margin:0;color:rgba(248,248,246,.8)}
  </style></head><body><div class="bg"></div><div class="fade"></div>
  <div class="c"><div>${lockup}</div><div><h1>Del clic al<br><em>cliente.</em></h1></div><p>Marketing &amp; Tech para negocios reales</p></div></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, "public/og.png") });
  await browser.close();
  console.log("public/og.png written");
})();
