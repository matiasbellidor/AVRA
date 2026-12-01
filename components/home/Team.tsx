import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import { ph } from "@/content/placeholders";

// "Por qué AVRA" comes from the commercial proposal. The founder card stays a
// visible placeholder until AVRA sends name, role, photo and LinkedIn.
const WHY = [
  { t: "Un solo equipo.", d: "Estrategia, diseño, desarrollo y datos, sin intermediarios." },
  { t: "Entrega en dos semanas.", d: "Un proceso corto, con fechas y aprobaciones definidas." },
  { t: "Medimos clientes, no likes.", d: "Cada acción se conecta con consultas, ventas o lo que pasa en tu local." },
  { t: "Precio y alcance explícitos.", d: "Sabés qué incluye cada plan, qué no y cuánto cuesta antes de empezar." },
  { t: "Privacidad por diseño.", d: "Sin reconocimiento facial y sin guardar imágenes de personas." },
];

export default function Team() {
  return (
    <section className="on-light section-pad" aria-labelledby="equipo-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHead tone="light" id="equipo-title" eyebrow="Equipo" title="Quién está" em="detrás." />
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {WHY.map((w, i) => (
              <Reveal as="li" key={w.t} delay={i * 0.05} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-6">
                <p className="font-bold">{w.t}</p>
                <p className="text-muted">{w.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="lg:col-span-4 lg:col-start-9 lg:pt-16" delay={0.1}>
          <figure className="rounded-[20px] bg-surface-light p-6">
            <div
              className="grid aspect-[4/5] place-items-center rounded-[14px] border border-dashed border-ink/30 bg-cream text-center"
              role="img"
              aria-label="Foto del fundador pendiente"
            >
              <span className="px-6">
                <span className="block text-[56px] font-bold leading-none text-ink/15" aria-hidden="true">A</span>
                <span className="ph mt-3 text-[13px]">{ph("FOTO_URL")}</span>
              </span>
            </div>
            <figcaption className="mt-5">
              <p className="t-h3">
                <span className="ph text-[18px]">{ph("NOMBRE_FUNDADOR")}</span>
              </p>
              <p className="mt-2 text-muted">
                Fundador · <span className="ph">{ph("ROL")}</span>
              </p>
              <p className="mt-3 text-[14px] text-muted">
                LinkedIn: <span className="ph">{ph("LINKEDIN_URL")}</span>
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
