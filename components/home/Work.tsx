import SectionHead from "../SectionHead";
import Reveal from "../Reveal";

// No real cases yet: internal concept exercises, clearly labelled. Editorial
// index with [01] numbering; on desktop the preview shows on hover/focus,
// on phones it is always visible under each row.
const CONCEPTS = [
  { n: "01", name: "Café de barrio", what: "Landing con reservas y botón de WhatsApp.", trade: "Gastronomía", plan: "Plan Presencia", mock: "cafe" },
  { n: "02", name: "Peluquería", what: "Sitio con agenda online y SEO local.", trade: "Belleza", plan: "Plan Negocio", mock: "salon" },
  { n: "03", name: "Estudio contable", what: "Sitio de cinco páginas con un formulario que ordena las consultas.", trade: "Profesionales", plan: "Plan Negocio", mock: "office" },
] as const;

function Mock({ kind }: { kind: "cafe" | "salon" | "office" }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line-dark bg-surface-dark" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-line-dark px-3 py-2">
        <i className="size-2 rounded-full bg-cream/20" />
        <i className="size-2 rounded-full bg-cream/20" />
        <i className="size-2 rounded-full bg-cream/20" />
      </div>
      <div className="p-4">
        {kind === "cafe" && (
          <>
            <div className="flex h-5 overflow-hidden rounded-sm">
              {Array.from({ length: 8 }).map((_, i) => (
                <i key={i} className={`flex-1 ${i % 2 ? "bg-cream/80" : "bg-mint"}`} />
              ))}
            </div>
            <div className="mt-3 h-8 rounded-md bg-cream/[.06]" />
            <div className="mt-3 h-2.5 w-3/4 rounded bg-cream/80" />
            <div className="mt-2 h-2.5 w-1/2 rounded bg-cream/80" />
            <div className="mt-4 h-7 w-1/2 rounded-full bg-mint" />
          </>
        )}
        {kind === "salon" && (
          <>
            <div className="h-2.5 w-1/2 rounded bg-cream/80" />
            <div className="mt-4 grid grid-cols-5 gap-1.5">
              {Array.from({ length: 15 }).map((_, i) => (
                <i key={i} className={`h-6 rounded ${i === 7 ? "bg-mint" : i % 4 === 0 ? "bg-cream/20" : "bg-cream/[.07]"}`} />
              ))}
            </div>
            <div className="mt-4 h-7 w-2/5 rounded-full bg-mint" />
          </>
        )}
        {kind === "office" && (
          <>
            <div className="flex gap-3">
              {["Inicio", "Servicios", "Equipo"].map((x) => (
                <i key={x} className="h-2 w-10 rounded bg-cream/30" />
              ))}
            </div>
            <div className="mt-4 space-y-2 rounded-md border border-line-dark p-3">
              <i className="block h-5 rounded bg-cream/[.07]" />
              <i className="block h-5 rounded bg-cream/[.07]" />
              <i className="block h-9 rounded bg-cream/[.07]" />
              <i className="block h-6 w-1/3 rounded-full bg-mint" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section className="on-dark section-pad" aria-labelledby="trabajo-title">
      <div className="wrap">
        <SectionHead
          id="trabajo-title"
          eyebrow="Trabajo"
          title="Proyectos"
          em="conceptuales."
          lead="Todavía no publicamos casos de clientes: lo vamos a hacer solo con su permiso. Estos son ejercicios internos para mostrar cómo encaramos cada rubro."
        />
        <ul className="mt-14 border-t border-line-dark">
          {CONCEPTS.map((c, i) => (
            <Reveal as="li" key={c.n} delay={i * 0.06} className="group relative border-b border-line-dark">
              <div className="grid gap-6 py-8 md:grid-cols-12 md:items-center">
                <p className="font-mono text-[14px] text-muted-dark md:col-span-1">[{c.n}]</p>
                <div className="md:col-span-5">
                  <h3 className="t-h3 transition-colors group-hover:text-mint">{c.name}</h3>
                  <p className="mt-2 text-muted-dark">{c.what}</p>
                </div>
                <div className="flex flex-wrap gap-2 md:col-span-3">
                  <span className="rounded-[6px] bg-mint/10 px-2.5 py-1 text-[13px] font-medium text-mint">Concepto, no es un cliente</span>
                  <span className="rounded-[6px] border border-line-dark px-2.5 py-1 text-[13px]">{c.trade}</span>
                  <span className="rounded-[6px] border border-line-dark px-2.5 py-1 text-[13px]">{c.plan}</span>
                </div>
                <div className="max-w-[320px] md:col-span-3 md:opacity-45 md:transition-opacity md:duration-200 md:group-hover:opacity-100">
                  <Mock kind={c.mock} />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
