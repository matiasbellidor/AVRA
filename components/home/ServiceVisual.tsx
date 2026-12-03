"use client";

import { useEffect, useId, useRef } from "react";
import Croissant from "./Croissant";

// One simple image per pillar, each with its own interaction (Matías, 2026-12-02, reference:
// Gestelt's service images). The image says what the pillar does; the motion says how:
// - tap   · Webs y landings: one page, one button; everything else dims and the button ripples.
// - water · Contenido, redes y creadores: the content moves like water and a message arrives from it.
// - ascii · Tablero de resultados: noise made of characters; a lens shows the clean chart beneath.
// (v4 dropped the "focus" image of corporate sites and the Computer Vision one from the Home; the
// recipe in the vault keeps both.) With a mouse, the effect plays while the pointer is over the
// image; on touch screens it plays once when the image is in view. Nothing loops at rest. All of it
// is decorative: the text next to each image carries the content (aria-hidden here).
export type VisualKind = "tap" | "creators" | "ascii" | "vision";

const NB = String.fromCharCode(160);
const pct = (v: number) => `${v}%`;
type Box = { l: number; t: number; w?: number; h?: number };
const at = ({ l, t, w, h }: Box): React.CSSProperties => ({ left: pct(l), top: pct(t), ...(w ? { width: pct(w) } : {}), ...(h ? { height: pct(h) } : {}) });

function Photo({ name }: { name: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={`/photos/${name}-600.avif 600w, /photos/${name}-900.avif 900w, /photos/${name}-1200.avif 1200w`} sizes="(min-width: 1024px) 38vw, 92vw" />
      <img
        src={`/photos/${name}-900.webp`}
        srcSet={`/photos/${name}-600.webp 600w, /photos/${name}-900.webp 900w, /photos/${name}-1200.webp 1200w`}
        sizes="(min-width: 1024px) 38vw, 92vw"
        alt=""
        width={900}
        height={1125}
        loading="lazy"
        decoding="async"
        className="sv__img"
      />
    </picture>
  );
}

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="sv__tag t-data">
    <i />
    {children}
  </span>
);


// Computer Vision (a simulation): positions measured on a 10 % grid over vision-600.webp.
const PEOPLE: [number, number, string][] = [
  [46.5, 14, "P-02"], [60, 20.5, "P-04"], [24.5, 31.5, "P-07"], [44.5, 38, "P-09"],
  [67.5, 49.5, "P-11"], [26.5, 57.5, "P-12"], [47.5, 66.5, "P-15"], [55, 77, "P-18"],
];
const TABLES = [
  { id: "Mesa 4", min: 38, order: "2 cafés + tostado", l: 33, t: 30, w: 21, h: 14 },
  { id: "Mesa 7", min: 12, order: "1 té + medialuna", l: 13, t: 51, w: 21, h: 13 },
];

// ── effects that need script ────────────────────────────────────────────────
type Fx = { toggle(on: boolean, e?: PointerEvent): void; move?(e: PointerEvent): void; destroy(): void };

