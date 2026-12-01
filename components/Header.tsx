"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Lockup } from "./brand/Logo";
import WhatsAppLogo from "./WhatsAppLogo";
import MotionProvider from "./MotionProvider";
import { NAV, SERVICE_LINKS, SITE } from "@/content/site";

function LocalClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timeZone, hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hidden xl:flex flex-col leading-tight text-[12px] text-muted-dark" aria-hidden={now ? undefined : true}>
      <span className="text-cream font-medium">{SITE.country}</span>
      <span className="font-mono">{now ?? "--:--"} ART</span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [svcOpen, setSvcOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const svcRef = useRef<HTMLDivElement>(null);
  const svcBtn = useRef<HTMLButtonElement>(null);
  const hoverOpened = useRef(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstMenuLink = useRef<HTMLAnchorElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const svcId = useId();
  const menuId = useId();

  // Close everything on navigation (adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setSvcOpen(false);
    setMenuOpen(false);
  }

  // Reading progress: written to the bar element only (no :root writes).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Services dropdown: Escape and outside click close it.
  useEffect(() => {
    if (!svcOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSvcOpen(false); svcBtn.current?.focus(); }
    };
    const onDown = (e: PointerEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [svcOpen]);

  // Full-screen mobile menu: lock scroll, focus first link, Escape closes.
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuBtn.current?.focus();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.menu = "open";
    firstMenuLink.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      delete document.documentElement.dataset.menu;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  const isActive = (href: string) => (href.startsWith("/#") ? false : pathname === href || pathname.startsWith(href + "/"));

  return (
    <MotionProvider>
    <header className="fixed inset-x-0 top-0 z-50 text-cream">
      <div className="absolute inset-0 border-b border-line-dark bg-ink" aria-hidden="true" />
      <div className="wrap relative flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="flex items-center rounded-md" aria-label="AVRA, ir al inicio">
          <Lockup tone="dark" className="h-[26px] w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line-dark bg-surface-dark/70 p-1">
            <li>
              <div
                ref={svcRef}
                className="relative"
                onMouseLeave={() => {
                  hoverOpened.current = false;
                  setSvcOpen(false);
                }}
              >
                <button
                  ref={svcBtn}
                  type="button"
                  aria-expanded={svcOpen}
                  aria-controls={svcId}
                  onClick={() => {
                    // A click right after hover-open keeps it open instead of toggling it shut.
                    if (hoverOpened.current) {
                      hoverOpened.current = false;
                      setSvcOpen(true);
                    } else setSvcOpen((v) => !v);
                  }}
                  onMouseEnter={() => {
                    if (!svcOpen) {
                      hoverOpened.current = true;
                      setSvcOpen(true);
                    }
                  }}
                  className={`flex min-h-10 items-center gap-2 rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-cream/10 ${pathname.startsWith("/servicios") ? "bg-cream/10" : ""}`}
                >
                  Servicios
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform ${svcOpen ? "rotate-180" : ""}`}>
                    <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <AnimatePresence>
                  {svcOpen && (
                    <m.div
                      id={svcId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-3"
                    >
                      <ul className="w-[340px] rounded-[20px] border border-line-dark bg-ink p-2 shadow-[0_24px_60px_rgba(0,0,0,.45)]">
                        {SERVICE_LINKS.map((s) => (
                          <li key={s.href}>
                            <Link
                              href={s.href}
                              className="group flex items-baseline gap-4 rounded-[14px] px-4 py-3 hover:bg-cream/[.06]"
                              aria-current={pathname === s.href ? "page" : undefined}
                            >
                              <span className="font-mono text-[12px] text-mint">{s.n}</span>
                              <span>
                                <span className="block font-bold">{s.name}</span>
                                <span className="block text-[14px] text-muted-dark">{s.hint}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`flex min-h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-cream/10 ${isActive(n.href) ? "bg-cream/10" : ""}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <LocalClock />
          <Link href="/contacto" className="btn btn-primary hidden sm:inline-flex min-h-11 px-5 text-[15px]" data-cta="Hablemos" data-where="header">
            Hablemos
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="lg:hidden flex min-h-11 items-center gap-3 rounded-full border border-line-dark px-4 font-medium"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Cerrar" : "Menú"}
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 right-0 h-[2px] bg-current transition-transform ${menuOpen ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 right-0 h-[2px] bg-current transition-transform ${menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>
      <span ref={barRef} className="progress" aria-hidden="true" />

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-ink"
          >
            <nav aria-label="Menú móvil" className="wrap flex min-h-full flex-col gap-10 py-10">
              <div>
                <p className="t-label text-muted-dark">Servicios</p>
                <ul className="mt-4 space-y-1">
                  {SERVICE_LINKS.map((s, i) => (
                    <li key={s.href}>
                      <Link
                        ref={i === 0 ? firstMenuLink : undefined}
                        href={s.href}
                        className="flex items-baseline gap-4 py-2 text-[clamp(26px,7vw,40px)] font-bold leading-tight"
                      >
                        <span className="font-mono text-[13px] font-normal text-mint">{s.n}</span>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="space-y-1 border-t border-line-dark pt-8">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} onClick={() => setMenuOpen(false)} className="block py-2 text-[clamp(22px,6vw,32px)] font-bold">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                <Link href="/contacto" className="btn btn-primary" data-cta="Hablemos de tu negocio" data-where="menu">
                  Hablemos de tu negocio
                </Link>
                <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="wa-pill" data-where="menu">
                  <WhatsAppLogo size={28} />
                  <span className="wa-pill__txt">Escribinos por WhatsApp</span>
                  <span className="wa-pill__gap" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
    </MotionProvider>
  );
}
