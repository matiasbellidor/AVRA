"use client";

import { useEffect, useRef } from "react";
import { Isotype } from "../brand/Logo";

// Band of what AVRA does and who for. Matías's carousel rule (2026-11-28, all projects): it always
// moves; with the mouse over it, it slows down (35 %) without stopping; it can be dragged (finger or
// mouse) and pushed with a horizontal wheel, then it coasts back to its own pace.
// How: each track holds the list twice and runs one Web Animation (compositor, transform only) from
// 0 to -50 %; the script only changes playbackRate and currentTime. It runs only while the band is on
// screen, so it costs nothing during the page load or further down. Reduced motion: still.
// Decorative (aria-hidden): the same content is in the sections right below.
const BIG = ["Diseño web a medida", "Campañas con creadores", "Contenido que convierte", "Turnos y reservas", "Crecimiento medible"];
const SMALL = ["Cafés", "Restaurantes", "Peluquerías", "Tiendas", "Estudios contables", "Clínicas", "Gimnasios", "Inmobiliarias", "Profesionales"];
const SPEED = [64, 42]; // px per second, big row and small row
const DIR = [-1, 1]; // the small row runs the other way
const HOVER = 0.35;

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = [...el.querySelectorAll<HTMLElement>("[data-marquee-row]")];
    let hovered = false;
    let onScreen = false;
    const cleanups: (() => void)[] = [];

    const runs = rows.map((row, i) => {
      const track = row.firstElementChild as HTMLElement;
      const dir = DIR[i], speed = SPEED[i];
      const from = dir < 0 ? "translate3d(0,0,0)" : "translate3d(-50%,0,0)";
      const to = dir < 0 ? "translate3d(-50%,0,0)" : "translate3d(0,0,0)";
      const period = () => ((track.scrollWidth / 2) / speed) * 1000; // ms for one copy
      const anim = track.animate([{ transform: from }, { transform: to }], { duration: period(), iterations: Infinity, easing: "linear" });
      anim.pause();
      // Far from zero, so dragging or coasting backwards never reaches the start of the timeline.
      anim.currentTime = period() * 500;
      let base = 1;
      let dragging = false;
      let lastX = 0, lastT = 0, vel = 0, raf = 0;

      const shift = (dx: number) => {
        // translate grows by dx  <=>  time moves by dx / (dir * speed)
        const d = period();
        let t = Number(anim.currentTime ?? 0) + (dx * 1000) / (dir * speed);
        if (t < d * 10) t += d * 500;
        anim.currentTime = t;
      };
      const coast = (rate: number) => {
        cancelAnimationFrame(raf);
        let r = rate;
        let prev = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - prev) / 900); // back to base in about a second, in real time
          prev = now;
          r += (base - r) * Math.min(1, k * 4);
          anim.updatePlaybackRate(r);
          if (Math.abs(r - base) > 0.01) raf = requestAnimationFrame(step);
          else anim.updatePlaybackRate(base);
        };
        raf = requestAnimationFrame(step);
      };
      const setBase = (b: number) => {
        base = b;
        if (!dragging) coast(anim.playbackRate);
      };

      const down = (e: PointerEvent) => {
        if (e.button > 0) return;
        dragging = true;
        cancelAnimationFrame(raf);
        anim.pause();
        lastX = e.clientX;
        lastT = performance.now();
        vel = 0;
        row.setPointerCapture(e.pointerId);
        row.dataset.dragging = "";
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const now = performance.now();
        const dx = e.clientX - lastX;
        shift(dx);
        vel = 0.7 * vel + 0.3 * (dx / Math.max(1, now - lastT)) * 1000; // px/s, smoothed
        lastX = e.clientX;
        lastT = now;
      };
      const up = () => {
        if (!dragging) return;
        dragging = false;
        delete row.dataset.dragging;
        if (onScreen) anim.play();
        // the push carries on: the speed of the finger as a playback rate, clamped, then back to base
        const push = Math.max(-8, Math.min(8, vel / (dir * speed)));
        coast(Math.abs(push) > 0.3 ? push : base);
      };
      const wheel = (e: WheelEvent) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical wheel scrolls the page
        e.preventDefault();
        shift(-e.deltaX);
      };
      row.addEventListener("pointerdown", down);
      row.addEventListener("pointermove", move);
      row.addEventListener("pointerup", up);
      row.addEventListener("pointercancel", up);
      row.addEventListener("wheel", wheel, { passive: false });
      const ro = new ResizeObserver(() => {
        const t = Number(anim.currentTime ?? 0), d0 = Number(anim.effect?.getTiming().duration ?? 1);
        const d = period();
        anim.effect?.updateTiming({ duration: d });
        anim.currentTime = (t / d0) * d; // keep the same place in the loop
      });
      ro.observe(track);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        row.removeEventListener("pointerdown", down);
        row.removeEventListener("pointermove", move);
        row.removeEventListener("pointerup", up);
        row.removeEventListener("pointercancel", up);
        row.removeEventListener("wheel", wheel);
        anim.cancel();
      });
      return {
        play: () => !dragging && anim.play(),
        pause: () => anim.pause(),
        setBase,
      };
    });

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      runs.forEach((r) => (onScreen ? r.play() : r.pause()));
    });
    io.observe(el);
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovered = true;
      runs.forEach((r) => r.setBase(HOVER));
    };
    const leave = () => {
      if (!hovered) return;
      hovered = false;
      runs.forEach((r) => r.setBase(1));
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.dataset.live = "";
    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      cleanups.forEach((c) => c());
      delete el.dataset.live;
    };
  }, []);

  const big = [...BIG, ...BIG];
  const small = [...SMALL, ...SMALL, ...SMALL, ...SMALL]; // one copy = the list twice, wider than any screen
  return (
    <div ref={root} className="marquee on-light" aria-hidden="true" data-carousel>
      <div className="marquee__row" data-marquee-row>
        <div className="marquee__track marquee__track--big">
          {big.map((t, i) => (
            <span key={i} className="marquee__item">
              <span className={i % 2 ? "marquee__outline" : undefined}>{t}</span>
              <Isotype tone="light" className="marquee__mark" />
            </span>
          ))}
        </div>
      </div>
      <div className="marquee__row" data-marquee-row>
        <div className="marquee__track marquee__track--small">
          {small.map((t, i) => (
            <span key={i} className="marquee__item marquee__item--small">
              {t}
              <i className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
