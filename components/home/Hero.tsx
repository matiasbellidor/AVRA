import Link from "next/link";
import { Isotype } from "../brand/Logo";
import { SITE } from "@/content/site";

// Master prompt, Example 1. The scene-1 still is the poster behind the copy so
// the Hero hands over to the journey without a cut.
export default function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden" aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 860px)" srcSet="/world/scene-1-m.webp" width={1080} height={1800} />
        <img
          src="/world/scene-1.webp"
          alt=""
          width={2000}
          height={1250}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_50%] opacity-35"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0B0F0D_0%,rgba(11,15,13,.92)_42%,rgba(11,15,13,.55)_100%)] max-lg:bg-[linear-gradient(0deg,#0B0F0D_30%,rgba(11,15,13,.78)_70%,rgba(11,15,13,.6)_100%)]"
      />
      <div className="wrap grid min-h-[100svh] grid-cols-12 items-end gap-x-6 pb-[10vh] pt-[20vh]">
        <div className="col-span-12 lg:col-span-7">
          <p className="t-label text-cream/75">Marketing &amp; Tech para negocios reales</p>
          <h1 id="hero-title" className="t-h1 mt-6">
            Del clic al <span className="em">cliente.</span>
          </h1>
          <p className="t-lead mt-8 max-w-[52ch] text-cream/85">{SITE.oneLiner}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/contacto" className="btn btn-primary" data-cta="Hablemos de tu negocio" data-where="hero">
              Hablemos de tu negocio
            </Link>
            <a href="#recorrido" className="cta-link" data-cta="Ver cómo funciona" data-where="hero">
              Ver cómo funciona
            </a>
          </div>
        </div>
        <div className="col-span-5 hidden items-end justify-end lg:flex" aria-hidden="true">
          <Isotype tone="dark" draw className="h-[40vh] w-auto max-h-[420px]" />
        </div>
      </div>
      <div className="scroll-cue absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-cream/70" aria-hidden="true">
        <span className="t-label text-[11px]">Scroll</span>
        <i />
      </div>
    </section>
  );
}
