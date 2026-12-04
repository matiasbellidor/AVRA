"use client";

import Link from "next/link";
import { useState } from "react";
import { DELIVERY, FEATURES, TIERS } from "@/content/web-formats";
import { waLink } from "@/content/site";
import { usd } from "@/lib/format";

// Three tiers side by side (from 900 px) or one at a time behind a segmented switch, with the same
// feature list on every card: checks for what is in, muted lines for what is not, so the step between
// tiers is read at a glance. The middle tier is the anchor (raised, ringed, dark badge). Behavioural
// pricing from the proposal's own numbers: the 50/50 split next to the price, the step from Esencial to
// Crecimiento as a difference, and a badge that says who each tier is for, not that it is popular.
// All three cards are in the HTML; the switch only hides two on narrow screens.
const NB = String.fromCharCode(160);

export default function PricingCards() {
  const [tab, setTab] = useState(1);
  return (
    <div className="pc-wrap">
      <div className="pc-tabs" role="group" aria-label="Elegí el plan">
        {TIERS.map((t, i) => (
          <button key={t.id} type="button" aria-pressed={tab === i} onClick={() => setTab(i)} data-cta={`Plan: ${t.tab}`} data-where="pricing">
            {t.tab}
          </button>
        ))}
      </div>

      <div className="pc-grid">
        {TIERS.map((t, i) => (
          <article key={t.id} className={`pc ${t.featured ? "pc--rec" : ""}`} data-on={tab === i ? "true" : "false"} aria-labelledby={`pc-${t.id}`}>
            <p className="pc__badge">{t.badge}</p>
            <h3 id={`pc-${t.id}`} className="pc__name">
              {t.name} <span className="pc__alias t-data">{t.alias}</span>
            </h3>
            <p className="pc__lead">{t.lead}</p>
            <p className="pc__price">
              <small>desde</small>
              {usd(t.price)}
            </p>
            {t.priceExtra && <p className="pc__extra">{t.priceExtra}</p>}
            <div className="pc__split">
              {t.split ? (
                <>
                  <span className="pc__bar" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                  <p>
                    <b>
                      Arrancás con el 50{NB}% (desde {usd(t.price / 2)})
                    </b>
                    <br />
                    Pagás el resto cuando tu web está online.
                  </p>
                </>
              ) : (
                <p>{t.splitNote}</p>
              )}
            </div>
            <p className="pc__delivery">{DELIVERY}</p>
            <ul className="pc__perks">
              {FEATURES.map((f) => {
                const v = f.v[i];
                return (
                  <li key={f.label} data-in={v === false ? "no" : "yes"}>
                    <span className="sr-only-soft">{v === false ? "No incluye: " : "Incluye: "}</span>
                    {typeof v === "string" ? (
                      <>
                        <b>{f.label}:</b> {v}
                      </>
                    ) : (
                      f.label
                    )}
                  </li>
                );
              })}
            </ul>
            {t.step && <p className="pc__step">{t.step}</p>}
            <a href={waLink(t.msg)} target="_blank" rel="noopener noreferrer" className="btn btn-primary pc__cta" data-magnetic data-cta={t.cta} data-where={`pricing-${t.id}`}>
              {t.cta}
            </a>
            <p className="pc__plan">
              <Link href={t.planHref} className="link">
                {t.plan}
              </Link>
              , sin IVA
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
