import WhatsAppLogo from "./WhatsAppLogo";
import { SITE } from "@/content/site";

// Fixed WhatsApp button on phones and tablets (master prompt §3). Hidden while
// the full-screen menu is open (html[data-menu]); desktop has it in the header
// menu, the final CTA and the footer.
export default function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      data-where="float"
      className="wa-float lg:hidden fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-4 z-40 grid size-14 place-items-center rounded-full bg-ink shadow-[0_10px_30px_rgba(0,0,0,.35)] ring-1 ring-cream/15"
    >
      <WhatsAppLogo size={34} />
    </a>
  );
}
