"use client";

import { useEffect, useRef, useState } from "react";
import WhatsAppLogo from "../WhatsAppLogo";
import Croissant from "./Croissant";
import Storefront from "./Storefront";

// The growth story (2026-12-02, "BrandGrowthStory"): four acts told on one stage, an empty local, the
// web plus a creator's Reel, the numbers that matter, a full local. On wide screens the four steps
// are a list on the left (click one to jump) and the stage is on the right; on phones the stage is
// followed by one card with a segmented bar and Anterior / Siguiente.
// Motion: the acts change by themselves, once through, while the section is on screen and nobody is
// pointing at it. The timer is the CSS fill of the current step (its `animationend` moves to the next
// act), so pausing on hover is just `animation-play-state` and the bar never disagrees with the
// clock. Any click or tap on a control turns the auto-advance off for good; reaching the last act
// stops it too (no loop). Reduced motion: no auto-advance and no motion, each act shows its finished
// state. The stage is decorative (aria-hidden): the four steps carry the whole story as text.
// Every figure on the stage is an example, and the stage says so.
const NB = String.fromCharCode(160);
const ACTS = [
  {
    k: "Antes de AVRA",
    title: "Tenés un gran producto, pero tu local está quieto.",
    body: "Sin una web que venda ni contenido estratégico, dependés solo del boca en boca.",
  },
  {
    k: "Entra AVRA",
    title: "Lanzamos tu web a medida y activamos creadores reales.",
    body: "Un influencer muestra la experiencia de tu marca en Reels y lleva tráfico directo a tu nueva landing.",
  },
  {
    k: "Crecimiento real",
    title: "Las visitas se transforman en consultas y turnos.",
    body: "Sin métricas de vanidad: medimos cada clic, mensaje y reserva.",
  },
  {
    k: "Del clic a tu puerta",
    title: "Tu local lleno y claridad total sobre qué funcionó.",
    body: "Sabés exactamente qué campaña o creador trajo a cada cliente.",
  },
];
const LAST = ACTS.length - 1;

const Heart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 21s-7.5-4.6-9.6-9.1C.8 8.4 2.7 5 6 5c2.2 0 3.5 1.3 4.5 2.7h3C14.5 6.3 15.8 5 18 5c3.3 0 5.2 3.4 3.6 6.9C19.5 16.4 12 21 12 21z" fill="currentColor" />
  </svg>
);

