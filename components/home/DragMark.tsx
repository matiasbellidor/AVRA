"use client";

import { useRef, type PointerEvent } from "react";
import { Isotype } from "../brand/Logo";

const REST = "translate3d(0px, 0px, 0px) rotate(0deg)";
// Rubber band: follows the pointer at first, then resists the further it goes.
const band = (d: number) => (d * 0.6) / (1 + Math.abs(d) / 480);

/**
 * Draggable monogram (master prompt §5, Gestelt reference). Purely decorative:
 * it has no function, so it needs no keyboard equivalent. Pointer only; it
 * springs back when released. `touch-action: pan-y` keeps vertical swipes
 * scrolling the page on tablets, so only sideways drags move it.
 */
export default function DragMark() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x0: number; y0: number; t: string } | null>(null);
  const anim = useRef<Animation | null>(null);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || (e.pointerType === "mouse" && e.button !== 0)) return;
    // Catch it mid-spring: freeze where it is and continue from there.
    if (anim.current) {
      el.style.transform = getComputedStyle(el).transform;
      anim.current.cancel();
      anim.current = null;
    }
    el.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t: REST };
    el.dataset.dragging = "true";
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current, el = ref.current;
    if (!d || !el || d.id !== e.pointerId) return;
    const dx = band(e.clientX - d.x0), dy = band(e.clientY - d.y0);
    d.t = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) rotate(${(dx * 0.04).toFixed(2)}deg)`;
    el.style.transform = d.t;
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current, el = ref.current;
    if (!d || !el || d.id !== e.pointerId) return;
    drag.current = null;
    delete el.dataset.dragging;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.style.transform = REST;
    anim.current = el.animate([{ transform: d.t }, { transform: REST }], {
      duration: reduce ? 180 : 760,
      easing: reduce ? "ease-out" : "cubic-bezier(.22, 1.45, .36, 1)", // one soft overshoot
    });
    anim.current.onfinish = () => (anim.current = null);
  };

  return (
    <div
      ref={ref}
      // min-w-0 + flex: the column shrinks the isotype exactly as it did before it was draggable.
      className="drag-mark flex min-w-0 items-end justify-end"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onDragStart={(e) => e.preventDefault()}
    >
      <Isotype tone="dark" draw className="h-[40vh] w-auto max-h-[420px]" />
    </div>
  );
}
