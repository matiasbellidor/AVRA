/**
 * Section index bar: the identity motif of the Home (2026-12-02 redesign, corporate brutalism).
 * Every section opens like a numbered sheet of a spec document: a hard 2 px rule across the
 * column, the sheet number in Plex Mono (it is an index, so it uses the data face), the section
 * name and, on the right, what the sheet covers. The rule draws once when it enters (RevealObserver).
 */
export default function SheetBar({
  n,
  label,
  meta,
  tone = "dark",
  className = "",
}: {
  n: string;
  label: string;
  meta?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p data-reveal className={`sheetbar ${tone === "light" ? "sheetbar--light" : ""} ${className}`}>
      <span className="sheetbar__n t-data">{n}</span>
      <span className="sheetbar__label">{label}</span>
      {meta && <span className="sheetbar__meta">{meta}</span>}
    </p>
  );
}
