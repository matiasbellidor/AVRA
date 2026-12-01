import SectionHead from "../SectionHead";
import Reveal from "../Reveal";

const PAINS = [
  "Invertís en web y redes y no sabés qué te trae clientes.",
  "Tu web no convierte, carga lento o no aparece en Google.",
  "Turnos, personal y horarios se deciden a ojo.",
];

const SEGMENTS = [
  {
    name: "Pymes y comercios con local",
    who: "Restaurantes, cafés, peluquerías, tiendas y gimnasios.",
    need: "Más clientes y turnos mejor llenos, a un precio claro.",
    services: ["Digital Experience", "Growth & Marketing", "Vision Intelligence"],
    main: true,
  },
  {
    name: "Empresas y corporaciones",
    who: "Gerencias de marketing u operaciones, redes de sucursales y oficinas.",
    need: "Datos confiables, cumplimiento y un equipo que ejecuta.",
    services: ["Digital Experience", "Growth & Marketing", "Vision Intelligence"],
  },
  {
    name: "Profesionales independientes",
    who: "Abogados, médicos, contadores y consultores.",
    need: "Una web que genere consultas y se vea seria, sin complicarte.",
    services: ["Digital Experience", "Growth & Marketing"],
    note: "Vision Intelligence no aplica sin local.",
  },
];

export default function Segments() {
  return (
    <section className="on-light section-pad" aria-labelledby="para-quien">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHead
            tone="light"
            className="lg:col-span-7"
            id="para-quien"
            eyebrow="Para quién"
            title="Para negocios"
            em="de todo tipo."
            lead="Restaurantes, comercios, peluquerías, empresas y profesionales independientes."
          />
          <Reveal className="lg:col-span-5 lg:pt-12" delay={0.1}>
            <p className="t-label text-muted">¿Te pasa?</p>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {PAINS.map((p) => (
                <li key={p} className="flex gap-4 py-4 text-[17px] leading-snug">
                  <span aria-hidden="true" className="mt-[9px] size-2 shrink-0 rounded-full bg-mint-deep" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-4 lg:grid-cols-[1.25fr_1fr_1fr]">
          {SEGMENTS.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.08} className={`flex flex-col rounded-[20px] p-7 sm:p-8 ${s.main ? "on-dark" : "bg-surface-light"}`}>
              <p className={`font-mono text-[13px] ${s.main ? "text-mint" : "text-mint-deep"}`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-h3 mt-4">{s.name}</h3>
              <p className={`mt-3 ${s.main ? "text-muted-dark" : "text-muted"}`}>{s.who}</p>
              <p className={`mt-6 text-[19px] font-medium leading-snug ${s.main ? "text-cream" : "text-ink"}`}>{s.need}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Servicios clave">
                {s.services.map((sv) => (
                  <li key={sv} className={`rounded-[6px] border px-3 py-1.5 text-[13px] font-medium ${s.main ? "border-line-dark" : "border-line"}`}>
                    {sv}
                  </li>
                ))}
              </ul>
              {s.note && <p className="mt-3 text-[14px] text-muted">{s.note}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
