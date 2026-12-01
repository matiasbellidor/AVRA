# Gestelt (gestelt.dev) teardown: design and conversion reference for AVRA

Method note (read first): fetched 2026-12-01. I downloaded the live HTML, the single CSS file, the main JS bundle and every lazy-loaded JS chunk directly from the site, then read the minified source. That means timings, thresholds and library versions below come from code, not from guesses. I did **not** render the page in a real browser or run Lighthouse, so the following could not be checked by eye: how the visuals look, how readable the hero text is over the imagery, and the real LCP/CLS/TBT numbers. Hashed filenames (e.g. `PwGWycRb`) will change on the next deploy. No fetched content contained instructions aimed at me. The HTML comments are ordinary developer notes, such as one saying main.js runs the whole boot sequence. No prompt-injection attempts were seen.

Primary sources used throughout:
- HTML: [gestelt.dev](https://gestelt.dev/)
- Main JS bundle: [Base…PwGWycRb.js](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- CSS: [Base.BJCJWR7p.css](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- 3D chunk: [ascii-logo.BtNj8VW4.js](https://gestelt.dev/_app/ascii-logo.BtNj8VW4.js)

Studio context (from the page itself): the title tag reads "Gestelt | Diseño y desarrollo web" and the hero label says "Agencia de páginas web". Contact is a WhatsApp number with the +57 (Colombia) prefix, Instagram @gestelt_, and a proton.me address. No team, address, portfolio, clients, testimonials, prices or form appear anywhere on the page — [gestelt.dev](https://gestelt.dev/). I did not look up off-site info; the page was enough.

---

## What is the exact section order and what job does each section do?

### Takeaway
It is a one-page site in eight stages: sound gate, loader, hero, decorative marquee, 5 numbered services, a 4-step pinned process reel, a closing CTA and a footer that holds the 3D toy. There is no proof section at all (no work, clients, prices or testimonials). The whole page sells on craft-as-proof: the site is the portfolio.

### Cited Findings
- **Order in the DOM**:
  1. Entry gate (`role="dialog"`).
  2. Loader overlay.
  3. Fixed header: logo, nav pill with 4 anchors (Inicio / Servicios / Proceso / Contacto), CTA pill, music toggle and a mobile menu button.
  4. `#inicio` hero.
  5. Two-band marquee (`aria-hidden`).
  6. `#servicios`: an `<ol>` of 5 services, then a monogram "finale".
  7. `#proceso`: 4 panels plus a side rail.
  8. `#contacto` closing, then the footer and a floating WhatsApp/Instagram pair.
  — [gestelt.dev](https://gestelt.dev/)
- **Hero job (positioning)**:
  - Eyebrow: "Gestelt · Agencia de páginas web".
  - H1: "La atención es breve. La impresión no tiene por qué serlo."
  - Lead: custom sites "para marcas que quieren ser recordadas", with the last phrase in italic light blue.
  - A row of disciplines: Estrategia ✦ Diseño ✦ Desarrollo "en un solo equipo".
  - The meta description reuses the H1.
  — [gestelt.dev](https://gestelt.dev/)
- **Services job (what you buy)**: five items numbered 01–05: Sitios Web Corporativos, Landing Pages, UI / UX Design, SEO & Performance, Mantenimiento & Soporte. Each has one image and a 2–3 sentence plain-language description. No prices or deliverables are listed — [gestelt.dev](https://gestelt.dev/)
- **Process job (de-risking)**: the title is "De tu idea al *lanzamiento*". Four steps: I Descubrimiento, II Estrategia & Diseño, III Desarrollo, IV Lanzamiento. Each panel shows a "Proceso 0X / 04" label and a "Ver detalle" button — [gestelt.dev](https://gestelt.dev/)
- **Closing job (contact)**: the H2 is just the brand word "Gestelt", scaled to fill the width (font size computed to about 92% of the container, capped at 260px). Under it sit a one-line lead ("Cuéntanos tu visión — la convertimos en realidad.") and two buttons, WhatsApp and Instagram — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Footer job (play + navigation)**: a draggable 3D ASCII isotype with a hint ("Arrastra para girar" on mouse, "Desliza para girar" on touch), an about line, the services list and contact links — [gestelt.dev](https://gestelt.dev/)
- **Base palette** (CSS custom properties): `--c-black #050505` (base; also `theme-color`), `--c-navy #0a1a2f`, `--c-accent #163d70`, `--c-white #f5f5f5`, `--c-gray #a0a0a0`, `--c-glow #4d9cf0` (focus ring, stars, separators), `--c-sweep #9cc8ff` (italic emphasis, the light sweep across the headline, marquee outline strokes). Greens (#2bbd6e / #1a9a57 / #0f7a45) appear once each, most likely on the WhatsApp button — [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Type system**: six families declared, all self-hosted via fontsource-style subsets (34 `@font-face` URLs):
  - Marcellus (display, uppercase H1 and marquee)
  - Cormorant Garamond (serif lead, italic marquee)
  - Geist (UI/sans, body 14px)
  - Geist Mono (gate caption)
  - Montserrat ("geo": closing lead, gate secondary button)
  - Bodoni Moda (ornate)
  — [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Copy voice**: Spanish with *tú*, not voseo ("quieres", "Cuéntanos", "Escríbenos", "Habla con nosotros"). Service copy is concrete and benefit-first, e.g. if the site is slow "la gente se va antes de verlo". Process copy slips into agency boilerplate: "pruebas exhaustivas", "garantizar el éxito" — [gestelt.dev](https://gestelt.dev/)

### Inferences
- **Headline structure**: two sentences split over three lines. Sentence 1 (4 words) states a premise about the visitor ("attention is short"). Sentence 2 (7 words) negates its consequence ("the impression doesn't have to be"). The line break falls inside sentence 2, so "por qué serlo." lands alone as the punch. It is a premise → reversal pattern. It names no service, so the eyebrow ("Agencia de páginas web") and the lead do the "what we do" job.
- The site has no proof section, so it relies entirely on the experience itself (gate, loader, shaders, 3D) as evidence of skill. That suits a web-only studio, but the order would not carry a studio that sells measurable outcomes.
- The voice splits: the services read as written by a person, while the process reads like a template.

### Gaps
- How the hero composition looks rendered (the two "hand-glass" layers suggest a robot hand and a human hand, Creation-of-Adam style, going by the `data-hand="robot"` / `"human"` attributes). Not verified visually.
- No off-site info (case studies, team, pricing) was looked up; none is linked from the page.

---

## How does the intro screen build intent without blocking the user?

### Takeaway
It does block. A full-screen dialog asks the visitor to choose "Entrar" (with sound) or "Entrar sin sonido". There is no timeout and no auto-enter, and the rest of the page is made `inert`. After the click, a branded loader runs for at least about 3.1 s plus about 1.65 s of exit choreography. The headline settles roughly 7 s after the click. The only skips are back/forward navigation, JS disabled, or a browser without Web Audio.

### Cited Findings
- **Gate markup and states**:
  - Markup: an isotype emblem with a sheen and bloom, the caption "Experiencia con sonido", a primary button "Entrar" (`aria-label="Entrar con sonido"`) and a text button "Entrar sin sonido" (min-height 44px). Container is `role="dialog" aria-modal="true"`.
  - While open, every other body child is set to `inert` and focus moves to the Enter button.
  - Items fade in over 0.8 s with a stagger; exit takes about 0.9 s.
  - The promise resolves only on a click of either button. No Escape handler is attached to the gate (Escape handlers exist only for the menu and the process detail).
  — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **When the gate is skipped**:
  - The gate (and loader) are skipped when navigation type is `back_forward`, when the browser lacks `AudioContext`, or when the gate is not visible. The last case logs a warning and the user enters automatically.
  - With JS off, a `<noscript>` style hides both overlays.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js); [gestelt.dev](https://gestelt.dev/)
- **Loader**:
  - Elements: 8 vertical panels, an SVG elliptical orbit with a satellite tracing progress, the isotype filling via a CSS mask, a 0–100% counter, and three words cycling letter by letter (Estrategia → Diseño → Desarrollo).
  - Timing: 0.75 s per word plus 0.03 s stagger per letter, so 3 × 1.02 s ≈ 3.06 s.
  - Progress runs to 90% on a timer, then waits for the hero assets to be ready (creeping to 97%). The wait is capped at 8 s, then it finishes in 0.5 s.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Loader exit**:
  - The isotype flies into the header logo position (1.2 s, starting 0.45 s in), the orbit scales 3.2× and fades, and the panels collapse in a stagger from the end.
  - The hero reveal starts 0.55 s into this exit.
  - The page forces `scrollTo(0,0)`, clears scroll memory and locks scroll (`body.is-loading{overflow:hidden}`) until the sequence ends.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js); [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Reduced motion**: the gate is still shown, with a 0.3 s fade. The loader skips its choreography and simply waits for hero readiness (max 8 s), then fades out in 0.5 s. The hero jumps straight to its final state — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Sound**:
  - Music loads on idle via two lazy chunks, `ambient-music` (~2.2 KB gzip) and `intro-cue` (~4.2 KB gzip). No audio file URLs appear in them.
  - A header toggle (`aria-pressed`, label "Música de fondo") controls it.
  - Choosing "off" is remembered in `sessionStorage`, and the music pauses when the tab is hidden.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js); [ambient-music chunk](https://gestelt.dev/_app/ambient-music.CJ0lVp4V.js)

### Inferences
- **Intent signal**: "Experiencia con sonido" plus an explicit choice frames the visit as a crafted, immersive piece rather than a brochure. The choice itself is a small first commitment. The cost is a hard click wall before any value proposition is visible.
- **Timing estimate**: about 0.3 s (gate fade) + 3.06 s (loader) + 0.55 s (exit to hero start) + about 3.5 s (headline light sweep across 11 words) ≈ **7 s from click to a settled headline**, and about 9 s to the fully settled hero (orbit lines finish at about 5.2 s into the hero timeline). That is on a fast connection; on slow ones the loader can hold up to 8 s plus exit.
- The audio appears to be synthesized in-browser with Web Audio (no media files in the chunks), which keeps weight down.
- A Lighthouse lab run probably stops at the gate, because the bot never clicks. Lab scores may therefore look fine while real visitors sit through 5–10 s of choreography. This is a measurement blind spot, not proof of a good experience.

### Gaps
- Whether the gate is shown on every fresh visit or only once per session: the code remembers the sound preference, but I found no "already entered" flag besides back/forward detection.
- What the audio actually sounds like (not rendered).

---

## How is depth built (layers, parallax amounts, scroll-linked vs pointer-linked)?

### Takeaway
The hero is a stack of about 9 absolutely positioned layers: background image, SVG orbit lines, a slowly rotating dial, a pulsing spark, two separate hand cut-outs, grain, shade and text. It has a big intro "zoom-out", small pointer parallax (desktop only) and mild scroll parallax (desktop ≥1025 px only). Phones get the layered composition and intro, but no parallax.

### Cited Findings
- **Layer stack** (`aria-hidden` stage):
  1. Atmosphere image.
  2. SVG orbits: circles r=150 and r=290, plus two ellipses (520×150 and 720×210) rotated −20.5° and a horizontal axis line.
  3. SVG dial with 720 tick marks.
  4. A "spark" glow.
  5. "Robot" hand image (hand-glass-bottom).
  6. "Human" hand image (hand-glass-top).
  7. Grain overlay.
  8. Shade overlay.
  9. Content.
  The z-index tokens confirm the order: stage 0, grain 2, shade 3, content 4.
  — [gestelt.dev](https://gestelt.dev/); [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Intro depth move**:
  - The artwork scales from 1.45 to 1 (2.6 s) around the spark point.
  - The hands slide in from offsets (−12% x, +14% y) and (+10% x, −14% y) toward each other (2.4 s).
  - Orbit strokes draw in over 4 s with a 0.06 s stagger, and the axis line scales in.
  - The image layers reveal with a WebGL dissolve shader (2.5 s) on high-tier devices, or a CSS fallback otherwise.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Pointer parallax**: only when `(hover: hover) and (pointer: fine)`. Robot hand max ±25 px, human hand max ±20 px, moving in **opposite** directions, eased with GSAP `quickTo` (1.6 s, power3.out). Bound to window `pointermove` (passive) — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Scroll parallax**: only at `(min-width: 1025px)`, scrubbed across the hero's scroll. The atmosphere scales 1 → 1.15 and the whole stage translates `yPercent` 0 → 18 — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Ambient loops**: the dial ring does a full rotation every 150 s and the spark pulses (scale 1.16, opacity 0.72, 3.2 s yoyo). Both pause via IntersectionObserver when the hero leaves the viewport — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Hero image weights** (AVIF): 640w layers are 1.8 KB (atmosphere), 5.3 KB and 5.0 KB (hands); the 2400w atmosphere is 15.7 KB. Hero layers are preloaded, with `fetchpriority="high"` on the atmosphere — [gestelt.dev](https://gestelt.dev/) (sizes measured by direct download)

### Inferences
- Depth comes mostly from **composition and an intro camera move**, not from heavy continuous parallax. The amplitudes are small (20–25 px, 15% scale, 18% translate), which keeps it classy and cheap.
- Splitting one illustration into separately cut-out layers that each get tiny AVIFs is the key performance trick. Each layer weighs almost nothing.

### Gaps
- No rendered check of how the layers read on a 375 px screen; the CSS sizes hero images at 230vw below 600 px, which suggests a cropped, zoomed composition on phones.

---

## How do the moving bands (marquees) work: content, speed, pausing?

### Takeaway
Two counter-scrolling bands repeat the five service names. The primary band loops every 38 s to the left and the secondary every 46 s to the right. They react to scroll direction and velocity and slow to 20% on hover; they never fully stop. They only run while on screen and are not built at all under reduced motion. They are marked decorative, with a code comment noting that the readable list is in the next section.

### Cited Findings
- **Bands**:
  - Primary: uppercase Marcellus, 34–76 px. Every other item is outline-only text (transparent fill, 1 px #9cc8ff stroke at 75%). Separator is an orbit-ring glyph.
  - Secondary: italic Cormorant, gray, 20–30 px, star separators.
  - Content in both: Sitios Web Corporativos / Landing Pages / UI / UX Design / SEO & Performance / Mantenimiento & Soporte.
  — [gestelt.dev](https://gestelt.dev/); [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Speed logic**: `data-duration="38"` (direction −1) and `"46"` (direction +1). The direction flips with the scroll direction. Scroll velocity multiplies speed by `1 + min(|v|/350, 5)`, so up to 6×, then eases back over 1.2 s. `pointerenter` drops speed to 0.2× (0.6 s ease). Driven by the GSAP ticker only while intersecting — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Reduced motion**: the marquee init returns early under reduced motion, so the bands stay static — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Accessibility**: the band container is `aria-hidden="true"`, with a code comment noting the same services appear in readable form in the next section — [gestelt.dev](https://gestelt.dev/)

### Inferences
- There is no pause control: on touch devices there is no hover, so mobile users cannot slow it down. For WCAG 2.2.2 (Pause, Stop, Hide) this works only because `prefers-reduced-motion` stops it, and only for users who set that preference.

### Gaps
- None material.

---

## Is the numbered process real, and how many steps?

### Takeaway
There are 4 steps (I–IV) in a fixed waterfall order. On desktop and mobile with motion, the section pins and scrolls the steps through like a vertical film reel, with a side rail of Roman-numeral buttons. The order is logical, but the content is generic: no durations, deliverables, prices or client inputs. It is a numbered sequence, not an actual project plan.

### Cited Findings
- **Steps**: I Descubrimiento (one "sesión profunda" about brand, audience and goals), II Estrategia & Diseño (wireframes, moodboards, hi-fi prototypes), III Desarrollo (code, animations, cross-device testing), IV Lanzamiento (deploy, initial SEO setup, post-launch support) — [gestelt.dev](https://gestelt.dev/)
- **Mechanics**:
  - Panels alternate dark and light tone, and each carries a "Proceso 0N / 04" label and a large Roman numeral glyph.
  - The track is pinned and moved by ScrollTrigger (`yPercent`). The rail dots carry `aria-current="step"` and scroll to their step via ScrollToPlugin (0.7 s + 0.2 s per step of distance).
  - Keyboard focus entering a panel scrolls it into place.
  - "Ver detalle" opens a non-modal dialog. Escape closes it, and so does scrolling more than a threshold.
  — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Reduced motion**: per a code comment, the section shows "four stacked panels" with no pinned reel, and the init returns early — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)

### Inferences
- The numbering is real in the sense that it is a true ordered list (01/04 … 04/04) with working step navigation. The substance is thin: phrases like "garantizar el éxito" are unverifiable claims. AVRA can beat this by stating real durations, what the client provides and what is delivered at each step.

### Gaps
- The text shown inside the "Ver detalle" dialog is filled by JS. I did not extract whether it adds anything beyond the panel description.

---

## What is the 3D element, what powers it, how heavy is it, and what is the fallback?

### Takeaway
The single 3D element is the **footer logo**. It is the brand isotype extruded into a beveled 3D slab, lit with an environment map, made drag-rotatable with OrbitControls, and rendered **as live ASCII characters** through a custom two-pass shader. It runs on **Three.js r186** in a lazy chunk of about 595 KB raw / 150 KB gzip. It loads only on "high" performance tier, only without reduced motion, and only when the footer is within about 1500 px of the viewport. Everyone else sees a static WebP of the isotype.

### Cited Findings
- **Trigger and gating**: the closing-section init returns before the 3D call under reduced motion. Otherwise the 3D loads only if the perf tier is `high`, through an IntersectionObserver with `rootMargin: 1500px`, and failures fall back silently with a console warning ("ASCII logo unavailable") — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Technology**:
  - Three.js is bundled. The revision string "186" is present, along with WebGLRenderer (antialias off, alpha, `powerPreference: high-performance`), OrbitControls, ExtrudeGeometry and a PMREM environment generated from a procedural lit "room" scene.
  - No GLTF/GLB model is used. Geometry is traced from a 72.8 KB keyed WebP of the isotype (depth 0.08, bevel 0.006), with the same image as its texture.
  — [ascii-logo chunk](https://gestelt.dev/_app/ascii-logo.BtNj8VW4.js)
- **ASCII pass**: the scene renders to an MSAA render target (4 samples). A cell pass then maps luminance to glyphs from an atlas drawn at runtime on a 2D canvas in a monospace font, and a final pass composites it. Contrast, edge contrast, exposure and cell size are configurable uniforms — [ascii-logo chunk](https://gestelt.dev/_app/ascii-logo.BtNj8VW4.js)
- **Interaction**: drag or swipe to rotate (damping on, pan off, zoom off). 1.2 s after release the camera eases back to its default. An idle sine float/tilt runs all the time. The footer hint switches text between fine pointer ("Arrastra para girar") and coarse pointer ("Desliza para girar") — [ascii-logo chunk](https://gestelt.dev/_app/ascii-logo.BtNj8VW4.js); [gestelt.dev](https://gestelt.dev/)
- **Runtime hygiene**: the render loop runs only while the canvas is intersecting (`setAnimationLoop` toggled by IntersectionObserver). A ResizeObserver handles resizing. Setup yields to the main thread between steps via `scheduler.yield()` (with a fallback), and there is a full `destroy()` that disposes every resource — [ascii-logo chunk](https://gestelt.dev/_app/ascii-logo.BtNj8VW4.js)
- **Performance tier system** (decides who gets the 3D and shaders):
  - Five levels: low/dpr1, mid/dpr1, high/dpr1, high/dpr1.5, high/dpr2. Starts at the top level.
  - Minus one level for a coarse-only pointer or DPR > 2. Minus one more for `deviceMemory ≤ 2` or `hardwareConcurrency ≤ 2` or a 2g connection.
  - Capped at "mid" when the WebGL renderer string matches software renderers (SwiftShader, llvmpipe…) or old mobile GPUs (Mali-4xx/T, Adreno 3xx/4xx, PowerVR SGX, Intel GMA).
  - Forced to "low" on Save-Data or `prefers-reduced-data`.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Runtime FPS governor**:
  - Samples median FPS in 750 ms windows plus Long Animation Frame blocking time.
  - Two consecutive windows under 45 fps (or blocking over 150 ms) step quality down one level. Four windows at 55 fps or more with zero blocking step it up.
  - Oscillation is stopped after 3 direction changes, and the result is saved in `sessionStorage` (`gestelt:perf-level`).
  - URL overrides exist: `?perf=low|mid|high|full` and `?motion=reduce|full`.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Other WebGL and canvas effects** (2D effects, not 3D), all gated to the "high" tier and loaded at 100% viewport margin:
  - Hero image dissolve reveal (custom raw WebGL, no library).
  - Per-service image effects as separate tiny chunks: ripple (1.6 KB gz), glitch (1.4 KB), glyph-rain (3.9 KB), decrypt (5.6 KB), clouds (3.5 KB). Glitch, glyph-rain and clouds are marked non-interactive; ripple and decrypt respond to the pointer.
  - Wave-ribbons canvas (1.5 KB) and a WebGL particle monogram (4.1 KB) for the services finale.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js) (chunk sizes measured by direct download and gzip)

### Inferences
- A modern phone typically lands on "high" tier at DPR 1.5 (start at the top level, minus one for coarse pointer). Mid-range Android phones therefore **do** download the 150 KB gzip Three.js chunk if they scroll near the footer, unless the FPS governor has already stepped them down earlier on the page.
- Putting the heaviest asset at the very bottom, lazy and gated, keeps it out of LCP and TBT on load. It is a good pattern even though the payload itself is large for a logo.

### Gaps
- Real GPU/CPU cost on a mid-range Android: not measured (no device test or trace).

---

## How short are the CTAs and what do they say?

### Takeaway
Every CTA is 1–3 words. None are offer-based ("pedí presupuesto", "ver precios"). They all send people **off-site** to WhatsApp or Instagram, and the header's main CTA goes to Instagram, not WhatsApp. There is no form, no prefilled WhatsApp message and no price anchor.

### Cited Findings
- **Gate**: "Entrar" / "Entrar sin sonido" — [gestelt.dev](https://gestelt.dev/)
- **Header pill**: "Habla con nosotros" on desktop, swapped for "Hablemos" on small screens (two spans, `cta-pill__long` and `cta-pill__short`). It has a pulsing dot and a hover label slide, and links to **Instagram** (`aria-label="Habla con nosotros por Instagram"`) — [gestelt.dev](https://gestelt.dev/)
- **Mobile menu footer**: eyebrow "Hablemos", then WhatsApp / Instagram / email links — [gestelt.dev](https://gestelt.dev/)
- **Closing**: lead "Cuéntanos tu visión — la convertimos en realidad." plus two buttons labeled only "WhatsApp" and "Instagram". The buttons have a "flood" fill hover, a cursor-tracked highlight (`--x/--y`), and a magnetic pull on fine pointers — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Floating pair**: Instagram and WhatsApp icon buttons fixed bottom-right (50 px, 46 px on ≤768 px screens). `wa.me` link with no `?text=` prefill — [gestelt.dev](https://gestelt.dev/); [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Process**: "Ver detalle" (a disclosure, not conversion) — [gestelt.dev](https://gestelt.dev/)

### Inferences
- The CTAs are as short as possible but say nothing about what happens next: no response time, no "first call is free", no price. Sending the primary header CTA to Instagram adds friction (app switch, DM) compared with WhatsApp with a prefilled message.

### Gaps
- No analytics or tracking scripts were visible in the HTML (only Cloudflare email obfuscation). I could not tell whether clicks are measured.

---

## What performance and accessibility issues can be observed?

### Takeaway
The engineering is unusually careful: tiny AVIF layers, idle-time section setup, offscreen pausing, device tiering, an FPS governor, a `data-motion` reduced-motion system and visible focus rings. The main problems are UX choices, not code: a mandatory click gate, 5–10 s of forced intro, forced scroll-to-top, six font families, no pause control for the marquee on touch, and a lot of small UI text (11–14 px).

### Cited Findings
- **Stack**: Astro (Vite) static output behind Cloudflare. One module script owns the boot sequence (gate → loader → hero → sections). GSAP 3.15.0 with ScrollTrigger, Observer and ScrollToPlugin is bundled. There is no smooth-scroll library such as Lenis — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Payload**:
  - HTML 34.9 KB raw.
  - Main JS 191.7 KB raw / ~74 KB gzip.
  - CSS 61.6 KB raw / ~13.4 KB gzip.
  - Lazy chunks: 1.4–5.6 KB gzip each, except the 3D chunk at ~150 KB gzip.
  - Individual latin font files: 20–46 KB each (e.g. Bodoni Moda latin 46 KB).
  — measured by direct download from [gestelt.dev](https://gestelt.dev/)
- **Loading strategy**: sections after the hero are built one at a time in a `requestIdleCallback` chain (400 ms timeout). Effects load through IntersectionObserver. The hero waits on `document.fonts.load` for 4 faces before revealing — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Reduced motion**:
  - Detected once via `prefers-reduced-motion` (or overridden by `?motion=`) and written to `<html data-motion>`. 35 CSS rules key off `[data-motion=reduce]`.
  - The JS skips the marquee, the process reel, pointer and scroll parallax, the ASCII 3D and the shader effects.
  - It is read once at load: there is no `change` listener for the motion query.
  — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js); [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Keyboard and focus**:
  - Global `:focus-visible` gives a 2 px outline in `#4d9cf0` with a 3 px offset, and hover styles are mirrored on `:focus-visible`.
  - `main` has `tabindex="-1"` and receives focus after the gate.
  - The mobile menu uses `aria-expanded`/`aria-controls` and closes on Escape. Process rail buttons have descriptive `aria-label`s.
  - The gate has no Escape exit.
  — [gestelt.dev](https://gestelt.dev/); [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- **Text contrast** (calculated from CSS values on #050505, my arithmetic):
  - gray #a0a0a0 ≈ 7.8:1
  - footer links (white at 62% alpha) ≈ 7.2:1
  - closing lead (white at 72%) ≈ 9.6:1
  - nav links (white at 70%) ≈ 9:1
  All pass AA. The outline-only marquee items (1 px stroke, transparent fill) are decorative and `aria-hidden`.
  — [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Small text**: body base 14 px, gate caption 11 px uppercase mono with 0.32 em tracking, nav 12.5 px, hero disciplines 12 px uppercase — [CSS](https://gestelt.dev/_app/Base.BJCJWR7p.css)
- **Semantics**:
  - The hero H1 is real text in the HTML. Words are wrapped in spans at runtime for the light sweep.
  - The closing H2 is only the brand name.
  - Decorative images use `alt=""` and decorative stages are `aria-hidden`.
  — [gestelt.dev](https://gestelt.dev/); [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)

### Inferences
- **Mobile Lighthouse ≥ 90 looks plausible** for this build in lab conditions: small critical assets, JS around 74 KB gzip, heavy work deferred. The caveat is the gate, which may make the lab run unrepresentative. Real users pay the intro cost, which Lighthouse does not measure as UX.
- Reading reduced-motion only once is minor. The bigger accessibility issue is the forced intro and the scroll lock with scroll-to-top: a user who reloads mid-page loses their position.
- Six font families is heavy and stylistically busy. `unicode-range` subsetting means only the latin files download, but that is still up to about 6–8 font requests on first view.

### Gaps
- No real Lighthouse, CrUX or WebPageTest numbers. I found no public field data for gestelt.dev, and I did not run a browser.
- Screen-reader behavior of the gate dialog and the process reel was not tested.

---

## What should AVRA borrow and what should it avoid (esp. mobile performance, Lighthouse ≥ 90)?

### Takeaway
Borrow the engineering discipline: device tiering, a lazy-gated single 3D moment, layered AVIF hero, `data-motion` reduced-motion switch, idle-time section setup, decorative marquee with a readable duplicate, and a numbered process with rail navigation. Avoid the click gate and loader, the sound framing, the six fonts, the proof-free and price-free page, and CTAs that send people to Instagram. AVRA sells measurable outcomes to local businesses, so its page must show what it costs and what happens next within the first screen or two.

### Cited Findings (patterns observed on Gestelt that the recommendations below rest on)
- Capability tiering plus an FPS governor plus Save-Data handling decide who gets WebGL — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- The heavy 3D (~150 KB gzip) is placed in the footer, loaded within 1500 px, rendered only while visible, with a static image fallback — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js); [ascii-logo chunk](https://gestelt.dev/_app/ascii-logo.BtNj8VW4.js)
- The hero is built from separately cut-out AVIF layers of 2–16 KB each, preloaded with responsive `imagesrcset` — [gestelt.dev](https://gestelt.dev/)
- A mandatory gate plus a ≥3 s loader, no Escape, and forced scroll-to-top — [main JS](https://gestelt.dev/_app/Base.astro_astro_type_script_index_0_lang.PwGWycRb.js)
- Short CTAs ("Hablemos" / "Habla con nosotros"), with long/short label swaps by breakpoint, pointing to Instagram — [gestelt.dev](https://gestelt.dev/)

### Inferences (recommendations for AVRA)
**Borrow**
1. **Headline mechanics, not words**: premise → reversal in two short sentences, with the line break placed so the last fragment lands alone. Add the concrete "what" in the eyebrow and lead (Gestelt does it with "Agencia de páginas web" plus a one-line lead). Write in voseo for AVRA.
2. **One 3D or WebGL moment, lazy and gated**: the natural fit for AVRA is the **Vision Intelligence** demo (the simulated people-counting visual), placed below the fold. Load it with IntersectionObserver only on capable devices, render only while visible, and fall back to a static image or SVG with a visible label saying the data is simulated. Prefer a lighter approach than Three.js (≈150 KB gzip here): Canvas 2D or SVG + CSS can fake a top-down camera view with moving dots and a counter for a few KB.
3. **Tiering recipe**: a reduced-motion check, Save-Data / `prefers-reduced-data`, `deviceMemory`/`hardwareConcurrency`, coarse pointer and a short FPS sample before enabling extras. Keep a `?motion=reduce` URL override for QA.
4. **Layered hero with tiny AVIFs** and small pointer parallax (≤25 px) on fine pointers only. No scroll parallax under 1025 px.
5. **Marquee pattern**: `aria-hidden` with a readable list right below, paused offscreen, static under reduced motion. Add a visible pause, or skip the marquee on mobile, to cover WCAG 2.2.2 on touch.
6. **Numbered process with real substance**: keep the "0N / 0N" numbering, rail navigation and reduced-motion stacked fallback. Fill each step with duration, what the client provides and the deliverable, and tie it to AVRA's real prices (from USD 550).
7. **Responsive CTA labels** (long on desktop, short on mobile) and a floating WhatsApp button. Prefill the `wa.me` text with the service, which Gestelt does not do.
8. **Engineering habits**: idle-chain section setup, pausing loops offscreen, `scheduler.yield()` during heavy setup, `inert` on background content when an overlay is open.

**Avoid**
1. **The click-to-enter gate and multi-second loader.** For local Argentine SMBs arriving from Instagram ads or Google Maps on mid-range Android, 5–10 s before the value proposition costs conversions. If AVRA wants a brand intro, it should be under about 1 s, skippable, non-blocking (content underneath already interactive), and skipped on repeat visits. Check this against AVRA's own brand-intro rules in `reutilizable/legal-ux-master-guidelines.md`.
2. **"Experiencia con sonido" and background music**: off-brand for a B2B and local services studio, and awkward on mobile.
3. **Six font families**: AVRA's single Satoshi family (two weights at most) is lighter and more coherent.
4. **A page with no price and no proof**: AVRA has real prices, so show them. Since AVRA also has no clients or testimonials yet, do not fake any. Use process transparency, scope and price, guarantees AVRA can actually honor, and a clearly labeled simulated demo.
5. **CTAs to Instagram, and CTAs that name a channel instead of an outcome**: use outcome plus channel, e.g. a WhatsApp CTA with a prefilled message, and say what happens after the click.
6. **Generic process claims** ("garantizar el éxito", "pruebas exhaustivas"): replace them with checkable specifics.
7. **Forced `scrollTo(0,0)` and scroll lock on load**: they break reload and anchor-link behavior.
8. **Palette contrast**: Gestelt's near-black (#050505) plus blue-glow accent maps directly onto AVRA's Deep Black #0B0F0D plus Mint #00E676. Use mint sparingly as the "glow" role (focus ring, separators, emphasis) the way Gestelt uses #4d9cf0. Verify mint on black for small text, and use cream #F8F8F6 at reduced alpha for secondary text the way Gestelt uses white at 62–72%.

### Gaps
- No field performance data for Gestelt to compare its claims against real-user metrics.
- How AVRA's audience (Argentine SMB owners) reacts to intro gates was not researched; the recommendation above is reasoning, not evidence.
