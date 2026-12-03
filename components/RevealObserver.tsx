"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Single observer for every [data-reveal] on the page; re-scans on navigation.
// Hydration: this layout component can start before the page's own boundary has hydrated. Adding a
// class to a node React has not hydrated yet is a hydration mismatch, so a reveal waits until the
// node carries React's fiber key.
const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");
    const timers = new Set<number>();
    const reveal = (el: Element) => {
      if (hydrated(el)) {
        el.classList.add("is-in");
        return;
      }
      const t = window.setTimeout(() => {
        timers.delete(t);
        reveal(el);
      }, 120);
      timers.add(t);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach((t) => clearTimeout(t));
    };
  }, [pathname]);
  return null;
}
