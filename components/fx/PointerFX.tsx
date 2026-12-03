"use client";

import { useEffect } from "react";

/**
 * Every pointer-driven effect of the site in one listener (desktop with a real mouse only, and
 * never with reduced motion). Elements opt in with data attributes; nothing re-renders in React:
 *   [data-magnetic]    buttons lean toward the cursor (CSS `translate`, eased by a transition)
 *   [data-tilt]        cards tilt in 3D and a sheen follows the cursor (--rx --ry --gx --gy)
 *   [data-depth-root]  the hero: children with data-depth="N" drift N px with the cursor
 *   [data-spotlight]   the closing: its `.spot` follows the cursor
 * One pointermove listener, one rAF per frame; reads first, then writes. Touch never runs it.
 */
export default function PointerFX() {
  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    let target: Element | null = null;
    let mag: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let depthRoot: HTMLElement | null = null;
    let spot: HTMLElement | null = null;

    const release = {
      mag(el: HTMLElement) {
        el.style.translate = "";
        el.removeAttribute("data-pulled");
      },
      tilt(el: HTMLElement) {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.removeAttribute("data-tilting");
      },
      depth(el: HTMLElement) {
        el.querySelectorAll<HTMLElement>("[data-depth]").forEach((d) => (d.style.translate = ""));
      },
      spot(el: HTMLElement) {
        el.removeAttribute("data-lit");
        const s = el.querySelector<HTMLElement>(".spot");
        if (s) s.style.translate = "";
      },
    };

    const frame = () => {
      raf = 0;
      const t = target;
      const m = (t?.closest("[data-magnetic]") as HTMLElement | null) ?? null;
      const tl = (t?.closest("[data-tilt]") as HTMLElement | null) ?? null;
      const dr = (t?.closest("[data-depth-root]") as HTMLElement | null) ?? null;
      const sp = (t?.closest("[data-spotlight]") as HTMLElement | null) ?? null;

      if (mag && mag !== m) release.mag(mag);
      if (tilt && tilt !== tl) release.tilt(tilt);
      if (depthRoot && depthRoot !== dr) release.depth(depthRoot);
      if (spot && spot !== sp) release.spot(spot);
      mag = m;
      tilt = tl;
      depthRoot = dr;
      spot = sp;

      // reads
      const mr = m?.getBoundingClientRect();
      const tr = tl?.getBoundingClientRect();
      const sr = sp?.getBoundingClientRect();

      // writes
      if (m && mr) {
        const dx = x - (mr.left + mr.width / 2);
        const dy = y - (mr.top + mr.height / 2);
        // a lean, not a chase: at most 10 px sideways and 6 px up or down
        const tx = Math.max(-10, Math.min(10, dx * 0.14));
        const ty = Math.max(-6, Math.min(6, dy * 0.3));
        m.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
        m.setAttribute("data-pulled", "");
      }
      if (tl && tr) {
        const px = (x - tr.left) / tr.width;
        const py = (y - tr.top) / tr.height;
        tl.style.setProperty("--ry", `${((px - 0.5) * 7).toFixed(2)}deg`);
        tl.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
        tl.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        tl.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        tl.setAttribute("data-tilting", "");
      }
      if (dr) {
        const nx = x / innerWidth - 0.5;
        const ny = y / innerHeight - 0.5;
        dr.querySelectorAll<HTMLElement>("[data-depth]").forEach((d) => {
          const k = Number(d.dataset.depth) || 0;
          d.style.translate = `${(nx * k).toFixed(1)}px ${(ny * k).toFixed(1)}px`;
        });
      }
      if (sp && sr) {
        // offset from the section's centre, where the light rests
        const s = sp.querySelector<HTMLElement>(".spot");
        if (s) s.style.translate = `${(x - sr.left - sr.width / 2).toFixed(0)}px ${(y - sr.top - sr.height / 2).toFixed(0)}px`;
        sp.setAttribute("data-lit", "");
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      target = e.target instanceof Element ? e.target : null;
      schedule();
    };
    const onLeave = () => {
      target = null;
      schedule();
    };
    // The page can move under a still cursor: re-hit-test on scroll, only while an effect is on.
    let hit = 0;
    const onScroll = () => {
      if (hit || !(mag || tilt || depthRoot || spot)) return;
      hit = requestAnimationFrame(() => {
        hit = 0;
        target = document.elementFromPoint(x, y);
        frame();
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(hit);
      cancelAnimationFrame(raf);
      if (mag) release.mag(mag);
      if (tilt) release.tilt(tilt);
      if (depthRoot) release.depth(depthRoot);
      if (spot) release.spot(spot);
    };
  }, []);
  return null;
}
