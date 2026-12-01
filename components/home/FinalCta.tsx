import Link from "next/link";
import Reveal from "../Reveal";
import ContactForm from "../ContactForm";
import { Isotype } from "../brand/Logo";
import { ph } from "@/content/placeholders";
import { SITE } from "@/content/site";

export default function FinalCta() {
  return (
    <section id="hablemos" className="on-dark section-pad relative overflow-hidden" aria-labelledby="hablemos-title">
      <Isotype tone="dark" className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-auto opacity-[.06]" />
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="t-label eyebrow-rule text-muted-dark">{SITE.support}</p>
          <h2 id="hablemos-title" className="t-h2 signal mt-5">
            ¿Hablamos de <span className="em">tu negocio?</span>
          </h2>
          <p className="t-lead mt-8 max-w-[44ch] text-muted-dark">
            Contanos qué necesitás y te respondemos en <span className="ph">{ph("SLA_RESPUESTA")}</span>.
          </p>
          <p className="mt-6 text-[15px] text-muted-dark">
            ¿Preferís dar más datos? Usá el{" "}
            <Link href="/contacto" className="link text-cream">
              formulario completo
            </Link>
            .
          </p>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          <ContactForm variant="short" />
        </Reveal>
      </div>
    </section>
  );
}
