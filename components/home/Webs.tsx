import Link from "next/link";
import Split from "../fx/Split";
import SheetBar from "../SheetBar";
import WhatsAppLogo from "../WhatsAppLogo";
import PricingCards from "./PricingCards";
import { FORMATS, ROWS } from "@/content/web-formats";
import { SITE } from "@/content/site";
import { usd } from "@/lib/format";

// 05 Inversión y formatos (2026-12-02 v4). Prices come only now, after the story, the pillars, the
// work and the process have made the case. Two web formats side by side (PricingCards: one at a time
// behind a switch on phones), the payment split and the step between them shown next to the price,
// and the social/creator work priced as a plan made in the free diagnosis (its monthly fee depends on
// the brand's goals and is not a number to quote cold). The full row-by-row comparison is one tap
// away. Every figure is the proposal's: landing "desde" USD 550 (plan Presencia), corporate site
// "desde" USD 790 (plan Negocio), 50 % at the start and 50 % at launch, maintenance optional.
const NB = String.fromCharCode(160);

export default function Webs() {
  return (
    <section id="inversion" className="webs sheet on-light section-pad" aria-labelledby="inversion-title">
      <div className="wrap">
        <header className="webs__head">
          <SheetBar n="06" label="Inversión y formatos" meta="Digital Experience" tone="light" />
          <Split id="inversion-title" className="webs__title" delay={0.08}>
            Elegí tu formato. <span className="em">Arrancás con la mitad.</span>
          </Split>
          <p data-reveal style={{ "--d": "0.25s" } as React.CSSProperties} className="webs__lead">
            Una web pensada para pagarse con tus primeros clientes nuevos. Lo que incluye y lo que no, por escrito, y sin contratos eternos: el mantenimiento es opcional.
          </p>
        </header>

        <div data-reveal>
          <PricingCards />
        </div>

        <div data-reveal className="webs__plan">
          <div>
            <p className="webs__plan-k t-data">Redes y creadores</p>
            <p className="webs__plan-t">Plan a medida según tus objetivos.</p>
            <p className="webs__plan-b">Lo definimos en el diagnóstico gratis, con tus números actuales. La pauta se paga directo a Meta o Google.</p>
          </div>
          <a href={SITE.diagnosis.href} target="_blank" rel="noopener noreferrer" className="webs__pick-link" data-cta={SITE.diagnosis.short} data-where="pricing-plan">
            <WhatsAppLogo size={20} />
            Diagnóstico gratis de 15{NB}min
          </a>
        </div>

        <details data-reveal className="webs__more">
          <summary>Ver la comparación completa, fila por fila</summary>

          {/* Wide screens: one comparison table. */}
          <div className="webs__wide">
            <table className="webs__table">
              <caption className="sr-only-soft">Landing page profesional y sitio corporativo, fila por fila</caption>
              <thead>
                <tr>
                  <td className="webs__corner">
                    <span className="t-data">A / B</span>
                  </td>
                  {FORMATS.map((f) => (
                    <th key={f.id} scope="col">
                      <span className="webs__kicker t-data">{f.kicker}</span>
                      <span className="webs__name">{f.name}</span>
                      <span className="webs__promise">{f.promise}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([k, a, b]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Inversión</th>
                  {FORMATS.map((f) => (
                    <td key={f.id}>
                      <p className="webs__price">desde {usd(f.price)}</p>
                      <p className="webs__plan-line">
                        <Link href={f.planHref} className="link">
                          {f.plan}
                        </Link>
                        , sin IVA
                      </p>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Phones and tablets: the same rows as two sheets. */}
          <div className="webs__stack">
            {FORMATS.map((f, i) => (
              <article key={f.id} className="webs__sheet" aria-labelledby={`webs-${f.id}`}>
                <p className="webs__kicker t-data">{f.kicker}</p>
                <h3 id={`webs-${f.id}`} className="webs__name">
                  {f.name}
                </h3>
                <p className="webs__promise">{f.promise}</p>
                <dl>
                  {ROWS.map((r) => (
                    <div key={r[0]}>
                      <dt>{r[0]}</dt>
                      <dd>{r[i + 1]}</dd>
                    </div>
                  ))}
                </dl>
                <p className="webs__price mt-6">desde {usd(f.price)}</p>
              </article>
            ))}
          </div>
        </details>

        <p data-reveal className="webs__fine">
          Precios en USD, sin IVA, pagaderos en pesos al tipo de cambio del día de pago. ¿Querés sumar redes y medición?{" "}
          <Link href="/planes" className="link">
            Ver los tres planes
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
