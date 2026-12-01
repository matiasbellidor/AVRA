#!/usr/bin/env bash
# Mobile Lighthouse on every route, printed as one summary table. Home runs 3 times to show run-to-run variance.
# Usage: CHROME_PATH=<chrome> lh.sh <baseUrl> <outDir> [extra lighthouse flags]
set -u
BASE="$1"; OUT="$2"; EXTRA="${3:-}"
: "${CHROME_PATH:?Set CHROME_PATH to a Chromium binary, e.g. the one Playwright installs}"
mkdir -p "$OUT"
run() { # name path
  timeout 400 npx --yes lighthouse@latest "$BASE$2" --quiet --chrome-flags="--headless=new" \
    --form-factor=mobile $EXTRA --output=json --output-path="$OUT/$1.json" >/dev/null 2>&1 || echo "FAILED $1"
}
run home-1 /
run home-2 /
run home-3 /
run digital-experience /servicios/digital-experience
run growth-marketing /servicios/growth-marketing
run vision-intelligence /servicios/vision-intelligence
run planes /planes
run contacto /contacto
run privacidad /privacidad
node -e '
const fs=require("fs"),p=require("path"),dir=process.argv[1];
const rows=fs.readdirSync(dir).filter(f=>f.endsWith(".json")).map(f=>{const r=JSON.parse(fs.readFileSync(p.join(dir,f)));const c=r.categories,a=r.audits;
return {name:f.replace(".json",""),perf:Math.round(c.performance.score*100),a11y:Math.round(c.accessibility.score*100),bp:Math.round(c["best-practices"].score*100),seo:Math.round(c.seo.score*100),
fcp:a["first-contentful-paint"].numericValue,lcp:a["largest-contentful-paint"].numericValue,tbt:a["total-blocking-time"].numericValue,cls:a["cumulative-layout-shift"].numericValue,si:a["speed-index"].numericValue,
bytes:a["total-byte-weight"].numericValue,bench:r.environment.benchmarkIndex}});
console.log("name | perf | a11y | bp | seo | FCP s | LCP s | TBT ms | CLS | SI s | KB | bench");
for(const x of rows)console.log([x.name,x.perf,x.a11y,x.bp,x.seo,(x.fcp/1e3).toFixed(2),(x.lcp/1e3).toFixed(2),Math.round(x.tbt),x.cls.toFixed(3),(x.si/1e3).toFixed(2),Math.round(x.bytes/1024),Math.round(x.bench)].join(" | "));
' "$OUT"
