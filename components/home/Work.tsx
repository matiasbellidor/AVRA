import SectionHead from "../SectionHead";
import StyleShowcase from "./StyleShowcase";
import { RealProjects } from "./StyleCards";

// 04 Proyectos (category showcase): pills by kind of business with three cards each (one per tier), one
// card format for everything, no real/example tags (owner's decision); the intro says they are style
// references. The two Bellido Asesoramientos landings sit in their own block below the filter.
export default function Work() {
  return (
    <section id="proyectos" className="work on-light section-pad" aria-labelledby="trabajo-title">
      <div className="wrap">
        <SectionHead
          tone="light"
          id="trabajo-title"
          n="04"
          meta="Estilos por rubro"
          eyebrow="Proyectos"
          title="Proyectos para mirar de cerca."
          em="Abrí cada uno."
          lead="Referencias del estilo de diseño que ofrecemos según el tipo de negocio, en tres niveles. Elegí tu rubro y abrí cada demo."
        />
        <StyleShowcase />
        <RealProjects />
      </div>
    </section>
  );
}
