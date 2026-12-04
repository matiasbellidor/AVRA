// The three pricing tiers (2026-12-03), mapped to the commercial proposal's plans: Esencial = plan
// Presencia (landing), Crecimiento = plan Negocio (site of up to 5 pages, the value anchor), Escala =
// plan Integral. Prices are "desde", in USD, without VAT, and all of them are the proposal's own
// (550, 790 and, for Escala, 5.500 per project: quarterly or longer depending on scope). Web projects are paid 50 % at the start and 50 % at launch
// (the "50 % to start" figure is half of the "desde" price). Every tier states the same delivery.
import { usd } from "@/lib/format";

export const DELIVERY = "Entrega en un máximo de 2\u00A0semanas desde el kick-off";

export type Tier = {
  id: "esencial" | "crecimiento" | "escala";
  tab: string;
  name: string;
  alias: string;
  /** who it fits, never a popularity claim */
  badge: string;
  lead: string;
  price: number;
  /** extra line under the price (the monthly fee of the top tier) */
  priceExtra?: string;
  /** half to start, when the project is paid 50/50 */
  split: boolean;
  splitNote?: string;
  plan: string;
  planHref: string;
  cta: string;
  msg: string;
  /** the anchor: what the step up costs, computed from the prices */
  step?: string;
  featured?: boolean;
};

export const TIERS: Tier[] = [
  {
    id: "esencial",
    tab: "Esencial",
    name: "Esencial",
    alias: "Launch",
    badge: "Para empezar rápido",
    lead: "Una landing con un solo objetivo: que te escriban, reserven o compren.",
    price: 550,
    split: true,
    plan: "Plan Presencia",
    planHref: "/planes#presencia",
    cta: "Quiero una landing",
    msg: "Hola AVRA, quiero la landing Esencial.",
  },
  {
    id: "crecimiento",
    tab: "Crecimiento",
    name: "Crecimiento",
    alias: "Conversion Pro",
    badge: "Para convertir visitas en clientes",
    lead: "Hasta 5 páginas, agenda o reservas y medición de cada clic que importa.",
    price: 790,
    split: true,
    plan: "Plan Negocio",
    planHref: "/planes#negocio",
    cta: "Quiero Conversion Pro",
    msg: "Hola AVRA, quiero el plan Crecimiento (Conversion Pro).",
    step: `Solo ${usd(790 - 550)} más que Esencial.`,
    featured: true,
  },
  {
    id: "escala",
    tab: "Escala",
    name: "Escala",
    alias: "Full Custom",
    badge: "Para proyectos a medida",
    lead: "Desarrollo a medida, crecimiento en redes y medición completa, por proyecto.",
    price: 5500,
    priceExtra: "Por proyecto: trimestral o más, según el alcance",
    split: false,
    splitNote: "El alcance y las cuotas se fijan por escrito en el diagnóstico gratis.",
    plan: "Plan Integral",
    planHref: "/planes#integral",
    cta: "Quiero escalar",
    msg: "Hola AVRA, quiero el plan Escala (Full Custom).",
  },
];

/** One shared list, so the three cards line up row by row. string = included, with the detail; true = included; false = not included. */
export const FEATURES: { label: string; v: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: "Páginas", v: ["1 página, un solo objetivo", "Hasta 5, con panel simple de edición", "Desarrollo a medida e integraciones"] },
  { label: "Diseño a medida, pensado primero para el celular", v: [true, true, true] },
  { label: "SEO", v: ["Técnico base", "Técnico y local (Google y Maps)", "Técnico, local y performance"] },
  { label: "Formulario y WhatsApp", v: [true, true, true] },
  { label: "Agenda o reservas", v: [false, true, true] },
  { label: "Analítica", v: ["Visitas y consultas", "Con eventos: cada clic que importa", "Con eventos y reporte mensual"] },
  { label: "Cambios", v: ["1 ronda", "2 rondas y 30 días de soporte", "Soporte prioritario"] },
  { label: "Estrategia, redes y anuncios (Meta y Google)", v: [false, false, true] },
  { label: "Vision Intelligence", v: [false, false, "Plazo propio, se fija con el alcance"] },
  { label: "Mantenimiento", v: [`Opcional, ${usd(45)} por mes`, `Opcional, ${usd(70)} por mes`, "Incluido"] },
];
