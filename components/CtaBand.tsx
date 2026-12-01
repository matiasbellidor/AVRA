import Link from "next/link";
import WhatsAppLogo from "./WhatsAppLogo";
import { SITE } from "@/content/site";
import { ph } from "@/content/placeholders";

// Closing band for inner pages: one primary action and WhatsApp.
export default function CtaBand({ where }: { where: string }) {
  return (
    <section className="on-dark border-t border-line-dark" aria-labelledby={`cta-${where}`}>
      <div className="wrap flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <div>
          <h2 id={`cta-${where}`} className="t-h2 signal">
            ¿Hablamos de <span className="em">tu negocio?</span>
          </h2>
          <p className="t-lead mt-6 max-w-[44ch] text-muted-dark">
            Contanos qué necesitás y te respondemos en <span className="ph">{ph("SLA_RESPUESTA")}</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/contacto" className="btn btn-primary" data-cta="Hablemos de tu negocio" data-where={where}>
            Hablemos de tu negocio
          </Link>
          <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="wa-pill" data-where={where}>
            <WhatsAppLogo size={28} />
            <span className="wa-pill__txt">Escribinos por WhatsApp</span>
            <span className="wa-pill__gap" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
