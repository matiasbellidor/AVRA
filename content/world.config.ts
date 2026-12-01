// Journey config for components/ScrollWorld (scroll-world engine, architecture B:
// Pantalla → Calle → Local → Lectura → Crecimiento).
//
// Today the stills are AVRA's own vector dioramas (scripts/scenes.mjs) and the
// engine "dives" toward each focal point. When the AI clips exist (see
// docs/scenes/README.md and [PRESUPUESTO_ASSETS]), add per section
//   clip: "/world/vid/dive-N.mp4", clipMobile: "/world/vid/dive-N-m.mp4"
// and the four connectors below. Nothing else changes.
import views from "./world.views.json";

export type WorldSection = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
  still: string;
  stillMobile: string;
  alt: string;
  focus: [number, number];
  focusMobile: [number, number];
  zoom: number;
  scroll: number;
  linger: number;
  clip?: string;
  clipMobile?: string;
};

const pct = (i: number): [number, number] => [
  Math.round((views.focus[i][0] / 1600) * 100),
  Math.round((views.focus[i][1] / 1000) * 100),
];
const MOBILE_FOCUS: [number, number] = [50, 32];

export const WORLD_SECTIONS: WorldSection[] = [
  {
    id: "pantalla",
    label: "Pantalla",
    eyebrow: "Pantalla",
    title: "Todo empieza en el celular.",
    body: "Tu cliente te busca, mira qué ofrecés y decide en segundos.",
    tags: ["Digital Experience"],
    still: "/world/scene-1.webp",
    stillMobile: "/world/scene-1-m.webp",
    alt: "Ilustración: un celular muestra la web de un café, con el botón de reservar y un mapa.",
    focus: pct(0), focusMobile: MOBILE_FOCUS, zoom: 0.32, scroll: 1.3, linger: 0.3,
  },
  {
    id: "calle",
    label: "Calle",
    eyebrow: "Calle",
    title: "Del clic a la puerta.",
    body: "Una web rápida, bien posicionada y con contacto directo convierte interés en visita.",
    tags: ["SEO local", "Growth & Marketing"],
    still: "/world/scene-2.webp",
    stillMobile: "/world/scene-2-m.webp",
    alt: "Ilustración: una calle con un café, una peluquería y una oficina; una ruta punteada lleva del celular a la puerta del café.",
    focus: pct(1), focusMobile: MOBILE_FOCUS, zoom: 0.3, scroll: 1.15, linger: 0.3,
  },
  {
    id: "local",
    label: "Local",
    eyebrow: "Local",
    title: "La experiencia sigue adentro.",
    body: "Lo que pasa en tu local también es parte del marketing.",
    tags: ["Atención", "Espera", "Mesas"],
    still: "/world/scene-3.webp",
    stillMobile: "/world/scene-3-m.webp",
    alt: "Ilustración: el interior de un café con mostrador, fila en la caja y mesas ocupadas.",
    focus: pct(2), focusMobile: MOBILE_FOCUS, zoom: 0.3, scroll: 1.15, linger: 0.3,
  },
  {
    id: "lectura",
    label: "Lectura",
    eyebrow: "Lectura · Simulación",
    title: "Tu local, leído en datos.",
    body: "Ocupación, espera y zonas. Sin caras, sin nombres. Simulación ilustrativa.",
    tags: ["Vision Intelligence", "Anónimo"],
    still: "/world/scene-4.webp",
    stillMobile: "/world/scene-4-m.webp",
    alt: "Ilustración simulada: plano visto desde arriba del mismo local, con personas como puntos anónimos, marcos de detección con IDs ficticios y un mapa de calor por zonas.",
    focus: pct(3), focusMobile: MOBILE_FOCUS, zoom: 0.16, scroll: 1.4, linger: 0.4,
  },
  {
    id: "crecimiento",
    label: "Crecimiento",
    eyebrow: "Crecimiento",
    title: "Decidí con datos, crecé con hechos.",
    body: "Conectamos lo digital con lo real para que cada acción se note en tu negocio.",
    tags: ["Del clic al cliente"],
    still: "/world/scene-5.webp",
    stillMobile: "/world/scene-5-m.webp",
    alt: "Ilustración: el mismo café con fila en la vereda y la curva del isotipo de AVRA que sube.",
    focus: pct(4), focusMobile: MOBILE_FOCUS, zoom: 0.22, scroll: 1.3, linger: 0.3,
  },
];

// Connector clips between consecutive scenes (length 4). Empty until generated:
// the engine then crossfades the stills directly.
export const WORLD_CONNECTORS: (string | null)[] = [null, null, null, null];
export const WORLD_CONNECTORS_MOBILE: (string | null)[] = [null, null, null, null];
