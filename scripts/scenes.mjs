// Draws the five journey scenes as isometric vector dioramas in the AVRA palette.
// These are the stills the scroll-world engine flies through until the AI clips
// (docs/scenes/) are generated. No text inside the stills: copy lives in HTML.
// Run: node scripts/scenes.mjs  ->  assets/world/scene-N.svg (16:10) and scene-N-m.svg (portrait window),
// then node scripts/rasterize.mjs -> public/world/*.webp (what the site serves).
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [LEG_BASE, LEG_SIGNAL] = [...readFileSync(resolve(root, "assets/brand/avra-lockup-source.svg"), "utf8").matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]);
const OUT = resolve(root, "assets/world"); // editable SVG sources; scripts/rasterize.mjs publishes WebP
mkdirSync(OUT, { recursive: true });

const C = {
  bg: "#0B0F0D",
  cream: "#F8F8F6",
  mint: "#00E676",
  line: "rgba(248,248,246,.16)",
  lineStrong: "rgba(248,248,246,.34)",
};
const MAT = {
  ground: ["#17211D", "#101814", "#0C1310"],
  street: ["#121A17", "#0E1512", "#0B110F"],
  walk: ["#1D2924", "#141E1A", "#101815"],
  wall: ["#26332D", "#1C2722", "#151F1B"],
  wallLight: ["#2E3D36", "#22302A", "#1A2621"],
  glass: ["#1C2D27", "#18282A", "#132220"],
  wood: ["#33433B", "#26332D", "#1E2924"],
  cream: ["#F8F8F6", "#D8D9D2", "#BDBFB7"],
  mint: ["#00E676", "#00B85E", "#009A4E"],
  leaf: ["#1F3B2F", "#183026", "#13271F"],
};

const f = (n) => Number(n.toFixed(1));
const pts = (a) => a.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");
const iso = (o) => (x, y, z = 0) => [o.x + (x - y) * 0.866, o.y + (x + y) * 0.5 - z];

function poly(a, fill, stroke = C.line, extra = "") {
  return `<polygon points="${pts(a)}" fill="${fill}" stroke="${stroke}" stroke-width="1" stroke-linejoin="round"${extra}/>`;
}
function box(P, x, y, z, w, d, h, mat = MAT.wall, stroke = C.line) {
  const [t, l, r] = mat;
  return (
    poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], l, stroke) +
    poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], r, stroke) +
    poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], t, stroke)
  );
}
// Quad on the front-left face plane (y = Y): u along x, v along z.
const faceY = (P, Y, x1, x2, z1, z2, fill, stroke = C.line) =>
  poly([P(x1, Y, z1), P(x2, Y, z1), P(x2, Y, z2), P(x1, Y, z2)], fill, stroke);
// Quad on the front-right face plane (x = X): u along y, v along z.
const faceX = (P, X, y1, y2, z1, z2, fill, stroke = C.line) =>
  poly([P(X, y1, z1), P(X, y2, z1), P(X, y2, z2), P(X, y1, z2)], fill, stroke);
// Flat quad on the ground (z).
const flat = (P, x1, y1, x2, y2, z, fill, stroke = "none") =>
  poly([P(x1, y1, z), P(x2, y1, z), P(x2, y2, z), P(x1, y2, z)], fill, stroke);

