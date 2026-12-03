// A neighbourhood shop, flat vector, drawn once and used twice: the hero (full colour, people at the
// tables) and the growth story (quiet at first, then it fills). The state is not in the drawing but in
// the CSS of whatever wraps it: a `data-act` from 1 to 4 on any ancestor (app/home.css, .sg-*).
// Flat fills only, no gradients with ids, so two copies on one page never share an id.
const SEATS = [52, 78, 104, 224, 262];

export default function Storefront({ className = "" }: { className?: string }) {
  return (
    <svg className={`sg-front ${className}`} viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <ellipse className="sg-floor" cx="160" cy="196" rx="150" ry="5" />
      <rect className="sg-bld" x="14" y="30" width="292" height="164" rx="12" />
      <rect className="sg-sign" x="96" y="40" width="128" height="30" rx="9" />
      <circle className="sg-sign-dot" cx="117" cy="55" r="5" />
      <text className="sg-sign-txt" x="129" y="60.5">
        Tu local
      </text>
      <g className="sg-awning">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} className={i % 2 ? "sg-aw-b" : "sg-aw-a"} d={`M${14 + i * 36.5} 78h36.5v17a18.25 11 0 0 1-36.5 0z`} />
        ))}
      </g>
      <rect className="sg-win" x="30" y="118" width="96" height="68" rx="7" />
      <rect className="sg-win" x="194" y="118" width="96" height="68" rx="7" />
      <rect className="sg-door" x="138" y="112" width="44" height="82" rx="7" />
      <rect className="sg-door-glass" x="146" y="122" width="28" height="44" rx="4" />
      <circle className="sg-door-knob" cx="174" cy="160" r="2.4" />
      <g className="sg-seats">
        {SEATS.map((x, i) => (
          <g key={x} className="sg-seat" style={{ "--i": i } as React.CSSProperties}>
            <rect className="sg-chair" x={x - 9} y="176" width="18" height="10" rx="3" />
            <g className="sg-person">
              <circle cx={x} cy="161" r="6" />
              <rect x={x - 7.5} y="168" width="15" height="14" rx="7" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
