// "Tu local" in 3D (a café-restaurant): the street, the facade, the room inside and the people in it, built from
// primitives in AVRA's palette (no model files to download). The journey (components/Journey3D)
// moves a camera through it with the scroll: phone → street → door → room → overhead reading →
// aerial growth. Like lib/isotype-3d, it takes the three.js namespace as a parameter, so nothing
// here pulls three into a bundle until the journey asks for it.
//
// Performance: static geometry is merged per material (about 30 draw calls for the whole block),
// lambert flat shading, three warm point lights, fake blob shadows instead of shadow maps.
// Everything that looks like data is a labelled simulation; people are faceless silhouettes.
import type * as T from "three";

type Three = typeof T;
type Merge = (geometries: T.BufferGeometry[], useGroups?: boolean) => T.BufferGeometry | null;

export type CvPerson = { id: string; x: number; z: number; h: number; role: "staff" | "guest" | "queue" | "client" };
export type CvZone = { id: string; label: string; x0: number; z0: number; x1: number; z1: number };
export type CvTable = { id: string; x: number; z: number; busy: boolean };
export type Cafe = {
  scene: T.Scene;
  /** people inside the room, for the vision overlay (positions in metres, floor at y = 0) */
  people: CvPerson[];
  zones: CvZone[];
  tables: CvTable[];
  /** progress 0–1 along the journey and time in seconds; moves everything that is not the camera */
  update(p: number, t: number): void;
  dispose(): void;
};

// Palette (brand tokens + darker tones of Deep Black for the night street)
const C = {
  asphalt: 0x0e1512,
  sidewalk: 0x1b2420,
  curb: 0x2a352f,
  dash: 0x4a5750,
  wall: 0x27332d,
  wallIn: 0x2c3832,
  neighborA: 0x161e1a,
  neighborB: 0x1a231f,
  winDim: 0x1f2b25,
  winWarm: 0xc99a5c,
  winShop: 0x5c4e38,
  floor: 0x262f2a,
  wood: 0x3a4640,
  cream: 0xe9e8e1,
  metal: 0x434f49,
  shade: 0x101613,
  bulb: 0xfff1cf,
  leaf: 0x1f3a2c,
  mint: 0x00e676,
  mintDeep: 0x007a3d,
  skin: 0xe3e0d7,
  people: [0xd5d8d1, 0x8f9a94, 0x5e6a64, 0xb9beb6, 0x76827c],
};