// A person: soft silhouette pill with head, no facial detail.
function person(P, x, y, z = 0, { tone = C.cream, h = 30, op = 0.9 } = {}) {
  const [sx, sy] = P(x, y, z);
  return (
    `<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="9" ry="4.5" fill="#000" opacity=".35"/>` +
    `<rect x="${f(sx - 6)}" y="${f(sy - h)}" width="12" height="${h - 4}" rx="6" fill="${tone}" opacity="${op}"/>` +
    `<circle cx="${f(sx)}" cy="${f(sy - h - 6)}" r="6.2" fill="${tone}" opacity="${op}"/>`
  );
}
function tree(P, x, y, s = 1) {
  const [sx, sy] = P(x, y, 0);
  return (
    `<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${16 * s}" ry="${8 * s}" fill="#000" opacity=".3"/>` +
    `<rect x="${f(sx - 2.5)}" y="${f(sy - 34 * s)}" width="5" height="${34 * s}" fill="#2B3A33"/>` +
    `<circle cx="${f(sx)}" cy="${f(sy - 50 * s)}" r="${22 * s}" fill="${MAT.leaf[0]}" stroke="${C.line}"/>` +
    `<circle cx="${f(sx - 9 * s)}" cy="${f(sy - 42 * s)}" r="${13 * s}" fill="${MAT.leaf[1]}"/>`
  );
}
function plant(P, x, y, s = 1) {
  const [sx, sy] = P(x, y, 0);
  return (
    box(P, x - 8, y - 8, 0, 16, 16, 18 * s, MAT.wood) +
    `<circle cx="${f(sx)}" cy="${f(sy - 34 * s)}" r="${14 * s}" fill="${MAT.leaf[0]}" stroke="${C.line}"/>` +
    `<circle cx="${f(sx + 8 * s)}" cy="${f(sy - 26 * s)}" r="${9 * s}" fill="${MAT.leaf[1]}"/>`
  );
}
// Round table seen in iso: ellipse top on a pedestal.
function table(P, x, y, r = 26, z = 40) {
  const [sx, sy] = P(x, y, z);
  const [bx, by] = P(x, y, 0);
  return (
    `<ellipse cx="${f(bx)}" cy="${f(by)}" rx="${r * 0.9}" ry="${r * 0.45}" fill="#000" opacity=".28"/>` +
    `<rect x="${f(bx - 3)}" y="${f(sy)}" width="6" height="${f(by - sy)}" fill="#1E2924"/>` +
    `<ellipse cx="${f(sx)}" cy="${f(sy + 4)}" rx="${r * 0.87 * 1.7}" ry="${r * 0.87}" fill="${MAT.wood[2]}"/>` +
    `<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${r * 0.87 * 1.7}" ry="${r * 0.87}" fill="${MAT.wood[0]}" stroke="${C.lineStrong}"/>`
  );
}
// Small cup on a table top (warm cream accent).
const cup = (P, x, y, z) => {
  const [sx, sy] = P(x, y, z);
  return `<rect x="${f(sx - 4)}" y="${f(sy - 8)}" width="8" height="8" rx="2" fill="${C.cream}" opacity=".85"/>`;
};
const glow = (cx, cy, rx, ry, op = 0.16) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#warm)" opacity="${op}"/>`;
const route = (d, extra = "") =>
  `<path d="${d}" fill="none" stroke="${C.mint}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12"${extra}/>`;
function pin(x, y, s = 1) {
  return (
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    `<ellipse cx="0" cy="2" rx="10" ry="4" fill="#000" opacity=".4"/>` +
    `<path d="M0 0 C-4 -10 -16 -18 -16 -32 A16 16 0 1 1 16 -32 C16 -18 4 -10 0 0Z" fill="${C.mint}"/>` +
    `<circle cx="0" cy="-32" r="6" fill="${C.bg}"/></g>`
  );
}

// Defs shared by every scene. `vig` is the soft vignette of the flattened
// composites; the engine layers are transparent and the same vignette is drawn
// in CSS behind them (.sw-sky in app/globals.css).
const defs = `<defs>
<radialGradient id="vig" cx="62%" cy="52%" r="70%"><stop offset="0" stop-color="#14201B"/><stop offset=".55" stop-color="#0E1512"/><stop offset="1" stop-color="${C.bg}"/></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="#FFF3DA"/><stop offset="1" stop-color="#FFF3DA" stop-opacity="0"/></radialGradient>
<radialGradient id="mintglow"><stop offset="0" stop-color="${C.mint}" stop-opacity=".55"/><stop offset="1" stop-color="${C.mint}" stop-opacity="0"/></radialGradient>
<linearGradient id="screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13201B"/><stop offset="1" stop-color="#0E1714"/></linearGradient>
</defs>`;
// Diorama slab with a thin mint edge on its front corner: the brand signal line.
function slab(P, w, d, depth = 46, mat = MAT.ground) {
  return (
    box(P, 0, 0, -depth, w, d, depth, mat, C.line) +
    `<polyline points="${pts([P(0, d, 0), P(w, d, 0), P(w, 0, 0)])}" fill="none" stroke="${C.mint}" stroke-opacity=".55" stroke-width="1.5"/>`
  );
}

