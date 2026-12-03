// The two web formats AVRA sells, as in the commercial proposal (plan Presencia = landing, plan Negocio
// = corporate site of up to 5 pages). Prices are "desde", in USD, without VAT. The payment terms come
// from the proposal too: projects are paid 50 % at the start and 50 % at launch. Nothing here is
// invented: the "50 % to start" figure is half of the "desde" price.
import { usd } from "@/lib/format";

export type WebFormat = {
  id: "landing" | "corporativo";
  tab: string;
  name: string;
  kicker: string;
  lead: string;
  promise: string;
  price: number;
  plan: string;
  planHref: string;
  cta: string;
  msg: string;
  /** what you get, four lines at most (the first thing a phone screen has to show) */
  perks: string[];
  /** who it fits, never a popularity claim */
  badge: string;
  /** the anchor: what the step up costs, computed from the two prices */
  step?: string;
};

export const LANDING_PRICE = 550;
export const SITE_PRICE = 790;

export const FORMATS: WebFormat[] = [
  {
    id: "landing",
    tab: "Landing",
    name: "Landing page profesional",
    kicker: "Formato A",
    lead: "Ideal para empezar rápido y captar consultas.",
    promise: "Una página con un solo objetivo: que te escriban, reserven o compren.",
    price: LANDING_PRICE,
    plan: "Plan Presencia",
    planHref: "/planes#presencia",
    cta: "Quiero una landing",
    msg: "Hola AVRA, quiero una landing page profesional.",
    perks: ["1 página con un solo objetivo", "Diseño a medida, pensado primero para el celular", "SEO técnico base y analítica de visitas y consultas", "Online en 2 semanas desde el kick-off"],
    badge: "Para empezar rápido",
  },
  {
    id: "corporativo",
    tab: "Sitio web",
    name: "Sitio corporativo",
    kicker: "Formato B",
    lead: "Hasta 5 páginas, SEO local en Google Maps y un panel para editarlo vos.",
    promise: "Hasta 5 páginas para presentar la empresa entera y ordenar las consultas.",
    price: SITE_PRICE,
    plan: "Plan Negocio",
    planHref: "/planes#negocio",
    cta: "Quiero un sitio corporativo",
    msg: "Hola AVRA, quiero un sitio corporativo.",
    perks: ["Hasta 5 páginas, con panel simple para editar textos y fotos", "SEO técnico y local (Google y Maps)", "Analítica con eventos: cada clic que importa", "2 rondas de cambios y 30 días de soporte"],
    badge: "Para marcas con varios servicios",
    step: `Solo ${usd(SITE_PRICE - LANDING_PRICE)} más que la landing.`,
  },
];

// Rows of the full comparison (behind "Ver la comparación completa").
export const ROWS: [string, string, string][] = [
  ["Ideal para", "Un lanzamiento, un servicio puntual o una campaña de anuncios.", "Empresas, estudios y comercios con varios servicios, equipo o sucursales."],
  ["Páginas", "1", "Hasta 5, con un panel simple para editar textos y fotos."],
  ["Google", "SEO técnico base.", "SEO técnico y local (Google y Maps)."],
  ["Contacto", "Formulario y WhatsApp.", "Formulario, WhatsApp y agenda o reservas."],
  ["Medición", "Analítica básica: visitas y consultas.", "Analítica con eventos: cada clic que importa."],
  ["Cambios", "1 ronda de cambios.", "2 rondas de cambios y 30 días de soporte."],
  ["Mantenimiento", `Opcional, ${usd(45)} por mes.`, `Opcional, ${usd(70)} por mes.`],
];
