# AVRA website

Marketing site for **AVRA**, a marketing & technology studio for real businesses
("Del clic al cliente."). Spanish (Argentina, voseo) copy; code and docs in English.

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 ·
Motion for React (header only) · scroll-world engine (vendored, patched).

## Setup

```bash
npm install
cp .env.example .env.local   # optional in development
npm run dev                  # http://localhost:3100
npm run build && npm start   # production on http://localhost:3100
```

Port 3100 on purpose (3000 is often taken by other local projects).

### Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and Open Graph |
| `FORM_WEBHOOK_URL` | Contact form destination (`[DESTINO_FORM]`). Leads are POSTed as JSON |
| `FORM_WEBHOOK_SECRET` | Optional `Authorization: Bearer` token for that webhook |

Without `FORM_WEBHOOK_URL`, development appends leads to `.data/leads.ndjson`
(git-ignored) and production answers with an error that offers WhatsApp: the
form never pretends a message was sent.

## Structure

```
app/                    routes: /, /servicios/{digital-experience,growth-marketing,vision-intelligence},
                        /planes, /contacto (+ server action), /privacidad, sitemap, robots, icons
components/             Header, Footer, Hero, ScrollWorld, ServiceCard, PlanTable, VisionOverlay,
                        Process, ContactForm, Faq, Reveal, SceneFigure, brand/Logo …
content/                all copy (Spanish), prices, FAQ, journey config, placeholders.ts
lib/                    scroll-world engine (MIT, patched), lead validation, analytics, overlay
assets/world/           editable SVG sources of the five journey scenes
public/                 brand SVGs, journey WebP stills, WhatsApp logo, og.png
scripts/                brand.mjs, scenes.mjs, rasterize.mjs, og.cjs, qa/*.cjs
docs/                   scenes (AI prompts and budget), screenshots, lighthouse, accessibility
```

## Content and placeholders

- Every text lives in `content/`. Prices: `content/plans.ts` (USD, "desde",
  Argentine number format via `lib/format.ts`).
- Data AVRA still has to provide is listed in `content/placeholders.ts` and shown
  on the site as visible dashed chips (`[SLA_RESPUESTA]`, `[EMAIL_CONTACTO]` …).
  Change a `value` there and it updates everywhere. Nothing was invented.

## Brand assets

`npm run brand` rebuilds `public/brand/*` (lockups, isotype, wordmark, app icon in
light/dark) and `app/icon.svg` from the traced lockup `assets/brand/avra-lockup-source.svg`.
On Cream the isotype leg is Mint Deep `#007A3D`; on Deep Black it is Mint `#00E676`.

## Journey scenes

```bash
npm run scenes            # assets/world/*.svg + content/world.views.json (geometry, seams)
node scripts/rasterize.mjs # public/world/*.webp (what the site serves)
```

Zero-cost mode (master prompt §7, Stage A): every scene is drawn in code and
published in three files: `scene-N` (flattened composite: hero poster and the
no-JS list), `scene-N-base` and `scene-N-float` (transparent layers the engine
moves at different speeds for 2.5D depth). The seams between scenes are
scroll-bound zoom-throughs made of transform + opacity only: into the phone
screen, through the café door, the room floor flattening into the plan, and the
plan folding back onto the café roof. No video, no paid service.

The engine (`lib/scroll-world/scrub-engine.js`) comes from
[oso95/scroll-world](https://github.com/oso95/scroll-world) with patches marked
`AVRA:` (sticky pin instead of fixed layers, scroll measured from the section,
`destroy()`, stills-mode dive toward a focal point, inline overlay for scene 4,
scene-change callback, aria-hidden copy, 2.5D layers and zoom-through seams).
With reduced motion there are no transforms, only crossfades between stills.
To switch to AI video clips, follow `docs/scenes/README.md` and add `clip` /
connectors in `content/world.config.ts`; the engine then plays the clips instead.

## Analytics

`lib/analytics.ts` pushes `cta_click`, `form_submit`, `whatsapp_click` and
`scene_view_N` to `window.dataLayer`. No provider is loaded (`[ANALYTICS]`) and no
cookies are set; add a consent banner before loading any tool that sets cookies.

## QA

```bash
# Playwright is not a dependency of this repo; point PLAYWRIGHT_DIR at any node_modules that has it.
BASE_URL=http://localhost:3100 PLAYWRIGHT_DIR=... node scripts/qa/interactions.cjs   # click-through + axe
BASE_URL=http://localhost:3100 PLAYWRIGHT_DIR=... node scripts/qa/responsive.cjs     # 320–1440 px + screenshots
# against `npm start` without FORM_WEBHOOK_URL add NO_DESTINATION=1
```

Last run (2026-12-01, after Stage A): 60/60 interactions, 0 axe WCAG 2.1 AA
violations on 7 pages, no overflow or small tap targets at 320/360/390/768/1024/1280/1440 px.
Lighthouse mobile on the home (production build, local, 3 runs): Performance
76–81 with the default 4× CPU and 88–95 with the 2× calibration of `docs/baseline.md`;
Accessibility, Best Practices and SEO 100; CLS 0. See `docs/accesibilidad.md`.

## Deploy

`[HOSTING]` is still open; see the recommendation in the project notes. Any Node
host that runs `next start` works; the site is fully static except the contact
server action.