// Deterministic pseudo-random, so every visit (and every poster) shows the same block.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function canvasTexture(THREE: Three, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// `heat`: the Mint heat map over the floor for the overhead reading (Computer Vision). Off on the
// Home since v4 (the pitch no longer includes it); the Vision service page can turn it on.
export function buildCafe(THREE: Three, mergeGeometries: Merge, opts: { font: string; mobile: boolean; heat?: boolean }): Cafe {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0f0d);
  scene.fog = new THREE.Fog(0x0b0f0d, 26, 78);
  const disposables: { dispose(): void }[] = [];
  const rand = rng(7);
  const F = opts.font;

  // ── materials ────────────────────────────────────────────────────────────
  const lam = (color: number, extra: T.MeshLambertMaterialParameters = {}) => {
    const m = new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra });
    disposables.push(m);
    return m;
  };
  const basic = (color: number, extra: T.MeshBasicMaterialParameters = {}) => {
    const m = new THREE.MeshBasicMaterial({ color, ...extra });
    disposables.push(m);
    return m;
  };

  const floorTex = canvasTexture(THREE, 256, 256, (g) => {
    g.fillStyle = "#262f2a";
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#303b35";
    g.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(5, 4.5);
  const stripes = canvasTexture(THREE, 256, 32, (g) => {
    for (let i = 0; i < 16; i++) {
      g.fillStyle = i % 2 ? "#eeeee6" : "#00e676";
      g.fillRect(i * 16, 0, 16, 32);
    }
  });
  const sign = canvasTexture(THREE, 512, 128, (g) => {
    g.fillStyle = "#0b0f0d";
    g.fillRect(0, 0, 512, 128);
    g.fillStyle = "#00e676";
    g.beginPath(); g.arc(150, 64, 14, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f8f8f6";
    g.font = `700 62px ${F}`;
    g.textBaseline = "middle";
    g.fillText("Tu local", 180, 68);
  });
  const menu = canvasTexture(THREE, 512, 192, (g) => {
    g.fillStyle = "#121916";
    g.fillRect(0, 0, 512, 192);
    g.fillStyle = "#00e676";
    g.font = `700 34px ${F}`;
    g.fillText("Menú del día", 28, 50);
    g.fillStyle = "rgba(248,248,246,0.8)";
    for (let i = 0; i < 4; i++) {
      g.fillRect(28, 78 + i * 26, 220 + ((i * 53) % 120), 8);
      g.fillRect(420, 78 + i * 26, 60, 8);
    }
  });
  // The street beat (2026-12-02 v5): two identical shops side by side, one with no website and one with.
  const chip = (text: string, bg: string, fg: string, dot: string, size = 50) =>
    canvasTexture(THREE, 512, 128, (g) => {
      g.fillStyle = bg;
      g.beginPath(); g.roundRect(8, 16, 496, 96, 48); g.fill();
      g.fillStyle = dot;
      g.beginPath(); g.arc(64, 64, 14, 0, Math.PI * 2); g.fill();
      g.fillStyle = fg;
      g.font = `700 ${size}px ${F}`;
      g.textBaseline = "middle";
      g.fillText(text, 94, 68);
    });
  const noWebTex = chip("Sin web", "#3a2523", "#f3d9d5", "#d9776c");
  const webTex = chip("tulocal.com.ar", "#0b0f0d", "#f8f8f6", "#00e676");
  const thinkTex = chip("¿Y los clientes?", "#3a2523", "#f3d9d5", "#d9776c", 44);
  const lookTex = chip("¡Van al de al lado!", "#3a2523", "#f3d9d5", "#d9776c", 38);
  disposables.push(noWebTex, webTex, thinkTex, lookTex);
  // The first beat (Matías, 2026-12-02 v3: "una persona viendo su página web, se interesa en el
  // producto y entra al local"): a hand holds a phone with the café's own website. The page scrolls
  // from the product to the "Cómo llegar" button, the thumb taps it, the map opens, and the camera
  // goes through the screen to the street. The page is one tall texture seen through a window
  // (texture offset), so nothing is redrawn while it scrolls. Labelled EJEMPLO.
  const croissant = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
    // seven puffed layers on a crescent, lit from the upper left (same drawing as components/home/Croissant)
    const k = s / 62;
    const L: [number, number, number, number, number][] = [
      [-56, 22, 9, 12, -62], [56, 22, 9, 12, 62], [-42, 3, 13, 18, -45], [42, 3, 13, 18, 45],
      [-25, -10, 16, 23, -24], [25, -10, 16, 23, 24], [0, -15, 19, 27, 0],
    ];
    g.save();
    g.fillStyle = "rgba(70,35,10,0.28)";
    g.beginPath(); g.ellipse(cx, cy + 40 * k, 62 * k, 6 * k, 0, 0, Math.PI * 2); g.fill();
    for (const [x, y, rx, ry, r] of L) {
      g.save();
      g.translate(cx + x * k, cy + y * k);
      g.rotate((r * Math.PI) / 180);
      const rg = g.createRadialGradient(-rx * k * 0.3, -ry * k * 0.45, 1, 0, 0, Math.max(rx, ry) * k * 1.15);
      rg.addColorStop(0, "#ffe29a"); rg.addColorStop(0.38, "#eeb257"); rg.addColorStop(0.75, "#c27a2c"); rg.addColorStop(1, "#8a4a16");
      g.fillStyle = rg;
      g.strokeStyle = "rgba(110,55,14,0.65)";
      g.lineWidth = Math.max(1, k * 1.1);
      g.beginPath(); g.ellipse(0, 0, rx * k, ry * k, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "rgba(255,244,200,0.55)";
      g.beginPath(); g.ellipse(-rx * k * 0.28, -ry * k * 0.42, rx * k * 0.38, ry * k * 0.2, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    g.restore();
  };
  const PAGE_H = 1520;
  const pageTex = canvasTexture(THREE, 360, PAGE_H, (g) => {
    const ink = "#2a1f17";
    g.fillStyle = "#f6f1e9";
    g.fillRect(0, 0, 360, PAGE_H);
    // nav
    g.fillStyle = "#00a856";
    g.beginPath(); g.arc(32, 38, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = ink;
    g.font = `700 22px ${F}`;
    g.fillText("Tu local", 50, 46);
    g.fillRect(300, 30, 28, 3); g.fillRect(300, 38, 28, 3); g.fillRect(300, 46, 28, 3);
    // the product, large
    const hero = g.createLinearGradient(0, 76, 0, 396);
    hero.addColorStop(0, "#f7d9a8");
    hero.addColorStop(1, "#e2a85e");
    g.fillStyle = hero;
    g.beginPath(); g.roundRect(16, 76, 328, 320, 22); g.fill();
    croissant(g, 180, 238, 62);
    g.fillStyle = "rgba(255,255,255,0.88)";
    g.beginPath(); g.roundRect(32, 94, 158, 32, 16); g.fill();
    g.fillStyle = ink;
    g.font = `600 15px ${F}`;
    g.fillText("Recién horneadas", 46, 116);
    g.font = `700 30px ${F}`;
    ["Medialunas de", "manteca, todos", "los días."].forEach((l, i) => g.fillText(l, 20, 448 + i * 36));
    g.fillStyle = "rgba(42,31,23,0.7)";
    g.font = `500 17px ${F}`;
    g.fillText("Salen del horno a las 8 y a las 17.", 20, 580);
    // product card
    g.fillStyle = "#ffffff";
    g.beginPath(); g.roundRect(16, 612, 328, 200, 20); g.fill();
    g.fillStyle = "#f7e2c0";
    g.beginPath(); g.arc(78, 680, 42, 0, Math.PI * 2); g.fill();
    croissant(g, 78, 676, 24);
    g.fillStyle = ink;
    g.font = `700 20px ${F}`;
    g.fillText("Desayuno", 138, 664);
    g.fillText("de la casa", 138, 690);
    g.fillStyle = "rgba(42,31,23,0.7)";
    g.font = `500 15px ${F}`;
    g.fillText("Café con leche y", 138, 716);
    g.fillText("2 medialunas", 138, 736);
    g.fillStyle = "rgba(42,31,23,0.1)";
    g.fillRect(32, 756, 296, 2);
    g.fillStyle = "#00a856";
    g.beginPath(); g.arc(40, 784, 6, 0, Math.PI * 2); g.fill();
    g.fillStyle = ink;
    g.font = `600 15px ${F}`;
    g.fillText("Abierto ahora · hasta las 20 h", 54, 790);
    // the one button
    g.fillStyle = "#00e676";
    g.beginPath(); g.roundRect(16, 830, 328, 72, 36); g.fill();
    g.fillStyle = "#0b0f0d";
    g.beginPath(); g.arc(118, 860, 9, Math.PI, 0); g.lineTo(118, 880); g.closePath(); g.fill();
    g.fillStyle = "#00e676";
    g.beginPath(); g.arc(118, 860, 3.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#0b0f0d";
    g.font = `700 22px ${F}`;
    g.fillText("Cómo llegar", 138, 874);
    // the map that opens
    g.fillStyle = "#e3ece6";
    g.beginPath(); g.roundRect(16, 940, 328, 460, 22); g.fill();
    g.save();
    g.beginPath(); g.roundRect(16, 940, 328, 460, 22); g.clip();
    g.strokeStyle = "#ffffff";
    g.lineWidth = 18;
    for (const [x0, y0, x1, y1] of [[16, 1060, 344, 1020], [16, 1250, 344, 1300], [110, 940, 140, 1400], [250, 940, 270, 1400]]) {
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    }
    g.strokeStyle = "#00a856";
    g.lineWidth = 7;
    g.setLineDash([14, 10]);
    g.beginPath(); g.moveTo(132, 1360); g.lineTo(128, 1262); g.lineTo(256, 1282); g.lineTo(262, 1130); g.stroke();
    g.setLineDash([]);
    g.restore();
    g.fillStyle = "#2a1f17";
    g.beginPath(); g.arc(132, 1360, 10, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(132, 1360, 4, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#00a856";
    g.beginPath(); g.arc(262, 1104, 20, Math.PI * 0.95, Math.PI * 0.05); g.lineTo(262, 1140); g.closePath(); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(262, 1102, 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.roundRect(150, 1004, 178, 40, 20); g.fill();
    g.fillStyle = ink;
    g.font = `700 16px ${F}`;
    g.fillText("Tu local · a 300 m", 164, 1030);
    g.fillStyle = "rgba(42,31,23,0.5)";
    g.font = `600 14px ${F}`;
    g.fillText("EJEMPLO", 146, 1460);
  });
  // browser bar: fixed on top of the page window
  const barTex = canvasTexture(THREE, 360, 110, (g) => {
    g.fillStyle = "#f6f1e9";
    g.fillRect(0, 0, 360, 110);
    g.fillStyle = "#2a1f17";
    g.font = `600 17px ${F}`;
    g.fillText("9:41", 26, 32);
    g.fillRect(292, 20, 40, 13);
    g.fillStyle = "#ffffff";
    g.beginPath(); g.roundRect(16, 52, 328, 44, 22); g.fill();
    g.strokeStyle = "rgba(42,31,23,0.12)";
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = "rgba(42,31,23,0.6)";
    g.fillRect(118, 70, 11, 9);
    g.font = `500 17px ${F}`;
    g.fillStyle = "#2a1f17";
    g.fillText("tulocal.com.ar", 136, 81);
  });
  const heatTex = canvasTexture(THREE, 256, 256, (g) => {
    const blob = (x: number, y: number, r: number, a: number) => {
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, `rgba(0,230,118,${a})`);
      rg.addColorStop(1, "rgba(0,230,118,0)");
      g.fillStyle = rg;
      g.fillRect(0, 0, 256, 256);
    };
    // room coordinates → texture: x [-4.8, 4.8] → [0, 256], z [-8.8, -0.2] → [0, 256]
    const X = (x: number) => ((x + 4.8) / 9.6) * 256;
    const Z = (z: number) => ((z + 8.8) / 8.6) * 256;
    blob(X(0), Z(-5.4), 70, 0.85); // queue at the till
    blob(X(-3.3), Z(-2.1), 52, 0.5);
    blob(X(2.5), Z(-1.9), 48, 0.45);
    blob(X(3.3), Z(-4.4), 50, 0.55);
    blob(X(-3.3), Z(-4.8), 44, 0.35);
    blob(X(0), Z(-0.6), 46, 0.4); // entrance
  });
  disposables.push(floorTex, stripes, sign, menu, pageTex, barTex, heatTex);

  const M = {
    asphalt: lam(C.asphalt),
    sidewalk: lam(C.sidewalk),
    curb: lam(C.curb),
    dash: basic(C.dash),
    wall: lam(C.wall),
    wallIn: lam(C.wallIn),
    nA: lam(C.neighborA),
    nB: lam(C.neighborB),
    winDim: basic(C.winDim),
    winWarm: basic(C.winWarm),
    winShop: basic(C.winShop),
    floor: new THREE.MeshLambertMaterial({ map: floorTex }),
    wood: lam(C.wood),
    cream: lam(C.cream),
    metal: lam(C.metal),
    shade: lam(C.shade),
    bulb: basic(C.bulb),
    leaf: lam(C.leaf),
    mint: basic(C.mint),
    skin: lam(C.skin),
    people: C.people.map((c) => lam(c)),
    blob: basic(0x000000, { transparent: true, opacity: 0.38, depthWrite: false }),
    awning: new THREE.MeshLambertMaterial({ map: stripes }),
    sign: basic(0xffffff, { map: sign }),
    menu: basic(0xffffff, { map: menu }),
    glass: basic(0x9dffcf, { transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }),
  };
  disposables.push(M.floor, M.awning);
  const noWebMat = basic(0xffffff, { map: noWebTex, transparent: true });
  const webMat = basic(0xffffff, { map: webTex, transparent: true });

  // ── geometry bins (merged per material at the end) ─────────────────────────
  const bins = new Map<T.Material, T.BufferGeometry[]>();
  const put = (mat: T.Material, g: T.BufferGeometry) => {
    if (!bins.has(mat)) bins.set(mat, []);
    bins.get(mat)!.push(g);
  };
  /** box standing on y (its base at y), centred on x/z */
  const box = (mat: T.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (ry) g.rotateY(ry);
    g.translate(x, y + h / 2, z);
    put(mat, g);
  };
  const cyl = (mat: T.Material, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 10) => {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg);
    g.translate(x, y + h / 2, z);
    put(mat, g);
  };
  const ball = (mat: T.Material, r: number, x: number, y: number, z: number, seg = 8) => {
    const g = new THREE.SphereGeometry(r, seg, Math.max(4, seg - 2));
    g.translate(x, y, z);
    put(mat, g);
  };
  const disc = (mat: T.Material, r: number, x: number, y: number, z: number) => {
    const g = new THREE.CircleGeometry(r, 18);
    g.rotateX(-Math.PI / 2);
    g.translate(x, y, z);
    put(mat, g);
  };
  const quad = (mat: T.Material, w: number, h: number, x: number, y: number, z: number, ry = 0) => {
    const g = new THREE.PlaneGeometry(w, h);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    put(mat, g);
  };

  // ── street ───────────────────────────────────────────────────────────────
  {
    const g = new THREE.PlaneGeometry(160, 160);
    g.rotateX(-Math.PI / 2);
    put(M.asphalt, g);
  }
  box(M.sidewalk, 90, 0.12, 4, 0, 0, 2);
  box(M.curb, 90, 0.15, 0.18, 0, 0, 4.05);
  box(M.sidewalk, 90, 0.12, 4, 0, 0, 16);
  box(M.curb, 90, 0.15, 0.18, 0, 0, 13.95);
  for (let x = -44; x <= 44; x += 4) box(M.dash, 1.8, 0.01, 0.14, x, 0.005, 9);

  // neighbours and the block across the street, with windows
  const facadeWindows = (x0: number, x1: number, y0: number, y1: number, z: number, face: 1 | -1) => {
    for (let y = y0; y < y1 - 0.6; y += 1.5) {
      for (let x = x0 + 0.6; x < x1 - 0.6; x += 1.4) {
        const mat = rand() < 0.16 ? M.winWarm : M.winDim;
        quad(mat, 0.8, 0.9, x + 0.4, y + 0.45, z + face * 0.02, face === 1 ? 0 : Math.PI);
      }
    }
  };
  box(M.nA, 10, 9.5, 10, -10.7, 0, -5.2);
  facadeWindows(-15.7, -5.7, 4.6, 9.5, -0.2, 1);
  box(M.nB, 9.4, 7, 10, 10.4, 0, -5.2);
  facadeWindows(5.7, 15.1, 4.6, 7, -0.2, 1);
  // ground floor shops of the neighbours: a lit window each, so the street reads as commercial
  const greyAwning = lam(0x6a766f);
  // The shop next door, identical to the café on the outside but with no website: dark windows, a
  // plain grey awning, and a tag that says so. The café gets the address of its site instead.
  for (const sx of [-1, 1]) quad(M.winShop, 2.9, 2.2, -10.7 + sx * 2.85, 1.8, -0.18);
  box(M.shade, 1.5, 2.5, 0.12, -10.7, 0, -0.16);
  quad(M.sign, 2.8, 0.7, -10.7, 3.55, -0.16);
  {
    const g = new THREE.BoxGeometry(8.6, 0.06, 1.4);
    g.rotateX(0.32);
    g.translate(-10.7, 3.05, 0.66);
    put(greyAwning, g);
  }
  quad(noWebMat, 2.6, 0.65, -10.7, 4.55, 0.3);
  quad(M.winDim, 3.2, 1.8, 10.4, 1.6, -0.18);
  box(M.nB, 12, 14, 9, -14, 0, 24);
  box(M.nA, 10, 10, 9, 0, 0, 24);
  box(M.nB, 12, 16, 9, 14, 0, 24);
  facadeWindows(-20, -8, 1.2, 14, 19.5, -1);
  facadeWindows(-5, 5, 1.2, 10, 19.5, -1);
  facadeWindows(8, 20, 1.2, 16, 19.5, -1);
  box(M.nA, 14, 12, 10, -26, 0, -6);
  box(M.nB, 14, 9, 10, 26, 0, -6);

  // street lamps and trees
  for (const x of [-7.5, 7.5, 22]) {
    cyl(M.metal, 0.06, 0.08, 4.6, x, 0.12, 3.5, 8);
    box(M.metal, 1.1, 0.08, 0.08, x - 0.5, 4.6, 3.5);
    ball(M.bulb, 0.16, x - 1, 4.55, 3.5, 8);
  }
  for (const [x, z] of [[-18, 3.2], [16, 3.2], [-22, 15.2], [12, 15.2]]) {
    cyl(M.wood, 0.1, 0.14, 1.6, x, 0.12, z, 6);
    ball(M.leaf, 1.1, x, 2.4, z, 6);
    disc(M.blob, 1.1, x, 0.13, z);
  }

  // ── the café: 10 × 9 m, 4.2 m high, facade on z = 0, door at x = 0 ──────────
  const H = 4.2;
  const t = 0.2;
  box(M.wall, 10, H, t, 0, 0, -9 + t / 2); // back
  box(M.wall, t, H, 9, -5 + t / 2, 0, -4.5); // left
  box(M.wall, t, H, 9, 5 - t / 2, 0, -4.5); // right
  // front, around the door (x ±0.75, 2.5 m) and two windows (|x| 1.4–4.3, y 0.7–2.9)
  box(M.wall, 0.7, H, t, -4.65, 0, -t / 2);
  box(M.wall, 0.7, H, t, 4.65, 0, -t / 2);
  box(M.wall, 0.65, H, t, -1.075, 0, -t / 2);
  box(M.wall, 0.65, H, t, 1.075, 0, -t / 2);
  for (const sx of [-1, 1]) {
    box(M.wall, 2.9, 0.7, t, sx * 2.85, 0, -t / 2);
    box(M.wall, 2.9, H - 2.9, t, sx * 2.85, 2.9, -t / 2);
    quad(M.glass, 2.9, 2.2, sx * 2.85, 1.8, -0.1);
  }
  box(M.wall, 1.5, H - 2.5, t, 0, 2.5, -t / 2);
  box(M.mint, 1.5, 0.02, 0.5, 0, 0.12, 0.15); // the threshold: where the click becomes a visit
  quad(M.sign, 2.8, 0.7, 0, 3.55, 0.02);
  quad(webMat, 3.2, 0.8, 0, 4.55, 0.3); // the café's website, hanging over the door
  // awning: striped, slanted towards the street
  {
    const g = new THREE.BoxGeometry(10.2, 0.06, 1.5);
    g.rotateX(0.32);
    g.translate(0, 3.05, 0.72);
    put(M.awning, g);
  }

  // ── inside ───────────────────────────────────────────────────────────────
  {
    const g = new THREE.PlaneGeometry(9.6, 8.6);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0.015, -4.5);
    put(M.floor, g);
  }
  // counter with the till, a display and the coffee machine; Mint strip on its front
  box(M.wood, 4.6, 1.02, 0.9, -2.2, 0, -7.3);
  box(M.cream, 4.7, 0.05, 1, -2.2, 1.02, -7.3);
  box(M.mint, 4.6, 0.04, 0.02, -2.2, 0.9, -6.84);
  box(M.metal, 0.42, 0.26, 0.36, -0.55, 1.07, -7.3);
  box(M.glass, 1.4, 0.45, 0.8, -3.6, 1.07, -7.3);
  for (let k = 0; k < 5; k++) {
    const g = new THREE.TorusGeometry(0.07, 0.034, 6, 9, 4.1);
    g.rotateX(-Math.PI / 2);
    g.translate(-4.1 + k * 0.25, 1.13, -7.3 + (k % 2 ? 0.12 : -0.1));
    put(lam(0xd9954a), g);
  }
  box(M.metal, 0.8, 0.6, 0.5, -1.7, 1.07, -7.6);
  box(M.wood, 4.4, 0.06, 0.4, -2.2, 2.2, -8.7);
  box(M.wood, 4.4, 0.06, 0.4, -2.2, 1.6, -8.7);
  quad(M.menu, 3.2, 1.2, 2.2, 2.7, -8.88);
  // plants
  for (const [x, z] of [[-4.4, -0.7], [4.4, -0.7], [4.4, -8.4]]) {
    cyl(M.metal, 0.22, 0.17, 0.5, x, 0, z, 8);
    ball(M.leaf, 0.45, x, 0.95, z, 6);
  }

  // tables (x, z) with two chairs each and a pendant lamp above
  const TABLES: [number, number][] = [[-3.3, -2.1], [2.5, -1.9], [3.3, -4.4], [-3.3, -4.8], [2.6, -6.9]];
  const seated: { x: number; z: number; face: number }[] = [];
  const tables: CvTable[] = [];
  // food and drink on the tables (v5: "dale más vida"): coffee with steam, croissants, a sandwich, a slice of
  // cake and orange juice; every table is a little different
  const breadMat = lam(0xd9954a);
  const coffeeMat = lam(0x5a3920);
  const cakeMat = lam(0xe9a3a8);
  const juiceMat = lam(0xf08a24);
  const lettuceMat = lam(0x5fae4a);
  const steamMat = basic(0xffffff, { transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending });
  const steam: { mesh: T.Mesh; phase: number }[] = [];
  const addMug = (cx: number, cz: number, ph: number) => {
    cyl(M.cream, 0.11, 0.1, 0.015, cx, 0.79, cz, 12);
    cyl(M.cream, 0.065, 0.05, 0.09, cx, 0.805, cz, 10);
    cyl(coffeeMat, 0.058, 0.058, 0.01, cx, 0.89, cz, 10);
    box(M.cream, 0.03, 0.05, 0.02, cx + 0.085, 0.82, cz);
    for (let k = 0; k < 2; k++) {
      const geo = new THREE.CylinderGeometry(0.012, 0.03, 0.22, 6, 1, true);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, steamMat);
      mesh.position.set(cx + (k ? 0.015 : -0.015), 1.0, cz);
      scene.add(mesh);
      steam.push({ mesh, phase: ph + k * 0.5 });
    }
  };
  const addPlate = (cx: number, cz: number, kind: number) => {
    cyl(M.cream, 0.17, 0.15, 0.02, cx, 0.79, cz, 14);
    if (kind === 0) {
      // croissant: a fat arc of dough
      const g = new THREE.TorusGeometry(0.085, 0.042, 6, 10, 4.1);
      g.rotateX(-Math.PI / 2);
      g.translate(cx, 0.86, cz);
      put(breadMat, g);
    } else if (kind === 1) {
      box(breadMat, 0.24, 0.045, 0.15, cx, 0.81, cz);
      box(lettuceMat, 0.26, 0.02, 0.17, cx, 0.855, cz);
      box(breadMat, 0.24, 0.045, 0.15, cx, 0.875, cz);
    } else {
      const g = new THREE.CylinderGeometry(0.11, 0.11, 0.075, 10, 1, false, 0, 1.25);
      g.translate(cx, 0.855, cz);
      put(cakeMat, g);
      const t = new THREE.CylinderGeometry(0.112, 0.112, 0.012, 10, 1, false, 0, 1.25);
      t.translate(cx, 0.9, cz);
      put(M.cream, t);
    }
  };
  TABLES.forEach(([x, z], i) => {
    cyl(M.metal, 0.22, 0.26, 0.03, x, 0.015, z, 12);
    cyl(M.metal, 0.05, 0.05, 0.72, x, 0.03, z, 6);
    cyl(M.cream, 0.55, 0.55, 0.05, x, 0.74, z, 18);
    disc(M.blob, 0.85, x, 0.02, z);
    for (const s of [-1, 1]) {
      const cx = x + s * 0.85;
      box(M.wood, 0.44, 0.06, 0.44, cx, 0.44, z);
      box(M.wood, 0.06, 0.5, 0.44, cx + s * 0.22, 0.5, z);
      cyl(M.metal, 0.03, 0.03, 0.44, cx, 0, z, 5);
      // most chairs are taken
      if ((i + (s > 0 ? 1 : 0)) % 3 !== 2) seated.push({ x: cx, z, face: -s });
    }
    // what is on this table
    addMug(x - 0.3, z + 0.12, i * 0.31);
    if (i % 3 === 0) { addPlate(x + 0.22, z - 0.08, 0); addMug(x + 0.3, z + 0.18, i * 0.31 + 0.4); }
    else if (i % 3 === 1) { addPlate(x + 0.22, z - 0.08, 1); cyl(juiceMat, 0.045, 0.04, 0.12, x + 0.05, 0.79, z + 0.2, 8); }
    else { addPlate(x + 0.22, z - 0.08, 2); addPlate(x - 0.12, z - 0.2, 0); }
    tables.push({ id: `Mesa ${i + 1}`, x, z, busy: [0, 1].some((k) => (i + k) % 3 !== 2) });
    // pendant
    box(M.metal, 0.02, H - 3.05, 0.02, x, 3.05, z);
    cyl(M.shade, 0.07, 0.3, 0.28, x, 2.78, z, 12);
    disc(M.bulb, 0.24, x, 2.775, z);
  });

  // ── people ───────────────────────────────────────────────────────────────
  // A person is a capsule body and a ball head: anonymous on purpose (no faces anywhere).
  const people: CvPerson[] = [];
  let pid = 0;
  const nextId = () => `P-${String(++pid).padStart(2, "0")}`;
  const standing = (x: number, z: number, mat: T.Material, h = 1.72) => {
    const s = h / 1.72;
    const g = new THREE.CapsuleGeometry(0.22 * s, 0.92 * s, 3, 8);
    g.translate(x, (0.22 + 0.46) * s * 1 + 0.02, z);
    put(mat, g);
    ball(M.skin, 0.135 * s, x, 1.55 * s, z, 8);
    disc(M.blob, 0.36, x, 0.02, z);
  };
  const sit = (x: number, z: number, face: number, mat: T.Material) => {
    const g = new THREE.CapsuleGeometry(0.21, 0.36, 3, 8);
    g.translate(x - face * 0.04, 0.47 + 0.39, z);
    put(mat, g);
    ball(M.skin, 0.13, x - face * 0.04, 1.42, z, 8);
    box(mat, 0.42, 0.14, 0.36, x + face * 0.22, 0.42, z);
  };
  seated.forEach((s, i) => {
    sit(s.x, s.z, s.face, M.people[i % M.people.length]);
    people.push({ id: nextId(), x: s.x, z: s.z, h: 1.55, role: "guest" });
  });
  // the queue at the till, and the barista behind the counter
  const QUEUE: [number, number][] = [[-0.45, -6.15], [-0.3, -5.35], [-0.05, -4.55]];
  QUEUE.forEach(([x, z], i) => {
    standing(x, z, M.people[(i + 2) % M.people.length], 1.68 + (i % 2) * 0.08);
    people.push({ id: nextId(), x, z, h: 1.74, role: "queue" });
  });
  standing(-1.9, -8.15, M.people[2], 1.7);
  people.push({ id: "Staff", x: -1.9, z: -8.15, h: 1.72, role: "staff" });

  // ── merge the static bins ───────────────────────────────────────────────
  const statics = new THREE.Group();
  for (const [mat, geos] of bins) {
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;
    disposables.push(merged);
    const mesh = new THREE.Mesh(merged, mat);
    mesh.matrixAutoUpdate = false;
    if ((mat as T.MeshBasicMaterial).transparent) mesh.renderOrder = 2;
    statics.add(mesh);
  }
  scene.add(statics);

  // ── moving parts (individual meshes) ─────────────────────────────────────
  const own = <G extends T.BufferGeometry>(g: G) => (disposables.push(g), g);
  // roof: fades away for the overhead reading
  const roofMat = lam(C.wall, { transparent: true, opacity: 1 });
  const roof = new THREE.Mesh(own(new THREE.BoxGeometry(10.3, 0.26, 9.3)), roofMat);
  roof.position.set(0, H + 0.13, -4.5);
  scene.add(roof);

  // a walker: body + head in a group, so it can move
  const walker = (mat: T.Material, accent?: T.Material) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(own(new THREE.CapsuleGeometry(0.22, 0.92, 3, 8)), mat);
    body.position.y = 0.7;
    const head = new THREE.Mesh(own(new THREE.SphereGeometry(0.135, 8, 6)), M.skin);
    head.position.y = 1.55;
    const shadow = new THREE.Mesh(own(new THREE.CircleGeometry(0.36, 14).rotateX(-Math.PI / 2)), M.blob);
    shadow.position.y = 0.13;
    g.add(body, head, shadow);
    if (accent) {
      const bag = new THREE.Mesh(own(new THREE.BoxGeometry(0.1, 0.34, 0.3)), accent);
      bag.position.set(0.27, 0.85, 0);
      g.add(bag);
    }
    scene.add(g);
    return g;
  };
  // the client we follow from the phone to the till (Mint bag: she found the café on her phone)
  const client = walker(M.people[0], M.mint);
  // The owner of the shop with no website: stands at his door, head down and hands up, nobody comes
  // in ("¿Y los clientes?"); then he looks up at the street and sees everyone going next door
  // ("¡Van al de al lado!"). A few people walk into the café while he looks.
  const mgrMat = lam(C.people[2], { emissive: new THREE.Color(0x7a6a46), emissiveIntensity: 0.65 });
  const manager = walker(mgrMat);
  manager.position.set(-10.7, 0.12, 1.0);
  const bubble = (tex: T.Texture) => {
    const m = new THREE.Mesh(own(new THREE.PlaneGeometry(2.6, 0.65)), basic(0xffffff, { map: tex, transparent: true, opacity: 0, depthWrite: false }));
    m.position.set(-10.7, 2.75, 1.1);
    scene.add(m);
    return m;
  };
  // light on him, so the story reads: a warm spot above his head, a visible shaft of light and a halo
  const mgrLight = new THREE.PointLight(0xffe2a8, 0, 9, 1.3);
  mgrLight.position.set(-10.7, 3.3, 2.0);
  scene.add(mgrLight);
  const beamMat = basic(0xffe9b0, { transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(own(new THREE.ConeGeometry(1.25, 3.4, 24, 1, true)), beamMat);
  beam.position.set(-10.7, 1.75, 1.0);
  scene.add(beam);
  const halo = new THREE.Mesh(own(new THREE.CircleGeometry(1.3, 28).rotateX(-Math.PI / 2)), basic(0xffe9b0, { transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(-10.7, 0.16, 1.0);
  scene.add(halo);
  const thinkBubble = bubble(thinkTex);
  const lookBubble = bubble(lookTex);
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(own(new THREE.BoxGeometry(0.1, 0.5, 0.1)), mgrMat);
    arm.position.set(sx * 0.22, 1.35, 0.02);
    arm.name = "arm";
    manager.add(arm);
  }
  const crowd = [0, 1, 2].map((i) => {
    const w = walker(M.people[(i + 1) % M.people.length]);
    w.visible = false;
    return w;
  });
  const passers = [0, 1, 2, 3].map((i) => ({ obj: walker(M.people[(i + 1) % M.people.length]), speed: 1.1 + (i % 2) * 0.35, lane: i % 2 ? 15.4 : 2.9, off: i * 13, dir: i % 2 ? -1 : 1 }));
  // the outside queue of the last beat (more clients than before)
  const outside = [0, 1, 2, 3].map((i) => {
    const w = walker(M.people[(i + 3) % M.people.length]);
    w.position.set(1.7 + i * 0.85, 0.12, 1.25 + (i % 2) * 0.12);
    w.scale.setScalar(0.001);
    return w;
  });

  // Maps pin above the door
  const pin = new THREE.Group();
  {
    const cone = new THREE.Mesh(own(new THREE.ConeGeometry(0.42, 1.05, 16)), M.mint);
    cone.rotation.x = Math.PI;
    cone.position.y = -0.4;
    const head = new THREE.Mesh(own(new THREE.SphereGeometry(0.46, 18, 12)), M.mint);
    const hole = new THREE.Mesh(own(new THREE.CircleGeometry(0.17, 18)), basic(0x0b0f0d));
    hole.position.z = 0.47;
    pin.add(cone, head, hole);
  }
  pin.position.set(0, 6.3, -0.4);
  scene.add(pin);
  const pinMats = [M.mint];

  // overhead reading: heat over the floor (additive, so it only adds Mint light)
  const heatMat = basic(0xffffff, { map: heatTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const heat = new THREE.Mesh(own(new THREE.PlaneGeometry(9.6, 8.6).rotateX(-Math.PI / 2)), heatMat);
  heat.position.set(0, 0.04, -4.5);
  heat.renderOrder = 3;
  scene.add(heat);

  // growth (Matías, 2026-12-02 v3: "velas de trading que suben, todas verdes"): nine green
  // candlesticks climbing out of the sidewalk towards the right of the aerial view, each one opening
  // a little under the last close. They grow one after another at the end of the journey.
  const barMat = lam(C.mint, { emissive: new THREE.Color(C.mintDeep), emissiveIntensity: 0.6 });
  const candleGeo = own(new THREE.BoxGeometry(0.56, 1, 0.56).translate(0, 0.5, 0));
  const wickGeo = own(new THREE.BoxGeometry(0.08, 1, 0.08).translate(0, 0.5, 0));
  const CANDLE_DIR: [number, number] = [0.83, -0.55]; // screen-right in the aerial view (x, z)
  let level = 2.1;
  const candles = [0.8, 0.65, 1.05, 0.8, 1.2, 0.9, 1.3, 1.05, 1.5].map((hgt, i) => {
    const open = level;
    level = open + hgt - 0.2;
    const x = 1.5 + CANDLE_DIR[0] * 0.9 * i;
    const z = 2.6 + CANDLE_DIR[1] * 0.9 * i;
    const body = new THREE.Mesh(candleGeo, barMat);
    const wick = new THREE.Mesh(wickGeo, barMat);
    body.position.set(x, open, z);
    wick.position.set(x, open - 0.22, z);
    for (const m of [body, wick]) {
      m.scale.set(1, 0.001, 1);
      m.visible = false;
      scene.add(m);
    }
    return { body, wick, h: hgt };
  });

  // the phone of the first beat, in a hand, in front of the camera's start
  const phone = new THREE.Group();
  const phoneBodyMat = lam(0x0d1210, { transparent: true });
  const pageMat = basic(0xffffff, { map: pageTex, transparent: true });
  const barMatScreen = basic(0xffffff, { map: barTex, transparent: true });
  // the screen (0.3 × 0.633) is the browser bar (110 of 760 px) over a window onto the page
  const PAGE_WIN = 650;
  const PX = 0.633 / 760;
  pageTex.repeat.set(1, PAGE_WIN / PAGE_H);
  const pageAt = (yTop: number) => (pageTex.offset.y = 1 - (yTop + PAGE_WIN) / PAGE_H);
  pageAt(0);
  const pageY = 0.3165 - 110 * PX - (PAGE_WIN * PX) / 2;
  {
    const body = new THREE.Mesh(own(new THREE.BoxGeometry(0.33, 0.68, 0.03)), phoneBodyMat);
    const page = new THREE.Mesh(own(new THREE.PlaneGeometry(0.3, PAGE_WIN * PX)), pageMat);
    page.position.set(0, pageY, 0.0155);
    const bar = new THREE.Mesh(own(new THREE.PlaneGeometry(0.3, 110 * PX)), barMatScreen);
    bar.position.set(0, 0.3165 - (110 * PX) / 2, 0.0156);
    const rim = new THREE.Mesh(own(new THREE.BoxGeometry(0.35, 0.7, 0.024)), basic(0x2a352f, { transparent: true }));
    disposables.push(rim.material as T.Material);
    phone.add(rim, body, page, bar);
  }
  // where the button sits on the screen once the page has scrolled to it (yTop 400: centre at 466 px)
  const TAP_Y = pageY + (PAGE_WIN / 2 - 466) * PX;
  const ringMat = basic(C.mint, { transparent: true, opacity: 0, depthWrite: false });
  const ring = new THREE.Mesh(own(new THREE.RingGeometry(0.022, 0.03, 32)), ringMat);
  ring.position.set(0, TAP_Y, 0.017);
  phone.add(ring);
  // the hand: palm behind the phone, fingers round the left edge, the thumb over the screen. Same
  // light grey as the faceless people, lit from inside a little so it reads at night.
  const handMat = lam(C.people[0], { transparent: true, emissive: new THREE.Color(0x4a524e), emissiveIntensity: 0.55 });
  const palm = new THREE.Mesh(own(new THREE.SphereGeometry(0.15, 14, 10)), handMat);
  palm.scale.set(1, 0.78, 0.42);
  palm.position.set(0.07, -0.37, -0.04);
  palm.rotation.z = -0.4;
  phone.add(palm);
  for (const y of [-0.04, -0.12, -0.2]) {
    const f = new THREE.Mesh(own(new THREE.CapsuleGeometry(0.024, 0.035, 4, 8).rotateZ(Math.PI / 2)), handMat);
    f.position.set(-0.172, y, -0.004);
    phone.add(f);
  }
  const thumb = new THREE.Group();
  thumb.add(new THREE.Mesh(own(new THREE.CapsuleGeometry(0.027, 0.13, 4, 10).translate(0, 0.092, 0)), handMat));
  phone.add(thumb);
  phone.position.set(0.05, 1.62, 24.9);
  phone.rotation.set(-0.06, -0.12, 0.04);
  scene.add(phone);
  const phoneMats: (T.Material & { opacity: number })[] = [];
  phone.traverse((o) => {
    const m = (o as T.Mesh).material as (T.Material & { opacity: number }) | undefined;
    if (m && m !== ringMat && m !== handMat && !phoneMats.includes(m)) phoneMats.push(m);
  });

  // ── light ────────────────────────────────────────────────────────────────
  scene.add(new THREE.HemisphereLight(0xcfe9dc, 0x0b0f0d, 0.75));
  const moon = new THREE.DirectionalLight(0xbfe8d6, 0.75);
  moon.position.set(-14, 24, 18);
  scene.add(moon);
  for (const [x, z] of [[-3.3, -2.1], [2.5, -1.9], [-0.4, -5.6]] as [number, number][]) {
    const l = new THREE.PointLight(0xffd9a8, 9, 7.5, 1.6);
    l.position.set(x, 2.55, z);
    scene.add(l);
  }

  // ── progress-driven state ────────────────────────────────────────────────
  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = (a: number, b: number, v: number) => {
    const x = clamp((v - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  // client path: sidewalk → door → end of the queue
  const CLIENT: [number, number, number][] = [
    [0.1, -18, 2.7],
    [0.18, -10.7, 2.6],
    [0.235, -4.5, 2.3],
    [0.27, -0.8, 2.1],
    [0.3, 0, 0.6],
    [0.34, 0, -1.6],
    [0.4, 0.25, -3.75],
  ];
  const clientAt = (p: number) => {
    if (p <= CLIENT[0][0]) return { x: CLIENT[0][1], z: CLIENT[0][2], moving: false };
    for (let i = 1; i < CLIENT.length; i++) {
      const [p1, x1, z1] = CLIENT[i];
      const [p0, x0, z0] = CLIENT[i - 1];
      if (p <= p1) {
        const k = (p - p0) / (p1 - p0);
        return { x: lerp(x0, x1, k), z: lerp(z0, z1, k), moving: true };
      }
    }
    const last = CLIENT[CLIENT.length - 1];
    return { x: last[1], z: last[2], moving: false };
  };
  people.push({ id: "Cliente", x: CLIENT[6][1], z: CLIENT[6][2], h: 1.72, role: "client" });

  const update = (p: number, time: number) => {
    // phone: the page scrolls to the product and the button, the thumb taps "Cómo llegar", the map
    // opens; then the phone dissolves as the camera goes through its screen
    const ph = 1 - ss(0.1, 0.145, p);
    phone.visible = ph > 0.001;
    phoneMats.forEach((m) => (m.opacity = ph));
    // the hand lets go first, so it does not fill the view while the camera goes into the screen
    handMat.opacity = 1 - ss(0.086, 0.104, p);
    if (phone.visible) {
      pageAt(lerp(0, 400, ss(0.022, 0.048, p)) + lerp(0, 470, ss(0.07, 0.09, p)));
      const tap = ss(0.048, 0.057, p) - ss(0.064, 0.074, p);
      // thumb: base on the right edge, resting off to the side; reaches the button and presses
      thumb.position.set(lerp(0.178, 0.158, tap), -0.27, 0.02);
      thumb.rotation.set(lerp(0.28, 0.06, tap), 0, lerp(0.36, 0.97, tap));
      const rip = clamp((p - 0.056) / 0.02);
      ring.scale.setScalar(1 + rip * 3.2);
      ringMat.opacity = rip > 0 && rip < 1 ? (1 - rip) * ph : 0;
    }
    // roof away for the overhead reading, back for the aerial view
    const roofO = 1 - ss(0.55, 0.6, p) + ss(0.79, 0.85, p);
    roofMat.opacity = clamp(roofO);
    roof.visible = roofO > 0.01;
    roofMat.depthWrite = roofO > 0.99;
    // pin: bobbing; it steps aside while the camera looks down through the roof
    const pinO = 1 - ss(0.5, 0.55, p) + ss(0.8, 0.86, p);
    pin.visible = pinO > 0.02;
    pin.scale.setScalar(Math.max(0.001, clamp(pinO)));
    pin.position.y = 6.3 + Math.sin(time * 1.6) * 0.12;
    pin.rotation.y = Math.sin(time * 0.7) * 0.5;
    void pinMats;
    // heat map of the reading
    heatMat.opacity = opts.heat ? 0.95 * (ss(0.6, 0.66, p) - ss(0.78, 0.83, p)) : 0;
    heat.visible = heatMat.opacity > 0.01;
    // growth
    candles.forEach((c, i) => {
      const g = ss(0.835 + i * 0.013, 0.875 + i * 0.013, p);
      c.body.visible = c.wick.visible = g > 0.001;
      c.body.scale.set(1, Math.max(0.001, c.h * g), 1);
      c.wick.scale.set(1, Math.max(0.001, (c.h + 0.5) * g), 1);
    });
    outside.forEach((w, i) => {
      const g = ss(0.82 + i * 0.015, 0.86 + i * 0.015, p);
      w.visible = g > 0.001;
      w.scale.setScalar(Math.max(0.001, g));
    });
    // steam over the cups
    for (const sp of steam) {
      const f = (time * 0.32 + sp.phase) % 1;
      sp.mesh.position.y = 0.95 + f * 0.32;
      sp.mesh.scale.set(1 + f * 0.8, 1, 1 + f * 0.8);
      (sp.mesh.material as T.MeshBasicMaterial).opacity = 0.3 * (1 - f);
    }
    // the owner next door and the people going into the café
    {
      const vis = ss(0.12, 0.15, p) * (1 - ss(0.4, 0.43, p));
      const look = ss(0.205, 0.23, p);
      manager.visible = vis > 0.01;
      manager.scale.setScalar(Math.max(0.001, vis));
      manager.rotation.x = (1 - look) * 0.22;
      manager.rotation.z = (1 - look) * Math.sin(time * 9) * 0.035;
      manager.rotation.y = lerp(0, Math.PI * 0.36, look);
      manager.children.forEach((c) => {
        if (c.name === "arm") {
          c.position.y = lerp(1.62, 1.35, look); // hands on his head, then down
          c.rotation.z = (c.position.x > 0 ? -1 : 1) * lerp(0.55, 0.1, look);
        }
      });
      const glow = vis * ss(0.13, 0.17, p) * (1 - ss(0.3, 0.34, p));
      mgrLight.intensity = 22 * glow * (0.85 + 0.15 * Math.sin(time * 5));
      beamMat.opacity = 0.2 * glow;
      (halo.material as T.MeshBasicMaterial).opacity = 0.35 * glow;
      beam.visible = halo.visible = glow > 0.01;
      (thinkBubble.material as T.MeshBasicMaterial).opacity = (1 - look) * vis * ss(0.15, 0.17, p);
      (lookBubble.material as T.MeshBasicMaterial).opacity = look * vis * (1 - ss(0.3, 0.33, p));
      crowd.forEach((w, i) => {
        const k = clamp((p - (0.17 + i * 0.035)) / 0.08);
        w.visible = k > 0 && k < 1;
        w.position.set(lerp(5.8 + i * 1.3, 0.4, k), 0.12, lerp(2.5, 0.5, k));
        w.rotation.y = k < 0.8 ? -Math.PI / 2 : Math.PI;
        w.children[0].position.y = 0.7 + Math.abs(Math.sin(time * 6 + i * 2)) * 0.035;
      });
    }
    // the client
    const c = clientAt(p);
    client.position.set(c.x, c.z > 0 ? 0.12 : 0.015, c.z);
    // she walks along the street (facing +x), glances at the shop with no website (turns towards it,
    // unconvinced) and keeps going; at her own door she turns in
    const glance = c.x > -13 && c.x < -8.5 ? 1 : 0;
    client.rotation.y = !c.moving ? Math.PI : c.z < 1.9 ? Math.PI : glance ? Math.PI * 0.72 : Math.PI / 2;
    client.children[0].position.y = 0.7 + (c.moving ? Math.abs(Math.sin(time * 7)) * 0.04 : 0);
    // passers-by: walk on their own
    for (const w of passers) {
      const span = 60;
      const x = ((((time * w.speed + w.off) % span) + span) % span) - span / 2;
      w.obj.position.set(w.dir * x, 0.12, w.lane);
      w.obj.rotation.y = w.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      w.obj.children[0].position.y = 0.7 + Math.abs(Math.sin(time * 6 + w.off)) * 0.035;
    }
  };

  return {
    scene,
    people,
    tables,
    zones: [
      { id: "fila", label: "Fila · 3 · espera 4 min", x0: -1.05, z0: -6.75, x1: 0.6, z1: -3.3 },
      { id: "entrada", label: "Entrada · 38 hoy", x0: -1, z0: -1.3, x1: 1, z1: -0.25 },
      { id: "mesas", label: "Mesas · 7 de 10", x0: 1.5, z0: -7.6, x1: 4.6, z1: -1.1 },
    ],
    update,
    dispose() {
      disposables.forEach((d) => d.dispose());
      scene.clear();
    },
  };
}
