// Prices decided by AVRA (master prompt §2 and §4, propuesta comercial 1/12/2026).
// USD, "desde", without VAT; paid in pesos at the reference rate on payment day.
import { usd } from "@/lib/format";

export type Plan = {
  id: "presencia" | "negocio" | "integral";
  name: string;
  forWho: string;
  initial: string;
  monthly: string;
  webTime: string;
  scope: string[];
  growth: string;
  vision: string;
  advisory: string;
  recommended?: boolean;
};

export const PRICE_NOTE =
  "Desde. El valor final depende de si sumás redes sociales, trabajo diario para la marca y asesoramiento completo.";

export const PLANS: Plan[] = [
  {
    id: "presencia",
    name: "Presencia",
    forWho: "Para quien necesita estar online ya.",
    initial: `desde ${usd(550)}`,
    monthly: `Mantenimiento opcional: ${usd(45)} por mes`,
    webTime: "Entrega en un máximo de 2 semanas desde el kick-off",
    scope: [
      "Landing page o sitio de una página",
      "Diseño UI/UX responsive",
      "SEO técnico base",
      "Formulario y WhatsApp",
      "Analítica básica",
      "1 ronda de cambios",
    ],
    growth: "No incluido (se suma a la carta)",
    vision: "No incluido",
    advisory: "Una reunión de cierre",
  },
  {
    id: "negocio",
    name: "Negocio",
    forWho: "Para negocios y profesionales que quieren convertir visitas en clientes.",
    initial: `desde ${usd(790)}`,
    monthly: `Mantenimiento opcional: ${usd(70)} por mes`,
    webTime: "Entrega en un máximo de 2 semanas desde el kick-off",
    scope: [
      "Sitio de hasta 5 páginas",
      "UI/UX, SEO técnico y local, performance",
      "Formulario, WhatsApp y agenda o reservas",
      "Analítica con eventos",
      "Panel de edición simple",
      "2 rondas de cambios y 30 días de soporte",
    ],
    growth: "No incluido (se suma a la carta)",
    vision: "No incluido (se suma a la carta)",
    advisory: "Una reunión de cierre",
    recommended: true,
  },
  {
    id: "integral",
    name: "Integral",
    forWho: "Para empresas con local físico que quieren crecer y medir todo.",
    initial: `desde ${usd(5500)}`,
    monthly: "Por proyecto: trimestral o más, según el alcance",
    webTime: "Entrega en un máximo de 2 semanas desde el kick-off (Vision Intelligence: plazo propio)",
    scope: [
      "Desarrollo web a medida e integraciones",
      "UI/UX completo, SEO técnico y performance",
      "Mantenimiento y soporte prioritario",
    ],
    growth: "Estrategia, redes, contenido, Meta Ads y Google Ads, conversiones, analítica y reporte mensual",
    vision: "Relevamiento, instalación y puesta en marcha, con tablero de tráfico, ocupación, filas y espera",
    advisory: "Asesoramiento completo con reunión mensual",
  },
];

export const A_LA_CARTE = [
  {
    name: "Growth & Marketing Base",
    price: `desde ${usd(650)} por mes`,
    includes: "Estrategia, gestión de 2 redes sociales, 12 piezas de contenido por mes y reporte mensual.",
  },
  {
    name: "Growth & Marketing Plus",
    price: `desde ${usd(1100)} por mes`,
    includes: "Todo lo de Base, más Meta Ads y Google Ads, optimización de conversiones y analítica avanzada. La pauta se paga aparte.",
  },
  {
    name: "Vision Intelligence",
    price: `desde ${usd(3500)} + ${usd(600)} por mes por local`,
    includes: "Relevamiento, instalación, métricas agregadas y tablero.",
  },
  {
    name: "Mantenimiento y soporte",
    price: `${usd(45)} a ${usd(70)} por mes`,
    includes: "Actualizaciones, copias de seguridad y cambios menores.",
  },
];

export const NOT_INCLUDED = [
  "Fotografía o video profesional del negocio.",
  "Redacción extensa de contenidos o traducción a otros idiomas.",
  "E-commerce con pasarela de pagos o sistema de reservas a medida (se cotiza aparte).",
  "Gestión de redes y campañas fuera del plan Integral o de los servicios a la carta contratados.",
  "Hardware de cámaras, cableado o red del local para Vision Intelligence.",
];
