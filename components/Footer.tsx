import Link from "next/link";
import { Lockup } from "./brand/Logo";
import WhatsAppLogo from "./WhatsAppLogo";
import { SERVICE_LINKS, SITE } from "@/content/site";
import { ph } from "@/content/placeholders";

// Cache Components: the year is computed once per prerender, not per request.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className="on-dark border-t border-line-dark">
      <div className="wrap grid gap-14 py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-24">
        <div>
          <Lockup tone="dark" className="h-10 w-auto" />
          <p className="mt-6 max-w-[34ch] t-lead text-muted-dark">{SITE.oneLiner}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="wa-pill" data-where="footer">
              <WhatsAppLogo size={28} />
              <span className="wa-pill__txt">{SITE.whatsapp.display}</span>
              <span className="wa-pill__gap" aria-hidden="true" />
            </a>
            <p className="text-[15px] text-muted-dark">
              Email: <span className="ph">{ph("EMAIL_CONTACTO")}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10">
          <div>
            <p className="t-label text-muted-dark">Servicios</p>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="hover:text-mint">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label text-muted-dark">Estudio</p>
            <ul className="mt-5 space-y-3">
              <li><Link href="/planes" className="hover:text-mint">Planes</Link></li>
              <li><Link href="/#como-trabajamos" className="hover:text-mint">Cómo trabajamos</Link></li>
              <li><Link href="/contacto" className="hover:text-mint">Contacto</Link></li>
              <li><Link href="/privacidad" className="hover:text-mint">Privacidad</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="wrap flex flex-col gap-3 py-6 text-[14px] text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="text-cream font-medium">{SITE.signoff}</span>
          </p>
          <p>
            © {year} AVRA · {SITE.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
