"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import WhatsAppLogo from "./WhatsAppLogo";
import { SITE } from "@/content/site";

// Sticky bottom bar on phones (< 768 px), 2026-12-02: the booking button plus a quick WhatsApp icon.
// It stays out of the way until the visitor has gone past the hero (the Home asks for nothing before
// that) and leaves again when the closing block or the footer comes into view, since both carry their
// own contact. While it is up, the round WhatsApp button of WhatsAppFloat steps aside
// (html[data-bar], globals.css), so there is one contact control on screen, not two.
export default function MobileBar() {
  const path = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const closing = document.getElementById("hablemos");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const past = hero ? hero.getBoundingClientRect().bottom < vh * 0.25 : window.scrollY > 400;
      const near = (closing && closing.getBoundingClientRect().top < vh * 0.75) || (footer && footer.getBoundingClientRect().top < vh);
      setShow(past && !near);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-bar", show);
    return () => document.documentElement.removeAttribute("data-bar");
  }, [show]);

  return (
    <div className="mbar" data-show={show ? "true" : "false"} role="region" aria-label="Acciones rápidas">
      <a href={SITE.diagnosis.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary mbar__main" data-cta={SITE.diagnosis.short} data-where="mobile-bar">
        Agendar diagnóstico
      </a>
      <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="mbar__wa" aria-label="Escribinos por WhatsApp" data-cta="WhatsApp" data-where="mobile-bar">
        <WhatsAppLogo size={30} />
      </a>
    </div>
  );
}
