"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

// The journey in 3D (replaces the 2D scroll-world, 2026-12-02): one modelled café (lib/cafe-3d) and a
// camera that the scroll carries through five beats: the phone → the street → the door and the room →
// the overhead reading (computer vision, labelled simulation) → the aerial view with growth.
// - The section's server-rendered list stays for screen readers, no-JS, reduced motion, Save-Data and
//   browsers without WebGL; with the 3D on, it is visually hidden (`data-ready` on .world, globals.css).
// - three.js loads only when the track is two screens away; the render loop runs only while the track
//   is on screen. Everything here writes to the DOM directly: React renders the shell once.
export type Beat = { label: string; eyebrow: string; title: string; body: string; tags: string[] };

type Vec = [number, number, number];
type Key = { p: number; pos: Vec; tgt: Vec; mpos?: Vec; mtgt?: Vec };
// Camera keyframes (metres; café facade on z = 0, door at x = 0). `m*` = portrait screens.
const KEYS: Key[] = [
  // portrait: the camera looks a little down, so the phone sits higher, clear of the beat's card
  { p: 0, pos: [0, 1.62, 26.2], tgt: [0, 1.62, 0], mpos: [0, 1.62, 26.5], mtgt: [0, -0.6, 0] },
  { p: 0.05, pos: [0, 1.62, 26.1], tgt: [0, 1.62, 0], mpos: [0, 1.62, 26.4], mtgt: [0, -0.6, 0] },
  { p: 0.14, pos: [0.04, 1.62, 24.97], tgt: [0.04, 1.62, 0] },
  // beat 2: a fast push-in on the shop with no website and its owner, then back to the street, where
  // people are walking into the café next door
  { p: 0.19, pos: [-8.2, 2.0, 6.5], tgt: [-10.7, 1.6, 0.9], mpos: [-8.6, 2.5, 11], mtgt: [-10.7, 1.8, 0.9] },
  { p: 0.25, pos: [-4.6, 2.5, 10.5], tgt: [-5.2, 1.7, 0.6], mpos: [-4.6, 3.3, 19], mtgt: [-5.2, 2.0, 0.6] },
  { p: 0.3, pos: [-0.8, 2.4, 9], tgt: [-1.2, 1.8, -1], mpos: [-0.8, 3.2, 17], mtgt: [-1.2, 2.4, -1] },
  { p: 0.36, pos: [0.3, 1.66, 3.4], tgt: [0, 1.5, -4], mpos: [0.3, 1.7, 4.4] },
  { p: 0.41, pos: [0, 1.62, -0.7], tgt: [-0.2, 1.4, -6] },
  { p: 0.47, pos: [0.75, 1.85, -0.75], tgt: [-1.5, 1.0, -5.8], mpos: [0.4, 2.7, -0.4], mtgt: [-1.0, 0.35, -6.2] },
  { p: 0.55, pos: [0.45, 1.85, -1.15], tgt: [-1.5, 1.0, -5.8], mpos: [0.25, 2.7, -0.8], mtgt: [-1.0, 0.35, -6.2] },
  { p: 0.64, pos: [0, 11.8, -1.2], tgt: [0, 0, -4.6], mpos: [0, 19.5, -2.4], mtgt: [0, 0, -4.6] },
  { p: 0.75, pos: [0, 11.3, -1.6], tgt: [0, 0, -4.6], mpos: [0, 19, -2.8], mtgt: [0, 0, -4.6] },
  { p: 0.86, pos: [12.5, 10.5, 15.5], tgt: [0, 2.6, -3], mpos: [17, 15, 23], mtgt: [0, 3.2, -3] },
  { p: 1, pos: [11.5, 10, 14.5], tgt: [0, 3, -3], mpos: [16, 14.5, 22], mtgt: [0, 3.6, -3] },
];
// Where each beat's copy shows, and where the index buttons take you.
// Simulated reading per table (Matías, 2026-12-02): minutes taken, from the vision, and the order,
// from the register integration ("integración de datos visuales con información comercial").
const TABLE_DATA = [
  { min: 38, order: "2 cafés + tostado" },
  { min: 12, order: "1 té + medialuna" },
  { min: 54, order: "2 almuerzos" },
  { min: 7, order: "Sin pedido aún" },
  { min: 26, order: "1 licuado" },
];
const WINDOWS: [number, number][] =[[-1, 0.11], [0.16, 0.33], [0.42, 0.57], [0.6, 0.8], [0.85, 2]];
const CENTERS = [0.02, 0.255, 0.5, 0.7, 0.96];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

