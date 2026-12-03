// Roman numerals that turn into each other through a star of shards (Matías, 2026-12-02, reference:
// Gestelt's process numerals). Pure geometry, shared by the server (each step's still numeral) and
// the client (the pinned numeral that morphs with the scroll, components/home/StepsMorph).
//
// Every shape is the same 18 triangles in a 320 × 320 box, so any two shapes can be blended vertex
// by vertex. A numeral is up to three bars (slots left, centre, right); each bar is an I-beam of
// three rectangles (top serif, stem, bottom serif) = 6 triangles. The star has six blades of three
// triangles each (a shard split in two, plus a splinter beside it). Bar j feeds the two blades that
// point out of its side of the box, its top half the upper blade and its bottom half the lower one,
// so the bars burst outwards and gather back. A bar that a numeral does not use collapses to a point
// at the centre and grows out of the star.
type P = [number, number];
type Tri = [P, P, P];

const C = 160;
const TOP = 40;
const BOTTOM = 280;
const SERIF = 24;
const STEM = 17;
const SERIF_W = 36;
// bar centres per numeral, by slot (left, centre, right); null = unused
const LAYOUT: Record<1 | 2 | 3, (number | null)[]> = {
  1: [null, 160, null],
  2: [124, null, 196],
  3: [88, 160, 232],
};
// blade angles (degrees, SVG y down): [upper, lower] for each slot
const BLADES: [number, number][] = [
  [210, 150],
  [270, 90],
  [330, 30],
];

const rect = (x0: number, y0: number, x1: number, y1: number): Tri[] => [
  [[x0, y0], [x1, y0], [x1, y1]],
  [[x0, y0], [x1, y1], [x0, y1]],
];
const point = (x: number, y: number): Tri => [[x, y], [x, y], [x, y]];

function bar(cx: number | null): Tri[] {
  if (cx === null) return Array.from({ length: 6 }, () => point(C, C));
  const [top1, top2] = rect(cx - SERIF_W, TOP, cx + SERIF_W, TOP + SERIF);
  const [stem1, stem2] = rect(cx - STEM, TOP + SERIF, cx + STEM, BOTTOM - SERIF);
  const [bot1, bot2] = rect(cx - SERIF_W, BOTTOM - SERIF, cx + SERIF_W, BOTTOM);
  // upper half first (top serif + upper stem triangle), then the lower half
  return [top1, top2, stem1, stem2, bot1, bot2];
}

const u = (deg: number, r: number): P => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)];

function blade(deg: number): Tri[] {
  const inner = u(deg, 10);
  const tip = u(deg, 146);
  const s1 = u(deg + 17, 58);
  const s2 = u(deg - 12, 44);
  return [
    [inner, s1, tip],
    [inner, tip, s2],
    // the splinter flying beside the blade
    [u(deg + 30, 84), u(deg + 24, 122), u(deg + 36, 104)],
  ];
}

function numeral(n: 1 | 2 | 3): Tri[] {
  return LAYOUT[n].flatMap(bar);
}

function star(rot: number): Tri[] {
  return BLADES.flatMap(([up, down]) => [...blade(up + rot), ...blade(down + rot)]);
}

const lerpTri = (a: Tri, b: Tri, t: number): Tri =>
  a.map((p, i) => [p[0] + (b[i][0] - p[0]) * t, p[1] + (b[i][1] - p[1]) * t]) as Tri;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function toPath(tris: Tri[]) {
  let d = "";
  for (const [a, b, c] of tris) {
    if (a[0] === b[0] && a[1] === b[1] && b[0] === c[0] && b[1] === c[1]) continue;
    d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z`;
  }
  return d;
}

/** The still numeral I, II or III as an SVG path (viewBox 0 0 320 320). */
export function numeralPath(n: 1 | 2 | 3) {
  return toPath(numeral(n));
}

/** s from 0 (I) to 2 (III): between whole numbers the shape goes numeral → star → next numeral. */
export function morphPath(s: number) {
  const x = Math.min(2, Math.max(0, s));
  const k = Math.min(1, Math.floor(x)) as 0 | 1;
  const t = x - k;
  if (t <= 0) return numeralPath((k + 1) as 1 | 2);
  if (t >= 1) return numeralPath((k + 2) as 2 | 3);
  const from = numeral((k + 1) as 1 | 2);
  const to = numeral((k + 2) as 2 | 3);
  // the star turns a quarter while it is formed, so the shards seem to spin out and back
  const sp = star(-45 + t * 90);
  const tris = t < 0.5 ? from.map((a, i) => lerpTri(a, sp[i], ease(t * 2))) : sp.map((a, i) => lerpTri(a, to[i], ease(t * 2 - 1)));
  return toPath(tris);
}
