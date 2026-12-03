import SectionHead from "../SectionHead";
import WorkGallery, { type WorkItem } from "./WorkGallery";
import StyleCards from "./StyleCards";

// 03 Proyectos (2026-12-02; v4: before the prices, so the visitor sees the quality first). Three
// studio demos drawn as real pages (generic names, example data) and one real landing: Bellido
// Asesoramientos, the founder's own brand, as the example of a services landing with motion and 3D.
// The demos say what they are ("Demo de estudio"): no client is implied. Each card says what the page
// does in one line. Images in public/work (captured from standalone HTML, not in this repo); the
// real one is a recorded scroll of the live site plus a link to it.
const ITEMS: WorkItem[] = [
  {
    n: "bellido",
    name: "Bellido Asesoramientos",
    what: "Experiencia interactiva con un logo de partículas en 3D, pensada para convertir.",
    badge: "Proyecto real · Marca del fundador",
    tags: ["Motion y 3D"],
    kind: "real",
    thumb: "/work/bellido-landing.webp",
    poster: "/work/bellido-landing.webp",
    video: "/work/bellido-landing.webm",
    live: "https://matiasbellido.vercel.app/bellido-asesoramientos",
    host: "matiasbellido.vercel.app",
  },
];

export default function Work() {
  return (
    <section id="proyectos" className="work on-light section-pad" aria-labelledby="trabajo-title">
      <div className="wrap">
        <SectionHead
          tone="light"
          id="trabajo-title"
          n="04"
          meta="Demos de estudio y una landing real"
          eyebrow="Proyectos"
          title="Proyectos para mirar de cerca."
          em="Abrí cada uno."
          lead="Tres ejemplos del estilo de diseño que ofrecemos según el tipo de negocio, y una landing real. Los casos de clientes los vamos a publicar solo con su permiso."
        />
        <StyleCards />
        <h3 className="work__real t-label">Proyecto real</h3>
        <WorkGallery items={ITEMS} />
      </div>
    </section>
  );
}
