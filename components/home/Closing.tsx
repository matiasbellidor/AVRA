import Link from "next/link";
import ClosingMicroForm from "./ClosingMicroForm";
import Split from "../fx/Split";
import { WORDMARK } from "../brand/paths";
import { SITE } from "@/content/site";

// Closing block (2026-12-02 v4): three quick fields (brand, what to boost, WhatsApp) that open a
// WhatsApp chat with the message already written, the way to write directly under it, and the full
// form on /contacto. No made-up scarcity: the line under the button says what you get in the 15
// minutes. Reference: Gestelt's embossed name over a glow.
// Motion (app/home.css): the section rises as a dark sheet over the FAQ, the four letters of the
// embossed AVRA climb into place one by one with the scroll, and with a mouse a Mint light follows
// the cursor behind them (components/fx/PointerFX, data-spotlight). The CTA leans to the cursor.

// The wordmark is one path; its subpaths are the letters (R is outline + counter). Split by x.
const LETTERS = (() => {
  const subs = WORDMARK.split(/(?=M)/);
  const minX = (s: string) => Math.min(...s.replace(/[A-Za-z]/g, " ").trim().split(/[ ,]+/).filter((_, i) => i % 2 === 0).map(Number));
  const groups: { x: number; d: string }[] = [];
  for (const s of subs.sort((a, b) => minX(a) - minX(b))) {
    const last = groups[groups.length - 1];
    // a short subpath that starts inside the previous letter is its counter (the hole of the R)
    if (last && s.length < 600 && minX(s) - last.x < 40) last.d += s;
    else groups.push({ x: minX(s), d: s });
  }
  return groups.map((g) => g.d);
})();

export default function Closing() {
  return (
    <section id="hablemos" className="closing sheet on-light relative isolate overflow-hidden" data-spotlight aria-labelledby="hablemos-title">
      <span className="closing__spot spot" aria-hidden="true" />
      <svg className="closing__word" viewBox="12 10 508 102" aria-hidden="true">
        {LETTERS.map((d, i) => (
          <path key={i} d={d} className="closing__l" style={{ "--k": i } as React.CSSProperties} />
        ))}
      </svg>
      <div id="contacto" className="closing__in wrap relative flex flex-col items-center text-center">
        <Split id="hablemos-title" className="t-h2 max-w-[16ch]">
          Contanos qué vendés. <span className="em">Te respondemos.</span>
        </Split>
        <p data-reveal style={{ "--d": "0.35s" } as React.CSSProperties} className="t-lead mt-6 max-w-[46ch] text-muted">
          El diagnóstico de 15 minutos es gratis y sin compromiso: miramos tu web, tus redes y tus números, y te decimos qué conviene hacer primero.
        </p>
        <div data-reveal style={{ "--d": "0.5s" } as React.CSSProperties} className="closing__formwrap">
          <ClosingMicroForm />
        </div>
        <p data-reveal style={{ "--d": "0.6s" } as React.CSSProperties} className="mt-8 text-[15px] text-muted">
          ¿Preferís escribir directo?{" "}
          <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="link" data-cta="WhatsApp directo" data-where="closing">
            WhatsApp {SITE.whatsapp.display}
          </a>{" "}
          ·{" "}
          <a href={`mailto:${SITE.email}`} className="link" data-cta="Escribir un mail" data-where="closing">
            {SITE.email}
          </a>{" "}
          ·{" "}
          <Link href="/contacto" className="link">
            Formulario completo
          </Link>
        </p>
      </div>
    </section>
  );
}
