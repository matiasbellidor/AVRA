import Link from "next/link";
import { Lockup } from "./brand/Logo";
import WhatsAppLogo from "./WhatsAppLogo";
import GmailLogo from "./GmailLogo";
import Isotype3D from "./Isotype3D";
import { SERVICE_LINKS, SITE } from "@/content/site";

// Computed once per build/process (module scope), which is also what Cache Components needed.
const YEAR = new Date().getFullYear();

// Footer (2026-12-02): the 3D isotype (drag to turn, tap the hint to put it back) next to a contact
// block in large type, so the address is read whole on every screen (it used to break mid-word in a
// narrow column), then the site map in two short lists and the legal line.
export default function Footer() {
  const year = YEAR;
  return (
    <footer className="site-footer on-dark overflow-clip border-t border-line-dark">
      <div className="site-footer__in">
        <div className="wrap grid gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="order-2 max-w-[360px] lg:order-none lg:col-span-4">
            <Isotype3D />
          </div>

          <div className="order-1 lg:order-none lg:col-span-8 lg:pl-6">
            <p className="foot-contact__kicker t-data">Contacto directo</p>
            <ul className="foot-contact mt-5">
              <li>
                <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="foot-contact__link" data-where="footer">
                  <WhatsAppLogo size={26} />
                  <span>{SITE.whatsapp.display}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="foot-contact__link" data-where="footer">
                  <GmailLogo size={26} />
                  <span>{SITE.email}</span>
                </a>
              </li>
            </ul>
            <p className="mt-6 max-w-[48ch] text-[15px] text-muted-dark">{SITE.oneLiner}</p>

            <div className="mt-12 grid gap-10 border-t border-cream/15 pt-8 sm:grid-cols-2">
              <div>
                <p className="foot-head">Servicios</p>
                <ul className="mt-4 space-y-3">
                  {SERVICE_LINKS.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="foot-link">
                        {s.name}
                        <span className="text-muted-dark"> · {s.hint}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="foot-head">Estudio</p>
                <ul className="mt-4 space-y-3">
                  <li><Link href="/#inversion" className="foot-link">Sitios corporativos y landing pages</Link></li>
                  <li><Link href="/planes" className="foot-link">Planes y precios</Link></li>
                  <li><Link href="/#como-trabajamos" className="foot-link">Cómo trabajamos</Link></li>
                  <li><Link href="/contacto" className="foot-link">Formulario de contacto</Link></li>
                  <li><Link href="/privacidad" className="foot-link">Privacidad</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-line-dark">
          <div className="wrap flex flex-col gap-3 py-6 text-[14px] text-muted-dark sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-3">
              <Link href="/pitch" aria-label="AVRA" className="inline-flex">
                <Lockup tone="dark" className="h-[18px] w-auto" />
              </Link>
              <span className="font-medium text-cream">{SITE.signoff}</span>
            </p>
            <p className="flex items-center gap-3">
              <span>
                © {year} AVRA · {SITE.country}
              </span>
              <Link href="/pitch" aria-label="Acceso interno" className="foot-lock">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
