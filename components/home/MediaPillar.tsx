"use client";

import { useRef, useSyncExternalStore } from "react";
import { LazyMotion, domAnimation, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { TIMING, type MediaPillarConfig, type VisualCopy } from "@/content/media-config";

// The two pillars with their own visual (03 Qué hacemos): clean rounded stages, soft light, shallow depth of
// field (the cards behind are blurred), the same palette, light and 4:5 frame for both. Motion is
// deliberate and scroll-linked, only from 768 px up and without "reduce motion": the headline reveals with
// the scroll, the body fades up, the stage drifts at ~0.1x and the cursor travels to the button. On phones
// the stage stacks above the text with no scroll-linked transforms; with reduced motion everything rests
// in its final position. Copy, numbers and timing: content/media-config.ts.
const subscribe = (cb: () => void) => {
  const q = matchMedia("(min-width: 768px)");
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
const useDesktop = () => useSyncExternalStore(subscribe, () => matchMedia("(min-width: 768px)").matches, () => false);

function Cursor() {
  return (
    <svg viewBox="0 0 24 28" aria-hidden="true" focusable="false">
      <path d="M3 2l17 10-7.5 2L9 21.5z" fill="#0b0f0d" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function Conversion({ c, p, on }: { c: Extract<VisualCopy, { kind: "conversion" }>; p: MotionValue<number>; on: boolean }) {
  const x = useTransform(p, [0.18, 0.55], [70, 0]);
  const y = useTransform(p, [0.18, 0.55], [60, 0]);
  return (
    <div className="mp-stage mp-stage--conversion" role="img" aria-label={c.alt}>
      <i className="mp-glow" />
      <span className="mp-back mp-back--a" />
      <span className="mp-back mp-back--b" />
      <div className="mp-front">
        <p className="mp-front__eyebrow t-data">{c.eyebrow}</p>
        <p className="mp-front__title">{c.title}</p>
        <div className="mp-front__slots">
          {c.slots.map((s, i) => (
            <span key={s} className={i === 1 ? "is-on" : undefined}>
              {s}
            </span>
          ))}
        </div>
        <p className="mp-front__cta">{c.cta}</p>
        <p className="mp-front__note">{c.note}</p>
        <m.span className="mp-cursor" style={on ? { x, y } : undefined}>
          <Cursor />
        </m.span>
      </div>
    </div>
  );
}

function Content({ c }: { c: Extract<VisualCopy, { kind: "content" }> }) {
  return (
    <div className="mp-stage mp-stage--content" role="img" aria-label={c.alt}>
      <i className="mp-glow" />
      <span className="mp-reel mp-reel--l" />
      <span className="mp-reel mp-reel--r" />
      <span className="mp-reel mp-reel--c">
        <i className="mp-play" />
        <b />
        <b />
      </span>
      <div className="mp-metric mp-metric--a">
        <p className="t-data">{c.reach.k}</p>
        <strong>{c.reach.v}</strong>
        <svg viewBox="0 0 80 24" aria-hidden="true" focusable="false">
          <path d="M2 20C14 18 20 14 32 12S52 8 78 3" fill="none" stroke="#007a3d" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="mp-metric mp-metric--b">
        <p className="t-data">{c.retention.k}</p>
        <strong>{c.retention.v}</strong>
        <span className="mp-bar">
          <i />
        </span>
      </div>
      <span className="mp-tag t-data">{c.tag}</span>
    </div>
  );
}

export default function MediaPillar({ cfg }: { cfg: MediaPillarConfig }) {
  const desktop = useDesktop();
  const reduce = useReducedMotion();
  const motionOn = desktop && !reduce;
  const row = useRef<HTMLLIElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "end start"] });
  const { scrollYProgress: head } = useScroll({ target: text, offset: ["start 92%", "start 62%"] });
  const drift = useTransform(scrollYProgress, [0, 1], [80 * TIMING.parallax * 5, -80 * TIMING.parallax * 5]);
  const titleO = useTransform(head, [0, 1], [0, 1]);
  const titleY = useTransform(head, [0, 1], [28, 0]);

  return (
    <LazyMotion features={domAnimation}>
    <li ref={row} id={`servicio-${cfg.id}`} className="svc svc--media">
      <m.div className="mp__media" style={motionOn ? { y: drift } : undefined}>
        {cfg.media.kind === "conversion" ? <Conversion c={cfg.media} p={scrollYProgress} on={motionOn} /> : <Content c={cfg.media} />}
      </m.div>
      <div ref={text} className="svc__text">
        <m.h3 className="svc__title" style={motionOn ? { opacity: titleO, y: titleY } : undefined}>
          {cfg.title}
        </m.h3>
        {motionOn ? (
          <m.p className="svc__body" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: TIMING.fade, delay: TIMING.stagger, ease: [0.22, 1, 0.36, 1] }}>
            {cfg.body}
          </m.p>
        ) : (
          <p className="svc__body">{cfg.body}</p>
        )}
      </div>
    </li>
    </LazyMotion>
  );
}
