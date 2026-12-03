import { WORLD_SECTIONS } from "@/content/world.config";
import { lecturaOverlayStatic } from "@/lib/vision-overlay";

/**
 * One journey scene as a static figure (service pages), framed on its focal
 * subject. Scene 4 carries the simulated detection layer, scaled together with
 * the still so frames stay on the people.
 */
export default function SceneFigure({ index, className = "" }: { index: number; className?: string }) {
  const s = WORLD_SECTIONS[index];
  const zoom = s.id === "lectura" ? 1.55 : 1.4;
  // The 16:10 still covers a 4:3 frame, so it is 1.2x wider than the box:
  // map the focal x to box coordinates, move it to the centre, then scale.
  const fx = 50 + (s.focus[0] - 50) * 1.2;
  const fy = s.focus[1];
  const transform = `scale(${zoom}) translate(${(50 - fx).toFixed(1)}%, ${(50 - fy).toFixed(1)}%)`;
  return (
    <figure className={`relative overflow-hidden rounded-[28px] bg-ink shadow-[0_50px_90px_-50px_rgba(0,60,30,.6)] ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0" style={{ transform }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.still} alt={s.alt} width={2000} height={1250} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          {s.id === "lectura" && <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: lecturaOverlayStatic() }} />}
        </div>
      </div>
      {s.id === "lectura" && (
        <figcaption className="border-t border-line-dark px-5 py-3 text-[13px] text-muted-dark">Simulación ilustrativa: IDs ficticios, sin caras ni nombres.</figcaption>
      )}
    </figure>
  );
}
