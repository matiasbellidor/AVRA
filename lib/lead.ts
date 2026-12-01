// Lead validation shared by the server action (authoritative) and the form
// (inline feedback). Plain TypeScript on purpose: a schema library here would
// ship ~50 KB to every visitor for seven fields.
export const NEEDS = ["Web", "Marketing", "Vision Intelligence", "No sé todavía"] as const;
export type Need = (typeof NEEDS)[number];

export const FIELD_KEYS = ["nombre", "negocio", "rubro", "ciudad", "necesidad", "contacto", "mensaje"] as const;
export type LeadField = (typeof FIELD_KEYS)[number] | "consent";
export type FieldErrors = Partial<Record<LeadField, string>>;
export type Lead = Record<(typeof FIELD_KEYS)[number], string>;
export type LeadState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "error" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const isContact = (v: string) => EMAIL.test(v) || v.replace(/\D/g, "").length >= 8;

/** Trims every field and returns the cleaned lead. */
export function cleanLead(raw: Record<string, string>): Lead {
  return Object.fromEntries(FIELD_KEYS.map((k) => [k, String(raw[k] ?? "").trim()])) as Lead;
}

export function validateLead(raw: Record<string, string>, variant: "full" | "short", consent: boolean): FieldErrors {
  const v = cleanLead(raw);
  const e: FieldErrors = {};
  if (v.nombre.length < 2) e.nombre = "Contanos tu nombre.";
  if (variant === "full") {
    if (v.negocio.length < 2) e.negocio = "¿Cómo se llama tu negocio?";
    if (v.rubro.length < 2) e.rubro = "Elegí o escribí tu rubro.";
    if (v.ciudad.length < 2) e.ciudad = "¿En qué ciudad estás?";
    if (v.mensaje.length > 2000) e.mensaje = "Hasta 2000 caracteres.";
  }
  if (!NEEDS.includes(v.necesidad as Need)) e.necesidad = "Elegí una opción.";
  if (!v.contacto) e.contacto = "Dejanos un WhatsApp o un email.";
  else if (!isContact(v.contacto)) e.contacto = "Escribí un email válido o un número con código de área.";
  if (!consent) e.consent = "Necesitamos tu OK para responderte.";
  return e;
}
