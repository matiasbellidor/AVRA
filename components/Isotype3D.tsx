"use client";

import { asset } from "@/lib/asset";
import { useEffect, useRef } from "react";

// The AVRA isotype in 3D, floating on the footer with no background (reference: Gestelt's monogram).
// - Drag turns it in every direction (trackball: horizontal drag around the vertical axis, vertical
//   drag around the horizontal one), with inertia; the scroll also turns it; at rest it turns slowly.
// - Guardrails: three.js (~150 KB compressed) is imported only when the footer is about to appear,
//   never on Save-Data or 2G; the loop only runs while the logo is on screen and something moves.
//   Without WebGL, the transparent poster stays. Reduced motion: no idle spin and no scroll turn,
//   dragging still works (the person starts it).
type Conn = { saveData?: boolean; effectiveType?: string };
const POSTER = asset("/brand/isotype-3d.webp");

export default function Isotype3D() {
  const ref = useRef<HTMLDivElement>(null);
  const resetRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    if (conn?.saveData || /(^|-)2g/.test(conn?.effectiveType ?? "")) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = () => {};
    let cancelled = false;

    const start = async () => {
      host.dataset.state = "loading";
      const [THREE, { buildIsotype }] = await Promise.all([import("three"), import("@/lib/isotype-3d")]);
      if (cancelled) return;
      const canvas = document.createElement("canvas");
      canvas.className = "iso3d__canvas";
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power", preserveDrawingBuffer: new URLSearchParams(location.search).has("debug-iso") });
      } catch {
        host.dataset.state = "poster";
        return;
      }
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 1, 2000);
      camera.position.set(0, 0, 420);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x0b0f0d, 1.6));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(-160, 220, 300);
      const rim = new THREE.DirectionalLight(0x9dffcf, 1.4);
      rim.position.set(220, -60, -260);
      scene.add(key, rim);
      const iso = buildIsotype(THREE);
      const pivot = new THREE.Group();
      pivot.add(iso);
      scene.add(pivot);
      // a friendly starting pose: three-quarter view, slightly from above (also the reset target)
      const HOME = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.32, -0.55, 0.06));
      pivot.quaternion.copy(HOME);

      const size = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      host.appendChild(canvas);

      // Rotation state: angular velocity (rad/frame) around world X and Y, applied as world-space turns.
      const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
      const q = new THREE.Quaternion();
      let vx = 0, vy = 0, dragging = false, px = 0, py = 0, visible = true, raf = 0, lastScroll = window.scrollY;
      const turn = (ax: number, ay: number) => {
        pivot.quaternion.premultiply(q.setFromAxisAngle(Y, ay));
        pivot.quaternion.premultiply(q.setFromAxisAngle(X, ax));
      };
      const IDLE = 0; // at rest it stays in its starting pose (the idle spin made the return look like it never happened)
      // Reset (Matías, 2026-12-02; 1,3 s since 2026-12-04): the logo goes back to its starting pose by itself 1.3 s after the
      // person lets go of it (and still on tapping the "drag to turn" hint, as a fallback): a slerp
      // with ease-out, never a snap, then it holds still for a moment before the idle spin resumes.
      // Grabbing it again before the 1.3 s are up cancels the return.
      let back: { from: InstanceType<typeof THREE.Quaternion>; t0: number } | null = null;
      let holdUntil = 0;
      let autoBack = 0;
      const AUTO_BACK_MS = 1300;
      const BACK_MS = reduce ? 200 : 900;
      const loop = () => {
        raf = 0;
        const now = performance.now();
        if (back) {
          const k = Math.min(1, (now - back.t0) / BACK_MS);
          const e = 1 - Math.pow(1 - k, 3); // ease-out
          pivot.quaternion.slerpQuaternions(back.from, HOME, e);
          if (k >= 1) {
            back = null;
            holdUntil = now + 2500;
            setTimeout(kick, 2600);
          }
        } else if (!dragging) {
          turn(vx, vy + (now < holdUntil ? 0 : IDLE));
          vx *= 0.94;
          vy *= 0.94;
        }
        renderer.render(scene, camera);
        const moving = dragging || !!back || (IDLE > 0 && now >= holdUntil) || Math.abs(vx) + Math.abs(vy) > 1e-4;
        if (visible && moving) raf = requestAnimationFrame(loop);
      };
      resetRef.current = () => {
        vx = vy = 0;
        dragging = false;
        back = { from: pivot.quaternion.clone(), t0: performance.now() };
        kick();
      };
      const kick = () => {
        if (!raf && visible) raf = requestAnimationFrame(loop);
      };

      const down = (e: PointerEvent) => {
        clearTimeout(autoBack);
        back = null;
        holdUntil = 0;
        dragging = true;
        px = e.clientX;
        py = e.clientY;
        vx = vy = 0;
        canvas.setPointerCapture(e.pointerId);
        host.dataset.dragging = "true";
        kick();
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const k = 2.4 / Math.max(240, host.clientWidth); // about 140° across the logo's width
        const ax = (e.clientY - py) * k, ay = (e.clientX - px) * k;
        px = e.clientX;
        py = e.clientY;
        turn(ax, ay);
        vx = ax;
        vy = ay;
      };
      const up = () => {
        if (!dragging) return;
        dragging = false;
        delete host.dataset.dragging;
        autoBack = window.setTimeout(() => resetRef.current?.(), AUTO_BACK_MS);
        kick();
      };
      const onScroll = () => {
        const d = window.scrollY - lastScroll;
        lastScroll = window.scrollY;
        if (reduce || !visible) return;
        vx += d * 0.00012;
        vy += d * 0.0002;
        clearTimeout(autoBack);
        autoBack = window.setTimeout(() => resetRef.current?.(), AUTO_BACK_MS); // a scroll push comes back too
        kick();
      };
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);
      window.addEventListener("scroll", onScroll, { passive: true });
      const ro = new ResizeObserver(() => {
        size();
        kick();
      });
      ro.observe(host);
      const vis = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        kick();
      });
      vis.observe(host);

      renderer.render(scene, camera);
      host.dataset.state = "live";
      kick();
      if (new URLSearchParams(location.search).has("debug-iso")) {
        (window as unknown as { __isoPng: () => string }).__isoPng = () => (renderer.render(scene, camera), canvas.toDataURL("image/png"));
      }

      cleanup = () => {
        resetRef.current = null;
        clearTimeout(autoBack);
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
        ro.disconnect();
        vis.disconnect();
        iso.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          if (m.isMesh) {
            m.geometry.dispose();
            (m.material as InstanceType<typeof THREE.Material>).dispose();
          }
        });
        renderer.dispose();
        canvas.remove();
      };
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        start().catch(() => (host.dataset.state = "poster"));
      },
      { rootMargin: "0px 0px 600px 0px" }
    );
    io.observe(host);
    return () => {
      cancelled = true;
      io.disconnect();
      cleanup();
    };
  }, []);

  return (
    <>
      <div ref={ref} className="iso3d" data-state="idle">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="iso3d__poster" src={POSTER} alt="" width={720} height={720} loading="lazy" decoding="async" />
      </div>
      {/* Shown only once the 3D is live (globals.css): with the poster there is nothing to turn or reset. */}
      <button type="button" className="iso3d__hint" onClick={() => resetRef.current?.()}>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span>
          Arrastrá para girar
          <span className="sr-only-soft">. Tocá para volver a la posición original</span>
        </span>
      </button>
    </>
  );
}
