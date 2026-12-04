// Site-wide facts and navigation. Copy is Spanish (Argentina, voseo).
/** A WhatsApp chat with AVRA, opened with a first message already written. */
export const waLink = (text: string) => `https://wa.me/5491168300606?text=${encodeURIComponent(text)}`;

export const SITE = {
  name: "AVRA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es-AR",
  tagline: "Del clic al cliente.",
  support: "Crecé en el mundo real.",
  descriptor: "Marketing & Tech para negocios reales",
  descriptorEn: "Marketing Intelligence for Real Businesses",
  signoff: "Landing pages que convierten · Buenos Aires.",
  oneLiner: "Landing pages diseñadas para convertir tráfico en consultas, reservas y ventas. Entrega en un máximo de 2 semanas desde el kick-off.",
  description:
    "AVRA es un estudio de Buenos Aires que diseña landing pages orientadas a conversión: una oferta clara, carga rápida y medición de cada paso para convertir visitas en consultas, reservas y ventas. Entrega en un máximo de 2 semanas desde el kick-off.",
  whatsapp: {
    display: "+54 9 11 6830 0606",
    href: "https://wa.me/5491168300606?text=Hola%20AVRA%2C%20quiero%20saber%20m%C3%A1s%20sobre%20sus%20servicios",
  },
  // Main CTA of the Home (Matías, 2026-12-01): the free 15-minute diagnosis, booked over WhatsApp
  // until there is a booking system ([SISTEMA_RESERVAS]).
  diagnosis: {
    label: "Agendar diagnóstico gratuito (15\u00A0min)",
    short: "Agendar diagnóstico",
    href: `https://wa.me/5491168300606?text=${encodeURIComponent("Hola AVRA, quiero agendar el diagnóstico gratuito de 15 minutos.")}`,
  },
  // Hero CTA (2026-12-03): asks for a landing, a different action from the header's diagnosis.
  landingRequest: {
    label: "Pedir mi landing",
    short: "Pedir mi landing",
    href: `https://wa.me/5491168300606?text=${encodeURIComponent("Hola AVRA, quiero pedir una landing page que convierta visitas en consultas o ventas.")}`,
  },
  // AVRA's studio address (the one Matías gave in the redesign brief), defined once.
  email: "avra.digital.studio@gmail.com",
  // Form where people leave their details (Matías will send the link; until then it points to /contacto).
  formUrl: "/contacto",
  country: "Argentina",
} as const;

export const SERVICE_LINKS = [
  { n: "01", name: "Digital Experience", href: "/servicios/digital-experience", hint: "Sitios corporativos y landing pages" },
  { n: "02", name: "Growth & Marketing", href: "/servicios/growth-marketing", hint: "Crecimiento en redes y campañas" },
  { n: "03", name: "Vision Intelligence", href: "/servicios/vision-intelligence", hint: "Tu local en datos anónimos" },
] as const;

// Founder (Matías, 2026-12-02: "que la gente confíe en mí"). Public links only.
export const FOUNDER = {
  name: "Matías Bellido",
  role: "Fundador",
  linkedin: "https://www.linkedin.com/in/matiasbellido",
  portfolio: "https://matiasbellido.vercel.app",
} as const;

export const NAV = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Planes", href: "/planes" },
  { label: "Cómo trabajamos", href: "/#como-trabajamos" },
  { label: "Servicios Personales", href: "/servicios-personales" },
  { label: "Contacto", href: "/contacto" },
] as const;
