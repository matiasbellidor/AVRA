import WhatsAppLogo from "../WhatsAppLogo";
import HeroLanding from "./HeroLanding";
import { SITE } from "@/content/site";

// Hero (2026-12-03 v5). Dark, sharp and about one thing: landing pages built to convert traffic into
// consultations, bookings and sales. Left: the promise, how it is delivered, one request CTA (a
// different action from the header's diagnosis) and a link to the examples. Right: an interactive
// preview of a landing with its capture flow and funnel (components/home/HeroLanding, illustrative).
// Motion (app/home.css): each line of the headline rises out of a mask and the preview settles in;
// on the way out the visual sinks and the copy lifts. The headline is the LCP.
const NB = String.fromCharCode(160);

const PILLARS = [
  { k: "Una oferta, una acción", v: "La visita entiende qué ofrecés y qué hacer en segundos." },
  { k: "Rápida en el celular", v: "Liviana y estable: sin saltos ni esperas." },
  { k: "Cada paso medido", v: "Sabés cuántas visitas se vuelven consultas y ventas." },
];

export default function Hero() {
  return (
    <section className="hero on-dark relative isolate overflow-hidden" data-depth-root aria-labelledby="hero-title">
      <i aria-hidden="true" className="hero__glow hero__glow--a" data-depth="10" />

      <div className="wrap hero__grid relative grid items-center gap-12 pb-12 pt-[calc(var(--header-h)+36px)] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-x-12 lg:pb-14">
        <div className="lg:col-span-6">
          <p className="hero__eyebrow hero__in">Landing pages de alta conversión · Buenos Aires</p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span>
                Convertí tu tráfico en <span className="hero__hl">consultas, reservas y{NB}ventas.</span>
              </span>
            </span>
          </h1>
          <p className="hero__in t-lead mt-7 max-w-[50ch] text-muted-dark" style={{ "--d": "200ms" } as React.CSSProperties}>
            Estructura clara, una propuesta de valor directa, carga veloz y datos de cada paso: así una visita se vuelve ingreso. Entrega en un máximo de 2{NB}semanas desde el kick-off.
          </p>
          <div className="hero__in mt-9 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ "--d": "300ms" } as React.CSSProperties}>
            <a href={SITE.landingRequest.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-logo btn-lg btn-glint" data-magnetic data-cta={SITE.landingRequest.short} data-where="hero">
              <span className="btn-logo__ico" aria-hidden="true">
                <WhatsAppLogo size={22} />
              </span>
              {SITE.landingRequest.label}
            </a>
            <a href="#proyectos" className="cta-link" data-cta="Ver ejemplos de landings" data-where="hero">
              Ver ejemplos de landings
            </a>
          </div>
        </div>

        <div className="hero__in lg:col-span-6" style={{ "--d": "160ms" } as React.CSSProperties}>
          <div className="hero__stage">
            <HeroLanding />
          </div>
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
