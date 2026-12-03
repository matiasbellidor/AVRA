import { Fragment, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

/**
 * Headline whose words rise out of a mask when it enters the screen (one IntersectionObserver
 * for the page: RevealObserver adds `.is-in`). Server-rendered: no JavaScript of its own.
 * Nested elements (the italic `.em`) keep their tag and class; only their words are wrapped.
 * Splits on ordinary spaces only, so a no-break space keeps "a mano." as one word.
 * Without JS, with reduced motion or if the observer never starts, the text is simply there.
 */
type Tag = "h1" | "h2" | "h3" | "p" | "span";

function splitNode(node: ReactNode, n: { i: number }): ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
      .split(/([ \t\n]+)/)
      .map((part, k) =>
        part === "" || /^[ \t\n]+$/.test(part) ? (
          part
        ) : (
          <span key={k} className="w">
            <span style={{ "--i": n.i++ } as CSSProperties}>{part}</span>
          </span>
        )
      );
  }
  if (Array.isArray(node)) return node.map((child, k) => <Fragment key={k}>{splitNode(child, n)}</Fragment>);
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    return cloneElement(el, undefined, splitNode(el.props.children, n));
  }
  return node;
}

export default function Split({
  as = "h2",
  id,
  className = "",
  delay,
  children,
}: {
  as?: Tag;
  id?: string;
  className?: string;
  /** seconds before the first word moves */
  delay?: number;
  children: ReactNode;
}) {
  const Tag = as;
  return (
    <Tag
      id={id}
      data-reveal
      className={`split ${className}`}
      style={delay ? ({ "--d0": `${delay}s` } as CSSProperties) : undefined}
    >
      {splitNode(children, { i: 0 })}
    </Tag>
  );
}
