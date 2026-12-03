"use client";

import { useEffect, useRef } from "react";
import Storefront from "./Storefront";

// Wordless "before / after" (2026-12-02 v5): a person walks down the street looking at their phone,
// passes a shop with no website without stopping, and stops at the identical shop next door that has
// one. It justifies the pitch before any list. Two copies of the same drawing (components/home/
// Storefront), the left one grey and quiet, the right one in colour. Plays once, when it is half on
// screen; the replay button runs it again. Reduced motion: the finished picture, still.
export default function Vignette() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const play = () => {
      el.removeAttribute("data-play");
      void el.offsetWidth;
      el.setAttribute("data-play", "");
    };
    (el as HTMLElement & { _play?: () => void })._play = play;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        play();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="vig on-light" aria-labelledby="vig-title">
      <div className="wrap">
        <h2 id="vig-title" className="vig__title">
          Dos locales iguales. <span className="em">Uno tiene web.</span>
        </h2>
        <div ref={ref} className="vig__stage" aria-hidden="true">
          <div className="vig__shop vig__shop--a" data-act="1">
            <Storefront />
            <span className="vig__chip vig__chip--no">Sin web</span>
          </div>
          <div className="vig__shop vig__shop--b" data-act="4">
            <Storefront />
            <span className="vig__chip vig__chip--yes">tulocal.com.ar</span>
          </div>
          <div className="vig__walker">
            <i className="vig__head" />
            <i className="vig__body" />
            <i className="vig__phone" />
          </div>
          <i className="vig__street" />
        </div>
        <p className="vig__note">
          La persona pasa de largo por el que no se encuentra y entra al que sí. Eso es lo que hacemos por tu marca.
          <button type="button" className="vig__replay" onClick={() => (ref.current as (HTMLDivElement & { _play?: () => void }) | null)?._play?.()}>
            Ver de nuevo
          </button>
        </p>
      </div>
    </section>
  );
}
