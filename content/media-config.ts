// Media, copy and timing for the Home's style cards (03/04 Proyectos) and the two media pillars of 03 Qué
// hacemos. Swap an asset or a line here; no markup changes. Everything is typed so a wrong path or a
// missing alt fails the build, not the page.

export type StyleDemo = {
  id: string;
  business: string;
  /** one line on the design style */
  style: string;
  url: string;
  /** a real project of the studio (the founder's own brand) or a style example (a reference site) */
  real: boolean;
  /** screenshot used until the live preview loads, and always if the site refuses to be embedded */
  shot: string;
  /** false when the site sends X-Frame-Options / a CSP that blocks embedding: the screenshot stays */
  embed: boolean;
  alt: string;
};

// Same card for all five. The tag tells the truth about each: «Proyecto real» only for Bellido
// Asesoramientos (the founder's brand), «Ejemplo de estilo» for the three reference sites.
// Embed checked 2026-12-03: the Framer sites send no X-Frame-Options; matiasbellido.vercel.app does.
export const STYLE_DEMOS: StyleDemo[] = [
  { id: "cafe", business: "Café de barrio", style: "Atrevido y gráfico: titulares enormes, un color de marca saturado y la foto de producto como protagonista.", url: "https://ristretto-coffee.framer.website/", real: false, shot: "/work/style-cafe.webp", embed: true, alt: "Vista previa del demo de estilo para un café de barrio" },
  { id: "salon", business: "Peluquería y barbería", style: "Oscuro y de revista: tipografía grande, contraste alto y la reserva siempre a mano.", url: "https://salona.framer.website/", real: false, shot: "/work/style-salon.webp", embed: true, alt: "Vista previa del demo de estilo para una peluquería y barbería" },
  { id: "contable", business: "Estudio contable", style: "Oscuro y financiero: verde profundo, cifras grandes y un gráfico que transmite solidez.", url: "https://financetica.framer.website/", real: false, shot: "/work/style-contable.webp", embed: true, alt: "Vista previa del demo de estilo para un estudio contable" },
  { id: "fitness", business: "Asesoramientos de fitness", style: "Oscuro y tecnológico: un logo de partículas en 3D, tipografía editorial y la reserva por WhatsApp a un toque.", url: "https://matiasbellido.vercel.app/bellido-asesoramientos", real: true, shot: "/work/style-bellido.webp", embed: false, alt: "Landing real de Bellido Asesoramientos de fitness" },
  { id: "educativo", business: "Asesoramientos educativos", style: "Oscuro y cálido: un retrato grande, una pregunta directa y los packs a la vista desde el primer scroll.", url: "https://matiasbellido.vercel.app/educativo", real: true, shot: "/work/style-educativo.webp", embed: false, alt: "Landing real de Bellido Asesoramientos educativos" },
];

export type Timing = {
  /** media parallax as a fraction of the scroll (0.1 = 10 %) */
  parallax: number;
  /** delay between the lines of body text, seconds */
  stagger: number;
  /** seconds a fade-up lasts */
  fade: number;
};
export const TIMING: Timing = { parallax: 0.1, stagger: 0.12, fade: 0.6 };

export type VisualCopy =
  | { kind: "conversion"; alt: string; eyebrow: string; title: string; slots: string[]; cta: string; note: string }
  | { kind: "content"; alt: string; tag: string; reach: { k: string; v: string }; retention: { k: string; v: string } };
export type MediaPillarConfig = { id: string; title: string; body: string; media: VisualCopy };

// The two pillars with their own visual: a clean, soft close-up (same light, palette and 4:5 frame for
// both). The words and numbers inside the images are here, not in the markup.
export const MEDIA_PILLARS: MediaPillarConfig[] = [
  {
    id: "webs",
    title: "Webs y landings a medida",
    body: "Landing page o sitio corporativo, pensados para el celular con un objetivo claro: que te escriban, reserven o compren.",
    media: { kind: "conversion", alt: "Primer plano de una tarjeta de reserva con un botón claro y un cursor a punto de hacer clic", eyebrow: "Hoy", title: "Reservá tu mesa", slots: ["19:30", "20:30", "21:30"], cta: "Confirmar reserva", note: "Confirmación por WhatsApp" },
  },
  {
    id: "redes",
    title: "Contenido, redes y creadores",
    body: "Estrategia creativa, Reels de alto impacto, colaboraciones con influencers y campañas en Meta y Google que traen clientes reales.",
    media: { kind: "content", alt: "Tres piezas de contenido vertical y dos tarjetas de métricas de alcance y retención", tag: "Datos ilustrativos", reach: { k: "Alcance", v: "12,4 k" }, retention: { k: "Retención", v: "68 %" } },
  },
];
