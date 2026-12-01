# Accessibility checklist (WCAG 2.1 AA)

Checked on 2026-12-01 against the production build (`next start`), Chromium,
with `scripts/qa/interactions.cjs` (axe-core WCAG 2.0/2.1 A and AA tags) and
`scripts/qa/responsive.cjs`.

| Criterion | Status | Evidence |
|---|---|---|
| Automated audit | Pass | axe: 0 violations on /, /planes, /contacto, /privacidad and the three service pages |
| Text contrast ≥ 4.5:1 | Pass | Tokens measured: Deep Black on Cream 18.15:1, Mint on Deep Black 11.56:1, Mint Deep on Cream 5.13:1, muted text 7.9:1 (light) and 8.9:1 (dark). Mint is never used as text on Cream |
| Keyboard | Pass | Skip link is the first Tab stop; dropdown, menu, FAQ, form steps and journey buttons work with Tab/Enter/Escape; Escape returns focus to the trigger |
| Visible focus | Pass | 2 px Mint (Mint Deep on light) outline with offset on every control |
| One h1 per page, landmarks | Pass | header, nav (labelled), main, footer; one h1 per route |
| Images | Pass | Journey stills carry descriptive alt in the server-rendered list; decorative images have `alt=""` |
| Copy kept out of video | Pass | Scene copy is HTML; the engine's copy layer is aria-hidden and duplicated as a semantic list |
| Forms | Pass | Visible labels, "(opcional)" instead of asterisks, inline errors next to each field linked with aria-describedby, focus on the first error, honeypot hidden from assistive tech |
| Target size | Pass | No control under 24 × 24 px at 320–1440 px (consent checkbox 24 px) |
| Reduced motion | Pass | No brand intro, no zoom in the journey (stills crossfade), reveals shown without movement, scroll cue hidden |
| No auto-moving content > 5 s | Pass | The scroll cue runs 3 times and stops; scenes are static and move only with scroll |
| Language | Pass | `<html lang="es-AR">`; all visible text in Spanish |
| No audio | Pass | The project contains no audio code |

Not covered automatically: screen-reader walkthrough with NVDA/VoiceOver and a real
iOS Safari check of the journey. Recommended before launch.
