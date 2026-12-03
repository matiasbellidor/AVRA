import SectionHead from "../SectionHead";
import WorkGallery, { type WorkItem } from "./WorkGallery";

// 03 Proyectos (2026-12-02; v4: before the prices, so the visitor sees the quality first). Three
// studio demos drawn as real pages (generic names, example data) and one real landing: Bellido
// Asesoramientos, the founder's own brand, as the example of a services landing with motion and 3D.
// The demos say what they are ("Demo de estudio"): no client is implied. Each card says what the page
// does in one line. Images in public/work (captured from standalone HTML, not in this repo); the
// real one is a recorded scroll of the live site plus a link to it.
const ITEMS: WorkItem[] = [
  {
    n: "cafe",
    name: "Café de barrio",
    what: "Carta digital y reserva por WhatsApp en 2 toques.",
    badge: "Demo de estudio · Gastronomía",
    tags: ["Plan Presencia"],
    kind: "concept",
    thumb: "/work/cafe-t.webp",
    desktop: "/work/cafe-d.webp",
    mobile: "/work/cafe-m.webp",
    host: "tucafe.com.ar",
  },
  {
    n: "salon",
    name: "Peluquería y barbería",
    what: "Agenda de turnos en 3 pasos y recordatorio por WhatsApp.",
    badge: "Demo de estudio · Belleza",
    tags: ["Plan Negocio"],
    kind: "concept",
    thumb: "/work/salon-t.webp",
    desktop: "/work/salon-d.webp",
    mobile: "/work/salon-m.webp",
    host: "tupeluqueria.com.ar",
  },
  {
    n: "office",
    name: "Estudio contable",
    what: "Formulario inteligente que filtra y ordena las consultas.",
    badge: "Demo de estudio · Profesionales",
    tags: ["Plan Negocio"],
    kind: "concept",
    thumb: "/work/office-t.webp",
    desktop: "/work/office-d.webp",
    mobile: "/work/office-m.webp",
    host: "tuestudio.com.ar",
  },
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
          lead="Tres demos de estudio para mostrar cómo encaramos cada rubro y una landing real. Los casos de clientes los vamos a publicar solo con su permiso."
        />
        <WorkGallery items={ITEMS} />
      </div>
    </section>
  );
}
