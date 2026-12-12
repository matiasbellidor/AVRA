"use client";

import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";

// The growth story (2026-12-03 v2): four steps on a vertical rail that fills as the page scrolls, and a
// sticky product panel that changes with the active step (before, intervention, traction, full
// capacity). The active step is the last one whose top has passed the middle of the screen; the rail's
// fill is `scaleY(--p)` and the panel crossfades by opacity and a small translate, so the whole thing
// runs on the compositor and costs no re-render per frame (state only changes when the step does).
// Below 1024 px there is no sticky panel: each step carries its own panel under the text. Reduced
// motion: no transitions, the states still follow the scroll. The panel is decorative (aria-hidden);
// the steps carry the whole story as text. Its figures are sample figures to show the process.
const NB = String.fromCharCode(160);
const ACTS = [
  {
    k: "Antes de AVRA",
    title: "Tenés un gran producto, pero tu local está quieto.",
    body: "Sin una web que venda ni contenido estratégico, dependés solo del boca en boca.",
  },
  {
    k: "Entra AVRA",
    title: "Lanzamos tu web a medida y estructuramos tu adquisición.",
    body: "Estructuramos tu web, tu oferta y tu adquisición con métricas claras, para que cada visita tenga un camino hasta la consulta.",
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

const Check = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
    <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Bar({ label, value, tone = "good" }: { label: string; value: number; tone?: "good" | "warn" | "info" }) {
  return (
    <div className="st-meter">
      <p>
        <span>{label}</span>
        <b className="t-data">{value}%</b>
      </p>
      <i style={{ "--v": value / 100 } as React.CSSProperties} data-tone={tone} />
    </div>
  );
}

function State({ n }: { n: 1 | 2 | 3 | 4 }) {
  if (n === 1)
    return (
      <>
        <p className="st-alert">
          <i aria-hidden="true" />
          Ocupación baja · local al{NB}20{NB}%
        </p>
        <div className="st-kpis">
          <p>
            <small>Consultas</small>
            <b className="t-data">
              2<em>/sem</em>
            </b>
          </p>
          <p>
            <small>Conversión</small>
            <b className="t-data">1,1{NB}%</b>
          </p>
        </div>
        <Bar label="Conversión de visitas" value={11} tone="warn" />
        <ul className="st-feed st-feed--cold">
          <li><b>Mensaje por Instagram</b><span>Sin responder hace 2 días</span></li>
          <li><b>Llamada perdida</b><span>Martes 19:40</span></li>
          <li><b>Consulta por mail</b><span>Sin seguimiento</span></li>
        </ul>
      </>
    );
  if (n === 2)
    return (
      <>
        <p className="st-label t-data">Sistema de adquisición</p>
        <ul className="st-deploy">
          {[
            ["Web activa", "Online"],
            ["Oferta clara", "Publicada"],
            ["Seguimiento", "Midiendo"],
          ].map(([a, b]) => (
            <li key={a}>
              <span className="st-ok" aria-hidden="true"><Check /></span>
              <b>{a}</b>
              <span className="st-chip">{b}</span>
            </li>
          ))}
        </ul>
        <Bar label="Implementación" value={100} tone="good" />
        <p className="st-foot t-data">Entrega en un máximo de 2{NB}semanas desde el kick-off</p>
      </>
    );
  if (n === 3)
    return (
      <>
        <p className="st-label t-data">Esta semana</p>
        <ul className="st-feed st-feed--live">
          <li><b>Reserva confirmada</b><span>WhatsApp · mesa para 4 · 21:00</span></li>
          <li><b>Consulta nueva</b><span>Desde la landing · hace 4 min</span></li>
          <li><b>Reserva confirmada</b><span>WhatsApp · sábado 13:30</span></li>
        </ul>
        <div className="st-kpis">
          <p>
            <small>Visitas web</small>
            <b className="t-data st-up">+310{NB}%</b>
          </p>
          <p>
            <small>Turnos cerrados</small>
            <b className="t-data">
              42<em>/sem</em>
            </b>
          </p>
        </div>
        <svg viewBox="0 0 240 70" className="st-chart" focusable="false" preserveAspectRatio="none">
          <path className="st-area" d="M2 64C36 62 56 56 84 46S128 36 156 24 214 8 238 4V70H2z" />
          <path className="st-line" d="M2 64C36 62 56 56 84 46S128 36 156 24 214 8 238 4" />
        </svg>
      </>
    );
  return (
    <>
      <div className="st-full">
        <p className="st-big t-data">96{NB}%</p>
        <div>
          <p className="st-full__t">Agenda completa</p>
          <p className="st-full__s">Retorno medible</p>
        </div>
      </div>
      <p className="st-label t-data">De dónde vino cada cliente</p>
      <Bar label="Reel de creador" value={38} tone="info" />
      <Bar label="Búsqueda en Google" value={34} tone="good" />
      <Bar label="Directo y recomendación" value={28} tone="good" />
    </>
  );
}

const TITLES = ["Panel · semana 1", "Panel · puesta en marcha", "Panel · semana 6", "Panel · semana 12"];
const CAPTIONS = ["Un local sin web", "Tu web, lista para vender", "Visitas que se vuelven turnos", "Más clientes, con datos"];

function Panel({ n, stacked = false, on = false }: { n: 1 | 2 | 3 | 4; stacked?: boolean; on?: boolean }) {
  return (
    <div className={`st-s ${stacked ? "st-s--stack" : ""}`} data-on={on ? "true" : "false"}>
      <figure className="st-fig">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/story/s${n}.webp`)} alt="" width={960} height={600} loading="lazy" decoding="async" />
        <figcaption className="t-data">{CAPTIONS[n - 1]}</figcaption>
      </figure>
      <p className="st-bar t-data">
        <span>{TITLES[n - 1]}</span>
        <i data-s={n} aria-hidden="true" />
      </p>
      <State n={n} />
    </div>
  );
}

export default function StoryStage() {
  const [act, setAct] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const items = [...ol.querySelectorAll<HTMLElement>(".st-step")];
    let raf = 0;
    let cur = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      const r = ol.getBoundingClientRect();
      ol.style.setProperty("--p", Math.max(0, Math.min(1, (mid - r.top) / r.height)).toFixed(4));
      let a = 0;
      items.forEach((li, i) => {
        if (li.getBoundingClientRect().top <= mid) a = i;
      });
      if (a !== cur) {
        cur = a;
        setAct(a);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="st-wrap" data-act={act + 1}>
      <ol ref={list} className="st-steps">
        {ACTS.map((a, i) => (
          <li key={a.k} className="st-step" data-active={i === act ? "true" : "false"} aria-current={i === act ? "step" : undefined}>
            <span className="st-step__n t-data">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="st-step__k t-data">{a.k}</h3>
            <p className="st-step__t">{a.title}</p>
            <p className="st-step__b">{a.body}</p>
            <div className="st-inline st-panel" aria-hidden="true">
              <Panel n={(i + 1) as 1 | 2 | 3 | 4} on />
            </div>
          </li>
        ))}
        <i className="st-rail" aria-hidden="true" />
      </ol>

      <div className="st-side" aria-hidden="true">
        <div className="st-panel st-panel--sticky">
          <div className="st-stack">
            {([1, 2, 3, 4] as const).map((n) => (
              <Panel key={n} n={n} stacked on={act + 1 === n} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
