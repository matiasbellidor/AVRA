import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PlanTable from "@/components/PlanTable";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { A_LA_CARTE, NOT_INCLUDED, PRICE_NOTE } from "@/content/plans";
import { ph } from "@/content/placeholders";

export const metadata: Metadata = {
  title: "Planes",
  description: "Presencia desde USD 550, Negocio desde USD 790 e Integral desde USD 9.500. Qué incluye cada plan, servicios a la carta y condiciones de pago.",
  alternates: { canonical: "/planes" },
};

export default function PlanesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Planes" }]} eyebrow="Planes" title="Tres formas" em="de empezar." lead={<p>{PRICE_NOTE}</p>}>
        <p className="mt-4 max-w-[60ch] text-muted-dark">
          Precios en USD, sin IVA <span className="ph">{ph("CONFIRMAR_IVA")}</span>, pagaderos en pesos al tipo de cambio{" "}
          <span className="ph">{ph("TIPO_CAMBIO_REFERENCIA")}</span> del día de pago.
        </p>
      </PageHero>

      <section className="on-dark pb-24" aria-label="Comparación de planes">
        <div className="wrap">
          <PlanTable />
          <p className="mt-6 text-[15px] text-muted-dark">
            Agenda o reservas del plan Negocio: integramos el sistema que uses, <span className="ph">{ph("SISTEMA_RESERVAS")}</span>.
          </p>
        </div>
      </section>

      <section className="on-light section-pad" aria-labelledby="a-la-carta">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="t-label eyebrow-rule text-muted">A la carta</p>
            <h2 id="a-la-carta" className="t-h2 mt-5">
              Sumá lo que <span className="em">te sirva.</span>
            </h2>
            <p className="t-lead mt-6 text-muted">Para agregar a Presencia o Negocio. Nunca viene incluido en un proyecto web si no lo pedís.</p>
          </Reveal>
          <ul className="grid gap-4 lg:col-span-7">
            {A_LA_CARTE.map((x, i) => (
              <Reveal as="li" key={x.name} delay={i * 0.05} className="rounded-[20px] bg-surface-light p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="text-[20px] font-bold">{x.name}</h3>
                  <p className="font-bold text-mint-deep">{x.price}</p>
                </div>
                <p className="mt-2 text-muted">{x.includes}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-light border-t border-line section-pad" aria-labelledby="condiciones">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 id="condiciones" className="t-h3">
              Condiciones de pago
            </h2>
            <ul className="mt-6 space-y-3 text-muted">
              <li>Proyectos: 50{String.fromCharCode(160)}% al inicio y 50{String.fromCharCode(160)}% al lanzamiento.</li>
              <li>Servicios mensuales: se facturan por adelantado, del 1 al 5 de cada mes.</li>
              <li>No incluye la inversión en pauta, el dominio, el hosting de terceros ni el hardware de cámaras, salvo que se indique.</li>
              <li>Código, diseño y dominio quedan a tu nombre al completar el pago.</li>
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="t-h3">Qué no incluye</h2>
            <ul className="mt-6 space-y-3 text-muted">
              {NOT_INCLUDED.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="on-light border-t border-line section-pad" aria-labelledby="preguntas">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="t-label eyebrow-rule text-muted">Preguntas frecuentes</p>
            <h2 id="preguntas" className="t-h2 mt-5">
              Lo que nos <span className="em">preguntan.</span>
            </h2>
          </Reveal>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>
      <CtaBand where="planes" />
    </>
  );
}
