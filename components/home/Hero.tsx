import Storefront from "./Storefront";

// Hero (2026-12-02 v4). Clean, editorial and pressure-free: it says what the studio does for a brand
// and invites to look, without asking a stranger for a call or showing a price (the booking button
// lives in the header for warm visitors and comes back in the growth story, after the proof).
// The visual is a flat shopfront with its tables full, on a pale arch and a Mint disc, drawn in code
// (the same shop the story starts from): no photo, no overlays. Two layers drift with the cursor.
// Motion (app/home.css): each line of the headline rises out of a mask, the shop settles into
// place, the lights follow the cursor a little; on the way out the visual sinks and the copy lifts.
// The headline is the LCP.
const NB = String.fromCharCode(160);

const PILLARS = [
  { k: "Diseño web", v: "A medida, pensado para convertir." },
  { k: "Redes y creadores", v: "Contenido real que atrae público." },
  { k: "Medición clara", v: "Sabés qué trae cada cliente." },
];

export default function Hero() {
  return (
    <section className="hero on-light relative isolate overflow-hidden" data-depth-root aria-labelledby="hero-title">
      <i aria-hidden="true" className="hero__glow hero__glow--a" data-depth="10" />
      <i aria-hidden="true" className="hero__glow hero__glow--b" data-depth="-8" />

      <div className="wrap hero__grid relative grid items-center gap-10 pb-10 pt-[calc(var(--header-h)+40px)] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-x-12 lg:pb-12">
        <div className="lg:col-span-7">
          <p className="hero__eyebrow hero__in">Estudio creativo y digital · Buenos Aires</p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span>Creamos la presencia digital que llena tu marca de{NB}clientes.</span>
            </span>
          </h1>
          <p className="hero__in t-lead mt-7 max-w-[52ch] text-muted" style={{ "--d": "200ms" } as React.CSSProperties}>
            Diseño web a medida y campañas con creadores que transforman visitas en personas entrando a tu local.
          </p>
          <div className="hero__in mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "300ms" } as React.CSSProperties}>
            <a href="#historia" className="btn btn-primary btn-lg btn-glint" data-magnetic data-cta="Mirá cómo funciona" data-where="hero">
              Mirá cómo funciona
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="M8 3v9M4.5 8.5 8 12l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#proyectos" className="cta-link" data-cta="Ver proyectos" data-where="hero">
              Ver proyectos
            </a>
          </div>
        </div>

        <div className="hero__in lg:col-span-5" style={{ "--d": "160ms" } as React.CSSProperties}>
          <figure className="hero__stage" data-act="4" aria-hidden="true">
            <i className="hero__arch" data-depth="-6" />
            <i className="hero__disc" data-depth="8" />
            <div className="hero__shop">
              <Storefront />
            </div>
          </figure>
        </div>

        <ul className="hero__pillars hero__in lg:col-span-12" style={{ "--d": "420ms" } as React.CSSProperties}>
          {PILLARS.map((p) => (
            <li key={p.k}>
              <b>{p.k}</b>
              <span>{p.v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
