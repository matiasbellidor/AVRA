import Link from "next/link";
import Faq from "../Faq";
import Split from "../fx/Split";

// Objections right before the close (Matías's rule: FAQ after the prices, just before the final
// contact). Six questions from the commercial proposal; the full list lives on /planes. It is the
// second half of sheet 06 (who answers, then what people ask), so it carries no number of its own.
// Positions in content/faq.ts: timing, payment, ownership, editing, ad spend, measurement (the ones
// that do not talk about Vision, which is not part of the Home's pitch).
const PICK = [2, 4, 5, 6, 7, 8];

export default function HomeFaq() {
  return (
    <section className="home-faq on-light" aria-labelledby="faq-title">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Split id="faq-title" as="h2" className="faq-title" delay={0.08}>
            Lo que nos <span className="em">preguntan antes de empezar.</span>
          </Split>
          <p data-reveal style={{ "--d": "0.3s" } as React.CSSProperties} className="mt-6 text-muted">
            ¿Otra duda?{" "}
            <Link href="/planes#preguntas" className="link">
              Ver todas las preguntas
            </Link>
            .
          </p>
        </div>
        <div className="lg:col-span-8">
          <Faq pick={PICK} />
        </div>
      </div>
    </section>
  );
}
