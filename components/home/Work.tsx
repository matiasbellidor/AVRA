import SectionHead from "../SectionHead";
import StyleCards from "./StyleCards";

// 04 Proyectos: one card format for everything (preview, business type, one line on the design style, a tag
// and "Ver demo" in a new tab). The tag says what each one is: «Proyecto real» for the two landings of
// Bellido Asesoramientos (the founder's own brand) and «Ejemplo de estilo» for the three reference sites
// that show the style we offer by kind of business. Sources and copy: content/media-config.ts.
export default function Work() {
  return (
    <section id="proyectos" className="work on-light section-pad" aria-labelledby="trabajo-title">
      <div className="wrap">
        <SectionHead
          tone="light"
          id="trabajo-title"
          n="04"
          meta="Estilos y landings reales"
          eyebrow="Proyectos"
          title="Proyectos para mirar de cerca."
          em="Abrí cada uno."
          lead="El estilo de diseño que ofrecemos según el tipo de negocio, y dos landings reales de Bellido Asesoramientos, la marca del fundador. Los casos de clientes los vamos a publicar solo con su permiso."
        />
        <StyleCards />
      </div>
    </section>
  );
}
