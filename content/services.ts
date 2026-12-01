// The three services. Commercial names stay in English (master prompt §2).
import { usd } from "@/lib/format";

export type Service = {
  slug: "digital-experience" | "growth-marketing" | "vision-intelligence";
  n: string;
  name: string;
  role: string;
  value: string;
  bullets: string[];
  includes: string[];
  intro: string;
  forWho: string[];
  howToHire: { title: string; text: string }[];
  note?: string;
  optional?: boolean;
  seal?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "digital-experience",
    n: "01",
    name: "Digital Experience",
    role: "Servicio principal · Diseño y desarrollo digital",
    value: "Una web que trae clientes, no solo que se ve bien.",
    bullets: ["Sitios y landing pages", "UI/UX", "SEO técnico", "Mantenimiento"],
    intro:
      "Diseñamos y desarrollamos tu presencia digital para que comunique bien, cargue rápido y convierta visitas en consultas. Es la base de todo lo demás.",
    includes: [
      "Sitios web corporativos",
      "Landing pages",
      "Diseño UI/UX",
      "Desarrollo web a medida",
      "SEO técnico y performance",
      "Mantenimiento y soporte",
    ],
    forWho: [
      "Restaurantes, cafés, peluquerías y comercios que necesitan que los encuentren y les escriban.",
      "Profesionales independientes que quieren una web seria que genere consultas.",
      "Empresas que necesitan un sitio corporativo con integraciones.",
    ],
    howToHire: [
      { title: "Plan Presencia", text: `Landing o sitio de una página, desde ${usd(550)}.` },
      { title: "Plan Negocio", text: `Hasta 5 páginas, SEO local, agenda o reservas, desde ${usd(790)}.` },
      { title: "Plan Integral", text: "Desarrollo a medida junto con Growth & Marketing y Vision Intelligence." },
    ],
  },
  {
    slug: "growth-marketing",
    n: "02",
    name: "Growth & Marketing",
    role: "Adquisición y crecimiento",
    value: "Campañas medidas en consultas y ventas, no en likes.",
    bullets: ["Estrategia", "Redes y contenido", "Meta y Google Ads", "CRO"],
    note: "Se contrata con alcance definido",
    intro:
      "Conseguimos clientes y visibilidad con un plan mensual. Medimos cada acción en consultas, reservas o ventas. Tenemos especialidad en gastronomía y en atraer público joven, y aplicamos el mismo método a cualquier rubro.",
    includes: [
      "Estrategia de marketing digital",
      "Gestión de redes sociales",
      "Producción de contenido",
      "Meta Ads y Google Ads",
      "Optimización de conversiones",
      "Analítica de campañas",
    ],
    forWho: [
      "Negocios que ya publican o pautan y no saben qué les trae clientes.",
      "Locales que abren y necesitan llenarse las primeras semanas.",
      "Marcas que quieren llegar a un público más joven.",
    ],
    howToHire: [
      { title: "Base", text: `Estrategia, 2 redes, 12 piezas por mes y reporte, desde ${usd(650)} por mes.` },
      { title: "Plus", text: `Todo lo de Base más Meta y Google Ads, CRO y analítica avanzada, desde ${usd(1100)} por mes. La pauta se paga aparte.` },
      { title: "Dentro de Integral", text: "Incluido en el plan Integral con reporte mensual." },
    ],
  },
  {
    slug: "vision-intelligence",
    n: "03",
    name: "Vision Intelligence",
    role: "Diferencial tecnológico · Opcional · En producción",
    value: "Tu local, leído en datos.",
    bullets: ["Tráfico", "Ocupación", "Filas y espera", "Mapas de calor"],
    optional: true,
    seal: "ANÓNIMO · SIN RECONOCIMIENTO FACIAL",
    intro:
      "Medimos cuánta gente entra, cuánto espera y qué zonas usa. Sin caras, sin nombres, sin guardar imágenes. Lo diseñamos e implementamos según cada local, y se suma solo si te sirve.",
    includes: [
      "Análisis de tráfico de personas",
      "Medición de ocupación",
      "Filas y tiempos de espera",
      "Uso y rotación de mesas",
      "Mapas agregados de circulación",
      "Integración con tus datos comerciales",
    ],
    forWho: [
      "Restaurantes, cafés y peluquerías que deciden turnos y personal a ojo.",
      "Comercios y sucursales que quieren comparar horarios y zonas.",
      "No aplica a profesionales sin local físico.",
    ],
    howToHire: [
      { title: "A la carta", text: `Desde ${usd(3500)} inicial + ${usd(600)} por mes por local.` },
      { title: "Dentro de Integral", text: "Instalación y puesta en marcha en 1 local incluidas." },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

// Vision Intelligence privacy rules (brief, "Principios de Computer Vision y privacidad").
export const VISION_PRINCIPLES = [
  { title: "Sin reconocimiento facial", text: "El sistema cuenta y agrega. No sabe quién es nadie." },
  { title: "Métricas, no personas", text: "Ocupación por franja, flujo por zona, tiempos de espera y mapas de calor." },
  { title: "No guardamos imágenes", text: "Procesamos el video y lo descartamos. Solo quedan métricas agregadas." },
  { title: "Cartel en el local", text: "Avisamos que se mide, según el asesoramiento legal de cada caso." },
  { title: "Todo lo que ves acá es simulado", text: "Siluetas vectoriales e IDs ficticios. Nunca cámaras reales en la web." },
];
