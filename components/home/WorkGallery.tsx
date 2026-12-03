"use client";

import { useEffect, useRef, useState } from "react";

// Work you can actually look at (Matías, 2026-12-02): every card shows the real page in a browser
// frame (with a mouse, the page scrolls inside the frame), and opens a viewer: the whole page,
// scrollable, on desktop or phone; for the real project, its recorded scroll and a live link.
// Native <dialog>: focus moves in and back, Escape closes, the page behind is inert.
export type WorkItem = {
  /** stable id (not shown: the page's only numbering is its sheets) */
  n: string;
  name: string;
  /** what the page does, as one line */
  what: string;
  /** "Demo de estudio · Rubro" or "Proyecto real · Marca del fundador" */
  badge: string;
  tags: string[];
  /** "concept" (a studio demo, not a client) or "real" (a live site) */
  kind: "concept" | "real";
  thumb: string;
  desktop?: string;
  mobile?: string;
  video?: string;
  poster?: string;
  live?: string;
  host: string;
};

export default function WorkGallery({ items }: { items: WorkItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<WorkItem | null>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.dataset.modal = "open";
    }
    const onClose = () => {
      delete document.documentElement.dataset.modal;
      setOpen(null);
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [open]);

  const show = (item: WorkItem) => {
    // on a phone the phone version reads better first
    setDevice(matchMedia("(max-width: 700px)").matches ? "mobile" : "desktop");
    setOpen(item);
  };

  return (
    <>
      <ul className="work-grid">
        {items.map((it, i) => (
          <li key={it.n} data-reveal style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="work-card">
            <button type="button" className="work-card__shot tilt" data-tilt onClick={() => show(it)} aria-haspopup="dialog">
              <span className="work-card__bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{it.host}</span>
              </span>
              <span className="work-card__view">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.kind === "real" ? it.poster! : it.desktop!} alt="" width={1280} height={800} loading="lazy" decoding="async" className={it.kind === "real" ? "is-still" : undefined} />
              </span>
              <span className="work-card__open">
                {it.kind === "real" ? "Ver video" : "Ver proyecto"}
                <span className="sr-only-soft">: {it.name}</span>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <div className="work-card__meta">
              <p className="work-card__tags">
                <span className={it.kind === "real" ? "is-real" : "is-concept"}>{it.badge}</span>
                {it.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
              <h3 className="t-h3 mt-4">{it.name}</h3>
              <p className="work-card__what">{it.what}</p>
            </div>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="work-modal on-dark" aria-labelledby="work-modal-title" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {open && (
          <div className="work-modal__in">
            <div className="work-modal__head">
              <div>
                <p className="work-card__n t-data">{open.badge}</p>
                <h3 id="work-modal-title" className="t-h3 mt-1">
                  {open.name}
                </h3>
              </div>
              <div className="work-modal__tools">
                {open.kind === "concept" && (
                  <div className="seg" role="group" aria-label="Ver en">
                    <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>
                      Escritorio
                    </button>
                    <button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}>
                      Celular
                    </button>
                  </div>
                )}
                {open.live && (
                  <a href={open.live} target="_blank" rel="noopener noreferrer" className="work-modal__live">
                    Ver en vivo
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                )}
                <button type="button" className="work-modal__close" onClick={() => dialog.current?.close()} aria-label="Cerrar">
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
            <div className={`work-modal__frame is-${open.kind === "real" ? "desktop" : device}`}>
              <div className="work-card__bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{open.host}</span>
              </div>
              <div className="work-modal__scroll" tabIndex={0} aria-label={`Página de ${open.name}, se puede desplazar`}>
                {open.kind === "real" ? (
                  <video src={open.video} poster={open.poster} autoPlay muted loop playsInline controls preload="metadata" width={960} height={600} aria-label={`Recorrido grabado de ${open.name}`} />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img key={device} src={device === "desktop" ? open.desktop : open.mobile} alt={`Página completa de ${open.name} (demo de estudio)`} decoding="async" />
                )}
              </div>
            </div>
            <p className="work-modal__note">{open.what}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
