import Split from "./fx/Split";
import SheetBar from "./SheetBar";

/**
 * Section opening: the numbered sheet bar (or a plain eyebrow outside the Home) + H2 + lead.
 * `em` is the second half of the title, set in the muted tone: the claim first, its qualifier after.
 * Motion (one system for every section): the rule draws, the words of the title rise out of a mask
 * one after another, then the lead fades up. Triggered once by RevealObserver, CSS only, and
 * already in place without JS or with reduced motion.
 */
export default function SectionHead({
  eyebrow,
  title,
  em,
  lead,
  id,
  n,
  meta,
  className = "",
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  em?: string;
  lead?: React.ReactNode;
  id?: string;
  /** Sheet number on the Home ("01"…): renders the index bar instead of the eyebrow. */
  n?: string;
  meta?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <header className={className}>
      {n ? (
        <SheetBar n={n} label={eyebrow} meta={meta} tone={tone} />
      ) : (
        <p data-reveal className={`t-label eyebrow-rule ${tone === "dark" ? "text-muted-dark" : "text-muted"}`}>
          {eyebrow}
        </p>
      )}
      <Split id={id} className={`t-h2 max-w-[18ch] ${n ? "mt-10 lg:mt-14" : "mt-5"}`} delay={0.08}>
        {title} {em && <span className="em">{em}</span>}
      </Split>
      {lead && (
        <p
          data-reveal
          style={{ "--d": "0.3s" } as React.CSSProperties}
          className={`t-lead mt-6 max-w-[56ch] ${tone === "dark" ? "text-muted-dark" : "text-muted"}`}
        >
          {lead}
        </p>
      )}
    </header>
  );
}
