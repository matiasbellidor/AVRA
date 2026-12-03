"use client";

import Link from "next/link";
import { useState } from "react";
import { FORMATS } from "@/content/web-formats";
import { waLink } from "@/content/site";
import { usd } from "@/lib/format";

// The two formats side by side (wide screens) or one at a time behind a segmented switch (phones,
// < 768 px), so price, payment split, four benefits and the button fit one screen. Behavioural
// pricing, all of it computed from the proposal's own numbers: the split is shown next to the price
// (half to start, half when the web is online), the step from one format to the next is the
// difference of the two prices, and the second card says who it is for, not that it is popular.
// Both cards are in the HTML; the switch only hides one on phones.
const NB = String.fromCharCode(160);

export default function PricingCards() {
  const [tab, setTab] = useState(0);
  return (
    <div className="pc-wrap">
      <div className="pc-tabs" role="group" aria-label="Elegí el formato">
        {FORMATS.map((f, i) => (
          <button key={f.id} type="button" aria-pressed={tab === i} onClick={() => setTab(i)} data-cta={`Formato: ${f.tab}`} data-where="pricing">
            {f.tab} · desde{NB}
            {usd(f.price)}
          </button>
        ))}
      </div>

      <div className="pc-grid">
        {FORMATS.map((f, i) => (
          <article key={f.id} className={`pc ${f.id === "corporativo" ? "pc--rec" : ""}`} data-on={tab === i ? "true" : "false"} aria-labelledby={`pc-${f.id}`}>
            <p className="pc__badge">{f.badge}</p>
            <h3 id={`pc-${f.id}`} className="pc__name">
              {f.name}
            </h3>
            <p className="pc__lead">{f.lead}</p>
            <p className="pc__price">
              <small>desde</small>
              {usd(f.price)}
            </p>
            <div className="pc__split">
              <span className="pc__bar" aria-hidden="true">
                <i />
                <i />
              </span>
              <p>
                <b>
                  Arrancás con el 50{NB}% (desde {usd(f.price / 2)})
                </b>
                <br />
                Pagás el resto cuando tu web está online.
              </p>
            </div>
            <ul className="pc__perks">
              {f.perks.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {f.step && <p className="pc__step">{f.step}</p>}
            <a href={waLink(f.msg)} target="_blank" rel="noopener noreferrer" className="btn btn-primary pc__cta" data-magnetic data-cta={f.cta} data-where={`pricing-${f.id}`}>
              {f.cta}
            </a>
            <p className="pc__plan">
              <Link href={f.planHref} className="link">
                {f.plan}
              </Link>
              , sin IVA
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
