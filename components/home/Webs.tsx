import Link from "next/link";
import Split from "../fx/Split";
import SheetBar from "../SheetBar";
import WhatsAppLogo from "../WhatsAppLogo";
import PricingCards from "./PricingCards";
import { SITE } from "@/content/site";

// 06 Inversión y planes (2026-12-03). Prices come only now, after the story, the pillars, the work and
// the process have made the case. Three tiers side by side (PricingCards: one at a time behind a switch
// on narrow screens) with one shared feature list, the payment split and the step between tiers next to
// the price. The social/creator work is the Escala tier or a plan made in the free diagnosis. Every
// figure is the proposal's: Esencial "desde" USD 550 (plan Presencia), Crecimiento "desde" USD 790
// (plan Negocio), Escala "desde" USD 5.500 per project, quarterly or longer (plan Integral), 50 % at the start and
// 50 % at launch on the web projects.
const NB = String.fromCharCode(160);

export default function Webs() {
  return (
    <section id="inversion" className="webs sheet on-light section-pad" aria-labelledby="inversion-title">
      <div className="wrap">
        <header className="webs__head">
          <SheetBar n="06" label="Inversión y planes" meta="Digital Experience" tone="light" />
          <Split id="inversion-title" className="webs__title" delay={0.08}>
            Elegí tu plan. <span className="em">Arrancás con la mitad.</span>
          </Split>
          <p data-reveal style={{ "--d": "0.25s" } as React.CSSProperties} className="webs__lead">
            Una web pensada para pagarse con tus primeros clientes nuevos. Lo que incluye y lo que no, por escrito, y sin contratos eternos. Los tres planes se entregan en un máximo de 2 semanas desde el kick-off.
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

        <p data-reveal className="webs__fine">
          Precios en USD, sin IVA, pagaderos en pesos al tipo de cambio del día de pago. ¿Querés sumar redes y medición?{" "}
          <Link href="/planes" className="link">
            Ver el detalle de cada plan
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
