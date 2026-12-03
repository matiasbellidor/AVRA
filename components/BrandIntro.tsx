import { Isotype } from "./brand/Logo";

/**
 * Brand intro (Matías's rule: logo with motion at the start of every site; reference: Gestelt's
 * loader). CSS only, ~1.45 s, once per session: the isotype draws its Mint leg, the three things
 * AVRA does cycle letter-free under it (Web → Marketing → Datos) while the counter runs 0 → 100 %,
 * then six panels lift one after another and uncover the hero, whose entrance starts mid-lift.
 * An inline script in <head> adds `intro-seen` to <html> before the first paint on later visits,
 * and reduced motion hides it. It never blocks interaction (pointer-events: none) and the page
 * renders underneath from the first frame. No audio, no "enter" screen.
 */
const WORDS = ["Web", "Marketing", "Datos"];

export default function BrandIntro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__panels">
        {Array.from({ length: 6 }).map((_, i) => (
          <i key={i} style={{ "--k": i } as React.CSSProperties} />
        ))}
      </div>
      <div className="intro__center">
        <div className="intro__base">
          <Isotype tone="light" className="intro__mark" draw drawClass="intro__draw" maskId="intro-mask" />
        </div>
        <div className="intro__words">
          {WORDS.map((w, i) => (
            <span key={w} style={{ "--k": i } as React.CSSProperties}>
              {w}
            </span>
          ))}
        </div>
        <div className="intro__meter">
          <div className="intro__bar">
            <i />
          </div>
          <div className="intro__pct" />
        </div>
      </div>
    </div>
  );
}
