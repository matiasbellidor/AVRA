import Link from "next/link";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import VisionOverlay from "../VisionOverlay";
import { ph } from "@/content/placeholders";

const STEPS = [
  { k: "Detectar", t: "La cámara ve siluetas. No caras ni nombres." },
  { k: "Agregar", t: "Sumamos conteos por franja horaria y por zona." },
  { k: "Interpretar", t: "Ves ocupación, filas y espera en un tablero." },
  { k: "Mejorar", t: "Ajustás turnos, personal y horarios con datos." },
];

export default function Vision() {
  return (
    <section id="vision" className="on-light section-pad" aria-labelledby="vision-title">
      <div className="wrap">
        <SectionHead
          tone="light"
          id="vision-title"
          eyebrow="Vision Intelligence · Opcional"
          title="Diseñamos lo digital."
          em="Medimos lo real."
          lead="Medimos cuánta gente entra, cuánto espera y qué zonas usa. Sin caras, sin nombres, sin guardar imágenes."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.k} delay={i * 0.06} className="relative bg-cream p-6 sm:p-7">
              <p className="font-mono text-[13px] text-mint-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-h3 mt-6 flex items-center gap-3">
                {s.k}
                {i < STEPS.length - 1 && (
                  <span aria-hidden="true" className="hidden text-mint-deep lg:inline">→</span>
                )}
              </h3>
              <p className="mt-3 text-muted">{s.t}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <VisionOverlay />
          </Reveal>
          <Reveal className="flex flex-col rounded-[20px] bg-surface-light p-7 sm:p-8 lg:col-span-4" delay={0.1}>
            <p className="t-label text-muted">Privacidad por diseño</p>
            <ul className="mt-6 space-y-5">
              <li>
                <p className="font-bold">Sin reconocimiento facial.</p>
                <p className="mt-1 text-muted">El sistema cuenta y agrega. No sabe quién es nadie.</p>
              </li>
              <li>
                <p className="font-bold">No guardamos imágenes de personas.</p>
                <p className="mt-1 text-muted">Procesamos y descartamos el video. Quedan métricas agregadas.</p>
              </li>
              <li>
                <p className="font-bold">Retención de datos.</p>
                <p className="mt-1 text-muted">
                  <span className="ph">{ph("POLITICA_RETENCION")}</span>
                </p>
              </li>
              <li>
                <p className="font-bold">Cartel visible en el local.</p>
                <p className="mt-1 text-muted">
                  Según el marco legal de cada caso: <span className="ph">{ph("MARCO_LEGAL_AAIP")}</span>
                </p>
              </li>
            </ul>
            <p className="mt-6 text-[15px] text-muted">Aplica a negocios con local físico.</p>
            <div className="mt-auto pt-6">
              <Link href="/servicios/vision-intelligence" className="cta-link" data-cta="Ver Vision Intelligence" data-where="home-vision">
                Ver Vision Intelligence
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