/* ---------------------------------------------------------------- 1 · Pantalla */
function scenePantalla() {
  const P = iso({ x: 1010, y: 410 });
  let s = slab(P, 500, 500);
  // little neighbourhood the phone sits on
  s += flat(P, 0, 220, 500, 290, 0, MAT.street[0]);
  s += box(P, 30, 30, 0, 110, 110, 92, MAT.wall) + faceY(P, 140, 52, 84, 0, 46, "#0E1512");
  s += box(P, 30, 330, 0, 120, 110, 70, MAT.wallLight);
  s += faceX(P, 150, 350, 420, 0, 40, "#0E1512") + faceX(P, 150, 345, 425, 44, 58, C.mint, "none");
  s += box(P, 340, 30, 0, 110, 120, 128, MAT.glass);
  for (let z = 24; z < 128; z += 26) s += `<polyline points="${pts([P(340, 150, z), P(450, 150, z)])}" stroke="${C.line}" fill="none"/>`;
  s += tree(P, 230, 380, 0.9) + tree(P, 420, 330, 0.8);
  s += person(P, 200, 260) + person(P, 300, 300, 0, { op: 0.7 });
  // route from the phone to the shop door
  const a = P(250, 250, 0), b = P(150, 385, 0);
  s += route(`M${f(a[0])} ${f(a[1])} Q ${f(a[0] - 120)} ${f(a[1] + 70)} ${f(b[0])} ${f(b[1])}`);
  // the phone (float layer: it hovers over its own contact shadow)
  const cx = 1010, top = 150, W = 270, H = 540, L = cx - W / 2;
  s += `<ellipse cx="${cx}" cy="${top + H + 6}" rx="170" ry="34" fill="#000" opacity=".45"/>`;
  const base = s;
  s = "";
  s += `<rect x="${L - 10}" y="${top - 10}" width="${W + 20}" height="${H + 20}" rx="44" fill="#1B2622" stroke="${C.lineStrong}"/>`;
  s += `<rect x="${L}" y="${top}" width="${W}" height="${H}" rx="34" fill="url(#screen)"/>`;
  s += `<rect x="${cx - 40}" y="${top + 12}" width="80" height="16" rx="8" fill="#0B0F0D"/>`;
  const X = L + 22, Wi = W - 44;
  // header
  s += `<circle cx="${X + 10}" cy="${top + 58}" r="10" fill="${C.mint}"/><rect x="${X + 28}" y="${top + 53}" width="70" height="10" rx="5" fill="${C.cream}" opacity=".8"/>`;
  for (let i = 0; i < 3; i++) s += `<rect x="${X + Wi - 22}" y="${top + 50 + i * 7}" width="22" height="3" rx="1.5" fill="${C.cream}" opacity=".7"/>`;
  // hero image: storefront with awning
  const hy = top + 84;
  s += `<rect x="${X}" y="${hy}" width="${Wi}" height="150" rx="16" fill="#1A2722"/>`;
  s += `<rect x="${X + 36}" y="${hy + 62}" width="${Wi - 72}" height="88" fill="#22312B"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${X + 30 + i * ((Wi - 60) / 6)} ${hy + 40} h${(Wi - 60) / 6} l-4 26 h${-(Wi - 60) / 6 + 8}z" fill="${i % 2 ? C.cream : C.mint}" opacity="${i % 2 ? 0.85 : 1}"/>`;
  s += `<rect x="${X + 60}" y="${hy + 92}" width="34" height="58" fill="#0E1512"/><rect x="${X + 110}" y="${hy + 88}" width="${Wi - 170}" height="34" fill="#2C3D36"/>`;
  s += glow(X + Wi / 2, hy + 120, 90, 40, 0.18);
  // headline + body lines (illustrative, no real copy)
  s += `<rect x="${X}" y="${hy + 172}" width="${Wi * 0.82}" height="14" rx="7" fill="${C.cream}"/>`;
  s += `<rect x="${X}" y="${hy + 194}" width="${Wi * 0.56}" height="14" rx="7" fill="${C.cream}"/>`;
  s += `<rect x="${X}" y="${hy + 222}" width="${Wi * 0.9}" height="7" rx="3.5" fill="${C.cream}" opacity=".38"/>`;
  s += `<rect x="${X}" y="${hy + 236}" width="${Wi * 0.7}" height="7" rx="3.5" fill="${C.cream}" opacity=".38"/>`;
  // CTA with a tap
  const by = hy + 262;
  s += `<rect x="${X}" y="${by}" width="${Wi}" height="42" rx="21" fill="${C.mint}"/><rect x="${X + Wi / 2 - 44}" y="${by + 17}" width="88" height="8" rx="4" fill="${C.bg}" opacity=".85"/>`;
  s += `<circle cx="${X + Wi - 52}" cy="${by + 21}" r="30" fill="none" stroke="${C.mint}" stroke-opacity=".5" stroke-width="2"/><circle cx="${X + Wi - 52}" cy="${by + 21}" r="48" fill="none" stroke="${C.mint}" stroke-opacity=".22" stroke-width="2"/>`;
  s += `<rect x="${X}" y="${by + 52}" width="${Wi}" height="38" rx="19" fill="none" stroke="${C.cream}" stroke-opacity=".5"/><rect x="${X + Wi / 2 - 34}" y="${by + 67}" width="68" height="7" rx="3.5" fill="${C.cream}" opacity=".7"/>`;
  // map card with pin
  const my = by + 104;
  s += `<rect x="${X}" y="${my}" width="${Wi}" height="${top + H - my - 22}" rx="14" fill="#16211D" stroke="${C.line}"/>`;
  s += `<path d="M${X} ${my + 30} L${X + Wi} ${my + 52} M${X + 70} ${my} L${X + 54} ${my + 92} M${X + 150} ${my} L${X + 170} ${my + 92}" stroke="${C.cream}" stroke-opacity=".22" stroke-width="5"/>`;
  s += pin(X + 112, my + 50, 0.8);
  // floating cards: search and message, the two ways people arrive
  s += `<g transform="translate(640 250)"><rect width="200" height="56" rx="28" fill="#17221E" stroke="${C.lineStrong}"/><circle cx="32" cy="28" r="9" fill="none" stroke="${C.cream}" stroke-width="2.5"/><path d="M38 35 l8 8" stroke="${C.cream}" stroke-width="2.5" stroke-linecap="round"/><rect x="58" y="23" width="110" height="10" rx="5" fill="${C.cream}" opacity=".55"/></g>`;
  s += `<g transform="translate(1196 470)"><path d="M0 18 A18 18 0 0 1 18 0 H150 A18 18 0 0 1 168 18 V44 A18 18 0 0 1 150 62 H40 L20 78 L22 62 H18 A18 18 0 0 1 0 44Z" fill="${C.mint}"/><rect x="22" y="20" width="110" height="8" rx="4" fill="${C.bg}" opacity=".8"/><rect x="22" y="36" width="76" height="8" rx="4" fill="${C.bg}" opacity=".55"/></g>`;
  return { base, float: s };
}

