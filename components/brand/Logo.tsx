import { LEG_BASE, LEG_SIGNAL, WORDMARK } from "./paths";

type Tone = "dark" | "light"; // dark = on Deep Black (Cream + Mint), light = on Cream (Deep Black + Mint Deep)
const COLORS: Record<Tone, { ink: string; leg: string }> = {
  dark: { ink: "#F8F8F6", leg: "#00E676" },
  light: { ink: "#0B0F0D", leg: "#007A3D" },
};

/** Horizontal lockup: isotype + wordmark (from the traced brand file). */
export function Lockup({ tone = "dark", className = "" }: { tone?: Tone; className?: string }) {
  const c = COLORS[tone];
  return (
    <svg viewBox="14 20 508 103" className={className} role="img" aria-label="AVRA">
      <g transform="translate(0,10)">
        <path fill={c.ink} d={LEG_BASE} />
        <path fill={c.leg} d={LEG_SIGNAL} />
      </g>
      <g transform="translate(205,34) scale(0.57)">
        <path fill={c.ink} d={WORDMARK} />
      </g>
    </svg>
  );
}

/**
 * Isotype. With `draw`, the Mint leg is revealed by a mask stroke that runs
 * along the leg in 700 ms (CSS class from globals.css).
 */
export function Isotype({
  tone = "dark",
  className = "",
  draw,
  drawClass = "hero-leg-draw",
  maskId = "iso-mask",
  title,
}: {
  tone?: Tone;
  className?: string;
  draw?: boolean;
  drawClass?: string;
  maskId?: string;
  title?: string;
}) {
  const c = COLORS[tone];
  return (
    <svg
      viewBox="14 20 170 103"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {draw && (
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="140">
            <path d="M104 26 L178 124" stroke="#fff" strokeWidth="46" fill="none" pathLength={1} className={drawClass} />
          </mask>
        </defs>
      )}
      <g transform="translate(0,10)">
        <path fill={c.ink} d={LEG_BASE} />
        <path fill={c.leg} d={LEG_SIGNAL} mask={draw ? `url(#${maskId})` : undefined} />
      </g>
    </svg>
  );
}
