import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import VisionOverlay from "@/components/VisionOverlay";
import SceneFigure from "@/components/SceneFigure";

// Each service is illustrated by the journey scene where it acts.
const SCENE_FOR: Record<Service["slug"], number> = { "digital-experience": 0, "growth-marketing": 1, "vision-intelligence": 3 };
import { SERVICES, VISION_PRINCIPLES, getService, type Service } from "@/content/services";

export function serviceMetadata(slug: Service["slug"]): Metadata {
  const s = getService(slug)!;
  return {
    title: s.name,
    description: `${s.value} ${s.intro}`,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: `${s.name} · AVRA`, description: s.value },
  };
}

export default function ServiceView({ slug }: { slug: Service["slug"] }) {
  const s = getService(slug);
  if (!s) notFound();
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  const isVision = s.slug === "vision-intelligence";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Servicios" }, { label: s.name }]}
        eyebrow={`${s.n} · ${s.role}`}
        title={s.name}
        lead={<p>{s.value}</p>}
        visual={<SceneFigure index={SCENE_FOR[s.slug]} />}
      >
        <p className="mt-6 max-w-[60ch] text-muted">{s.intro}</p>
        {s.seal && (
          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-mint-deep/10 px-3.5 py-1.5 font-mono text-[12px] tracking-[.12em] text-mint-ink">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-mint-deep" />
            {s.seal}
          </p>
        )}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contacto" className="btn btn-primary" data-cta="Hablemos de tu negocio" data-where={`service-${s.slug}`}>
            Hablemos de tu negocio
          </Link>
          <Link href="/planes" className="cta-link" data-cta="Ver planes" data-where={`service-${s.slug}`}>
            Ver planes y precios
          </Link>
        </div>
      </PageHero>

      <section className="on-light section-pad" aria-labelledby="incluye">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="t-label eyebrow-rule text-muted">Qué incluye</p>
            <h2 id="incluye" className="t-h2 mt-5">
              Lo que <span className="em">hacemos.</span>
            </h2>
            <ul className="mt-10 border-t border-line">
              {s.includes.map((x, i) => (
                <li key={x} className="flex items-baseline gap-5 border-b border-line py-4 text-[18px]">
                  <span className="font-mono text-[13px] text-mint-deep">{String(i + 1).padStart(2, "0")}</span>
                  {x}
                </li>
              ))}
            </ul>
            {s.note && <p className="mt-6 text-muted">{s.note}: nunca viene incluido por defecto en un proyecto web.</p>}
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <p className="t-label eyebrow-rule text-muted">Para quién</p>
            <ul className="mt-8 space-y-4">
              {s.forWho.map((x) => (
                <li key={x} className="card-lit flex gap-4 p-5">
                  <span aria-hidden="true" className="mt-[9px] size-2 shrink-0 rounded-full bg-mint-deep" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {isVision && (
        <section className="on-light bg-mist section-pad" aria-labelledby="privacidad-vision">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="t-label eyebrow-rule text-muted">Privacidad por diseño</p>
              <h2 id="privacidad-vision" className="t-h2 mt-5">
                Medir sin <span className="em">vigilar.</span>
              </h2>
              <ul className="mt-10 space-y-6">
                {VISION_PRINCIPLES.map((p) => (
                  <li key={p.title}>
                    <p className="font-bold">{p.title}.</p>
                    <p className="mt-1 text-muted">{p.text}</p>
                  </li>
                ))}
                <li>
                  <p className="font-bold">Marco legal antes de instalar.</p>
                  <p className="mt-1 text-muted">El cartel y el tratamiento de datos se validan con asesoramiento legal en cada local.</p>
                </li>
              </ul>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <VisionOverlay />
              <p className="mt-6 text-[15px] text-muted">
                Puesta en marcha: relevamiento del local, instalación y tablero. El plazo se fija después de visitar el local.
              </p>
            </Reveal>
          </div>
        </section>
      )}

      <section className={`on-light section-pad ${isVision ? "" : "bg-mist"}`} aria-labelledby="contratar">
        <div className="wrap">
          <Reveal>
            <p className="t-label eyebrow-rule text-muted">Cómo se contrata</p>
            <h2 id="contratar" className="t-h2 mt-5">
              Alcance y precio, <span className="em">por escrito.</span>
            </h2>
          </Reveal>
          <ul className={`mt-12 grid gap-4 ${s.howToHire.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {s.howToHire.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 0.06} className="card-lit p-7">
                <h3 className="t-h3">{h.title}</h3>
                <p className="mt-3 text-muted">{h.text}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-muted">
            Precios en USD, sin IVA, pagaderos en pesos al tipo de cambio del día de pago.{" "}
            <Link href="/planes" className="link">
              Ver todos los planes
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="on-light border-t border-line py-16" aria-labelledby="otros">
        <div className="wrap">
          <h2 id="otros" className="t-label text-muted">
            Otros servicios
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/servicios/${o.slug}`} className="card-lit lift group flex items-center justify-between gap-6 p-7">
                  <span>
                    <span className="font-mono text-[13px] text-mint-deep">{o.n}</span>
                    <span className="t-h3 mt-2 block">{o.name}</span>
                    <span className="mt-1 block text-muted">{o.value}</span>
                  </span>
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-[18px] text-cream transition-[transform,background-color] duration-300 group-hover:translate-x-1 group-hover:bg-mint-deep">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand where={`service-${s.slug}`} />
    </>
  );
}
