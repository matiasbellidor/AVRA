import Link from "next/link";

/** Inner-page header on paper and mist with one Mint light: breadcrumb, eyebrow, H1 with emphasis, lead. */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  em,
  lead,
  children,
  visual,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: string;
  title: string;
  em?: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="page-hero on-light relative overflow-hidden pb-20 pt-[calc(var(--header-h)+72px)] lg:pb-28">
      <div className={`wrap ${visual ? "grid gap-12 lg:grid-cols-12 lg:items-end" : ""}`}>
        <div className={visual ? "lg:col-span-7" : undefined}>
        <nav aria-label="Ruta">
          <ol className="flex flex-wrap items-center gap-2 text-[14px] text-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Inicio
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="t-label eyebrow-rule mt-12 text-muted">{eyebrow}</p>}
        <h1 className="mt-5 max-w-[16ch] text-[clamp(44px,6.4vw,92px)] font-bold leading-[.98] tracking-[-0.035em]">
          {title} {em && <span className="em">{em}</span>}
        </h1>
        {lead && <div className="t-lead mt-8 max-w-[58ch] text-muted">{lead}</div>}
        {children}
        </div>
        {visual && <div className="lg:col-span-5">{visual}</div>}
      </div>
    </section>
  );
}
