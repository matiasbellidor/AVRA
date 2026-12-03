import { useId } from "react";

// A croissant that looks like one: seven puffed layers on a crescent, each lit from the upper left
// (golden crust, darker seams between layers, a soft gloss on top, a few flakes on the plate).
// The same drawing exists for canvas in lib/cafe-3d.ts (phone page of the 3D scene).
const LOBES: { x: number; y: number; rx: number; ry: number; r: number }[] = [
  { x: 24, y: 70, rx: 9, ry: 12, r: -62 },
  { x: 136, y: 70, rx: 9, ry: 12, r: 62 },
  { x: 38, y: 51, rx: 13, ry: 18, r: -45 },
  { x: 122, y: 51, rx: 13, ry: 18, r: 45 },
  { x: 55, y: 38, rx: 16, ry: 23, r: -24 },
  { x: 105, y: 38, rx: 16, ry: 23, r: 24 },
  { x: 80, y: 33, rx: 19, ry: 27, r: 0 },
];

export default function Croissant() {
  const id = `cr-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id} cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffe29a" />
          <stop offset="0.38" stopColor="#eeb257" />
          <stop offset="0.75" stopColor="#c27a2c" />
          <stop offset="1" stopColor="#8a4a16" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="88" rx="62" ry="6" fill="rgba(70,35,10,0.28)" />
      {LOBES.map((l, i) => (
        <g key={i} transform={`rotate(${l.r} ${l.x} ${l.y})`}>
          <ellipse cx={l.x} cy={l.y} rx={l.rx} ry={l.ry} fill={`url(#${id})`} stroke="rgba(110,55,14,0.65)" strokeWidth="1.1" />
          <ellipse cx={l.x - l.rx * 0.28} cy={l.y - l.ry * 0.42} rx={l.rx * 0.38} ry={l.ry * 0.2} fill="rgba(255,244,200,0.55)" />
          <path d={`M${l.x - l.rx * 0.7} ${l.y + l.ry * 0.1}q${l.rx * 0.7} ${l.ry * 0.35} ${l.rx * 1.4} 0`} fill="none" stroke="rgba(120,60,15,0.35)" strokeWidth="0.8" />
        </g>
      ))}
      {[[44, 84], [58, 87], [100, 86], [118, 83], [88, 90]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1 + (i % 2) * 0.5} fill="#e5ad5a" />
      ))}
    </svg>
  );
}
