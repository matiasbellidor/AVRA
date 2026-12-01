import Reveal from "./Reveal";

/** Eyebrow with hairline + H2 (with optional italic emphasis) + lead. */
export default function SectionHead({
  eyebrow,
  title,
  em,
  lead,
  id,
  className = "",
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  em?: string;
  lead?: React.ReactNode;
  id?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Reveal as="header" className={className}>
      <p className={`t-label eyebrow-rule ${tone === "dark" ? "text-muted-dark" : "text-muted"}`}>{eyebrow}</p>
      <h2 id={id} className="t-h2 mt-5 max-w-[18ch]">
        {title} {em && <span className="em">{em}</span>}
      </h2>
      {lead && <p className={`t-lead mt-6 max-w-[56ch] ${tone === "dark" ? "text-muted-dark" : "text-muted"}`}>{lead}</p>}
    </Reveal>
  );
}
