/**
 * Section entrance (brand motion spec: 450–700 ms, opacity + 16 px), CSS only.
 * One IntersectionObserver for the whole page (RevealObserver) adds `.is-in`;
 * measured: per-element Motion observers cost ~0.5 s of main thread on a
 * throttled phone during hydration. Content stays visible without JS and if
 * the observer never starts (boot fallback in app/layout.tsx).
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "header";
}) {
  const Comp = as;
  return (
    <Comp data-reveal className={className} style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}>
      {children}
    </Comp>
  );
}
