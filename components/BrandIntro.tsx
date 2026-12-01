import { Isotype } from "./brand/Logo";

/**
 * Brand intro (Matías's rule: logo with motion at the start of every site;
 * reference: Gestelt's percentage loader). CSS only, 1.15 s, once per session:
 * an inline script in <head> adds `intro-seen` to <html> before the first paint
 * on later visits, and reduced motion hides it. It never blocks interaction
 * (pointer-events: none) and the page renders underneath from the first frame.
 * No audio, no "enter" screen.
 */
export default function BrandIntro() {
  return (
    <div className="intro" aria-hidden="true">
      <div>
        <div className="intro__base" style={{ display: "flex", justifyContent: "center" }}>
          <Isotype tone="dark" className="intro__mark" draw drawClass="intro__draw" maskId="intro-mask" />
        </div>
        <div className="intro__pct" />
        <div className="intro__bar">
          <i />
        </div>
      </div>
    </div>
  );
}
