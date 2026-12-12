import type { LeadState } from "@/lib/lead";

// Stand-in for app/contacto/actions.ts in the static (GitHub Pages) build, where there is no
// server to run the action. The form shows its error state, which offers WhatsApp.
export async function sendLead(_prev: LeadState, _formData: FormData): Promise<LeadState> {
  return { status: "error" };
}