/* ---------------------------------------------------------------- 2 · Calle */
function sceneCalle() {
  const P = iso({ x: 1000, y: 285 });
  let s = slab(P, 620, 620);
  s += flat(P, 0, 250, 620, 320, 0, MAT.walk[0]);
  s += flat(P, 0, 320, 620, 450, 0, MAT.street[0]);
  for (let x = 30; x < 620; x += 90) s += flat(P, x, 382, x + 44, 388, 0.5, C.cream + "55");
  s += flat(P, 0, 450, 620, 520, 0, MAT.walk[0]);
  // café
  s += box(P, 40, 70, 0, 170, 180, 126, MAT.wallLight);
  s += faceY(P, 250, 60, 190, 8, 72, "#1B2A24") + faceY(P, 250, 150, 182, 0, 64, "#0B110F");
  s += faceY(P, 250, 66, 140, 12, 66, "#2D3F37");
  s += `<g opacity=".9">` + glow(...P(105, 250, 30), 70, 30, 0.22) + `</g>`;
  for (let i = 0; i < 7; i++) {
    const x1 = 48 + i * 22, x2 = x1 + 22;
    s += poly([P(x1, 250, 96), P(x2, 250, 96), P(x2, 282, 76), P(x1, 282, 76)], i % 2 ? C.cream : C.mint, "none");
  }
  // peluquería
  s += box(P, 240, 90, 0, 150, 160, 112, MAT.wall);
  s += faceY(P, 250, 262, 330, 10, 74, "#1E2C27") + faceY(P, 250, 345, 375, 0, 66, "#0B110F");
  for (let k = 0; k < 4; k++) s += `<circle cx="${f(P(270 + k * 16, 250, 50)[0])}" cy="${f(P(270 + k * 16, 250, 50)[1])}" r="5" fill="${C.cream}" opacity=".35"/>`;
  {
    const [px, py] = P(336, 262, 0);
    s += `<rect x="${f(px - 5)}" y="${f(py - 80)}" width="10" height="64" rx="5" fill="${C.cream}"/>`;
    for (let k = 0; k < 4; k++) s += `<path d="M${f(px - 5)} ${f(py - 72 + k * 15)} l10 -8 v6 l-10 8z" fill="${C.mint}"/>`;
    s += `<rect x="${f(px - 2)}" y="${f(py - 16)}" width="4" height="16" fill="#2B3A33"/>`;
  }
  // oficina
  s += box(P, 420, 60, 0, 160, 190, 236, MAT.glass);
  for (let z = 30; z < 236; z += 32) {
    s += `<polyline points="${pts([P(420, 250, z), P(580, 250, z)])}" stroke="${C.line}" fill="none"/>`;
    s += `<polyline points="${pts([P(580, 60, z), P(580, 250, z)])}" stroke="${C.line}" fill="none"/>`;
  }
  for (let x = 460; x < 580; x += 40) s += `<polyline points="${pts([P(x, 250, 0), P(x, 250, 236)])}" stroke="${C.line}" fill="none"/>`;
  s += faceY(P, 250, 480, 520, 0, 58, "#0B110F");
  // trees and people
  s += tree(P, 90, 490) + tree(P, 300, 490, 0.9) + tree(P, 520, 490);
  s += person(P, 230, 282) + person(P, 400, 290, 0, { op: 0.75 }) + person(P, 170, 480, 0, { op: 0.7 }) + person(P, 450, 470);
  // route from a phone at the corner to the café door
  const a = P(600, 590, 0), b = P(166, 262, 0);
  s += route(`M${f(a[0])} ${f(a[1])} C ${f(a[0] - 40)} ${f(a[1] - 180)} ${f(b[0] + 260)} ${f(b[1] + 120)} ${f(b[0])} ${f(b[1])}`);
  s += `<g transform="translate(${f(a[0] - 16)} ${f(a[1] - 52)})"><rect width="32" height="56" rx="7" fill="#1B2622" stroke="${C.lineStrong}"/><rect x="4" y="6" width="24" height="40" rx="4" fill="${C.mint}"/></g>`;
  // float layer: the Maps pin hovering over the café door
  const float = pin(f(b[0]), f(b[1] - 132), 1.2) + `<circle cx="${f(b[0])}" cy="${f(b[1])}" r="60" fill="url(#mintglow)" opacity=".5"/>`;
  return { base: s, float };
}

