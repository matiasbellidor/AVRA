// Simulated computer-vision layer for scene 4 (Lectura). Inline SVG so it stays
// crisp, uses IBM Plex Mono and is never baked into a still or a video.
// Everything here is illustrative: fictional IDs, invented values, labelled SIMULACIÓN.
import lectura from "@/content/lectura-plan.json";
import views from "@/content/world.views.json";

const MINT = "#00E676";
const CREAM = "#F8F8F6";
const NBSP = String.fromCharCode(160);

function frame(cx: number, cy: number, id: string) {
  const w = 64, h = 64, k = 16, x = cx - w / 2, y = cy - h / 2 - 6;
  const c = (d: string) => `<path d="${d}" fill="none" stroke="${MINT}" stroke-width="3" stroke-linecap="round"/>`;
  return (
    c(`M${x} ${y + k}V${y}H${x + k}`) +
    c(`M${x + w - k} ${y}H${x + w}V${y + k}`) +
    c(`M${x + w} ${y + h - k}V${y + h}H${x + w - k}`) +
    c(`M${x + k} ${y + h}H${x}V${y + h - k}`) +
    `<circle cx="${cx}" cy="${cy}" r="4" fill="${MINT}"/>` +
    `<rect x="${x}" y="${y - 30}" width="58" height="22" rx="3" fill="#0B0F0D" opacity=".85"/>` +
    `<text x="${x + 8}" y="${y - 14}" class="t-data" font-size="14" fill="${MINT}">${id}</text>`
  );
}

// Dot-grid heatmap (brand graphic language): intensity falls off fast from the
// hot spot so the accent stays a signal, not a wash over the whole plan.
function heat(z: { x: number; y: number; w: number; h: number; heat: number; hx?: number; hy?: number }) {
  let s = "";
  const step = 30;
  const cx = z.hx ?? z.x + z.w / 2, cy = z.hy ?? z.y + z.h / 2;
  const r = Math.min(z.w, z.h) * 0.55;
  for (let x = z.x + step / 2; x < z.x + z.w; x += step) {
    for (let y = z.y + step / 2; y < z.y + z.h; y += step) {
      const d = Math.hypot(x - cx, y - cy) / r;
      const v = z.heat * Math.exp(-d * d * 1.6);
      if (v < 0.14) continue;
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1.6 + v * 4.6).toFixed(1)}" fill="${MINT}" opacity="${(0.1 + v * 0.55).toFixed(2)}"/>`;
    }
  }
  return s;
}

function simLabel(x: number, y: number) {
  return (
    `<rect x="${x}" y="${y}" width="292" height="32" rx="6" fill="#0B0F0D" opacity=".92" stroke="${CREAM}" stroke-opacity=".16"/>` +
    `<rect x="${x + 14}" y="${y + 12}" width="8" height="8" fill="${MINT}"/>` +
    `<text x="${x + 30}" y="${y + 21}" class="t-data" font-size="12" letter-spacing="1.5" fill="${CREAM}">SIMULACIÓN · DATOS ILUSTRATIVOS</text>`
  );
}

function layer() {
  const { people, zones } = lectura;
  let s = zones.map(heat).join("");
  zones.forEach((z) => {
    s += `<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8" fill="none" stroke="${CREAM}" stroke-opacity=".22" stroke-dasharray="6 8"/>`;
    s += `<text x="${z.x + 12}" y="${z.y + 24}" class="t-data" font-size="13" letter-spacing="2" fill="${CREAM}" opacity=".8">${z.label}</text>`;
  });
  // short trace: P-11 walking in from the entrance
  const p11 = people.find((p) => p.id === "P-11");
  if (p11) s += `<path d="M1490 520 C 1440 560, 1380 640, ${p11.x} ${p11.y}" fill="none" stroke="${MINT}" stroke-width="2" stroke-dasharray="3 8" opacity=".8"/>`;
  people.filter((p) => p.tracked && p.id).forEach((p) => (s += frame(p.x, p.y, p.id as string)));
  return s;
}

function readout(x: number, y: number) {
  return (
    simLabel(x, y) +
    `<rect x="${x}" y="${y + 38}" width="292" height="62" rx="6" fill="#0B0F0D" opacity=".92" stroke="${CREAM}" stroke-opacity=".16"/>` +
    `<text x="${x + 14}" y="${y + 66}" class="t-data" font-size="20" fill="${MINT}">14:32</text>` +
    `<text x="${x + 92}" y="${y + 66}" class="t-data" font-size="13" fill="${CREAM}">OCUPACIÓN 72${NBSP}%</text>` +
    `<text x="${x + 14}" y="${y + 88}" class="t-data" font-size="12.5" fill="${CREAM}" opacity=".8">ESPERA EN CAJA 4${NBSP}MIN · 3 EN FILA</text>`
  );
}

/** Desktop-frame layer only (static figures outside the journey). */
export function lecturaOverlayStatic() {
  const { plan } = lectura;
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">${layer()}${readout(plan.x + 24, plan.y + plan.h - 124)}</svg>`;
}

/** Markup for both viewports; CSS shows one depending on `.sw-mobile`. */
export function lecturaOverlay() {
  const { plan } = lectura;
  const body = layer();
  const [mx, my] = views.mobileView[3];
  return (
    `<svg class="ov ov-d" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}${readout(plan.x + 24, plan.y + plan.h - 124)}</svg>` +
    // Phones: the copy panel covers the lower half, so only the label, near the top.
    `<svg class="ov ov-m" viewBox="${views.mobileView[3].join(" ")}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}${simLabel(mx + 154, my + 104)}</svg>`
  );
}
