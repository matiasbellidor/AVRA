import { SITE } from "@/content/site";
import { numeralPath } from "@/lib/numeral-morph";
import WhatsAppLogo from "../WhatsAppLogo";
import Split from "../fx/Split";
import SheetBar from "../SheetBar";
import StepsMorph from "./StepsMorph";

// "Cómo trabajamos" (2026-12-02 v3, Matías with Gestelt as the reference: "los números romanos se
// convierten de uno a otro y entre secciones cambia el color"). Three full-height panels, paper,
// ink and mist, with the real two-week calendar inside step II (propuesta comercial). One numeral
// stays pinned while they pass and morphs I → II → III through a star of shards
// (components/home/StepsMorph). Without script or with reduced motion each panel shows its own
// still numeral.
const PHASES = [
  ["Días 1–2", "Kick-off y diagnóstico"],
  ["Días 3–7", "Estrategia y diseño"],
  ["Días 8–12", "Desarrollo"],
  ["Días 13–14", "Revisión y lanzamiento"],
];
const STEPS = [
  {
    n: 1 as const,
    tone: "paper",
    when: "15 minutos, gratis",
    title: "Auditoría rápida",
    text: "Una videollamada o un chat por WhatsApp. Miramos tu web, tu ficha de Google y tus redes, y te decimos qué conviene hacer primero.",
  },
  {
    n: 2 as const,
    tone: "ink",
    when: "Máximo 2 semanas desde el kick-off",
    title: "Implementación",
    text: "Diseñamos, desarrollamos y publicamos, con una aprobación tuya en el medio. Los plazos corren si llegan los materiales a tiempo.",
    phases: true,
  },
  {
    n: 3 as const,
    tone: "mist",
    when: "Desde el lanzamiento",
    title: "Medición de resultados",
    text: "Medimos de dónde vienen tus consultas, reservas y ventas, y ajustamos con esos datos. Lo ves en un tablero, no en un PDF.",
  },
];

export default function Steps() {
  return (
    <section id="como-trabajamos" className="steps sheet on-light" aria-labelledby="steps-title">
      <div className="wrap steps__head">
        <SheetBar n="05" label="Cómo trabajamos" meta="Del diagnóstico al tablero" tone="light" />
        <Split id="steps-title" className="t-h2 mt-10 lg:mt-14" delay={0.08}>
          Tres pasos, <span className="em">con fechas por escrito.</span>
        </Split>
        <p data-reveal style={{ "--d": "0.3s" } as React.CSSProperties} className="t-lead mt-6 max-w-[48ch] text-muted">
          Arrancás con una charla de 15 minutos y tu web se entrega en un máximo de 2 semanas desde el kick-off.
        </p>
      </div>

      <div className="steps__flow">
        <StepsMorph />
        <ol className="steps__panels">
          {STEPS.map((s) => (
            <li key={s.n} className={`stp stp--${s.tone} ${s.tone === "ink" ? "on-dark" : ""}`}>
              <div className="wrap stp__in">
                <svg viewBox="0 0 320 320" className="stp__num" aria-hidden="true">
                  <path d={numeralPath(s.n)} />
                </svg>
                <div className="stp__body">
                  <p className="stp__when t-label">
                    <span className="sr-only-soft">Paso {s.n}: </span>
                    {s.when}
                  </p>
                  <h3 className="stp__title">{s.title}</h3>
                  <p className="stp__text">{s.text}</p>
                  {s.phases && (
                    <ol className="stp__phases">
                      {PHASES.map(([d, n]) => (
                        <li key={d}>
                          <span className="t-data">{d}</span>
                          {n}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="steps__cta">
        <a href={SITE.diagnosis.href} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-logo" data-magnetic data-cta={SITE.diagnosis.short} data-where="steps">
          <span className="btn-logo__ico" aria-hidden="true">
            <WhatsAppLogo size={22} />
          </span>
          {SITE.diagnosis.label}
        </a>
      </div>
    </section>
  );
}
