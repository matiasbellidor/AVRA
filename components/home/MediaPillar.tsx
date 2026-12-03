"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { TIMING, type DeviceMedia, type MediaPillarConfig, type VideoMedia } from "@/content/media-config";

// The two pillars with produced media (03 Qué hacemos): a browser frame that scrolls through a real
// landing page, and a looping video of a creator (a marked slot until the footage exists). Motion is
// deliberate and scroll-linked, and only on screens from 768 px up without "reduce motion": the headline
// reveals with the scroll, the body lines fade up one after another, the media drifts at ~0.1x. On
// phones the media stacks above the text with no scroll-linked transforms; with reduced motion the
// page rests on its final frame and the video on its poster. Config, timing and copy: content/media-config.ts.
const subscribe = (cb: () => void) => {
  const q = matchMedia("(min-width: 768px)");
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
const useDesktop = () => useSyncExternalStore(subscribe, () => matchMedia("(min-width: 768px)").matches, () => false);

function Device({ d, y }: { d: DeviceMedia; y: ReturnType<typeof useTransform<number, string>> | string }) {
  return (
    <div className="mp-device">
      <div className="mp-device__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{d.host}</span>
      </div>
      <div className="mp-device__screen">
        <m.img src={d.src} alt={d.alt} width={d.width} height={d.height} loading="lazy" decoding="async" className="mp-device__page" style={{ y }} />
      </div>
    </div>
  );
}

function Video({ v, play }: { v: VideoMedia; play: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !v.mp4) return;
    const io = new IntersectionObserver(([e]) => {
      setNear(e.isIntersecting);
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [v.mp4]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !v.mp4 || !play) return;
    if (near) void el.play().catch(() => {});
    else el.pause();
  }, [near, play, v.mp4]);
  return (
    <div className="mp-video">
      <video ref={ref} muted playsInline loop autoPlay={play && !!v.mp4} preload="none" poster={v.poster} aria-label={v.alt} className="mp-video__el">
        {v.mp4 && near && <source src={v.mp4} type="video/mp4" />}
      </video>
      {!v.mp4 && <span className="mp-video__slot t-data">Slot de video · {v.slot}</span>}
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
  const media = cfg.media;
  const parallax = useTransform(scrollYProgress, [0, 1], [80 * TIMING.parallax * 5, -80 * TIMING.parallax * 5]);
  const pageY = useTransform(scrollYProgress, [0.12, 0.78], ["0%", media.kind === "device" ? media.scrollTo : "0%"]);
  const titleO = useTransform(head, [0, 1], [0, 1]);
  const titleY = useTransform(head, [0, 1], [28, 0]);
  const bodyLines = [cfg.body];
  const finalY = media.kind === "device" ? media.scrollTo : "0%";

  return (
    <li ref={row} id={`servicio-${cfg.id}`} className="svc svc--media">
      <m.div className="mp__media" style={motionOn ? { y: parallax } : undefined}>
        {media.kind === "device" ? <Device d={media} y={motionOn ? pageY : reduce ? finalY : "0%"} /> : <Video v={media} play={motionOn} />}
      </m.div>
      <div ref={text} className="svc__text">
        <m.h3 className="svc__title" style={motionOn ? { opacity: titleO, y: titleY } : undefined}>
          {cfg.title}
        </m.h3>
        {bodyLines.map((line, i) =>
          motionOn ? (
            <m.p key={i} className="svc__body" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: TIMING.fade, delay: TIMING.stagger * (i + 1), ease: [0.22, 1, 0.36, 1] }}>
              {line}
            </m.p>
          ) : (
            <p key={i} className="svc__body">
              {line}
            </p>
          )
        )}
      </div>
    </li>
  );
}
