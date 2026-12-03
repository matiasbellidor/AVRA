// Style references by kind of business (04 Proyectos). The UI (components/home/StyleShowcase) reads only
// this file. Every example is a publicly live third-party Framer template, used as a reference for the
// design style we offer (the section intro says they are style references by kind of business; the
// cards carry no «real» / «example» tag, by the owner's decision). Verified 2026-12-03: all 12 answer 200 and send no X-Frame-Options / frame-ancestors, so
// they embed live; each also has a stored screenshot that shows until the preview loads (and stays if
// a site ever refuses to be framed).
//
// Prices: USD, "desde", the starting point of each tier. They are the studio's own estimate, not the
// commercial proposal's: Básica sits at the proposal's landing floor (USD 550) plus what the sector
// needs (menu and reservations: +100); "Con diseño y motion" adds a designed system and animation
// (about +55 %); "Premium e interactiva" adds custom interaction and more build time (about 2.7 to
// 3x Básica). Change a number here and the page follows.

export type Rubro = "cafe" | "restaurante" | "heladeria" | "barberia";
export type Tier = "basica" | "motion" | "premium";

export type StyleExample = {
  id: string;
  rubro: Rubro;
  tier: Tier;
  title: string;
  /** one line on the design style */
  style: string;
  url: string;
  /** true: live iframe over the screenshot; false: the screenshot only */
  embed: boolean;
  shot: string;
  /** USD, shown as "Desde USD x" */
  price: number;
};

export const RUBROS: { id: Rubro; label: string }[] = [
  { id: "cafe", label: "Café" },
  { id: "restaurante", label: "Restaurante" },
  { id: "heladeria", label: "Heladería" },
  { id: "barberia", label: "Barbería" },
];

export const TIERS: { id: Tier; label: string }[] = [
  { id: "basica", label: "Básica" },
  { id: "motion", label: "Con diseño y motion" },
  { id: "premium", label: "Premium e interactiva" },
];

export const DEFAULT_RUBRO: Rubro = "cafe";

export const EXAMPLES: StyleExample[] = [
  { id: "cafe-basica", rubro: "cafe", tier: "basica", title: "Ristretto", style: "Gráfico y directo: titulares enormes, un color de marca saturado y la foto de producto al frente.", url: "https://ristretto-coffee.framer.website/", embed: true, shot: "/work/style-cafe.webp", price: 550 },
  { id: "cafe-motion", rubro: "cafe", tier: "motion", title: "Caffino", style: "Cálido y fotográfico: una taza protagonista, tipografía con serif y la reserva siempre visible.", url: "https://caffino.framer.website/", embed: true, shot: "/work/ex-caffino.webp", price: 890 },
  { id: "cafe-premium", rubro: "cafe", tier: "premium", title: "Kafe Milano", style: "Editorial y vivo: tarjetas que simulan una red social sobre fotos de comida, con detalles interactivos.", url: "https://kafemilano.framer.website/", embed: true, shot: "/work/ex-kafemilano.webp", price: 1600 },

  { id: "restaurante-basica", rubro: "restaurante", tier: "basica", title: "Platter", style: "Tipografía gigante sobre verde profundo, un collage de platos y la reserva en el menú.", url: "https://platter.framer.website/", embed: true, shot: "/work/ex-platter.webp", price: 650 },
  { id: "restaurante-motion", rubro: "restaurante", tier: "motion", title: "Armanello", style: "Sobrio y elegante: salón en foto de fondo, un arco con los horarios y el llamado a reservar.", url: "https://armanello.framer.website/", embed: true, shot: "/work/ex-armanello.webp", price: 990 },
  { id: "restaurante-premium", rubro: "restaurante", tier: "premium", title: "El Toro del Oro", style: "Cinematográfico: fotos de parrilla a pantalla completa, itálica de acento y dos accesos claros a carta y reserva.", url: "https://tomahawk.framer.website/", embed: true, shot: "/work/ex-tomahawk.webp", price: 1800 },

  { id: "heladeria-basica", rubro: "heladeria", tier: "basica", title: "Lattara", style: "Claro y artesanal: una pregunta directa, la foto de un cucurucho en arco y el pedido a un botón.", url: "https://lattara-gelato.framer.website/", embed: true, shot: "/work/ex-lattara-gelato.webp", price: 550 },
  { id: "heladeria-motion", rubro: "heladeria", tier: "motion", title: "Oaten", style: "Juguetón y de gran formato: palabras gigantes detrás del producto y frutas que lo rodean.", url: "https://oaten.framer.website/", embed: true, shot: "/work/ex-oaten.webp", price: 850 },
  { id: "heladeria-premium", rubro: "heladeria", tier: "premium", title: "Scoopa", style: "Animado y colorido: texto que se escribe solo, ilustraciones sueltas y una navegación pensada para jugar.", url: "https://scoopa.framer.website/", embed: true, shot: "/work/ex-scoopa.webp", price: 1500 },

  { id: "barberia-basica", rubro: "barberia", tier: "basica", title: "Barbero", style: "Blanco y negro de alto contraste: un titular contundente y un solo botón para pedir turno.", url: "https://barbero.framer.website/", embed: true, shot: "/work/ex-barbero.webp", price: 550 },
  { id: "barberia-motion", rubro: "barberia", tier: "motion", title: "Salona", style: "Oscuro y de revista: retrato grande, tipografía amplia y la reserva siempre a mano.", url: "https://salona.framer.website/", embed: true, shot: "/work/style-salon.webp", price: 850 },
  { id: "barberia-premium", rubro: "barberia", tier: "premium", title: "UrbanCut", style: "Dorado sobre negro: navegación en píldora, imágenes de oficio a sangre y un llamado a reservar fijo.", url: "https://urbancut.framer.website/", embed: true, shot: "/work/ex-urbancut.webp", price: 1500 },
];

// The two landings of the founder's own brand (Bellido Asesoramientos), in their own block outside the filter.
export type RealProject = { id: string; title: string; style: string; url: string; shot: string; alt: string };
export const REAL_PROJECTS: RealProject[] = [
  { id: "fitness", title: "Asesoramientos de fitness", style: "Oscuro y tecnológico: un logo de partículas en 3D, tipografía editorial y la reserva por WhatsApp a un toque.", url: "https://matiasbellido.vercel.app/bellido-asesoramientos", shot: "/work/style-bellido.webp", alt: "Landing real de Bellido Asesoramientos de fitness" },
  { id: "educativo", title: "Asesoramientos educativos", style: "Oscuro y cálido: un retrato grande, una pregunta directa y los packs a la vista desde el primer scroll.", url: "https://matiasbellido.vercel.app/educativo", shot: "/work/style-educativo.webp", alt: "Landing real de Bellido Asesoramientos educativos" },
];
