// Media, copy and timing for the Home's style cards (03/04 Proyectos) and the two media pillars of 03 Qué
// hacemos. Swap an asset or a line here; no markup changes. Everything is typed so a wrong path or a
// missing alt fails the build, not the page.

export type StyleDemo = {
  id: string;
  business: string;
  /** one line on the design style */
  style: string;
  url: string;
  /** screenshot used until the live preview loads, and if the site refuses to be embedded */
  shot: string;
  /** false when the site sends X-Frame-Options / a CSP that blocks embedding: the screenshot stays */
  embed: boolean;
  alt: string;
};

// Checked 2026-12-03: the three sites answer 200 with no X-Frame-Options and no CSP, so they embed.
export const STYLE_DEMOS: StyleDemo[] = [
  { id: "cafe", business: "Café de barrio", style: "Atrevido y gráfico: titulares enormes, un color de marca saturado y la foto de producto como protagonista.", url: "https://ristretto-coffee.framer.website/", shot: "/work/style-cafe.webp", embed: true, alt: "Vista previa del demo de estilo para un café de barrio" },
  { id: "salon", business: "Peluquería y barbería", style: "Oscuro y de revista: tipografía grande, contraste alto y la reserva siempre a mano.", url: "https://salona.framer.website/", shot: "/work/style-salon.webp", embed: true, alt: "Vista previa del demo de estilo para una peluquería y barbería" },
  { id: "contable", business: "Estudio contable", style: "Oscuro y financiero: verde profundo, cifras grandes y un gráfico que transmite solidez.", url: "https://financetica.framer.website/", shot: "/work/style-contable.webp", embed: true, alt: "Vista previa del demo de estilo para un estudio contable" },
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

export type DeviceMedia = {
  kind: "device";
  /** tall screenshot (or frame sequence) of a live landing page, 900 px wide; now the real Bellido Asesoramientos landing (the founder's brand) */
  src: string;
  width: number;
  height: number;
  alt: string;
  host: string;
  /** how far the page travels inside the frame, as a % of the image height (negative = up) */
  scrollTo: string;
};
export type VideoMedia = {
  kind: "video";
  /** H.264 MP4 under 2 MB. null until the footage exists: the poster and a "slot" tag are shown instead */
  mp4: string | null;
  poster: string;
  alt: string;
  /** where the file goes when it exists */
  slot: string;
};
export type MediaPillarConfig = { id: string; title: string; body: string; media: DeviceMedia | VideoMedia };

export const MEDIA_PILLARS: MediaPillarConfig[] = [
  {
    id: "webs",
    title: "Webs y landings a medida",
    body: "Landing page o sitio corporativo, pensados para el celular con un objetivo claro: que te escriban, reserven o compren.",
    media: { kind: "device", src: "/media/web-scroll-bellido.webp", width: 900, height: 2881, alt: "La landing real de Bellido Asesoramientos recorriéndose de arriba hacia abajo dentro de una ventana de navegador", host: "matiasbellido.vercel.app", scrollTo: "-75%" },
  },
  {
    id: "redes",
    title: "Contenido, redes y creadores",
    body: "Estrategia creativa, Reels de alto impacto, colaboraciones con influencers y campañas en Meta y Google que traen clientes reales.",
    media: { kind: "video", mp4: null, poster: "/media/creator-poster.webp", alt: "Espacio reservado para el video de una creadora filmando en un local", slot: "/public/media/creator-loop.mp4" },
  },
];
