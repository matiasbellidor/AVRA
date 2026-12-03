import Journey3D from "./Journey3D";
import { WORLD_SECTIONS } from "@/content/world.config";
import Split from "../fx/Split";
import SheetBar from "../SheetBar";

// The journey. The five scenes are server-rendered as an ordered list (SEO, screen readers, no-JS,
// reduced motion, no WebGL). Where the 3D can run, components/home/Journey3D swaps the list for a
// scroll-driven camera through a modelled café; its copy layer is aria-hidden, so nothing is read
// twice. The list's images are skipped while the 3D is on (globals.css).
export default function World() {
  return (
    <section id="recorrido" className="world sheet on-dark relative" aria-labelledby="recorrido-title">
      <div className="wrap world__head">
        <SheetBar n="02" label="Recorrido" meta="Web → calle → local → resultados" />
        <Split id="recorrido-title" className="t-h2 mt-10 max-w-[18ch] lg:mt-14" delay={0.08}>
          Del clic al cliente. <span className="em">Así trabaja todo junto.</span>
        </Split>
        <p data-reveal style={{ "--d": "0.3s" } as React.CSSProperties} className="t-lead mt-6 max-w-[54ch] text-muted-dark">
          Bajá despacio: tu web y tus redes traen a la persona, Google la lleva a la puerta, y los números te dicen qué funcionó.
        </p>
      </div>
      <ol className="world__fallback wrap grid gap-16 py-24">
        {WORLD_SECTIONS.map((s, i) => (
          <li key={s.id} className="grid items-center gap-8 md:grid-cols-2">
            <div role="img" aria-label={s.alt} className="world__still">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.still} alt="" width={1600} height={1000} loading="lazy" decoding="async" className="w-full rounded-[20px]" />
            </div>
            <div>
              <p className="t-label text-muted-dark">
                <span className="font-mono">{String(i + 1).padStart(2, "0")} / 05</span> · {s.eyebrow}
              </p>
              <h3 className="t-h2 mt-4">{s.title}</h3>
              <p className="t-lead mt-4 text-muted-dark">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <Journey3D beats={WORLD_SECTIONS.map(({ label, eyebrow, title, body, tags }) => ({ label, eyebrow, title, body, tags }))} />
    </section>
  );
}
