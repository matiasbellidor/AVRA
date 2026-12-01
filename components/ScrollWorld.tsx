"use client";

import { useEffect, useRef } from "react";
import { WORLD_CONNECTORS, WORLD_CONNECTORS_MOBILE, WORLD_SEAMS, WORLD_SECTIONS } from "@/content/world.config";
import { lecturaOverlay } from "@/lib/vision-overlay";
import { track } from "@/lib/analytics";

type Connection = { saveData?: boolean; effectiveType?: string };

/** Mounts the (patched) scroll-world engine after hydration. */
export default function ScrollWorld() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let api: { destroy: () => void } | undefined;
    let cancelled = false;
    const host = ref.current;
    const section = host?.closest<HTMLElement>(".world");
    import("@/lib/scroll-world/scrub-engine.js").then(({ mountScrollWorld }) => {
      if (cancelled || !host) return;
      const conn = (navigator as Navigator & { connection?: Connection }).connection;
      const lowData = !!conn?.saveData || /(^|-)2g|3g/.test(conn?.effectiveType ?? "");
      const hasClips = WORLD_SECTIONS.some((s) => s.clip);
      const seen = new Set<number>();
      // Show the mount (and hide the fallback list) before measuring.
      if (section) section.dataset.ready = "true";
      api = mountScrollWorld(host, {
        sections: WORLD_SECTIONS.map((s) => ({
          ...s,
          overlay: s.id === "lectura" ? lecturaOverlay() : "",
        })),
        connectors: WORLD_CONNECTORS,
        connectorsMobile: WORLD_CONNECTORS_MOBILE,
        seams: WORLD_SEAMS,
        crossfade: hasClips ? 0.12 : 0.34,
        atmosphere: false,
        route: true,
        stillsOnly: lowData || !hasClips,
        onSceneChange: (i: number) => {
          if (seen.has(i)) return;
          seen.add(i);
          track(`scene_view_${i + 1}`);
        },
      });
    });
    return () => {
      cancelled = true;
      api?.destroy();
      if (section) delete section.dataset.ready;
    };
  }, []);

  return <div ref={ref} className="world__mount" />;
}
