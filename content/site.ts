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
  signoff: "Creative Growth Studio · Diseño, redes y crecimiento medible.",
  oneLiner: "Diseño web a medida, campañas con creadores y medición clara de lo que trae cada cliente.",
  description:
    "AVRA es un estudio creativo y digital de Buenos Aires. Diseño web a medida, campañas con creadores que transforman visitas en clientes y un tablero simple para saber qué trae cada consulta.",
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
  // AVRA's studio address, defined once. Until 2026-12-02 it was avra.digital.studio@gmail.com (given by
  // Matías in the redesign brief). The v4 brief asks for hola@avra.com.ar everywhere: check that the
  // mailbox exists before publishing (the old address is the fallback: change this one line).
  email: "hola@avra.com.ar",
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
  { label: "Contacto", href: "/#contacto" },
] as const;
