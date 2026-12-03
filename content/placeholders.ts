// Data AVRA still has to provide. Every value is shown on the site exactly as
// written here (the bracketed token), never replaced with invented data.
// To resolve one: change its `value` and the site picks it up everywhere.
export const PLACEHOLDERS = {
  NOMBRE_FUNDADOR: { value: "[NOMBRE_FUNDADOR]", where: "Home · Equipo" },
  ROL: { value: "[ROL]", where: "Home · Equipo" },
  FOTO_URL: { value: "[FOTO_URL]", where: "Home · Equipo (foto del fundador)" },
  LINKEDIN_URL: { value: "[LINKEDIN_URL]", where: "Home · Equipo, footer" },
  // Resolved 2026-12-01: the studio address is SITE.email (content/site.ts).
  EMAIL_CONTACTO: { value: "avra.digital.studio@gmail.com", where: "Footer, cierre de la Home, /contacto, /privacidad" },
  HANDLE_INSTAGRAM: { value: "[HANDLE_INSTAGRAM]", where: "No se enlaza hasta que exista la cuenta" },
  CIUDADES_FOCO: { value: "[CIUDADES_FOCO]", where: "/planes FAQ, /contacto" },
  SLA_RESPUESTA: { value: "[SLA_RESPUESTA]", where: "CTA final, /contacto, mensaje de éxito" },
  POLITICA_RETENCION: { value: "[POLITICA_RETENCION]", where: "Vision Intelligence, /privacidad" },
  MARCO_LEGAL_AAIP: { value: "[MARCO_LEGAL_AAIP]", where: "Vision Intelligence, /privacidad, FAQ" },
  TIPO_CAMBIO_REFERENCIA: { value: "[TIPO_CAMBIO_REFERENCIA]", where: "/planes" },
  CONFIRMAR_IVA: { value: "[CONFIRMAR_IVA]", where: "/planes" },
  PLAZO_VISION: { value: "[PLAZO_VISION]", where: "/planes, /servicios/vision-intelligence" },
  HOSTING: { value: "[HOSTING]", where: "README (deploy)" },
  ANALYTICS: { value: "[ANALYTICS]", where: "lib/analytics.ts (sin proveedor cargado)" },
  DESTINO_FORM: { value: "[DESTINO_FORM]", where: "app/contacto/actions.ts (FORM_WEBHOOK_URL)" },
  SISTEMA_RESERVAS: { value: "[SISTEMA_RESERVAS]", where: "/planes (plan Negocio: agenda o reservas)" },
  PRESUPUESTO_ASSETS: { value: "[PRESUPUESTO_ASSETS]", where: "Clips IA del recorrido (docs/scenes)" },
  BANCO_FOTOS: { value: "[BANCO_FOTOS]", where: "Fotos propias de locales (hoy: fotos CC0 de reemplazo, assets/photos/CREDITS.md)" },
  CASO_DESTACADO_1: { value: "[CASO_DESTACADO_1]", where: "/casos no se publica hasta que exista" },
  CAMARAS_EXISTENTES_O_NUEVAS: { value: "[CAMARAS_EXISTENTES_O_NUEVAS]", where: "/planes FAQ (de la propuesta comercial)" },
} as const;

export type PlaceholderKey = keyof typeof PLACEHOLDERS;
export const ph = (k: PlaceholderKey) => PLACEHOLDERS[k].value;
/** True while the value is still the bracketed token. */
export const isPending = (k: PlaceholderKey) => /^\[.*\]$/.test(PLACEHOLDERS[k].value);
