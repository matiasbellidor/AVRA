"use client";

import { useEffect, useRef, useState } from "react";
import { usd } from "@/lib/format";
import { REAL_PROJECTS, TIERS, type StyleExample } from "@/content/style-examples";

// The card (preview, title, tier and price, one line on the style, "Ver demo") used by the category
// showcase and by the two real projects. The preview is a live iframe scaled to the card, created only
// when the card is near the screen and shown over its screenshot once it has loaded; with embed=false,
// or if the site never answers, the screenshot stays. Not interactive (inert): the link is the control.
const W = 1280;
const H = 800;

type CardProps = { title: string; style: string; url: string; shot: string; embed: boolean; alt: string; tier?: string; price?: number };

export function PreviewCard({ title, style, url, shot, embed, alt, tier, price }: CardProps) {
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
    // third-party sites weigh 0.2 to 0.9 MB each plus their scripts: the live preview is for wide screens with a
    // mouse only; phones and tablets keep the screenshot (and the link)
    if (embed && matchMedia("(min-width: 900px) and (pointer: fine)").matches) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          setLive(true);
        }
      }, { rootMargin: "80px 0px" });
      io.observe(el);
    }
    return () => {
      ro.disconnect();
      io?.disconnect();
    };
  }, [embed]);

  return (
    <article className="style-card" tabIndex={-1}>
      <div ref={box} className="style-card__view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot} alt={alt} width={W} height={H} loading="lazy" decoding="async" className="style-card__shot" />
        {live && (
          <iframe
            src={url}
            title={`Vista previa en vivo: ${title}`}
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
      </div>
      <div className="style-card__meta">
        {tier && <p className="style-card__tier t-data">{tier}</p>}
        <h3 className="t-h3">{title}</h3>
        {price !== undefined && <p className="style-card__price">Desde {usd(price)}</p>}
        <p>{style}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="cta-link" data-cta={`Ver demo: ${title}`} data-where="style-cards">
          Ver demo
          <span className="sr-only-soft"> de {title} (se abre en una pestaña nueva)</span>
        </a>
      </div>
    </article>
  );
}

export function ExampleCard({ e }: { e: StyleExample }) {
  const tier = TIERS.find((t) => t.id === e.tier)!.label;
  return <PreviewCard title={e.title} style={e.style} url={e.url} shot={e.shot} embed={e.embed} alt={`Vista previa de ${e.title}, referencia de estilo ${tier.toLowerCase()}`} tier={tier} price={e.price} />;
}

export function RealProjects() {
  return (
    <div className="work__realblock">
      <h3 className="work__real t-label">Landings de Bellido Asesoramientos</h3>
      <div className="style-grid style-grid--real">
        {REAL_PROJECTS.map((r) => (
          <PreviewCard key={r.id} title={r.title} style={r.style} url={r.url} shot={r.shot} embed={false} alt={r.alt} />
        ))}
      </div>
    </div>
  );
}
