import Link from "next/link";
import ServiceVisual, { type VisualKind } from "./ServiceVisual";
import SheetBar from "../SheetBar";
import Split from "../fx/Split";

// 02 Qué hacemos (2026-12-02 v4). Three pillars, each with one simple image and its own effect
// (components/home/ServiceVisual): the image explains, the text names it and says it in one line.
// Prices are not here on purpose: they come later, in 05, after the proof (work) and the process.
// With a mouse each image plays while the pointer is over it; on touch screens once, in view.
// The pillars carry no numbers: the sheets (01 to 06) are the only numbering of the page.
const PILLARS: {
  id: string;
  kind: VisualKind;
  title: string;
  body: string;
  href: string;
  cta: string;
}[] = [
  {
    id: "webs",
    kind: "tap",
    title: "Webs y landings a medida",
    body: "Landing page o sitio corporativo, pensados para el celular con un objetivo claro: que te escriban, reserven o compren.",
    href: "/servicios/digital-experience",
    cta: "Ver cómo trabajamos las webs",
  },
  {
    id: "redes",
    kind: "water",
    title: "Contenido, redes y creadores",
    body: "Estrategia creativa, Reels de alto impacto, colaboraciones con influencers y campañas en Meta y Google que traen clientes reales.",
    href: "/servicios/growth-marketing",
    cta: "Ver cómo trabajamos las redes",
  },
  {
    id: "tablero",
    kind: "ascii",
    title: "Tablero de resultados",
    body: "Conectamos tu web y tus redes a un tablero simple para que sepas de dónde viene cada consulta y cuánto cuesta cada cliente.",
    href: "/servicios/growth-marketing",
    cta: "Ver qué medimos",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="services sheet on-light" aria-labelledby="servicios-title">
      <div className="wrap">
        <header className="services__head">
          <SheetBar n="03" label="Qué hacemos" meta="Webs · Redes · Resultados" tone="light" />
          <Split id="servicios-title" className="t-h2 mt-10 max-w-[17ch] lg:mt-14" delay={0.08}>
            Tres piezas que se combinan. <span className="em">Sumás las que te sirven.</span>
          </Split>
          {/* only with a mouse: on touch screens the images play by themselves */}
          <p data-reveal style={{ "--d": "0.3s" } as React.CSSProperties} className="services__hint t-data" aria-hidden="true">
            <i /> Pasá el cursor por cada imagen
          </p>
        </header>

        <ol className="services__list">
          {PILLARS.map((s) => (
            <li key={s.id} id={`servicio-${s.id}`} className="svc">
              <ServiceVisual kind={s.kind} />
              <div className="svc__text">
                <h3 className="svc__title">{s.title}</h3>
                <p className="svc__body">{s.body}</p>
                <Link href={s.href} className="cta-link" data-cta={s.cta} data-where={`services-${s.id}`}>
                  {s.cta}
                  <span className="sr-only-soft"> ({s.title})</span>
                </Link>
              </div>
            </li>
          ))}
        </ol>

        <p data-reveal className="services__all">
          <span>¿Operás locales físicos de alto flujo y buscás analítica presencial?</span>
          <Link href="/servicios/vision-intelligence" className="cta-link" data-cta="Conocé AVRA Vision" data-where="services">
            Conocé AVRA Vision
          </Link>
        </p>
      </div>
    </section>
  );
}
