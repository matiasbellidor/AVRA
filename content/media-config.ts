// Copy and timing for the two media pillars of 03 Qué
// hacemos. Swap an asset or a line here; no markup changes. Everything is typed so a wrong path or a
// missing alt fails the build, not the page.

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
