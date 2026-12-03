import WhatsAppLogo from "../WhatsAppLogo";
import SheetBar from "../SheetBar";
import Split from "../fx/Split";
import StoryStage from "./StoryStage";
import { SITE } from "@/content/site";

// 01 La transformación (2026-12-02): the first thing after the hero, before any list of services.
// It shows what the studio does to a brand in four acts (an empty local → web + creator → numbers →
// a full local), so the visitor sees the result first. It replaces the 3D walkthrough on the Home
// (components/home/World + Journey3D stay in the repo, unmounted). The first earned conversion moment
// is the line under the stage.
export default function BrandGrowthStory() {
  return (
    <section id="historia" className="story on-light" aria-labelledby="historia-title">
      <div className="wrap">
        <header className="story__head">
          <SheetBar n="01" label="La transformación" meta="De un local quieto a uno lleno" tone="light" />
          <Split id="historia-title" className="t-h2 mt-10 max-w-[17ch] lg:mt-14" delay={0.08}>
            Del local vacío al local lleno. <span className="em">Así lo hacemos.</span>
          </Split>
          <p data-reveal style={{ "--d": "0.25s" } as React.CSSProperties} className="story__origin">
            Antes trabajábamos para clientes de afuera. Hoy estamos en Argentina, con la misma vara, para negocios argentinos.
          </p>
        </header>

        <StoryStage />

        <div data-reveal className="story__cta">
          <p>Quiero lograr esto en mi marca</p>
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
