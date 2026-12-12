import { asset } from "@/lib/asset";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import LinkedInLogo from "../LinkedInLogo";
import { FOUNDER } from "@/content/site";

// "Quién está detrás" (2026-12-02, Matías: "que la gente confíe en mí"). A named founder with public
// links instead of placeholders, and the terms AVRA already puts in writing in the commercial proposal
// and the FAQ (payment in two halves, ownership, dates, ad spend paid directly). The founder's own
// photo (Matías' LinkedIn picture, 2026-12-04) sits on top of the card.
const NB = String.fromCharCode(160);
const TERMS = [
  { t: "Precio cerrado antes de empezar.", d: "Sabés qué incluye, qué no y cuánto cuesta, por escrito." },
  { t: "Pagás en dos partes.", d: `50${NB}% al empezar y 50${NB}% cuando la web está publicada.` },
  { t: "La web es tuya.", d: "Código, diseño y dominio quedan a tu nombre al completar el pago." },
  { t: "Fechas por escrito.", d: "Entrega en un máximo de 2 semanas desde el kick-off, con una aprobación tuya en el medio." },
  { t: "La pauta, directo a Meta o Google.", d: "Nuestro fee cubre la gestión; la inversión en anuncios la pagás vos, directo a la plataforma." },
  { t: "Medimos clientes, no likes.", d: "Fijamos los KPIs con tus números actuales y reportamos contra ellos." },
];

export default function Team() {
  return (
    <section className="team sheet on-light section-pad" aria-labelledby="equipo-title">
      <div className="wrap">
        <SectionHead
          tone="light"
          n="07"
          meta="Fundador, condiciones y preguntas"
          id="equipo-title"
          eyebrow="Quién está detrás"
          title="Una persona que responde."
          em="Y condiciones por escrito."
        />
        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12">
          <Reveal className="founder lg:col-span-5" delay={0.1}>
            <div className="founder__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/brand/matias-bellido.webp")} alt="Matías Bellido, fundador de AVRA" width={537} height={516} loading="lazy" decoding="async" />
            </div>
            <p className="founder__role t-data">{FOUNDER.role} de AVRA</p>
            <p className="founder__name">{FOUNDER.name}</p>
            <p className="mt-6 max-w-[40ch] text-muted">
              Hablás con quien diseña la estrategia y mide los resultados, desde el diagnóstico hasta el primer reporte.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="founder__link" data-cta="LinkedIn del fundador" data-where="team">
                <LinkedInLogo size={24} />
                Ver su LinkedIn
              </a>
              <a href={FOUNDER.portfolio} target="_blank" rel="noopener noreferrer" className="founder__link" data-cta="Portfolio del fundador" data-where="team">
                Ver su portfolio
              </a>
            </div>
          </Reveal>
          <ol className="terms lg:col-span-7">
            {TERMS.map((w, i) => (
              <Reveal as="li" key={w.t} delay={0.1 + i * 0.06} className="terms__row">
                <span className="terms__n t-data">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-bold">{w.t}</p>
                <p className="text-muted">{w.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
