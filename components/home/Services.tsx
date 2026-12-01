import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import ServiceCard from "../ServiceCard";
import { SERVICES } from "@/content/services";

// Deep Black section. Three columns from 1024 px; on phones the cards stack
// (Matías's rule: carousels always move, which does not suit three reading cards).
export default function Services() {
  return (
    <section id="servicios" className="on-dark section-pad" aria-labelledby="servicios-title">
      <div className="wrap">
        <SectionHead
          id="servicios-title"
          eyebrow="Servicios"
          title="Tres servicios,"
          em="un mismo objetivo."
          lead="Digital Experience es la base. Growth & Marketing y Vision Intelligence se suman solo si te sirven."
        />
        <ul className="mt-16 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 0.08}>
              <ServiceCard s={s} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
