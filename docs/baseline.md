# Phase 0 baseline (2026-12-01)

Snapshot of the site before the redesign, on branch `redesign/avra` at commit `3557eca`. Phase 4 repeats the same measurements with the same scripts so the before/after table compares like with like.

## Stack

| Item | Value |
|---|---|
| Framework | Next.js 16.4.6, App Router, Turbopack, `cacheComponents` and `partialPrefetching` on |
| UI runtime | React 19.3.0 |
| Styling | Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`), tokens in `app/globals.css` (`@theme inline`) |
| Language | TypeScript 5.9.3 |
| Motion | `motion` 14.14 (only in `components/Header.tsx`), CSS for everything else |
| Package manager | npm 11.11 (`package-lock.json`), Node 24.14.1 |
| Hosting | none yet (no `vercel.json`, `wrangler.*` or `netlify.toml`) |
| shadcn | not set up: no `components.json`, no `components/ui/` |
| Components path | `components/` (sections in `components/home/`, brand in `components/brand/`) |
| Fonts | Satoshi 400/500/700/700 italic (Fontshare, self-hosted), IBM Plex Mono 400/500 (`@fontsource`) |
| Routes | `/`, `/servicios/{digital-experience,growth-marketing,vision-intelligence}`, `/planes`, `/contacto`, `/privacidad`, 404, `sitemap.xml`, `robots.txt`, icons. All static. |
| Server code | one server action (`app/contacto/actions.ts`) that posts leads to `FORM_WEBHOOK_URL` |
| `npm audit` | 0 vulnerabilities (prod and dev) |

## Build

`npm run build`: 18 s wall time, compile 2.4 s, 13 static pages, no warnings.

## Bundle (production server, `scripts/qa/bundle.cjs`)

`.next/static`: JS 728 KB raw, CSS 46 KB, fonts 136 KB. Per route, scripts that actually run (the `nomodule` polyfill chunk, 39 KB gzip, is excluded because modern browsers skip it):

| Route | HTML gzip KB | JS files | JS raw KB | JS gzip KB | CSS gzip KB |
|---|---|---|---|---|---|
| `/` | 43.9 | 8 | 596.1 | 188.3 | 10.3 |
| `/servicios/*` | 20.9–36.1 | 7 | 579.6 | 181.9 | 10.3 |
| `/planes` | 32.6 | 7 | 579.6 | 181.9 | 10.3 |
| `/contacto` | 15.8 | 8 | 589.4 | 185.4 | 10.3 |
| `/privacidad` | 21.4 | 7 | 579.6 | 181.9 | 10.3 |

Largest chunks: React DOM 71.5 KB gzip, Next client runtime 46.4 KB, the header with Motion and the live clock 41.5 KB, form/action code about 16 KB, analytics listener 9.6 KB.

## Lighthouse, mobile (`scripts/qa/lh.sh`)

Lighthouse (latest via npx), headless Chromium 1248 from Playwright, mobile form factor, simulated throttling. This PC scores a `benchmarkIndex` of 780–1010, which Lighthouse's throttling guide classes as a high-end phone, so the default 4× CPU slowdown overstates main-thread cost. Both runs are recorded; the 2× run is the calibration the guide recommends for this class of machine. The final word is PageSpeed Insights on the deployed site.

### Default (4× CPU)

| Route | Perf | A11y | BP | SEO | FCP s | LCP s | TBT ms | CLS | SI s | Page KB |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` run 1 | 75 | 100 | 100 | 100 | 1.07 | 1.07 | 1096 | 0 | 3.84 | 664 |
| `/` run 2 | 74 | 100 | 100 | 100 | 1.07 | 1.07 | 1273 | 0 | 3.84 | 664 |
| `/` run 3 | 69 | 100 | 100 | 100 | 1.07 | 1.07 | 3055 | 0 | 3.70 | 664 |
| `/servicios/digital-experience` | 62 | 100 | 100 | 100 | 0.92 | 3.89 | 1476 | 0 | 2.64 | 414 |
| `/servicios/growth-marketing` | 81 | 100 | 100 | 100 | 0.96 | 0.96 | 798 | 0 | 2.30 | 419 |
| `/servicios/vision-intelligence` | 70 | 100 | 100 | 100 | 1.08 | 1.08 | 3029 | 0.005 | 2.94 | 421 |
| `/planes` | 77 | 98 | 100 | 100 | 0.91 | 0.91 | 1062 | 0 | 2.72 | 385 |
| `/contacto` | 84 | 100 | 100 | 100 | 0.91 | 0.91 | 632 | 0 | 2.45 | 376 |
| `/privacidad` | 82 | 100 | 100 | 100 | 0.92 | 0.92 | 737 | 0 | 2.47 | 378 |

### Calibrated (2× CPU)

Same script with `--throttling.cpuSlowdownMultiplier=2`.

| Route | Perf | A11y | BP | SEO | FCP s | LCP s | TBT ms | CLS | SI s | Page KB |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` run 1 | 86 | 100 | 100 | 100 | 1.06 | 1.06 | 515 | 0 | 3.74 | 664 |
| `/` run 2 | 76 | 100 | 100 | 100 | 1.06 | 4.29 | 371 | 0 | 3.54 | 664 |
| `/` run 3 | 92 | 100 | 100 | 100 | 1.06 | 1.06 | 313 | 0 | 3.61 | 664 |
| `/servicios/digital-experience` | 78 | 100 | 100 | 100 | 0.91 | 3.62 | 469 | 0 | 2.80 | 414 |
| `/servicios/growth-marketing` | 98 | 100 | 100 | 100 | 0.91 | 0.91 | 137 | 0 | 3.00 | 419 |
| `/servicios/vision-intelligence` | 83 | 100 | 100 | 100 | 0.91 | 0.91 | 669 | 0 | 2.58 | 421 |
| `/planes` | 80 | 98 | 100 | 100 | 0.91 | 3.68 | 377 | 0.024 | 2.48 | 385 |
| `/contacto` | 99 | 100 | 100 | 100 | 0.91 | 0.91 | 129 | 0 | 2.47 | 376 |
| `/privacidad` | 90 | 100 | 100 | 100 | 0.91 | 0.91 | 405 | 0 | 2.51 | 378 |

At 2×, LCP swings between about 0.9 s and 3.6–4.3 s on the same page from run to run (home runs 1–3). The project notes already record that Lighthouse's LCP collector is unreliable on this PC; Phase 4 cross-checks LCP with a PerformanceObserver script before trusting a single run.

## What the numbers say

- **TBT is the whole problem.** FCP, LCP and CLS are already in the green on every route. Performance is lost on Total Blocking Time.
- **The floor is the JavaScript runtime, not the scroll world.** `/privacidad` has 191 DOM elements and still blocks for about 740 ms: the React DOM chunk alone accounts for about 810 ms of script time under 4× throttling. Cutting client JS (Motion in the header, the live clock, the form code on pages without a form, the analytics listener) is the main lever.
- **Large inline SVG adds on top.** The home has 1,312 DOM elements and `/servicios/vision-intelligence` 600, mostly the simulated heat-map dots. Both show 2.7–3 s of unattributable main-thread work.
- **Accessibility 98 on `/planes`:** the plan names are `h3` with no `h2` before them inside the plan table (`heading-order`).
- **Touch targets:** the previous QA checked a 24 px minimum (WCAG 2.2 AA). The redesign brief asks for 44 px.

## Argentina time (to remove in Phase 2)

- `components/Header.tsx`: `LocalClock` (`Intl.DateTimeFormat`, `setInterval` every 15 s, the "Argentina HH:MM ART" block), rendered at line 201.
- `content/site.ts`: `SITE.timeZone` (`America/Argentina/Buenos_Aires`), only used by the clock.
- Unrelated matches that stay: "horario(s)/hora" in service copy, the simulated dashboard's "OCUPACIÓN POR HORA" chart, and "Gran Buenos Aires" in the city list.

## Tooling found

- `claude mcp list`: `21st` shows as connected at user scope, but its tools are not loaded in this session, so Phases 1 and 3 run without it.
- `frontend-design` skill: not installed. Installed from the pinned commit `6a053c2` after both SHA-256 hashes matched; it is design guidance only (no commands, downloads or permission requests). Path: `.claude/skills/frontend-design/`.
- Syntra hero spec: `../docs/syntra-hero-spec.txt` (outside the repo), 2,855 lines. A site exists, so it is only a hero candidate.