/* ---------------------------------------------------------------- 3 · Local */
function sceneLocal() {
  const P = iso({ x: 1010, y: 300 });
  let s = slab(P, 560, 560, 30, MAT.walk);
  for (let k = 80; k < 560; k += 80) {
    s += `<polyline points="${pts([P(k, 0, 0), P(k, 560, 0)])}" stroke="${C.line}" fill="none" opacity=".6"/>`;
    s += `<polyline points="${pts([P(0, k, 0), P(560, k, 0)])}" stroke="${C.line}" fill="none" opacity=".6"/>`;
  }
  // back walls (cutaway)
  s += box(P, 0, -14, 0, 560, 14, 210, MAT.wallLight);
  s += box(P, -14, -14, 0, 14, 574, 210, MAT.wall);
  // shelves + menu board on the back wall
  s += faceY(P, 0, 70, 250, 120, 180, "#0F1814");
  for (let k = 0; k < 3; k++) s += `<polyline points="${pts([P(84, 0, 168 - k * 15), P(84 + 90 + k * 20, 0, 168 - k * 15)])}" stroke="${C.mint}" stroke-opacity=".7" stroke-width="2" fill="none"/>`;
  for (let z of [96, 66]) {
    s += `<polyline points="${pts([P(300, 0, z), P(520, 0, z)])}" stroke="${C.lineStrong}" stroke-width="2" fill="none"/>`;
    for (let x = 310; x < 520; x += 26) s += faceY(P, 0, x, x + 14, z, z + 20, x % 52 ? C.cream + "cc" : "#3B4D44", "none");
  }
  // window on the left wall
  s += faceX(P, 0, 150, 420, 60, 170, "#20322B");
  s += `<polyline points="${pts([P(0, 285, 60), P(0, 285, 170)])}" stroke="${C.lineStrong}" fill="none"/>`;
  s += glow(...P(0, 285, 110), 120, 70, 0.12);
  // counter with register and machine, queue in front
  s += box(P, 60, 40, 0, 300, 64, 60, MAT.wood);
  s += faceY(P, 104, 60, 360, 46, 52, C.mint, "none");
  s += box(P, 110, 50, 60, 40, 34, 26, ["#3A4A42", "#2A3832", "#222D28"]);
  s += box(P, 270, 46, 60, 46, 40, 40, ["#C9CBC3", "#A7A9A1", "#8E9089"]);
  s += person(P, 210, 150) + person(P, 210, 200, 0, { op: 0.8 }) + person(P, 210, 250, 0, { op: 0.7 });
  // tables with seated guests: one behind (drawn first), one in front (drawn after)
  const tables = [[150, 330, 2], [390, 330, 1], [150, 470, 1], [400, 480, 2]];
  for (const [x, y] of tables) s += glow(...P(x, y, 0), 110, 48, 0.2);
  for (const [x, y, n] of tables) {
    s += person(P, x - 44, y - 44, 0, { h: 34, op: 0.85 });
    s += table(P, x, y);
    s += cup(P, x + 8, y - 4, 40);
    if (n > 1) s += person(P, x + 44, y + 44, 0, { h: 34, op: 0.75 });
  }
  s += plant(P, 520, 40, 1.3) + plant(P, 30, 520, 1.1);
  // entrance mat at the open corner
  s += flat(P, 470, 470, 560, 540, 0.5, C.mint + "33", C.mint + "88");
  // float layer: pendant lamps hanging from the (cut away) ceiling, nearest to the camera
  let float = "";
  for (const [x, y] of tables) {
    const [lx, ly] = P(x, y, 150);
    float += `<line x1="${f(lx)}" y1="${f(ly - 90)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${C.lineStrong}"/>`;
    float += `<path d="M${f(lx - 15)} ${f(ly + 13)} L${f(lx)} ${f(ly)} L${f(lx + 15)} ${f(ly + 13)}Z" fill="${C.cream}" opacity=".9"/>`;
  }
  return { base: s, float };
}

