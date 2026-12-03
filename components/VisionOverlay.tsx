// Simulated Vision Intelligence dashboard (master prompt §4.5). Every value is
// illustrative and the panel says so. Bars grow once when the panel enters the
// viewport (CSS, via the shared reveal observer); with reduced motion they are
// drawn in their final state.
const HOURS = ["10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];
const OCC = [18, 26, 58, 81, 72, 40, 30, 34, 52, 66, 88, 61]; // % occupancy (simulated)
const ZONES = [
  { label: "CAJA", v: 0.92 },
  { label: "MESAS", v: 0.58 },
  { label: "BARRA", v: 0.34 },
  { label: "ENTRADA", v: 0.71 },
];
const MINT = "#00E676";
const CREAM = "#F8F8F6";
const NBSP = String.fromCharCode(160);

export default function VisionOverlay({ className = "" }: { className?: string }) {
  const chartX = 40, chartY = 150, chartW = 470, chartH = 200, bw = chartW / HOURS.length;
  return (
    <figure data-reveal className={`vo overflow-hidden rounded-[22px] bg-ink text-cream shadow-[0_40px_80px_-40px_rgba(0,60,30,.55)] ${className}`}>
      <svg
        viewBox="0 0 760 460"
        role="img"
        aria-label="Tablero de ejemplo con datos simulados: ocupación por hora del día, ocupación actual 72 %, espera en caja 4 minutos e intensidad de uso por zona. No son datos de un cliente."
        className="block h-auto w-full"
      >
        <rect width="760" height="460" fill="#0B0F0D" />
        {/* header */}
        <text x="40" y="52" className="t-data" fontSize="13" letterSpacing="2" fill={CREAM} opacity=".7">TABLERO · LOCAL DE EJEMPLO</text>
        <g transform="translate(560 32)">
          <rect width="160" height="28" rx="6" fill={MINT} opacity=".12" />
          <rect x="12" y="10" width="8" height="8" fill={MINT} />
          <text x="28" y="19" className="t-data" fontSize="12" letterSpacing="1.5" fill={MINT}>DATOS SIMULADOS</text>
        </g>
        {/* KPIs */}
        <text x="40" y="108" className="t-data" fontSize="34" fill={CREAM}>72{NBSP}%</text>
        <text x="40" y="128" className="t-data" fontSize="11" letterSpacing="1.5" fill={CREAM} opacity=".6">OCUPACIÓN 14:32</text>
        <text x="220" y="108" className="t-data" fontSize="34" fill={CREAM}>4{NBSP}min</text>
        <text x="220" y="128" className="t-data" fontSize="11" letterSpacing="1.5" fill={CREAM} opacity=".6">ESPERA EN CAJA</text>
        <text x="400" y="108" className="t-data" fontSize="34" fill={MINT}>P-04</text>
        <text x="400" y="128" className="t-data" fontSize="11" letterSpacing="1.5" fill={CREAM} opacity=".6">ID FICTICIO, SIN ROSTRO</text>
        {/* occupancy by hour */}
        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line key={g} x1={chartX} x2={chartX + chartW} y1={chartY + chartH - g * chartH} y2={chartY + chartH - g * chartH} stroke={CREAM} strokeOpacity=".08" />
        ))}
        {OCC.map((v, i) => {
          const h = (v / 100) * chartH;
          const now = HOURS[i] === "14";
          return (
            <g key={HOURS[i]}>
              <rect
                className="vo-bar"
                style={{ transitionDelay: `${0.15 + i * 0.04}s` }}
                x={chartX + i * bw + 5}
                y={chartY + chartH - h}
                width={bw - 10}
                height={h}
                rx="3"
                fill={now ? MINT : CREAM}
                fillOpacity={now ? 1 : 0.22}
              />
              <text x={chartX + i * bw + bw / 2} y={chartY + chartH + 22} textAnchor="middle" className="t-data" fontSize="11" fill={CREAM} opacity=".55">
                {HOURS[i]}
              </text>
            </g>
          );
        })}
        <text x={chartX} y={chartY + chartH + 46} className="t-data" fontSize="11" letterSpacing="1.5" fill={CREAM} opacity=".6">OCUPACIÓN POR HORA (%)</text>
        {/* zones */}
        <text x="560" y="168" className="t-data" fontSize="11" letterSpacing="1.5" fill={CREAM} opacity=".6">USO POR ZONA</text>
        {ZONES.map((z, i) => (
          <g key={z.label} transform={`translate(560 ${186 + i * 44})`}>
            {Array.from({ length: 10 }).map((_, k) => (
              <circle key={k} cx={6 + k * 16} cy="18" r="5" fill={MINT} opacity={k < Math.round(z.v * 10) ? 0.25 + (k / 10) * 0.75 : 0.08} />
            ))}
            <text x="0" y="0" className="t-data" fontSize="11" fill={CREAM} opacity=".8">{z.label}</text>
          </g>
        ))}
      </svg>
      <figcaption className="border-t border-line-dark px-6 py-4 text-[14px] text-muted-dark">
        Simulación ilustrativa. No muestra datos de ningún cliente ni imágenes de personas.
      </figcaption>
    </figure>
  );
}
