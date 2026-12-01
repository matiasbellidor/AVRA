# Journey scenes (scroll-world)

The Home journey has five scenes, architecture B (diorama: the camera dives into
each scene and hops to the next): **Pantalla → Calle → Local → Lectura → Crecimiento**.

## Current state (2026-12-01)

- The site ships **AVRA's own vector dioramas** (`scripts/scenes.mjs` → `assets/world/*.svg`,
  rasterized to `public/world/*.webp` by `scripts/rasterize.mjs`). This is the zero-cost
  mode of the master prompt (Stage A, SVG/CSS 2.5D): each scene is a transparent base
  layer plus a float layer (phone, Maps pin, pendant lamps, isotype curve) that scales
  faster, and the seams are zoom-throughs defined in `content/world.views.json`
  (`dive`, `rise`, `fold`). Review sheets: `docs/screenshots/recorrido/`.
- The AI clips described below are **not generated**: they need `[PRESUPUESTO_ASSETS]`
  approved, the Monid CLI with an API key and balance, the Higgsfield CLI logged in
  (OAuth, done by AVRA) and ffmpeg.
- Scene 4's detection frames, IDs and heatmap are an inline SVG layer
  (`lib/vision-overlay.ts`), never baked into a still or a clip.

## Intake (filled)

| Field | Value |
|---|---|
| SUBJECT | AVRA, marketing & tech studio for real businesses: "Del clic al cliente." |
| PALETTE | Deep Black `#0B0F0D` (background), Mint `#00E676` (accent), Cream `#F8F8F6`, Mint Deep `#007A3D` |
| TONE | precise, warm, grounded |
| CAMERA | fly-through (architecture B) |
| MOBILE | only with `[PRESUPUESTO_ASSETS]` approved (native 9:16 chain doubles the video cost) |
| VIDEO_TIER | Monid `seedance-2.0`: previz at 480p first, final at 1080p |

## Style preamble (verbatim in every still)

```
Soft matte clay diorama, isometric, tilt-shift miniature, warm interior light, deep
black-green background #0B0F0D, small mint #00E676 accents, no text, no facial detail.
Isometric low-poly 3D diorama floating as a small rounded island on a plain solid
#0B0F0D background with a soft contact shadow beneath it. Cohesive color palette of
deep black-green #0B0F0D, mint #00E676, cream #F8F8F6, muted green-grey. Highly
detailed, centered composition, absolutely no text, no letters, no numbers, no logos,
no faces.
```

## Scene still prompts (`[STYLE PREAMBLE]` + Subject)

1. **Pantalla.** Subject: a large smartphone standing on a small neighbourhood island,
   its screen showing a café website (awning photo, a mint "book" button, a small map
   with a pin); two tiny shops beside it and a dotted mint path leaving the phone
   toward one shop door.
2. **Calle.** Subject: a street island with three shopfronts in a row: a café with a
   mint-and-cream striped awning, a hair salon with a barber pole, a glass office
   building; a few faceless pedestrians on the sidewalks, trees, a mint map pin
   floating above the café door, a dotted mint route crossing the street to it.
3. **Local.** Subject: cutaway interior of the same café: counter with a coffee
   machine and a short queue, round tables with seated faceless customers, pendant
   lamps casting warm pools of light, shelves, plants, an entrance mat.
4. **Lectura.** Subject: the same café floor seen straight from above, like a clean
   architectural plan: tables, counter, entrance gap, people as simple round tokens,
   one small camera in a corner. (Frames, IDs and heatmap are added in HTML/SVG.)
5. **Crecimiento.** Subject: the café exterior at its busiest: a queue on the
   sidewalk, outdoor table, warm light from inside, and a thin mint line rising from
   the bottom left to the top right of the scene like a growth curve.

## Dive and connector prompts

Follow the skill (`skills/scroll-world/SKILL.md`, Steps 4–5): dives start from each
still and push the camera into the focal subject (phone button, café door, counter
queue, plan centre, queue); connectors are generated **from the real last frame of
dive N and the real first frame of dive N+1** so the seams are frame-identical.

## Budget (Monid, per the skill's measured prices)

- Previz 480p: 5 dives × USD 0.28 + 4 connectors × USD 0.35 = **USD 2.80**.
- Final 1080p desktop: 5 × USD 2.99 + 4 × USD 1.87 = **USD 22.43**; with ~15 % re-rolls ≈ **USD 26**.
- Stills: Higgsfield credits (not priced by its CLI).
- Native 9:16 mobile chain: roughly doubles the video cost.
Recompute against the real balance before generating.

## Wiring the clips

Encode per `pipeline.md` (`crf 20`, `-g 8`, `+faststart`, no audio), put them in
`public/world/vid/`, then in `content/world.config.ts` add `clip` (and `clipMobile`
if approved) to each section and fill `WORLD_CONNECTORS`. `ScrollWorld` switches from
stills mode to video automatically when clips exist (Save-Data and reduced motion keep
stills). Then run the seam QA from the skill (Step 8).
