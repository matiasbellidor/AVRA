import ScrollWorld from "../ScrollWorld";
import { WORLD_SECTIONS } from "@/content/world.config";

// The journey. The five scenes are server-rendered as an ordered list (SEO,
// screen readers, no-JS). With JS the scroll-world engine mounts and the list
// becomes visually hidden; its copy layer is aria-hidden, so nothing is read twice.
// The list's images only load without JS (`html.js` hides them before the first
// paint, see globals.css); the description stays on the role="img" wrapper.
export default function World() {
  return (
    <section id="recorrido" className="world on-dark relative" aria-labelledby="recorrido-title">
      <h2 id="recorrido-title" className="sr-only-soft">
        Del clic al cliente, en cinco escenas
      </h2>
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
      <ScrollWorld />
    </section>
  );
}
