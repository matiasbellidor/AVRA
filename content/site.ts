// Site-wide facts and navigation. Copy is Spanish (Argentina, voseo).
export const SITE = {
  name: "AVRA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es-AR",
  tagline: "Del clic al cliente.",
  support: "Crecé en el mundo real.",
  descriptor: "Marketing & Tech para negocios reales",
  descriptorEn: "Marketing Intelligence for Real Businesses",
  signoff: "Marketing Intelligence · Real Business Impact.",
  oneLiner: "Conectamos tu web, tus redes y tu local para que sepas qué te trae clientes.",
  description:
    "AVRA es un estudio de marketing y tecnología para negocios reales. Webs que traen clientes, campañas medidas en consultas y ventas y, si tenés un local, datos anónimos de lo que pasa adentro.",
  whatsapp: {
    display: "+54 9 11 6830 0606",
    href: "https://wa.me/5491168300606?text=Hola%20AVRA%2C%20quiero%20saber%20m%C3%A1s%20sobre%20sus%20servicios",
  },
  country: "Argentina",
  timeZone: "America/Argentina/Buenos_Aires",
} as const;

export const SERVICE_LINKS = [
  { n: "01", name: "Digital Experience", href: "/servicios/digital-experience", hint: "Webs y landing pages" },
  { n: "02", name: "Growth & Marketing", href: "/servicios/growth-marketing", hint: "Redes, contenido y campañas" },
  { n: "03", name: "Vision Intelligence", href: "/servicios/vision-intelligence", hint: "Tu local en datos anónimos" },
] as const;

export const NAV = [
  { label: "Planes", href: "/planes" },
  { label: "Cómo trabajamos", href: "/#como-trabajamos" },
  { label: "Contacto", href: "/contacto" },
] as const;