/** Data: a candle chart drawn once, its ASCII version drawn once, and a lens that shows the chart. */
function ascii(el: HTMLElement, still: boolean, transient: boolean): Fx {
  const cvs = el.querySelector("canvas")!;
  const ctx = cvs.getContext("2d")!;
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-plex-mono").trim() || "ui-monospace, monospace";
  let W = 0;
  let H = 0;
  let dpr = 1;
  let chart: HTMLCanvasElement | null = null;
  let art: HTMLCanvasElement | null = null;
  let tmp: HTMLCanvasElement | null = null;
  let lens = 0;
  let goal = 0;
  let lx = 0;
  let ly = 0;
  let sweep = -1;
  let raf = 0;
  let last = 0;
  let built = false;

  const drawChart = () => {
    const c = document.createElement("canvas");
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const g = c.getContext("2d")!;
    const w = c.width;
    const h = c.height;
    g.fillStyle = "#0b0f0d";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(248,248,246,0.07)";
    g.lineWidth = Math.max(1, dpr);
    for (let i = 1; i < 6; i++) {
      g.beginPath();
      g.moveTo(w * 0.08, (h * i) / 6);
      g.lineTo(w * 0.94, (h * i) / 6);
      g.stroke();
    }
    // nine rising candles, all green: each one opens a little under the last close
    const bodies = [0.06, 0.05, 0.08, 0.06, 0.09, 0.07, 0.1, 0.09, 0.12];
    const Y = (v: number) => h * (0.9 - v * 1.08);
    const step = (w * 0.8) / bodies.length;
    let v = 0.06;
    bodies.forEach((b, i) => {
      const open = v;
      const close = open + b;
      const x = w * 0.12 + step * i + step * 0.5;
      const bw = step * 0.52;
      g.fillStyle = "#00e676";
      g.fillRect(x - Math.max(1, dpr), Y(close + 0.03), Math.max(2, 2 * dpr), Y(open - 0.025) - Y(close + 0.03));
      g.fillRect(x - bw / 2, Y(close), bw, Y(open) - Y(close));
      v = close - 0.012;
    });
    g.fillStyle = "rgba(248,248,246,0.85)";
    g.font = `500 ${Math.round(13 * dpr)}px ${mono}`;
    g.textBaseline = "top";
    g.fillText("Consultas por semana", w * 0.08, h * 0.05);
    return c;
  };

  const drawArt = (src: HTMLCanvasElement) => {
    const c = document.createElement("canvas");
    c.width = src.width;
    c.height = src.height;
    const g = c.getContext("2d")!;
    const data = src.getContext("2d")!.getImageData(0, 0, src.width, src.height).data;
    const cell = Math.round(9 * dpr);
    const cols = Math.floor(c.width / cell);
    const rows = Math.floor(c.height / cell);
    const ramp = " .,:;-=+*#%@";
    let s = 11;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    g.fillStyle = "#0b0f0d";
    g.fillRect(0, 0, c.width, c.height);
    g.font = `500 ${Math.round(cell * 1.06)}px ${mono}`;
    g.textBaseline = "top";
    for (let r = 0; r < rows; r++) {
      for (let q = 0; q < cols; q++) {
        const px = Math.min(c.width - 1, q * cell + (cell >> 1));
        const py = Math.min(c.height - 1, r * cell + (cell >> 1));
        const i = (py * c.width + px) * 4;
        const lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
        const green = data[i + 1] > 150 && data[i] < 80;
        const n = rnd();
        let k = Math.floor(Math.min(1, lum * 1.4 + n * 0.28) * (ramp.length - 1));
        if (!green && n < 0.45) k = Math.min(k, 2);
        const ch = ramp[k];
        if (ch === " ") continue;
        // the chart only half shows through the noise: some of its cells drop out, stray green ones
        // appear elsewhere
        const lit = green ? n > 0.3 : n > 0.965;
        g.fillStyle = lit ? `rgba(0,230,118,${green ? 0.9 : 0.5})` : `rgba(248,248,246,${(0.12 + n * 0.2).toFixed(2)})`;
        g.fillText(ch, q * cell, r * cell);
      }
    }
    return c;
  };

  const paint = () => {
    if (!chart || !art || !tmp) return;
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(art, 0, 0);
    const t = tmp.getContext("2d")!;
    const reveal = sweep >= 0 ? sweep : -1;
    if (reveal < 0 && lens < 0.01) return;
    t.globalCompositeOperation = "source-over";
    t.clearRect(0, 0, tmp.width, tmp.height);
    t.drawImage(chart, 0, 0);
    t.globalCompositeOperation = "destination-in";
    if (reveal >= 0) {
      // touch: the chart wipes in from the left once
      const edge = (reveal * 1.4 - 0.2) * tmp.width;
      const g = t.createLinearGradient(edge - 0.2 * tmp.width, 0, edge, 0);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      t.fillStyle = g;
    } else {
      const R = Math.min(W, H) * 0.36 * dpr * lens;
      const g = t.createRadialGradient(lx * dpr, ly * dpr, R * 0.74, lx * dpr, ly * dpr, Math.max(1, R * 0.9));
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      t.fillStyle = g;
    }
    t.fillRect(0, 0, tmp.width, tmp.height);
    ctx.drawImage(tmp, 0, 0);
    if (reveal < 0) {
      // the rim of the lens, so it reads as a magnifier
      ctx.strokeStyle = `rgba(0,230,118,${(0.75 * lens).toFixed(3)})`;
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.arc(lx * dpr, ly * dpr, Math.min(W, H) * 0.36 * dpr * lens * 0.86, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const build = () => {
    const r = cvs.getBoundingClientRect();
    if (r.width < 2) return;
    W = r.width;
    H = r.height;
    dpr = Math.min(2, devicePixelRatio || 1);
    cvs.width = Math.round(W * dpr);
    cvs.height = Math.round(H * dpr);
    chart = drawChart();
    art = drawArt(chart);
    tmp = document.createElement("canvas");
    tmp.width = cvs.width;
    tmp.height = cvs.height;
    built = true;
    paint();
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let moving = false;
    if (sweep >= 0 && sweep < 1) {
      sweep = Math.min(1, sweep + dt / 1.6);
      moving = sweep < 1;
    } else {
      lens += (goal - lens) * (1 - Math.exp(-dt * 9));
      if (Math.abs(goal - lens) < 0.004) lens = goal;
      else moving = true;
    }
    paint();
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  // build when the image gets near the screen, with the mono font loaded
  const near = new IntersectionObserver(
    (es) => {
      if (!es[0].isIntersecting) return;
      near.disconnect();
      void document.fonts.ready.then(build);
    },
    { rootMargin: "400px 0px" }
  );
  near.observe(el);
  let rz = 0;
  const ro = new ResizeObserver(() => {
    if (!built) return;
    clearTimeout(rz);
    rz = window.setTimeout(build, 150);
  });
  ro.observe(cvs);

  const point = (e: PointerEvent) => {
    const r = cvs.getBoundingClientRect();
    lx = e.clientX - r.left;
    ly = e.clientY - r.top;
  };
  return {
    toggle(v, e) {
      if (!built) build();
      if (transient) {
        if (!v) return;
        sweep = still ? 1 : 0;
        if (still) paint();
        else kick();
        return;
      }
      if (e) point(e);
      goal = v ? 1 : 0;
      if (still) {
        lens = goal;
        paint();
      } else kick();
    },
    move(e) {
      point(e);
      if (still) paint();
      else kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(rz);
      near.disconnect();
      ro.disconnect();
    },
  };
}

export default function ServiceVisual({ kind }: { kind: VisualKind }) {
  const ref = useRef<HTMLElement>(null);
  const filterId = `sv-water-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // the resting state (blurred, dim, frames off) only exists once the script can turn it on
    el.dataset.ready = "";
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fx = kind === "ascii" ? ascii(el, still, !fine) : null;
    const set = (on: boolean, e?: PointerEvent) => {
      el.classList.toggle("is-on", on);
      fx?.toggle(on, e);
    };
    if (fine) {
      const enter = (e: PointerEvent) => set(true, e);
      const leave = () => set(false);
      const move = (e: PointerEvent) => fx?.move?.(e);
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("pointermove", move);
      return () => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("pointermove", move);
        fx?.destroy();
      };
    }
    // touch: play once when most of the image is on screen
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        set(true);
      },
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      fx?.destroy();
    };
  }, [kind, filterId]);

  return (
    <figure ref={ref} className={`sv sv--${kind}`} aria-hidden="true" data-sv={kind}>
      {kind === "tap" && (
        <>
          <div className="sv__media">
            <Photo name="landing" />
          </div>
          {/* our own one-goal page over the phone's screen */}
          <div className="sv-page" style={at({ l: 34.5, t: 28.8, w: 31.5, h: 44.7 })}>
            <p className="sv-page__brand">
              <i /> Tu local
            </p>
            <span className="sv-page__hero">
              <Croissant />
            </span>
            <p className="sv-page__title">Medialunas recién horneadas.</p>
            <p className="sv-page__sub">Abierto hoy de 8 a 20{NB}h, a la vuelta de tu casa.</p>
            <p className="sv-page__btn">
              <span>Escribinos</span>
              <i />
              <i />
              <i />
            </p>
          </div>
          <Tag>Ejemplo</Tag>
        </>
      )}

      {kind === "creators" && (
        <>
          <svg className="sv-scene" viewBox="0 0 400 500" focusable="false">
            <rect width="400" height="500" fill="#f1ece3" />
            <rect x="34" y="46" width="132" height="150" rx="10" fill="#dcefe4" />
            <path d="M100 46v150M34 121h132" stroke="#f1ece3" strokeWidth="6" />
            <rect x="236" y="92" width="130" height="8" rx="3" fill="#cdbfa6" />
            <circle cx="258" cy="80" r="11" fill="#fff" stroke="#cdbfa6" strokeWidth="3" />
            <circle cx="296" cy="82" r="9" fill="#fff" stroke="#cdbfa6" strokeWidth="3" />
            <rect y="330" width="400" height="170" fill="#d8c3a0" />
            <rect y="326" width="400" height="8" fill="#c4ac84" />
            <rect x="193" y="392" width="14" height="96" fill="#b99f78" />
            <ellipse cx="200" cy="392" rx="128" ry="26" fill="#fff" stroke="#e0d3bd" strokeWidth="3" />
            <ellipse cx="302" cy="388" rx="22" ry="8" fill="#6b4a2f" />
            <rect x="282" y="372" width="40" height="18" rx="6" fill="#fff" stroke="#e0d3bd" strokeWidth="2" />
            {/* ring light and its stand */}
            <path d="M356 216v176" stroke="#2a332f" strokeWidth="6" strokeLinecap="round" />
            <circle className="sv-ring" cx="356" cy="168" r="38" fill="none" stroke="#fff6dc" strokeWidth="11" />
            {/* creator B, with the ring light */}
            <rect x="262" y="246" width="64" height="130" rx="28" fill="#1c2420" />
            <circle cx="294" cy="216" r="24" fill="#2b2420" />
            <path d="M322 270l30-40" stroke="#1c2420" strokeWidth="14" strokeLinecap="round" />
            {/* creator A, filming with the phone */}
            <rect x="64" y="252" width="68" height="124" rx="30" fill="#007a3d" />
            <circle cx="98" cy="222" r="24" fill="#14201b" />
            <path d="M124 280l54 14" stroke="#007a3d" strokeWidth="15" strokeLinecap="round" />
            <g transform="rotate(14 190 292)">
              <rect x="172" y="262" width="26" height="46" rx="6" fill="#0b0f0d" />
              <rect x="175" y="266" width="20" height="36" rx="3" fill="#2a3a33" />
              <circle className="sv-recdot" cx="185" cy="274" r="3.2" fill="#ff5a4d" />
            </g>
            <path className="sv-beam" d="M196 292L236 372" stroke="#00e676" strokeWidth="2" strokeDasharray="5 6" fill="none" />
          </svg>
          <span className="sv-food">
            <Croissant />
          </span>
          <span className="sv__badge">Guion · Edición · Pauta gestionada</span>
          <span className="sv-rec">
            <i />
            REC
          </span>
          <p className="sv-cmt sv-cmt--a">¡Quiero ir!</p>
          <p className="sv-cmt sv-cmt--b">¿Tienen mesa para 4?</p>
          {[0, 1, 2].map((h) => (
            <i key={h} className="sv-heart" style={{ "--h": h } as React.CSSProperties}>
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M12 21s-7.5-4.6-9.6-9.1C.8 8.4 2.7 5 6 5c2.2 0 3.5 1.3 4.5 2.7h3C14.5 6.3 15.8 5 18 5c3.3 0 5.2 3.4 3.6 6.9C19.5 16.4 12 21 12 21z" fill="currentColor" />
              </svg>
            </i>
          ))}
          <Tag>Ejemplo</Tag>
        </>
      )}

      {kind === "ascii" && (
        <>
          <canvas className="sv-ascii" />
          <dl className="sv-stats">
            <div>
              <dt>Consultas</dt>
              <dd>84/mes</dd>
            </div>
            <div>
              <dt>Costo por consulta</dt>
              <dd>Bajo</dd>
            </div>
            <div>
              <dt>Canal ganador</dt>
              <dd>Reel #2</dd>
            </div>
          </dl>
          <Tag>Datos ilustrativos</Tag>
        </>
      )}

      {kind === "vision" && (
        <>
          <div className="sv__media">
            <Photo name="vision" />
          </div>
          {PEOPLE.map(([l, t, id], i) => (
            <span key={id} className="ov-frame sv-lock" style={{ ...at({ l, t }), "--i": i } as React.CSSProperties}>
              <b className="t-data">{id}</b>
            </span>
          ))}
          {TABLES.map((tb, i) => (
            <span key={tb.id} className="ov-table sv-lock" style={{ ...at(tb), "--i": 8 + i } as React.CSSProperties}>
              <span className="ov-table__tag t-data">
                <b>
                  {tb.id} · {tb.min}
                  {NB}min
                </b>
                {tb.order}
              </span>
            </span>
          ))}
          <i className="sv-scan" />
          <Tag>Simulación · sin caras ni nombres</Tag>
        </>
      )}
    </figure>
  );
}
