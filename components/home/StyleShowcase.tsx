"use client";

import { useSyncExternalStore } from "react";
import { LazyMotion, domAnimation, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { DEFAULT_RUBRO, EXAMPLES, RUBROS, type Rubro } from "@/content/style-examples";
import { ExampleCard } from "./StyleCards";

// Category showcase (04 Proyectos): pills by kind of business, three cards per category (one per tier).
// The filter lives in the URL (?rubro=cafe) so every category is linkable; the HTML renders with Café
// active, and the client takes over with the query. A short
// fade and a staggered entry of the cards when the category changes; with "reduce motion" none of it runs.
const isRubro = (v: string | null): v is Rubro => RUBROS.some((r) => r.id === v);

const noop = () => () => {};
function View({ rubro, onSelect }: { rubro: Rubro; onSelect: (r: Rubro) => void }) {
  const reduce = useReducedMotion();
  // false on the server and during hydration (the first paint is already in place), true afterwards:
  // every later category change fades and staggers in
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const cards = EXAMPLES.filter((e) => e.rubro === rubro);
  return (
    <div className="showcase">
      <div className="showcase__pills" role="group" aria-label="Tipo de negocio" data-carousel>
        {RUBROS.map((r) => (
          <button key={r.id} type="button" className="showcase__pill" aria-pressed={r.id === rubro} onClick={() => onSelect(r.id)} data-cta={`Rubro: ${r.label}`} data-where="style-showcase">
            {r.label}
          </button>
        ))}
      </div>
      {reduce ? (
        <div className="style-grid style-grid--tiers" role="list" aria-live="polite">
          {cards.map((e) => (
            <div key={e.id} role="listitem">
              <ExampleCard e={e} />
            </div>
          ))}
        </div>
      ) : (
        <m.div key={rubro} className="style-grid style-grid--tiers" role="list" aria-live="polite" initial={mounted ? "hidden" : false} animate="show" variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.28, staggerChildren: 0.09 } } }}>
          {cards.map((e) => (
            <m.div key={e.id} role="listitem" variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}>
              <ExampleCard e={e} />
            </m.div>
          ))}
        </m.div>
      )}
    </div>
  );
}

// The filter state is the URL's ?rubro=: read with useSyncExternalStore (the server snapshot is Café, so
// the HTML and the first client render agree) and written with history.replaceState, which Next keeps in
// step. Nothing here suspends, so no Suspense boundary is needed: useSearchParams in this spot left the
// static fallback on screen with a dead handler.
const CHANGE = "rubrochange";
const readRubro = (): Rubro => {
  const q = new URLSearchParams(location.search).get("rubro");
  return isRubro(q) ? q : DEFAULT_RUBRO;
};
const subscribe = (cb: () => void) => {
  addEventListener("popstate", cb);
  addEventListener(CHANGE, cb);
  return () => {
    removeEventListener("popstate", cb);
    removeEventListener(CHANGE, cb);
  };
};
const select = (r: Rubro) => {
  const u = new URL(location.href);
  u.searchParams.set("rubro", r);
  history.replaceState(history.state, "", u);
  dispatchEvent(new Event(CHANGE));
};

export default function StyleShowcase() {
  const rubro = useSyncExternalStore(subscribe, readRubro, () => DEFAULT_RUBRO);
  // the `m` components need LazyMotion above them; this part of the page is outside the header's provider
  return (
    <LazyMotion features={domAnimation}>
      <View rubro={rubro} onSelect={select} />
    </LazyMotion>
  );
}