type Conn = { saveData?: boolean; effectiveType?: string };

// `vision`: the Computer Vision reading of the overhead scene (detection frames, table cards, zones,
// the simulation panel and the heat map). Off on the Home since v4: the overhead flight stays as a
// plain look at the full local, with no overlay. Kept so the Vision page can turn it on.
export default function Journey3D({ beats, vision = false }: { beats: Beat[]; vision?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const section = host?.closest<HTMLElement>(".world");
    if (!host || !section) return;
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (conn?.saveData || /(^|-)2g/.test(conn?.effectiveType ?? "")) return;
    if (!("WebGLRenderingContext" in window)) return;

    // Eligible: swap the list for the track now (layout stays stable while three.js loads).
    section.dataset.ready = "true";
    const trackEl = host.querySelector<HTMLElement>(".journey__track")!;
    const stage = host.querySelector<HTMLElement>(".journey__stage")!;
    const glCanvas = host.querySelector<HTMLCanvasElement>(".journey__gl")!;
    const cv = host.querySelector<HTMLCanvasElement>(".journey__cv")!;
    const load = host.querySelector<HTMLElement>(".journey__load")!;
    const pct = host.querySelector<HTMLElement>(".journey__pct")!;
    const hud = host.querySelector<HTMLElement>(".journey__hud");
    const copies = [...host.querySelectorAll<HTMLElement>(".journey__beat")];
    const dots = [...host.querySelectorAll<HTMLButtonElement>(".journey__dot")];
    const debug = new URLSearchParams(location.search).has("debug-journey");

    // index: jump to a beat (works before the 3D is loaded too)
    const jump = (i: number) => {
      const r = trackEl.getBoundingClientRect();
      const max = r.height - innerHeight;
      window.scrollTo({ top: scrollY + r.top + CENTERS[i] * max, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const onDot = (e: Event) => jump(Number((e.currentTarget as HTMLElement).dataset.i));
    dots.forEach((d) => d.addEventListener("click", onDot));

    // progress from the scroll position over the track
    let target = 0;
    const read = () => {
      const r = trackEl.getBoundingClientRect();
      const max = Math.max(1, r.height - innerHeight);
      target = clamp(-r.top / max);
    };
    read();

    // copy and index follow the progress even before the 3D arrives
    let active = -1;
    const seen = new Set<number>();
    const lastO = copies.map(() => -1);
    const paintCopy = (p: number) => {
      let best = 0;
      let bestO = -1;
      copies.forEach((el, i) => {
        const [a, b] = WINDOWS[i];
        const o = ss(a - 0.03, a + 0.02, p) * (1 - ss(b - 0.02, b + 0.03, p));
        if (o > bestO) { bestO = o; best = i; }
        // only touch the DOM when the beat's opacity really changed
        if (Math.abs(o - lastO[i]) < 0.002) return;
        lastO[i] = o;
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translateY(${((1 - o) * (p < CENTERS[i] ? 18 : -18)).toFixed(1)}px)`;
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      if (best !== active) {
        active = best;
        dots.forEach((d, i) => {
          d.classList.toggle("is-active", i === best);
          if (i === best) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current");
        });
        if (!seen.has(best) && p > 0) { seen.add(best); track(`scene_view_${best + 1}`); }
      }
    };
    paintCopy(target);

    let cleanup = () => {};
    let started = false;
    let cancelled = false;
    let onScrollIdle: (() => void) | null = () => paintCopy((read(), target));
    const onScroll = () => onScrollIdle?.();
    addEventListener("scroll", onScroll, { passive: true });

    const start = async () => {
      started = true;
      // simulated percentage while three.js and the scene load (Matías's rule: loaders show a %)
      let shown = 0;
      const tick = setInterval(() => {
        shown = Math.min(92, shown + Math.max(1, (92 - shown) * 0.08));
        pct.textContent = `${Math.round(shown)} %`;
      }, 80);
      try {
        const [THREE, utils, { buildCafe }] = await Promise.all([
          import("three"),
          import("three/addons/utils/BufferGeometryUtils.js"),
          import("@/lib/cafe-3d"),
        ]);
        if (cancelled) return;
        const mobile = matchMedia("(max-width: 860px), (pointer: coarse)").matches;
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: !mobile, powerPreference: "high-performance", preserveDrawingBuffer: debug });
        } catch {
          delete section.dataset.ready; // no WebGL after all: back to the list
          return;
        }
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.NeutralToneMapping;
        renderer.toneMappingExposure = 1.15;

        const font = getComputedStyle(document.body).fontFamily;
        const cafe = buildCafe(THREE, utils.mergeGeometries, { font, mobile, heat: vision });
        const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 220);
        let portrait = false;
        let posCurve: InstanceType<typeof THREE.CatmullRomCurve3>;
        let tgtCurve: InstanceType<typeof THREE.CatmullRomCurve3>;
        const buildCurves = () => {
          const v = (a: Vec) => new THREE.Vector3(a[0], a[1], a[2]);
          posCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => v(portrait && k.mpos ? k.mpos : k.pos)), false, "centripetal");
          tgtCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => v(portrait && k.mtgt ? k.mtgt : k.tgt)), false, "centripetal");
        };
        // scroll progress → curve parameter: each keyframe sits at its own p
        const toT = (p: number) => {
          for (let i = 1; i < KEYS.length; i++) {
            if (p <= KEYS[i].p) {
              const k = (p - KEYS[i - 1].p) / (KEYS[i].p - KEYS[i - 1].p);
              return (i - 1 + k) / (KEYS.length - 1);
            }
          }
          return 1;
        };
        const lookAt = new THREE.Vector3();
        const place = (p: number) => {
          const t = toT(p);
          posCurve.getPoint(t, camera.position);
          tgtCurve.getPoint(t, lookAt);
          camera.lookAt(lookAt);
        };

        // vision overlay (2D, in screen space over the 3D)
        const ctx = cv.getContext("2d")!;
        let W = 1;
        let Hh = 1;
        let dpr = 1;
        const resize = () => {
          const r = stage.getBoundingClientRect();
          W = Math.max(1, r.width);
          Hh = Math.max(1, r.height);
          portrait = W / Hh < 0.9;
          renderer.setSize(W, Hh, false);
          camera.aspect = W / Hh;
          camera.fov = portrait ? 60 : 42;
          camera.updateProjectionMatrix();
          dpr = Math.min(devicePixelRatio || 1, 2);
          cv.width = Math.round(W * dpr);
          cv.height = Math.round(Hh * dpr);
          buildCurves();
          dirty = true;
        };
        const proj = new THREE.Vector3();
        const toScreen = (x: number, y: number, z: number) => {
          proj.set(x, y, z).project(camera);
          return { x: ((proj.x + 1) / 2) * W, y: ((1 - proj.y) / 2) * Hh, behind: proj.z > 1 };
        };
        const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-plex-mono").trim() || "ui-monospace";
        const drawVision = (p: number) => {
          if (!vision || !hud) return;
          const k = ss(0.6, 0.645, p) * (1 - ss(0.775, 0.82, p));
          hud.style.opacity = k.toFixed(3);
          hud.style.visibility = k > 0.01 ? "visible" : "hidden";
          // The overlay canvas is only visible inside the Computer Vision beat (and cleared outside it), so a
          // stale frame can never show over the street or the inside of the café.
          cv.style.visibility = k > 0.001 ? "visible" : "hidden";
          if (k <= 0.001) {
            ctx.clearRect(0, 0, cv.width, cv.height);
            return;
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, W, Hh);
          ctx.lineWidth = 1.6;
          ctx.font = `500 ${portrait ? 9 : 11}px ${mono}`;
          // zones on the floor
          for (const zn of cafe.zones) {
            const a = toScreen(zn.x0, 0.02, zn.z0), b = toScreen(zn.x1, 0.02, zn.z0), c = toScreen(zn.x1, 0.02, zn.z1), d = toScreen(zn.x0, 0.02, zn.z1);
            if (a.behind || c.behind) continue;
            ctx.globalAlpha = k;
            ctx.setLineDash([6, 5]);
            ctx.strokeStyle = "rgba(0,230,118,0.8)";
            ctx.fillStyle = "rgba(0,230,118,0.07)";
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.setLineDash([]);
            const lx = Math.min(a.x, b.x, c.x, d.x), ly = Math.min(a.y, b.y, c.y, d.y);
            const tw = ctx.measureText(zn.label).width + 12;
            ctx.fillStyle = "rgba(11,15,13,0.88)";
            ctx.fillRect(lx, ly - 20, tw, 18);
            ctx.fillStyle = "#00e676";
            ctx.fillText(zn.label, lx + 6, ly - 7);
          }
          // tables: occupied or free
          cafe.tables.forEach((tb, i) => {
            const lock = ss(0.605 + i * 0.006, 0.64 + i * 0.006, p);
            if (lock <= 0) return;
            const a = toScreen(tb.x - 0.62, 0.78, tb.z - 0.62), b = toScreen(tb.x + 0.62, 0.78, tb.z + 0.62);
            if (a.behind || b.behind) return;
            const x0 = Math.min(a.x, b.x), y0 = Math.min(a.y, b.y), x1 = Math.max(a.x, b.x), y1 = Math.max(a.y, b.y);
            ctx.globalAlpha = k * lock * 0.9;
            ctx.strokeStyle = tb.busy ? "rgba(0,230,118,0.9)" : "rgba(248,248,246,0.7)";
            ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
            // Table card: how long it has been taken (vision) and what it ordered (the register).
            const seat = TABLE_DATA[i % TABLE_DATA.length];
            const lines = tb.busy ? [`${tb.id} · ${seat.min} min`, seat.order] : [`${tb.id} · libre`];
            const lh = portrait ? 12 : 14;
            const bw = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 10;
            ctx.fillStyle = "rgba(11,15,13,0.9)";
            ctx.fillRect(x0, y1 + 2, bw, lines.length * lh + 4);
            lines.forEach((l, j) => {
              ctx.fillStyle = j === 0 ? (tb.busy ? "#00e676" : "#f8f8f6") : "#f8f8f6";
              ctx.fillText(l, x0 + 5, y1 + 2 + lh * (j + 1) - 2);
            });
          });
          // a frame per person: it locks on (shrinks into place) one after another
          cafe.people.forEach((pp, i) => {
            const lock = ss(0.6 + i * 0.005, 0.635 + i * 0.005, p);
            if (lock <= 0) return;
            let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
            for (const dx of [-0.3, 0.3]) for (const dz of [-0.3, 0.3]) for (const y of [0, pp.h]) {
              const s = toScreen(pp.x + dx, y, pp.z + dz);
              if (s.behind) return;
              x0 = Math.min(x0, s.x); y0 = Math.min(y0, s.y); x1 = Math.max(x1, s.x); y1 = Math.max(y1, s.y);
            }
            const grow = 1 + (1 - lock) * 0.9;
            const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
            const w = ((x1 - x0) / 2) * grow, h = ((y1 - y0) / 2) * grow;
            const L = Math.max(5, Math.min(w, h) * 0.55);
            ctx.globalAlpha = k * lock;
            ctx.strokeStyle = pp.role === "client" ? "#f8f8f6" : "#00e676";
            ctx.beginPath();
            for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
              const px = cx + sx * w, py = cy + sy * h;
              ctx.moveTo(px, py + -sy * L); ctx.lineTo(px, py); ctx.lineTo(px + -sx * L, py);
            }
            ctx.stroke();
            if (lock > 0.9) {
              const conf = pp.role === "staff" ? "" : ` · 0.${90 + ((i * 37) % 9)}`;
              const label = pp.role === "client" ? "Entró 14:32" : `${pp.id}${conf}`;
              const tw = ctx.measureText(label).width + 8;
              ctx.fillStyle = "rgba(11,15,13,0.85)";
              ctx.fillRect(cx - w, cy - h - 16, tw, 14);
              ctx.fillStyle = pp.role === "client" ? "#f8f8f6" : "#00e676";
              ctx.fillText(label, cx - w + 4, cy - h - 5);
            }
          });
          ctx.globalAlpha = 1;
        };

        let cur = target;
        let dirty = true;
        let raf = 0;
        let running = false;
        let last = performance.now();
        const t0 = last;
        const frame = (now: number) => {
          raf = 0;
          if (!running) return;
          const dt = Math.min(0.1, (now - last) / 1000);
          last = now;
          const before = cur;
          cur += (target - cur) * (1 - Math.exp(-dt * 7));
          if (Math.abs(target - cur) < 0.0002) cur = target;
          place(cur);
          cafe.update(cur, (now - t0) / 1000);
          renderer.render(cafe.scene, camera);
          if (dirty || before !== cur) drawVision(cur);
          if (before !== cur || dirty) paintCopy(cur);
          dirty = false;
          raf = requestAnimationFrame(frame);
        };
        const setRunning = (on: boolean) => {
          if (on === running) return;
          running = on;
          if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } else { cancelAnimationFrame(raf); if (vision) drawVision(cur); }
        };

        resize();
        place(cur);
        cafe.update(cur, 0);
        renderer.render(cafe.scene, camera);
        clearInterval(tick);
        pct.textContent = "100 %";
        load.dataset.state = "done";
        host.dataset.state = "live";
        onScrollIdle = () => read(); // from now on the loop paints the copy
        const ro = new ResizeObserver(resize);
        ro.observe(stage);
        const vis = new IntersectionObserver((entries) => setRunning(entries[0].isIntersecting), { rootMargin: "60px 0px" });
        vis.observe(trackEl);
        if (debug) {
          (window as unknown as { __journey: unknown }).__journey = {
            set(p: number) { target = cur = p; place(p); cafe.update(p, 2); renderer.render(cafe.scene, camera); drawVision(p); paintCopy(p); },
            canvas: glCanvas,
            cv,
          };
        }
        cleanup = () => {
          setRunning(false);
          ro.disconnect();
          vis.disconnect();
          cafe.dispose();
          renderer.dispose();
        };
      } catch (err) {
        clearInterval(tick);
        delete section.dataset.ready;
        console.warn("[journey] 3D unavailable, showing the list", err);
      }
    };

    // start loading when the track is two screens away
    const near = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          near.disconnect();
          void start();
        }
      },
      { rootMargin: "200% 0px 200% 0px" }
    );
    near.observe(trackEl);

    return () => {
      cancelled = true;
      near.disconnect();
      removeEventListener("scroll", onScroll);
      dots.forEach((d) => d.removeEventListener("click", onDot));
      cleanup();
      delete section.dataset.ready;
      delete host.dataset.state;
    };
  }, [vision]);

  return (
    <div ref={root} className="journey">
      <div className="journey__track">
        <div className="journey__stage">
          <canvas className="journey__gl" aria-hidden="true" />
          <canvas className="journey__cv" aria-hidden="true" />
          <div className="journey__load" aria-hidden="true">
            <span className="journey__shimmer" />
            <p>
              Cargando el recorrido 3D <span className="journey__pct">0 %</span>
            </p>
          </div>
          <div className="journey__copy" aria-hidden="true">
            {beats.map((b, i) => (
              <div key={b.label} className="journey__beat">
                <p className="journey__eyebrow">
                  <span className="t-data">
                    {String(i + 1).padStart(2, "0")} / {String(beats.length).padStart(2, "0")}
                  </span>{" "}
                  {b.eyebrow}
                </p>
                <p className="journey__title">{b.title}</p>
                <p className="journey__body">{b.body}</p>
                <p className="journey__tags">
                  {b.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          {vision && (
            <div className="journey__hud" aria-hidden="true">
              <p className="journey__hud-label">
                <i /> Simulación · sin caras ni nombres
              </p>
              <p>
                <b>14:32</b> Personas ahora 13
              </p>
              <p>
                <b>64 %</b> Ocupación · <b>4 min</b> espera en caja
              </p>
              <p>
                <b>27 min</b> promedio en mesa · ticket <b>$ 14.800</b>
              </p>
              <p>Pedidos desde tu caja. Sin caras, sin nombres.</p>
            </div>
          )}
          <nav className="journey__rail" aria-label="Escenas del recorrido">
            {beats.map((b, i) => (
              <button key={b.label} type="button" className="journey__dot" data-i={i} aria-label={`Ir a la escena ${i + 1}: ${b.label}`}>
                <span>{b.label}</span>
                <i />
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
