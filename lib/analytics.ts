// Analytics events (master prompt §7): cta_click, form_submit, whatsapp_click,
// scene_view_N. No provider is loaded until AVRA picks one ([ANALYTICS]); events
// go to window.dataLayer (Google Tag Manager / GA4 compatible) and are logged in
// development. No cookies are set by this file, so no consent banner is needed
// yet. If the chosen provider sets cookies, add the banner before loading it.
export type AnalyticsEvent =
  | "cta_click"
  | "form_submit"
  | "whatsapp_click"
  | `scene_view_${number}`;

type DL = Record<string, unknown>[];

export function track(event: AnalyticsEvent, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: DL };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...props });
  if (process.env.NODE_ENV !== "production") console.info("[analytics]", event, props);
}
