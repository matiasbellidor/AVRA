import Link from "next/link";
import type { Service } from "@/content/services";

// Master prompt, Example 2: number, name, value line, 4 bullets, "Ver servicio →".
// 1 px border rgba(248,248,246,.12), 20 px radius; hover: Mint border + lift 4 px in 200 ms.
export default function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="lift group relative flex h-full flex-col rounded-[20px] border border-line-dark bg-ink p-7 hover:border-mint sm:p-8">
      <div className="flex h-7 items-center justify-between gap-4">
        <span className="font-mono text-[13px] text-mint">{s.n}</span>
        {s.optional && <span className="rounded-[6px] border border-line-dark px-2.5 py-1 text-[12px] font-medium text-muted-dark">Opcional</span>}
      </div>
      <h3 className="t-h3 mt-8">{s.name}</h3>
      <p className="mt-3 text-[19px] leading-snug text-cream/90">{s.value}</p>
      <ul className="mt-8 space-y-0 border-t border-line-dark">
        {s.bullets.map((b) => (
          <li key={b} className="flex items-center gap-3 border-b border-line-dark py-3 text-[15px] text-muted-dark">
            <span aria-hidden="true" className="h-0.5 w-3 bg-mint" />
            {b}
          </li>
        ))}
      </ul>
      {s.note && <p className="mt-5 text-[14px] text-muted-dark">{s.note}.</p>}
      {s.seal && (
        <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-[6px] bg-mint/10 px-3 py-1.5 font-mono text-[11px] tracking-[.12em] text-mint">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
          {s.seal}
        </p>
      )}
      <Link
        href={`/servicios/${s.slug}`}
        className="mt-auto inline-flex min-h-12 items-center gap-2 pt-8 font-bold text-cream after:absolute after:inset-0 after:rounded-[20px] after:content-['']"
        data-cta={`Ver servicio ${s.name}`}
        data-where="home-services"
      >
        Ver servicio
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        <span className="sr-only-soft">: {s.name}</span>
      </Link>
    </article>
  );
}
