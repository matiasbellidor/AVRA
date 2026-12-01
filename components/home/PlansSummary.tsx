import Link from "next/link";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { PLANS, PRICE_NOTE } from "@/content/plans";

export default function PlansSummary() {
  return (
    <section className="on-dark section-pad" aria-labelledby="planes-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead id="planes-title" eyebrow="Planes" title="Tres formas" em="de empezar." />
          <Reveal className="lg:max-w-[40ch]">
            <p className="text-muted-dark">{PRICE_NOTE}</p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={i * 0.08}
              className={`relative flex flex-col rounded-[20px] border p-7 sm:p-8 ${p.recommended ? "border-mint bg-surface-dark" : "border-line-dark"}`}
            >
              <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h3 className="t-h3">{p.name}</h3>
                {p.recommended && <span className="text-[13px] font-medium text-mint">Recomendado para empezar</span>}
              </div>
              <p className="mt-3 text-muted-dark lg:min-h-[3.1em]">{p.forWho}</p>
              <p className="mt-10 text-[clamp(30px,3.2vw,40px)] font-bold leading-none tracking-[-0.02em]">{p.initial}</p>
              <p className="mt-3 text-[15px] text-muted-dark">{p.monthly}</p>
              <ul className="mt-8 space-y-2 border-t border-line-dark pt-6 text-[15px]">
                {p.scope.slice(0, 3).map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[10px] h-0.5 w-3 shrink-0 bg-mint" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link href={`/planes#${p.id}`} className="cta-link" data-cta={`Ver plan ${p.name}`} data-where="home-plans">
                  Qué incluye {p.name}
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/planes" className="btn btn-ghost" data-cta="Ver planes completos" data-where="home-plans">
            Ver planes completos
          </Link>
          <p className="text-[15px] text-muted-dark">Precios en USD, sin IVA, pagaderos en pesos.</p>
        </Reveal>
      </div>
    </section>
  );
}
