"use client";

import { useEffect, useRef, useState } from "react";
import { STYLE_DEMOS, type StyleDemo } from "@/content/media-config";

// Five cards, one format (04 Proyectos): three style examples and two real landings: the live page of a demo site, embedded and scaled to the
// card, with its screenshot underneath. The iframe is only created when the card is near the screen
// (nothing loads below the fold) and fades in over the screenshot once it has loaded; if the site refuses
// to be embedded (`embed: false`) or never answers, the screenshot stays. The preview is not interactive
// (pointer-events none): the whole card is the "Ver demo" link target through its button.
const W = 1280;
const H = 800;

function Card({ d }: { d: StyleDemo }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    let io: IntersectionObserver | undefined;
    if (d.embed) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          setLive(true);
        }
      }, { rootMargin: "300px 0px" });
      io.observe(el);
    }
    return () => {
      ro.disconnect();
      io?.disconnect();
    };
  }, [d.embed]);

  return (
    <article className="style-card">
      <div ref={box} className="style-card__view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={d.shot} alt={d.alt} width={W} height={H} loading="lazy" decoding="async" className="style-card__shot" />
        {live && (
          <iframe
            src={d.url}
            title={`Demo en vivo: ${d.business}`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            inert
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin"
            className="style-card__live"
            data-loaded={loaded ? "true" : "false"}
            style={{ width: W, height: H, transform: `scale(${scale})` }}
            onLoad={() => setLoaded(true)}
          />
        )}
        <span className="style-card__tag t-data" data-real={d.real ? "true" : "false"}>{d.real ? "Proyecto real" : "Ejemplo de estilo"}</span>
      </div>
      <div className="style-card__meta">
        <h3 className="t-h3">{d.business}</h3>
        <p>{d.style}</p>
        <a href={d.url} target="_blank" rel="noopener noreferrer" className="cta-link" data-cta={`Ver demo: ${d.business}`} data-where="style-cards">
          Ver demo
          <span className="sr-only-soft"> de {d.business} (se abre en una pestaña nueva)</span>
        </a>
      </div>
    </article>
  );
}

export default function StyleCards() {
  return (
    <div className="style-grid">
      {STYLE_DEMOS.map((d) => (
        <Card key={d.id} d={d} />
      ))}
    </div>
  );
}
