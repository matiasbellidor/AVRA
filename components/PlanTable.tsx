import Link from "next/link";
import { PLANS } from "@/content/plans";

// Comparison of the three plans. One article per plan (anchor #presencia,
// #negocio, #integral). From 1024 px the cards share rows through CSS subgrid,
// so every row lines up like a table; on phones they stack as cards with the
// same labelled rows.
const ROWS = 9;

function Row({ label, children, strong }: { label: string; children: React.ReactNode; strong?: boolean }) {
  return (
    <div className="border-t border-line-dark py-4">
      <dt className="t-label text-[11px] text-muted-dark">{label}</dt>
      <dd className={`mt-2 ${strong ? "text-[clamp(28px,3vw,36px)] font-bold leading-none tracking-[-0.02em]" : "text-[15px] leading-relaxed"}`}>{children}</dd>
    </div>
  );
}

export default function PlanTable() {
  return (
    <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-[repeat(9,auto)]" data-rows={ROWS}>
      {PLANS.map((p) => (
        <article
          key={p.id}
          id={p.id}
          aria-labelledby={`${p.id}-name`}
          className={`grid scroll-mt-28 rounded-[20px] border p-7 lg:row-span-9 lg:grid-rows-subgrid ${p.recommended ? "border-mint bg-surface-dark" : "border-line-dark"}`}
        >
          <header className="pb-4">
            <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <h3 id={`${p.id}-name`} className="t-h3">
                {p.name}
              </h3>
              {p.recommended && <span className="text-[13px] font-medium text-mint">Recomendado para empezar</span>}
            </div>
            <p className="mt-2 text-muted-dark">{p.forWho}</p>
          </header>
          <dl className="contents">
            <Row label="Inversión inicial" strong>
              {p.initial}
            </Row>
            <Row label="Pago mensual">{p.monthly}</Row>
            <Row label="Plazo de la web">{p.webTime}</Row>
            <Row label="Digital Experience">
              <ul className="space-y-1.5">
                {p.scope.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[11px] h-0.5 w-3 shrink-0 bg-mint" />
                    {x}
                  </li>
                ))}
              </ul>
            </Row>
            <Row label="Growth & Marketing">{p.growth}</Row>
            <Row label="Vision Intelligence">{p.vision}</Row>
            <Row label="Asesoramiento">{p.advisory}</Row>
          </dl>
          <div className="border-t border-line-dark pt-6">
            <Link
              href={`/contacto?plan=${p.id}`}
              className={`btn w-full ${p.recommended ? "btn-primary" : "btn-ghost"}`}
              data-cta={`Pedí tu propuesta ${p.name}`}
              data-where="plan-table"
            >
              Pedí tu propuesta
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
