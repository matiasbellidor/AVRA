import { FAQ } from "@/content/faq";

// Accordion (Matías's rule: FAQ always as an accordion) with native
// <details>/<summary>: keyboard and screen-reader support without JS.
// The answer opens by height where the browser can animate to `auto` (globals.css, .faq) and
// each row arrives with the page's reveal. `pick` shows a subset by position in content/faq.ts.
export default function Faq({ pick }: { pick?: number[] }) {
  const items = pick ? pick.map((i) => FAQ[i]).filter(Boolean) : FAQ;
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} data-reveal style={{ "--d": `${Math.min(i, 6) * 0.06}s` } as React.CSSProperties} className="faq group border-b border-line">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-[18px] font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="faq__icon relative size-4 shrink-0">
              <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
            </span>
          </summary>
          <div className="faq__body">
            <p className="max-w-[68ch] pb-6 text-muted">{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
