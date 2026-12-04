import WhatsAppLogo from "../WhatsAppLogo";
import SheetBar from "../SheetBar";
import Split from "../fx/Split";
import StoryStage from "./StoryStage";
import { SITE } from "@/content/site";

// 01 La transformación (2026-12-03 v2). Dark and executive: the four-step story on a scroll-driven rail
// with a sticky product panel (components/home/StoryStage), then the booking line anchored in the same
// grid width. It sits right after the hero, before any list of services.
export default function BrandGrowthStory() {
  return (
    <section id="historia" className="story on-dark" aria-labelledby="historia-title">
      <div className="wrap">
        <header className="story__head">
          <SheetBar n="01" label="La transformación" meta="De un local quieto a uno lleno" />
          <Split id="historia-title" className="t-h2 mt-10 max-w-[17ch] lg:mt-14" delay={0.08}>
            Del local vacío al local lleno. <span className="em">Así lo hacemos.</span>
          </Split>
          <p data-reveal style={{ "--d": "0.25s" } as React.CSSProperties} className="story__origin">
            Antes trabajábamos para clientes de afuera. Hoy estamos en Argentina, con la misma vara, para negocios argentinos.
          </p>
        </header>

        <StoryStage />

        <div data-reveal className="story__cta">
          <div>
            <p className="story__cta-t">Quiero lograr esto en mi marca</p>
            <p className="story__cta-n">Los números del panel son de muestra, para mostrar el proceso.</p>
          </div>
          <a href={SITE.diagnosis.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-logo btn-lg btn-glint" data-magnetic data-cta={SITE.diagnosis.short} data-where="story">
            <span className="btn-logo__ico" aria-hidden="true">
              <WhatsAppLogo size={22} />
            </span>
            Agendar diagnóstico (15{String.fromCharCode(160)}min)
          </a>
        </div>
      </div>
    </section>
  );
}
