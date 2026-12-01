import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import WhatsAppLogo from "@/components/WhatsAppLogo";
import { SITE } from "@/content/site";
import { ph } from "@/content/placeholders";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contanos qué necesita tu negocio. Respondemos por WhatsApp o email.",
  alternates: { canonical: "/contacto" },
};

const NEXT_STEPS = [
  { t: "Te respondemos", d: <>En menos de <span className="ph">{ph("SLA_RESPUESTA")}</span>, por el medio que elijas.</> },
  { t: "Diagnóstico", d: "Una reunión corta para entender tu negocio y lo que hoy te trae clientes." },
  { t: "Propuesta", d: "Alcance, plazo y precio por escrito, antes de empezar." },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contacto" }]}
        eyebrow="Contacto"
        title="Contanos qué"
        em="necesitás."
        lead={<p>Dos pasos, menos de un minuto. Si preferís, escribinos directo por WhatsApp.</p>}
      />
      <section className="on-light section-pad" aria-label="Formulario de contacto">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm variant="full" />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Otras formas de contacto">
            <div className="rounded-[20px] bg-surface-light p-7">
              <p className="t-label text-muted">WhatsApp</p>
              <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="wa-pill mt-4 w-full" data-where="contacto-aside">
                <WhatsAppLogo size={28} />
                <span className="wa-pill__txt">{SITE.whatsapp.display}</span>
                <span className="wa-pill__gap" aria-hidden="true" />
              </a>
              <p className="t-label mt-8 text-muted">Email</p>
              <p className="mt-3">
                <span className="ph">{ph("EMAIL_CONTACTO")}</span>
              </p>
            </div>
            <ol className="mt-8 space-y-6">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.t} className="flex gap-5">
                  <span className="font-mono text-[13px] text-mint-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-bold">{s.t}</span>
                    <span className="mt-1 block text-muted">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
