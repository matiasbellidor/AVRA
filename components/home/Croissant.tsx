import { useId } from "react";

// The product on the mini landings: five lobes on a shallow arc, flat vector. Used inside the
// service images and on the phone of the growth story, so both show the same café.
export default function Croissant() {
  const id = `cr-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 120 68" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1bf72" />
          <stop offset="1" stopColor="#b16f2b" />
        </linearGradient>
      </defs>
      {[-1, 1, -0.5, 0.5, 0].map((k) => {
        const r = 1 - Math.abs(k) * 0.42;
        const cx = 60 + k * 18;
        const cy = 30 + k * k * 8;
        return (
          <ellipse key={k} cx={cx} cy={cy} rx={8 * r} ry={11 * r} transform={`rotate(${k * 31} ${cx} ${cy})`} fill={`url(#${id})`} stroke="rgba(90,48,16,0.5)" strokeWidth="0.9" />
        );
      })}
    </svg>
  );
}
