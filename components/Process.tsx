import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

// Four steps in two weeks (propuesta comercial). The bar on top is the real
// calendar: each step's width is its number of days out of 14.
const STEPS = [
  { r: "I", name: "Kick-off y diagnóstico", days: "Días 1–2", span: 2, what: "Reunión, revisión de tu presencia actual y objetivos medibles.", you: "Logo, accesos, fotos y textos base." },
  { r: "II", name: "Estrategia y diseño", days: "Días 3–7", span: 5, what: "Mapa del sitio y diseño desktop y mobile.", you: "Aprobación del diseño en 48 h." },
  { r: "III", name: "Desarrollo", days: "Días 8–12", span: 5, what: "Construcción, contenido, SEO técnico, analítica e integraciones.", you: "Respuestas rápidas a consultas." },
  { r: "IV", name: "Revisión y lanzamiento", days: "Días 13–14", span: 2, what: "Pruebas, correcciones, publicación y capacitación breve.", you: "Tu OK final." },
];

export default function Process() {
  return (
    <section id="como-trabajamos" className="on-light section-pad" aria-labelledby="proceso-title">
      <div className="wrap">
        <SectionHead
          tone="light"
          id="proceso-title"
          eyebrow="Cómo trabajamos"
          title="Dos semanas,"
          em="cero sorpresas."
          lead="Tu web en 14 días desde el kick-off, con una aprobación tuya en el medio."
        />

        <Reveal className="mt-14 hidden md:block" delay={0.05}>
          <div className="flex gap-1" aria-hidden="true">
            {STEPS.map((s, i) => (
              <div key={s.r} style={{ flexGrow: s.span }} className="basis-0">
                <div className={`h-2 rounded-full ${i === 1 ? "bg-mint-deep" : "bg-ink"}`} />
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between font-mono text-[12px] text-muted" aria-hidden="true">
            <span>Día 1</span>
            <span>Día 14</span>
          </div>
        </Reveal>

        <ol className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.r} delay={i * 0.07} className="flex flex-col border-t border-ink pt-6">
              <p className="flex items-baseline justify-between gap-4">
                <span className="text-[56px] font-bold italic leading-none tracking-[-0.03em]" aria-hidden="true">
                  {s.r}
                </span>
                <span className="font-mono text-[13px] text-mint-deep">{s.days}</span>
              </p>
              <h3 className="t-h3 mt-5">
                <span className="sr-only-soft">Paso {i + 1}: </span>
                {s.name}
              </h3>
              <p className="mt-3 text-muted">{s.what}</p>
              <p className="mt-5 text-[15px]">
                <span className="font-medium">Qué necesitamos de vos: </span>
                <span className="text-muted">{s.you}</span>
              </p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12 max-w-[62ch] text-[15px] text-muted">
          <p>
            Los plazos corren si recibimos los materiales y las aprobaciones a tiempo; cada demora se suma al total. Growth &amp; Marketing arranca
            con su primer ciclo mensual y Vision Intelligence tiene su propia puesta en marcha.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
