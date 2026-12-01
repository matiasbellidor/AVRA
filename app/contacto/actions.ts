"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { FIELD_KEYS, cleanLead, validateLead, type LeadState } from "@/lib/lead";

// Contact form server action. Validation here is authoritative (the client
// validates too, for inline feedback). Destination: [DESTINO_FORM].
//   - FORM_WEBHOOK_URL set  -> POST JSON there (n8n, Make, a CRM, an email relay).
//   - development, no URL   -> appended to .data/leads.ndjson (git-ignored) so the
//                              form can be tested end to end on localhost.
//   - production, no URL    -> error state; the UI offers WhatsApp instead of
//                              pretending the message was sent.
export async function sendLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: bots fill every field. Pretend success, store nothing.
  if (String(formData.get("sitio_web") ?? "").length > 0) return { status: "success" };

  const variant = formData.get("variant") === "short" ? "short" : "full";
  const raw = Object.fromEntries(FIELD_KEYS.map((k) => [k, String(formData.get(k) ?? "")]));
  const errors = validateLead(raw, variant, formData.get("consent") === "on");
  if (Object.keys(errors).length) return { status: "invalid", errors };
  const data = cleanLead(raw);
  if (variant === "short") {
    data.negocio = data.rubro = data.ciudad = data.mensaje = "";
  }

  const lead = { ...data, variant, receivedAt: new Date().toISOString(), source: "avra-web" };
  try {
    const url = process.env.FORM_WEBHOOK_URL;
    if (url) {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.FORM_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.FORM_WEBHOOK_SECRET}` } : {}),
        },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } else if (process.env.NODE_ENV !== "production") {
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, "leads.ndjson"), JSON.stringify(lead) + "\n", "utf8");
    } else {
      throw new Error("FORM_WEBHOOK_URL is not configured");
    }
    return { status: "success" };
  } catch (e) {
    console.error("[contacto] lead not delivered:", e instanceof Error ? e.message : e);
    return { status: "error" };
  }
}
