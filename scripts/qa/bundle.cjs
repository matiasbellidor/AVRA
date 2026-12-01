// Measures per-route JS/CSS weight (raw + gzip) from a running server, plus .next/static totals.
// Usage: node scripts/qa/bundle.cjs <webRoot> <baseUrl>
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const [webRoot, base] = process.argv.slice(2);
const routes = ["/", "/servicios/digital-experience", "/servicios/growth-marketing", "/servicios/vision-intelligence", "/planes", "/contacto", "/privacidad"];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

const kb = (n) => (n / 1024).toFixed(1);

(async () => {
  const staticDir = path.join(webRoot, ".next", "static");
  const files = walk(staticDir);
  const sum = (ext) => files.filter((f) => f.endsWith(ext)).reduce((a, f) => a + fs.statSync(f).size, 0);
  console.log(`.next/static totals: JS ${kb(sum(".js"))} KB, CSS ${kb(sum(".css"))} KB, fonts ${kb(sum(".woff2"))} KB`);

  const cache = new Map();
  async function size(url) {
    if (cache.has(url)) return cache.get(url);
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    const r = { raw: buf.length, gz: zlib.gzipSync(buf, { level: 9 }).length };
    cache.set(url, r);
    return r;
  }

  console.log("route | HTML gz | JS files | JS raw | JS gz | CSS raw | CSS gz");
  for (const r of routes) {
    const html = await (await fetch(base + r)).text();
    const htmlGz = zlib.gzipSync(Buffer.from(html)).length;
    // nomodule scripts (legacy polyfills) never run in modern browsers, so they are excluded.
    const js = [...new Set([...html.matchAll(/<script([^>]+)src="([^"]+)"([^>]*)>/g)].filter((m) => !/nomodule/i.test(m[1] + m[3])).map((m) => m[2]))];
    const css = [...new Set([...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]))];
    let jr = 0, jg = 0, cr = 0, cg = 0;
    for (const s of js) { const z = await size(new URL(s, base).href); jr += z.raw; jg += z.gz; }
    for (const s of css) { const z = await size(new URL(s, base).href); cr += z.raw; cg += z.gz; }
    console.log(`${r} | ${kb(htmlGz)} | ${js.length} | ${kb(jr)} | ${kb(jg)} | ${kb(cr)} | ${kb(cg)}`);
  }
})();
