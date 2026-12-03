import Split from "../fx/Split";
import { WORDMARK } from "../brand/paths";
import { SITE } from "@/content/site";

// Closing block (v5): two buttons like Gestelt's (write by mail, or fill in a form and Matías answers),
// over the embossed AVRA. The form is an external link (SITE.formUrl) that Matías will provide.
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

const MailIcon = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
    <path d="M3 5.5h14v9H3zM3.5 6l6.5 5 6.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
const FormIcon = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
    <path d="M5 3h10v14H5zM7.5 7h5M7.5 10h5M7.5 13h3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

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
        <div data-reveal style={{ "--d": "0.5s" } as React.CSSProperties} className="closing__btns">
          <a href={`mailto:${SITE.email}`} className="btn btn-primary btn-lg closing__btn" data-magnetic data-cta="Escribir un mail" data-where="closing">
            <MailIcon />
            Escribinos por mail
          </a>
          <a href={SITE.formUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg closing__btn" data-magnetic data-cta="Completar formulario" data-where="closing">
            <FormIcon />
            Completar formulario
          </a>
        </div>
        <p data-reveal style={{ "--d": "0.6s" } as React.CSSProperties} className="mt-6 text-[15px] text-muted">
          {SITE.email} · <a href={SITE.diagnosis.href} target="_blank" rel="noopener noreferrer" className="link" data-cta="WhatsApp directo" data-where="closing">WhatsApp {SITE.whatsapp.display}</a>
        </p>
      </div>
    </section>
  );
}
