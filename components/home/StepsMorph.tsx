"use client";

import { useEffect, useRef } from "react";
import { morphPath, numeralPath } from "@/lib/numeral-morph";

// The pinned numeral of "Cómo trabajamos". It stays in place while the three panels (paper, ink,
// mist) scroll under it; as the edge between two panels crosses it, I bursts into a star of shards
// and gathers into II, then II into III. It is white with mix-blend-mode: difference, so it reads
// dark on paper and light on ink, and split in two while an edge goes through it (app/home.css).
// Driven by the scroll position, not by time: it only moves while the page moves. Off with reduced
// motion: the section then keeps the still numeral of each panel.
export default function StepsMorph() {
  const pin = useRef<HTMLDivElement>(null);
  const shape = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = pin.current;
    const path = shape.current;
    const section = el?.closest("section");
    if (!el || !path || !section) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panels = Array.from(section.querySelectorAll<HTMLElement>(".stp"));
    const svg = el.querySelector("svg");
    if (panels.length !== 3 || !svg) return;
    section.setAttribute("data-morph", "");

    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const r = svg.getBoundingClientRect();
      const mid = r.top + r.height / 2;
      const span = r.height * 0.55;
      let s = 0;
      // each edge between panels counts from 0 to 1 while it crosses the numeral
      for (let k = 1; k < panels.length; k++) {
        const edge = panels[k].getBoundingClientRect().top;
        s += Math.min(1, Math.max(0, (mid + span - edge) / (2 * span)));
      }
      s = Math.round(s * 400) / 400;
      if (s === last) return;
      last = s;
      path.setAttribute("d", morphPath(s));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // listen only while the section is near the screen
    let on = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting === on) return;
        on = e.isIntersecting;
        if (on) {
          addEventListener("scroll", onScroll, { passive: true });
          addEventListener("resize", onScroll);
          update();
        } else {
          removeEventListener("scroll", onScroll);
          removeEventListener("resize", onScroll);
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(section);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      section.removeAttribute("data-morph");
    };
  }, []);

  return (
    <div ref={pin} className="steps__pin" aria-hidden="true">
      <div className="steps__pin-stick">
        <div className="wrap steps__pin-in">
          <svg viewBox="0 0 320 320" className="steps__pin-num">
            <path ref={shape} d={numeralPath(1)} />
          </svg>
        </div>
      </div>
    </div>
  );
}