function Stage({ act }: { act: number }) {
  return (
    <div className="sg" data-act={act + 1} aria-hidden="true">
      <i className="sg-light" />
      <span className="sg-tag t-data">
        <i />
        Ilustración · cifras de ejemplo
      </span>

      <p className="sg-badge sg-badge--bad">Sin web propia · 2 consultas/sem · Local al{NB}20{NB}%</p>
      <p className="sg-badge sg-badge--good">Agenda y local completo · ROI medible</p>

      <div className="sg-shop">
        <Storefront />
      </div>

      {/* act 2: a creator's Reel that turns into the café's own landing */}
      <div className="sg-phone">
        <div className="sg-phone__screen">
          <div className="sg-reel">
            <svg className="sg-creator" viewBox="0 0 100 160" focusable="false">
              <circle cx="50" cy="62" r="15" />
              <path d="M18 160c0-30 13-50 32-50s32 20 32 50z" />
            </svg>
            <p className="sg-reel__who">@creador</p>
            <p className="sg-reel__cap">Un café que vale la visita</p>
            <span className="sg-sticker">Reservar lugar</span>
            <p className="sg-cmt sg-cmt--a">¡Quiero ir!</p>
            <p className="sg-cmt sg-cmt--b">¿Hasta qué hora abren?</p>
            {[0, 1, 2].map((h) => (
              <i key={h} className="sg-heart" style={{ "--h": h } as React.CSSProperties}>
                <Heart />
              </i>
            ))}
          </div>
          <div className="sg-landing">
            <p className="sg-landing__brand">
              <i /> Tu local
            </p>
            <span className="sg-landing__hero">
              <Croissant />
            </span>
            <p className="sg-landing__title">Medialunas recién horneadas</p>
            <p className="sg-landing__btn">
              <WhatsAppLogo size={14} />
              Reservar por WhatsApp
            </p>
          </div>
        </div>
      </div>

      {/* act 3: what comes in */}
      <ul className="sg-notifs">
        {[
          ["+1 reserva confirmada", " por WhatsApp"],
          ["Nuevo cliente", " desde Reel"],
          ["Clic en", " “Cómo llegar”"],
        ].map(([b, r], n) => (
          <li key={b} style={{ "--n": n } as React.CSSProperties}>
            <i />
            <span>
              <b>{b}</b>
              {r}
            </span>
          </li>
        ))}
      </ul>
      <div className="sg-metrics">
        <p className="sg-metrics__k t-data">Esta semana · ejemplo</p>
        <p className="sg-metrics__row">
          <span>
            <b>+310{NB}%</b>
            Visitas web
          </span>
          <span>
            <b>42/sem</b>
            Turnos cerrados
          </span>
        </p>
        <svg viewBox="0 0 120 54" className="sg-metrics__chart" focusable="false">
          <path className="sg-area" d="M2 48C20 46 30 43 44 36S70 27 84 17 108 6 118 3V54H2z" />
          <path className="sg-curve" pathLength={1} d="M2 48C20 46 30 43 44 36S70 27 84 17 108 6 118 3" />
        </svg>
      </div>

      {/* act 4: the booking button sends people through the door */}
      <div className="sg-walkers">
        {[0, 1, 2, 3, 4].map((w) => (
          <i key={w} className="sg-walker" style={{ "--w": w } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}

export default function StoryStage() {
  const [act, setAct] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    setAuto(false);
    setAct(Math.max(0, Math.min(LAST, i)));
  };
  const onFillEnd = (e: React.AnimationEvent) => {
    if (e.animationName === "sg-fill") setAct((a) => Math.min(LAST, a + 1));
  };
  const run = auto && visible && !hover && !held;

  return (
    <div
      ref={root}
      className="sg-wrap"
      data-run={run ? "true" : "false"}
      data-auto={auto ? "true" : "false"}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHover(true)}
      onBlur={() => setHover(false)}
    >
      <ol className="sg-steps">
        {ACTS.map((a, i) => (
          <li key={a.k}>
            <button type="button" className="sg-step" aria-current={i === act ? "step" : undefined} onClick={() => go(i)} data-cta={`Historia: ${a.k}`} data-where="story">
              <span className="sg-step__k t-data">{a.k}</span>
              <span className="sg-step__t">{a.title}</span>
              <span className="sg-step__b">
                <span>{a.body}</span>
              </span>
              <span className="sg-step__bar" aria-hidden="true">
                <i className="sg-fill" onAnimationEnd={onFillEnd} />
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="sg-stage">
        <Stage act={act} />
        {/* the explicit pause (the story moves for more than 5 s on its own); it goes away once the
            person takes over or the last act is reached */}
        {auto && act < LAST && (
          <button type="button" className="sg-pause" aria-pressed={held} onClick={() => setHeld((h) => !h)} data-cta="Pausar historia" data-where="story">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
              {held ? <path d="M5 3.2v9.6L13 8z" fill="currentColor" /> : <path d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" fill="currentColor" />}
            </svg>
            <span className="sr-only-soft">Pausar la historia</span>
          </button>
        )}
      </div>

      <div className="sg-card">
        <ol className="sg-segs">
          {ACTS.map((a, i) => (
            <li key={a.k}>
              <button type="button" className="sg-seg" aria-label={`Ir al paso ${i + 1} de ${ACTS.length}: ${a.k}`} aria-current={i === act ? "step" : undefined} data-state={i < act ? "done" : i === act ? "now" : "next"} onClick={() => go(i)}>
                <i className="sg-fill" onAnimationEnd={onFillEnd} />
              </button>
            </li>
          ))}
        </ol>
        <p className="sg-card__k t-data">
          {ACTS[act].k}
          <span>
            {act + 1}/{ACTS.length}
          </span>
        </p>
        <p className="sg-card__t">{ACTS[act].title}</p>
        <p className="sg-card__b">{ACTS[act].body}</p>
        <div className="sg-card__nav">
          <button type="button" className="btn btn-ghost sg-nav" onClick={() => go(act - 1)} disabled={act === 0}>
            Anterior
          </button>
          <button type="button" className="btn btn-dark sg-nav" onClick={() => go(act + 1)} disabled={act === LAST}>
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
