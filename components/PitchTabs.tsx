"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { PitchData } from "@/lib/pitch";
import { SITE, waLink } from "@/content/site";

type Tab = "vendedores" | "sumarse";
const TABS: { id: Tab; label: string }[] = [
  { id: "vendedores", label: "Para vendedores" },
  { id: "sumarse", label: "Para sumarse al equipo" },
];

export default function PitchTabs({ data }: { data: PitchData }) {
  const { HR_BLOCKS, HR_HERO, HR_STEPS, OBJECTIONS, SALES_INTRO, SALES_RULES, SALES_STEPS } = data;
  const [tab, setTab] = useState<Tab>("vendedores");
  const base = useId();

  const pick = (t: Tab) => setTab(t);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length].id;
    pick(next);
    document.getElementById(`${base}-${next}`)?.focus();
  };

  return (
    <div className="pt">
      <div role="tablist" aria-label="Pitch" className="pt-tabs">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            id={`${base}-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`${base}-p-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            className="pt-tab"
            onClick={() => pick(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id={`${base}-p-vendedores`} role="tabpanel" aria-labelledby={`${base}-vendedores`} hidden={tab !== "vendedores"} className="pt-panel">
        <p className="pt-lead">{SALES_INTRO}</p>
        <ol className="pt-steps">
          {SALES_STEPS.map((s) => (
            <li key={s.n} className="pt-step">
              <span className="pt-n t-data">{s.n}</span>
              <div>
                <h3 className="pt-h">{s.title}</h3>
                <p className="pt-open">
                  <Link href={s.open.href} target="_blank" className="pt-link">Abrir en la landing: {s.open.label}</Link>
                </p>
                <ul className="pt-say">
                  {s.say.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {s.ask && <p className="pt-ask"><b>Preguntale:</b> {s.ask}</p>}
              </div>
            </li>
          ))}
        </ol>

        <h3 className="pt-sub">Objeciones frecuentes</h3>
        <dl className="pt-obj">
          {OBJECTIONS.map((o) => (
            <div key={o.q}>
              <dt>{o.q}</dt>
              <dd>{o.a}</dd>
            </div>
          ))}
        </dl>

        <h3 className="pt-sub">Tres reglas</h3>
        <ul className="pt-rules">
          {SALES_RULES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      <div id={`${base}-p-sumarse`} role="tabpanel" aria-labelledby={`${base}-sumarse`} hidden={tab !== "sumarse"} className="pt-panel">
        <h2 className="pt-title">{HR_HERO.title}</h2>
        <p className="pt-lead">{HR_HERO.lead}</p>
        {HR_BLOCKS.map((b) => (
          <section key={b.title} className="pt-block">
            <h3 className="pt-sub">{b.title}</h3>
            {b.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
        <section className="pt-block">
          <h3 className="pt-sub">Cómo empezamos</h3>
          <ol className="pt-start">
            {HR_STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="pt-cta">
            <a className="btn btn-primary" href={waLink("Hola Matías, vi la propuesta para sumarme a AVRA a comisión y quiero charlar.")} target="_blank" rel="noopener noreferrer">
              Escribirle a Matías por WhatsApp
            </a>
            <a className="pt-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
