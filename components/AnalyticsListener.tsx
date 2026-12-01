"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// One delegated listener: WhatsApp links fire whatsapp_click, elements with
// data-cta fire cta_click with their label and location.
export default function AnalyticsListener() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest("a,button") as HTMLAnchorElement | HTMLButtonElement | null;
      if (!a) return;
      const href = a instanceof HTMLAnchorElement ? a.href : "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { location: a.dataset.where ?? "unknown" });
      else if (a.dataset.cta) track("cta_click", { label: a.dataset.cta, location: a.dataset.where ?? "unknown" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