/* ---------------------------------------------------------------- 4 · Lectura */
// Top-down plan of the same room. Detection frames, IDs and heatmap are NOT here:
// they are an inline SVG overlay (components/VisionOverlay) so they stay crisp,
// use IBM Plex Mono and carry the SIMULACIÓN label.
const LECTURA = JSON.parse(readFileSync(resolve(root, "content/lectura-plan.json"), "utf8"));
const PLAN = LECTURA.plan;
const PLAN_PEOPLE = LECTURA.people.map((p) => [p.id, p.x, p.y, p.tracked]);
function sceneLectura() {
  const { x, y, w, h } = PLAN;
  let s = `<rect x="${x - 18}" y="${y - 18}" width="${w + 36}" height="${h + 36}" rx="10" fill="#101814" stroke="${C.line}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#15201C"/>`;
  // floor grid (tiles)
  for (let gx = x + 80; gx < x + w; gx += 80) s += `<line x1="${gx}" y1="${y}" x2="${gx}" y2="${y + h}" stroke="${C.line}" opacity=".5"/>`;
  for (let gy = y + 80; gy < y + h; gy += 80) s += `<line x1="${x}" y1="${gy}" x2="${x + w}" y2="${gy}" stroke="${C.line}" opacity=".5"/>`;
  // walls with the entrance gap on the right
  s += `<path d="M${x + w} ${y + 520} V${y + h} H${x} V${y} H${x + w} V${y + 620 - 200}" fill="none" stroke="${C.cream}" stroke-opacity=".55" stroke-width="10" stroke-linejoin="round"/>`;
  s += `<path d="M${x + w + 6} ${y + 440} v70" stroke="${C.mint}" stroke-width="4" stroke-linecap="round"/>`;
  // counter + machine
  s += `<rect x="${x + 60}" y="${y + 40}" width="360" height="70" rx="6" fill="#2A3832" stroke="${C.lineStrong}"/>`;
  s += `<rect x="${x + 330}" y="${y + 52}" width="60" height="46" rx="4" fill="#C9CBC3" opacity=".8"/>`;
  s += `<rect x="${x + 110}" y="${y + 56}" width="44" height="38" rx="4" fill="#3B4D44"/>`;
  // tables + chairs
  for (const [tx, ty] of [[x + 150, y + 410], [x + 560, y + 410], [x + 150, y + 600], [x + 590, y + 600]]) {
    s += `<circle cx="${tx}" cy="${ty}" r="44" fill="#2A3832" stroke="${C.lineStrong}"/>`;
    for (const a of [0, 90, 180, 270]) {
      const r = (a * Math.PI) / 180;
      s += `<rect x="${f(tx + Math.cos(r) * 66 - 13)}" y="${f(ty + Math.sin(r) * 66 - 13)}" width="26" height="26" rx="6" fill="#1E2924" stroke="${C.line}"/>`;
    }
  }
  s += `<rect x="${x + 640}" y="${y + 60}" width="200" height="120" rx="8" fill="#1E2924" stroke="${C.line}"/>`;
  s += `<circle cx="${x + 40}" cy="${y + h - 40}" r="22" fill="${MAT.leaf[0]}"/><circle cx="${x + w - 40}" cy="${y + 40}" r="22" fill="${MAT.leaf[0]}"/>`;
  // camera in the corner with its field of view
  s += `<path d="M${x + 14} ${y + 14} L${x + 520} ${y + h} L${x + w} ${y + h} L${x + w} ${y + 300}Z" fill="${C.mint}" opacity=".05"/>`;
  s += `<g transform="translate(${x + 14} ${y + 14}) rotate(40)"><rect x="-14" y="-10" width="34" height="20" rx="4" fill="${C.cream}" opacity=".9"/><path d="M20 -6 L30 -10 V10 L20 6Z" fill="${C.cream}" opacity=".9"/></g>`;
  // people as anonymous dots with a heading tick
  for (const [, px, py] of PLAN_PEOPLE) {
    s += `<circle cx="${px}" cy="${py}" r="11" fill="${C.cream}" opacity=".9"/><path d="M${px} ${py - 11} l0 -9" stroke="${C.cream}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
  }
  // No float layer: the simulated detection overlay (inline SVG) is this scene's top layer.
  return { base: s, float: "" };
}

/* ---------------------------------------------------------------- 5 · Crecimiento */
function sceneCrecimiento() {
  const P = iso({ x: 1040, y: 360 });
  let s = slab(P, 520, 520);
  s += flat(P, 0, 260, 520, 340, 0, MAT.walk[0]);
  s += flat(P, 0, 340, 520, 520, 0, MAT.street[0]);
  // the café, now busy
  s += box(P, 60, 50, 0, 260, 210, 150, MAT.wallLight);
  s += faceY(P, 260, 84, 236, 10, 84, "#2D3F37") + faceY(P, 260, 250, 296, 0, 76, "#0B110F");
  s += glow(...P(160, 260, 40), 110, 46, 0.3);
  for (let i = 0; i < 10; i++) {
    const x1 = 66 + i * 25, x2 = x1 + 25;
    s += poly([P(x1, 260, 116), P(x2, 260, 116), P(x2, 296, 92), P(x1, 296, 92)], i % 2 ? C.cream : C.mint, "none");
  }
  // growth bars in the world: dark blocks, only the rising tops carry the signal
  [[380, 96, 112], [380, 150, 76], [380, 204, 44]].forEach(([bx, by, bh]) => (s += box(P, bx, by, 0, 30, 30, bh, [C.mint, "#1E2924", "#16201C"], C.line)));
  // queue outside + tables on the sidewalk
  [[240, 300], [280, 316], [320, 330], [360, 346], [400, 362]].forEach(([qx, qy], i) => (s += person(P, qx, qy, 0, { op: 0.95 - i * 0.07 })));
  s += table(P, 110, 312, 20, 34) + person(P, 82, 330, 0, { h: 22, op: 0.8 }) + person(P, 150, 336, 0, { h: 22, op: 0.8 });
  s += person(P, 200, 420, 0, { op: 0.6 }) + person(P, 300, 460, 0, { op: 0.6 }) + tree(P, 470, 470);
  // float layer: the isotype's mint leg becomes the rising curve (real brand paths)
  let float = `<g transform="translate(600 690) scale(1.25) translate(0 10)"><path fill="${C.cream}" d="${LEG_BASE}"/><path fill="${C.mint}" d="${LEG_SIGNAL}"/></g>`;
  float += `<path d="M818 846 C 1000 846, 1120 700, 1210 560 S 1420 190, 1580 84" fill="none" stroke="${C.mint}" stroke-width="4" stroke-linecap="round"/>`;
  for (const [cx, cy] of [[1050, 790], [1210, 560], [1400, 250]]) float += `<circle cx="${cx}" cy="${cy}" r="8" fill="${C.bg}" stroke="${C.mint}" stroke-width="3"/>`;
  float += `<circle cx="1580" cy="84" r="80" fill="url(#mintglow)" opacity=".6"/>`;
  return { base: s, float };
}

const scenes = [scenePantalla, sceneCalle, sceneLocal, sceneLectura, sceneCrecimiento];
// Focal subject of each scene in scene units. Desktop: the camera dives toward it.
// Mobile: a 600 x 1000 window placed so the subject sits at 32 % from the top,
// above the copy panel that phones show in the lower half. Areas outside the
// 1600 x 1000 frame are transparent and blend into the Deep Black page.
const FOCUS = [[1010, 470], [930, 500], [1020, 500], LECTURA.focus, [1000, 520]];
const MOBILE_VIEW = FOCUS.map(([cx, cy]) => [Math.round(cx - 300), Math.round(cy - 320), 600, 1000]);
// Scene 1: the phone is 540 units tall, so the default window put its top edge
// under the header. Start the window higher so the whole phone clears it.
MOBILE_VIEW[0][1] = 20;
const DESKTOP_VIEW = [0, 0, 1600, 1000];

// Zoom-through seams between consecutive scenes (scene units). The engine
// (lib/scroll-world) turns them into transform + opacity only:
//   dive: the camera flies into `at` (outgoing scene) and the next island grows out of it;
//   rise: the room floor of the outgoing scene (`at`, `k` = room units / plan px) flattens into the plan;
//   fold: the plan folds back in isometric onto the café roof of the incoming scene (`at`, `k`).
const ROOM_C = [1010, 580]; // scene 3: centre of the 560 x 560 floor, P(280, 280, 0)
const PLAN_C = [PLAN.x + PLAN.w / 2, PLAN.y + PLAN.h / 2]; // scene 4: centre of the plan
const ROOF_C = [1070, 383]; // scene 5: top face of the café box, P(190, 155, 150)
const SEAMS = [
  { kind: "dive", at: [1010, 420] }, // 1 → 2: into the phone screen
  { kind: "dive", at: [927, 461] }, // 2 → 3: through the café door, P(166, 250, 32)
  { kind: "rise", at: ROOM_C, center: PLAN_C, k: [560 / PLAN.w, 560 / PLAN.h] }, // 3 → 4
  { kind: "fold", at: ROOF_C, center: PLAN_C, k: [260 / PLAN.w, 210 / PLAN.h] }, // 4 → 5
];

// Composite (vignette, flattened): hero poster and the no-JS scene list.
const composite = ([x, y, w, h], W, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${W}" height="${(W * h) / w}">${defs}<rect width="1600" height="1000" fill="url(#vig)"/>${body}</svg>`;
// Layer (transparent, for the engine): the vignette moves to CSS behind the
// scenes, and the window edges fade out in the image itself so a scaled-down
// island never shows a hard rectangle while it grows out of the previous scene.
function layer([x, y, w, h], W, body, [fx, fy]) {
  const stops = (e) =>
    `<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${e}" stop-color="#fff"/><stop offset="${1 - e}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>`;
  const m = (id, grad) =>
    `<mask id="${id}" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${grad})"/></mask>`;
  const edge =
    `<defs><linearGradient id="fadeX" x1="0" y1="0" x2="1" y2="0">${stops(fx)}</linearGradient>` +
    `<linearGradient id="fadeY" x1="0" y1="0" x2="0" y2="1">${stops(fy)}</linearGradient>${m("mx", "fadeX")}${m("my", "fadeY")}</defs>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${W}" height="${(W * h) / w}">${defs}${edge}<g mask="url(#my)"><g mask="url(#mx)">${body}</g></g></svg>`;
}

scenes.forEach((fn, i) => {
  const { base, float } = fn();
  const n = i + 1;
  const views = [["", DESKTOP_VIEW, 1600, [0.05, 0.07]], ["-m", MOBILE_VIEW[i], 600, [0.08, 0.06]]];
  for (const [suffix, view, W, fade] of views) {
    writeFileSync(resolve(OUT, `scene-${n}${suffix}.svg`), composite(view, W, base + float));
    writeFileSync(resolve(OUT, `scene-${n}-base${suffix}.svg`), layer(view, W, base, fade));
    if (float) writeFileSync(resolve(OUT, `scene-${n}-float${suffix}.svg`), layer(view, W, float, fade));
  }
});
writeFileSync(
  resolve(root, "content/world.views.json"),
  JSON.stringify({ focus: FOCUS, mobileView: MOBILE_VIEW, desktopView: DESKTOP_VIEW, seams: SEAMS, hasFloat: scenes.map((fn) => !!fn().float) }) + "\n"
);
console.log("scenes written:", scenes.length);
