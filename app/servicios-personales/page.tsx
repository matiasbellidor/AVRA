import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import "../home.css";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import WhatsAppLogo from "@/components/WhatsAppLogo";
import Link from "next/link";
import { PreviewCard } from "@/components/home/StyleCards";
import { REAL_PROJECTS } from "@/content/style-examples";
import { waLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Servicios Personales",
  description: "Bellido Asesoramientos y consultoría a medida para personas y profesionales, aparte de las landing pages para negocios.",
  alternates: { canonical: "/servicios-personales" },
};

// Servicios Personales (2026-12-03): the Bellido Asesoramientos block moved off the Home bottom into its
// own tab, plus custom advisory work. Nothing here is priced: it is scoped in a first conversation.
const CUSTOM = [
  { t: "Una charla para entender tu caso", d: "Qué hacés, a quién le hablás y qué querés que pase después de que alguien te encuentre." },
  { t: "Un plan por escrito", d: "Prioridades claras y en orden, para que sepas qué hacer primero y qué puede esperar." },
  { t: "Acompañamiento mientras lo ejecutás", d: "Revisamos lo que armás, ajustamos y medimos juntos hasta que funcione." },
];

export default function ServiciosPersonalesPage() {
  const ask = waLink("Hola, quiero consultar por un servicio personal (asesoramiento a medida).");
  return (
    <>
      <PageHero
        crumbs={[{ label: "Servicios Personales" }]}
        eyebrow="Servicios Personales"
        title="Asesoramiento y consultoría"
        em="a tu medida."
        lead={<p>Además de las landing pages para negocios, acompañamos a personas y profesionales: Bellido Asesoramientos y consultoría uno a uno.</p>}
      />

      <section className="on-light section-pad" aria-labelledby="bellido-title">
        <div className="wrap">
          <Reveal className="max-w-[60ch]">
            <p className="t-label eyebrow-rule text-muted">Bellido Asesoramientos</p>
            <h2 id="bellido-title" className="t-h2 mt-5">
              Dos landings, <span className="em">dos asesoramientos.</span>
            </h2>
            <p className="t-lead mt-6 text-muted">Fitness y educación, cada uno con su propia página: abrilas y mirá cómo se explica y se reserva.</p>
          </Reveal>
          <div className="style-grid style-grid--real mt-12">
            {REAL_PROJECTS.map((r) => (
              <PreviewCard key={r.id} title={r.title} style={r.style} url={r.url} shot={asset(r.shot)} embed={false} alt={r.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="on-light border-t border-line section-pad" aria-labelledby="medida-title">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="t-label eyebrow-rule text-muted">Consultoría a medida</p>
            <h2 id="medida-title" className="t-h2 mt-5">
              Si lo tuyo no entra en <span className="em">un paquete.</span>
            </h2>
            <p className="t-lead mt-6 text-muted">Lo armamos según tu caso. No hay precio de lista: se define después de la primera charla.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={ask} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-logo" data-cta="Consultar servicio personal" data-where="servicios-personales">
                <span className="btn-logo__ico" aria-hidden="true">
                  <WhatsAppLogo size={22} />
                </span>
                Consultar por WhatsApp
              </a>
              <Link href="/contacto" className="cta-link" data-where="servicios-personales">
                Prefiero el formulario
              </Link>
            </div>
          </Reveal>
          <ol className="grid gap-4 lg:col-span-7">
            {CUSTOM.map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 0.05} className="card-lit flex gap-5 p-6 sm:p-7">
                <span className="font-mono text-[13px] text-mint-deep">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[20px] font-bold">{c.t}</span>
                  <span className="mt-2 block text-muted">{c.d}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
