/* ============================================================================
   scroll-world: portable scroll-scrubbed camera-flight engine
   Upstream: https://github.com/oso95/scroll-world (skills/scroll-world/references/
   scrub-engine.js, commit 71cc36d). MIT License, Copyright (c) oso95. See LICENSE.

   AVRA PATCHES (marked "AVRA:" below). The upstream engine assumes the world IS
   the page: it measures scroll from the document top and pins its layers with
   position:fixed. On AVRA's Home the world sits between the Hero and the rest of
   the sections, so:
     1. Layers live in a position:sticky "pin" inside the container instead of
        position:fixed; scroll is measured from the container's own top.
     2. destroy() removes listeners, the rAF loop, blob URLs and the DOM (React
        StrictMode mounts effects twice in development).
     3. The rAF loop only runs while the world is near the viewport.
     4. No global html/body CSS; no topbar, nav, scrollbar, hint or particles
        unless asked for.
     5. jumpTo() uses behavior "instant" under reduced motion ("auto" inherits the
        page's scroll-behavior:smooth and animates anyway).
     6. Stills mode (no clips yet, reduced motion or Save-Data) dives toward a
        per-section focal point (`focus`, `zoom`) instead of a centred scale.
     7. Optional per-section `overlay` (inline SVG markup) that moves with the
        still: used for the simulated detection frames of the "Lectura" scene.
     8. `onSceneChange(index)` callback (analytics: scene_view_N).
     9. The engine copy is aria-hidden: the page server-renders the same copy as
        semantic HTML, so screen readers get it once.
    10. Stage A, zero-cost 2.5D (stills mode with no connector clips): each scene
        is a transparent `base` layer plus an optional `float` layer that scales
        faster (`depth`), and the seams between scenes are zoom-throughs built
        from transform + opacity only (config.seams): "dive" flies into a point
        and the next island grows out of it, "rise" flattens an isometric floor
        into a top-down plan, "fold" folds the plan back onto a roof. Every value
        is a pure function of the scroll position, so scrolling up replays the
        same frames backwards. Points are given in scene units and mapped through
        object-fit: cover for the current viewport (`view` / `viewMobile`).
   ========================================================================== */

export function mountScrollWorld(container, config) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const smallMQ = window.matchMedia("(max-width: 860px)");
  const isMobile = () => coarse || smallMQ.matches;
  // AVRA: stills-only when asked (Save-Data, no clips yet) or under reduced motion.
  const stillsOnly = reduce || !!config.stillsOnly;
  const SECTIONS = config.sections || [];
  const CONNECTORS = config.connectors || [];
  const CONNECTORS_M = config.connectorsMobile || [];
  const DIVE_W = config.diveScroll || 1.3;
  const CONN_W = config.connScroll || 0.9;
  const CROSSFADE = config.crossfade != null ? config.crossfade : 0.12;
  const N = SECTIONS.length;
  if (!N) return { destroy() {}, jumpTo() {} };

  injectCSS();
  container.classList.add("sw-root");
  // AVRA: posters/overlays are chosen once at mount; CSS keys the overlay variant on this.
  container.classList.toggle("sw-mobile", isMobile());

  const SEGMENTS = [];
  SECTIONS.forEach((s, i) => {
    const dive = {
      kind: "dive", si: i, clip: s.clip, clipM: s.clipMobile, still: s.still, stillM: s.stillMobile,
      accent: s.accent, w: s.scroll || DIVE_W, linger: s.linger || 0,
      focus: (isMobile() && s.focusMobile) || s.focus || [50, 50],
      zoom: s.zoom != null ? s.zoom : 0.14, overlay: s.overlay || "",
      // AVRA (patch 10): 2.5D layers and scene-unit geometry.
      base: s.base, baseM: s.baseMobile, float: s.float, floatM: s.floatMobile, depth: s.depth || 1.35,
      view: s.view, viewM: s.viewMobile, focusPt: s.focusPt,
    };
    SEGMENTS.push(dive);
    s._seg = dive;
    if (i < N - 1 && CONNECTORS[i]) {
      SEGMENTS.push({
        kind: "conn", si: i, clip: CONNECTORS[i], clipM: CONNECTORS_M[i],
        still: SECTIONS[i + 1].still, stillM: SECTIONS[i + 1].stillMobile,
        accent: SECTIONS[i + 1].accent, w: CONN_W, focus: [50, 50], zoom: 0.06, overlay: "",
      });
    }
  });
  const NSEG = SEGMENTS.length;
  // AVRA (patch 10): layered zoom-through only when no connector clip sits between scenes.
  const SEAMS = config.seams || [];
  const LAYERED = NSEG === N && SEAMS.length === N - 1 && SECTIONS.every((s) => s.view && s.focusPt) &&
    (stillsOnly || !SECTIONS.some((s) => s.clip));

  // ---- DOM (AVRA: everything inside a sticky pin) ----
  const pin = el("div", "sw-pin");
  const sky = el("div", "sw-sky");
  if (config.atmosphere !== false) {
    sky.appendChild(el("div", "sw-sky__grad"));
    sky.appendChild(el("div", "sw-sky__glow"));
  }
  const stage = el("div", "sw-stage");
  const copylayer = el("div", "sw-copylayer");
  copylayer.setAttribute("aria-hidden", "true");
  const route = el("div", "sw-route");
  const track = el("div", "sw-track");
  [sky, stage, copylayer].forEach((n) => pin.appendChild(n));
  if (config.route !== false) pin.appendChild(route);
  container.appendChild(pin);
  container.appendChild(track);

  SEGMENTS.forEach((s) => {
    const scene = el("div", "sw-scene");
    scene.style.setProperty("--sw-accent", s.accent || "");
    const media = el("div", "sw-scene__media");
    media.style.transformOrigin = `${s.focus[0]}% ${s.focus[1]}%`;
    const img = el("img", "sw-scene__still");
    img.alt = "";
    img.decoding = "async";
    img.loading = s === SEGMENTS[0] ? "eager" : "lazy";
    const mob = isMobile();
    const poster = LAYERED && s.base ? (mob && s.baseM ? s.baseM : s.base) : mob && s.stillM ? s.stillM : s.still;
    if (poster) img.src = poster;
    media.appendChild(img);
    let floatImg = null;
    if (LAYERED && s.float) {
      floatImg = el("img", "sw-scene__float");
      floatImg.alt = "";
      floatImg.decoding = "async";
      floatImg.loading = img.loading;
      floatImg.src = mob && s.floatM ? s.floatM : s.float;
      media.appendChild(floatImg);
    }
    let ov = null;
    if (s.overlay) {
      ov = el("div", "sw-scene__overlay");
      ov.innerHTML = s.overlay;
      media.appendChild(ov);
    }
    scene.appendChild(media);
    stage.appendChild(scene);
    s.el = scene; s.media = media; s.img = img; s.floatEl = floatImg; s.ov = ov; s.video = null; s.hasClip = false;
    if (LAYERED) { media.style.transformOrigin = "0 0"; scene.style.zIndex = String(100 + s.si); }
    s.loading = false; s.ready = false; s.cur = 0; s.target = 0; s.visible = false;
  });

  const copies = [], dots = [];
  SECTIONS.forEach((s, i) => {
    const c = el("article", "sw-copy");
    c.style.setProperty("--sw-accent", s.accent || "");
    c.innerHTML =
      `<span class="sw-copy__num">${pad(i + 1)} / ${pad(N)}</span>` +
      (s.eyebrow ? `<span class="sw-copy__eyebrow">${esc(s.eyebrow)}</span>` : "") +
      (s.title ? `<p class="sw-copy__title">${esc(s.title)}</p>` : "") +
      (s.body ? `<p class="sw-copy__body">${esc(s.body)}</p>` : "") +
      (s.tags && s.tags.length ? `<ul class="sw-copy__tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "");
    copylayer.appendChild(c);
    copies.push(c);

    const dot = el("button", "sw-route__dot");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir a la escena ${i + 1}: ${s.label || ""}`);
    dot.innerHTML = `<span class="sw-route__label" aria-hidden="true">${esc(s.label || "")}</span><i aria-hidden="true"></i>`;
    dot.addEventListener("click", () => jumpTo(i));
    route.appendChild(dot);
    dots.push(dot);
  });

  // ---- math ----
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const lingerEase = (x, L) => { L = clamp(L); const c = x - 0.5; return (1 - L) * x + L * (4 * c * c * c + 0.5); };

  // ---- AVRA (patch 10): affine maps as CSS matrix(a, b, c, d, e, f), origin 0 0 ----
  const ID = [1, 0, 0, 1, 0, 0];
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpPt = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  // m ∘ n: apply n first, then m.
  const mul = (m, n) => [
    m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
  ];
  const ap = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
  const scaleAbout = (o, s) => [s, 0, 0, s, o[0] - s * o[0], o[1] - s * o[1]];
  // p' = to + L (p - from), L = [l11, l12, l21, l22]
  const linMap = (L, from, to) => [L[0], L[2], L[1], L[3], to[0] - (L[0] * from[0] + L[1] * from[1]), to[1] - (L[2] * from[0] + L[3] * from[1])];
  // Isometric projection of a plan, eased: S(sx, sy) · R(θ) · diag(kx, ky) · m.
  // e = 0 is the isometric floor used by scripts/scenes.mjs (x → (.866, .5), y → (-.866, .5)), e = 1 the flat plan.
  function isoLin(e, k, m) {
    const th = ((1 - e) * Math.PI) / 4, co = Math.cos(th), si = Math.sin(th);
    const sx = lerp(1.2247449, 1, e), sy = lerp(0.7071068, 1, e);
    const kx = lerp(k[0], 1, e) * m, ky = lerp(k[1], 1, e) * m;
    return [sx * co * kx, -sx * si * ky, sy * si * kx, sy * co * ky];
  }
  const uniformScale = (m) => Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
  const css = (m) => `matrix(${m[0].toFixed(4)},${m[1].toFixed(4)},${m[2].toFixed(4)},${m[3].toFixed(4)},${m[4].toFixed(2)},${m[5].toFixed(2)})`;
  // Scene units -> px of the pin box, through object-fit: cover / object-position: center.
  function coverMap(view, W, H) {
    const [vx, vy, vw, vh2] = view;
    const s = W / H > vw / vh2 ? W / vw : H / vh2;
    const ox = (W - vw * s) / 2, oy = (H - vh2 * s) / 2;
    return (p) => [ox + (p[0] - vx) * s, oy + (p[1] - vy) * s];
  }
  const SEAM = config.seamScroll || 0.42; // half-width of each seam, in viewport heights
  const EXIT = 3.6, ENTER = 0.28, RISE = 1.25, PULL = 1.9;
  const GEO = { seams: [] };

  let vh = window.innerHeight, totalW = 0, activeIndex = -1, ticking = false;
  let laidOutW = window.innerWidth;
  let destroyed = false, rafId = 0, running = false, inView = false;
  const blobUrls = [];

  // AVRA: scroll position relative to the container's top edge.
  const localY = () => -container.getBoundingClientRect().top;

  function layout() {
    vh = window.innerHeight;
    laidOutW = window.innerWidth;
    pin.style.height = vh + "px";
    let off = 0;
    SEGMENTS.forEach((s) => { s.start = off * vh; off += s.w; s.end = off * vh; });
    totalW = off;
    track.style.height = totalW * vh + "px";
    if (LAYERED) {
      const W = pin.clientWidth || window.innerWidth, mob = isMobile();
      SEGMENTS.forEach((s) => {
        s.map = coverMap(mob && s.viewM ? s.viewM : s.view, W, vh);
        s.F = s.map(s.focusPt);
        if (s.floatEl) s.floatEl.style.transformOrigin = `${s.F[0].toFixed(1)}px ${s.F[1].toFixed(1)}px`;
      });
      GEO.seams = SEAMS.map((m, j) => {
        const A = SEGMENTS[j], B = SEGMENTS[j + 1];
        // dive and rise points live in the outgoing scene, fold points in the incoming one.
        if (m.kind === "fold") return { kind: m.kind, k: m.k, P: B.map(m.at), C: A.map(m.center) };
        return { kind: m.kind, k: m.k, P: A.map(m.at), C: m.center ? B.map(m.center) : null };
      });
    }
    read();
  }

  // AVRA (patch 10): one frame of the layered journey at scroll position y.
  function readLayered(y) {
    const T = SEAM * vh;
    const hold = SEGMENTS.map((s) => {
      const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
      const k = reduce ? 1 : 1.02 + (s.linger ? lingerEase(local, s.linger) : local) * s.zoom;
      return { k, m: scaleAbout(s.F, k) };
    });
    const out = SEGMENTS.map(() => ({ pre: ID, post: ID, op: 1, ov: 1, z: 0 }));
    for (let j = 0; j < GEO.seams.length; j++) {
      const g = GEO.seams[j], A = out[j], B = out[j + 1], hA = hold[j], hB = hold[j + 1];
      const u = clamp((y - (SEGMENTS[j].end - T)) / (2 * T));
      if (g.kind === "dive") {
        A.op *= 1 - smooth((u - 0.3) / 0.5);
        B.op *= smooth((u - 0.12) / 0.5);
        if (!reduce) {
          const o = ap(hA.m, g.P); // the portal as the outgoing scene renders it now
          A.post = scaleAbout(o, Math.exp(u * Math.log(EXIT)));
          B.pre = scaleAbout(o, Math.exp((1 - u) * Math.log(ENTER)));
        }
      } else if (g.kind === "rise") {
        A.op *= 1 - smooth((u - 0.35) / 0.45);
        B.op *= smooth((u - 0.05) / 0.5);
        B.ov *= smooth((u - 0.7) / 0.28);
        if (!reduce) {
          const gOut = Math.exp(u * Math.log(RISE));
          A.post = scaleAbout(ap(hA.m, g.P), gOut);
          const room = ap(mul(A.post, hA.m), g.P); // floor centre as rendered now
          const e = easeInOut(u), from = ap(hB.m, g.C);
          B.pre = linMap(isoLin(e, g.k, lerp((hA.k * gOut) / hB.k, 1, e)), from, lerpPt(room, from, e));
        }
      } else if (g.kind === "fold") {
        A.op *= 1 - smooth((u - 0.62) / 0.33);
        A.ov *= 1 - smooth(u / 0.25);
        B.op *= smooth((u - 0.08) / 0.5);
        if (u > 0 && u < 1) A.z = 50; // the folding plan stays on top until it lands on the roof
        if (!reduce) {
          const gIn = Math.exp((1 - u) * Math.log(PULL));
          const roof = ap(hB.m, g.P);
          B.pre = scaleAbout(roof, gIn);
          const e = easeInOut(u), from = ap(hA.m, g.C);
          A.post = linMap(isoLin(1 - e, g.k, lerp(1, (hB.k * gIn) / hA.k, e)), from, lerpPt(from, roof, e));
        }
      }
    }
    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i], o = out[i];
      const op = clamp(o.op);
      s.el.style.opacity = op.toFixed(3);
      s.visible = op > 0.002;
      s.el.style.visibility = s.visible ? "visible" : "hidden";
      s.el.style.zIndex = String(100 + i + o.z);
      if (!s.visible) continue;
      const m = mul(o.post, mul(o.pre, hold[i].m));
      s.media.style.transform = reduce ? "none" : css(m);
      if (s.floatEl) s.floatEl.style.transform = reduce ? "none" : `scale(${Math.pow(uniformScale(m), s.depth - 1).toFixed(4)})`;
      // Reduced motion: the overlay simply follows its scene (crossfade only).
      if (s.ov) s.ov.style.opacity = reduce ? "1" : clamp(o.ov).toFixed(3);
    }
  }

  function jumpTo(i) {
    const seg = SECTIONS[i]._seg;
    const top = container.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + seg.start + (seg.end - seg.start) * 0.5, behavior: reduce ? "instant" : "smooth" });
  }

  function loadClip(s) {
    if (stillsOnly || s.loading || !s.clip) return;
    s.loading = true;
    const url = isMobile() && s.clipM ? s.clipM : s.clip;
    fetch(url)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error("404"))))
      .then((blob) => {
        if (destroyed) return;
        const v = document.createElement("video");
        v.className = "sw-scene__video";
        v.muted = true; v.playsInline = true; v.preload = "auto";
        v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
        const u = URL.createObjectURL(blob);
        blobUrls.push(u);
        v.src = u;
        v.addEventListener("loadedmetadata", () => { s.ready = true; read(); });
        v.addEventListener("seeked", () => { s.el.classList.add("has-clip"); }, { once: true });
        v.addEventListener("loadeddata", () => { try { v.pause(); } catch (e) {} if (userReady) primeVideo(v); });
        s.media.appendChild(v); s.video = v; s.hasClip = true;
      })
      .catch(() => { s.loading = false; });
  }

  function read() {
    ticking = false;
    if (destroyed) return;
    const y = localY();
    const fade = CROSSFADE * vh;
    let ci = 0;
    for (let i = 0; i < NSEG; i++) if (y >= SEGMENTS[i].start) ci = i;

    if (LAYERED) readLayered(y);
    else for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (y > s.start - 1.6 * vh && y < s.end + 1.6 * vh) loadClip(s);
      const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
      s.target = s.linger ? lingerEase(local, s.linger) : local;
      let outside = 0;
      if (y < s.start) outside = s.start - y; else if (y > s.end) outside = y - s.end;
      // AVRA: the first scene stays fully visible while the pin slides in.
      const op = i === 0 && y < s.start ? 1 : i === NSEG - 1 && y > s.end ? 1 : smooth(1 - outside / fade);
      s.el.style.opacity = op;
      s.visible = op > 0.001;
      s.el.style.zIndex = i === ci ? "120" : String(100 + Math.round(op * 10));
      if (!s.hasClip || !s.ready) {
        const sc = reduce ? 1 : 1.02 + (s.linger ? lingerEase(local, s.linger) : local) * s.zoom;
        s.media.style.transform = `scale(${sc.toFixed(4)})`;
      }
    }

    for (let i = 0; i < N; i++) {
      const seg = SECTIONS[i]._seg;
      const pr = clamp((y - seg.start) / (seg.end - seg.start), 0, 1);
      const before = y < seg.start, after = y > seg.end;
      let cop;
      if (i === 0) cop = after ? 0 : smooth(1 - Math.max(0, pr - 0.35) / 0.45);
      else if (i === N - 1) cop = before ? 0 : smooth(pr / 0.4);
      else cop = before || after ? 0 : smooth(1 - Math.abs(pr - 0.5) / 0.5);
      const c = copies[i];
      c.style.opacity = cop;
      c.style.visibility = cop < 0.01 ? "hidden" : "visible";
      c.style.transform = reduce ? "none" : `translateY(${((0.5 - pr) * 4).toFixed(2)}vh)`;
    }

    const cur = SEGMENTS[ci];
    const near = clamp(
      cur.kind === "dive" ? cur.si : (y - cur.start) / (cur.end - cur.start) > 0.5 ? cur.si + 1 : cur.si,
      0, N - 1
    );
    if (near !== activeIndex) {
      activeIndex = near;
      dots.forEach((d, k) => {
        d.classList.toggle("is-active", k === near);
        if (k === near) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current");
      });
      container.style.setProperty("--sw-accent", SECTIONS[near].accent || "");
      if (typeof config.onSceneChange === "function" && y >= 0 && y <= totalW * vh) config.onSceneChange(near);
    }
    if (typeof config.onProgress === "function") config.onProgress(clamp(y / (totalW * vh)));
  }

  function raf() {
    if (destroyed || !running) return;
    const eps = isMobile() ? 0.02 : 0.008;
    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (!s.hasClip || !s.ready || !s.video) continue;
      if (s.video.seeking) continue;
      if (!s.visible && Math.abs(s.cur - s.target) < 0.002) continue;
      s.cur += (s.target - s.cur) * (reduce ? 1 : 0.18);
      const dur = s.video.duration || 1;
      const t = clamp(s.cur, 0, 0.999) * dur;
      if (Math.abs(s.video.currentTime - t) > eps) { try { s.video.currentTime = t; } catch (e) {} }
    }
    rafId = requestAnimationFrame(raf);
  }
  // AVRA: only spin the loop while the world is near the viewport.
  function setRunning(on) {
    if (on === running) return;
    running = on;
    if (on) rafId = requestAnimationFrame(raf); else cancelAnimationFrame(rafId);
  }
  const io = new IntersectionObserver(
    (entries) => { inView = entries[0].isIntersecting; setRunning(inView && !stillsOnly); if (inView) read(); },
    { rootMargin: "100% 0px 100% 0px" }
  );
  io.observe(container);

  let userReady = false;
  function primeVideo(v) {
    if (!isMobile() || !v) return;
    try { const p = v.play(); if (p && p.then) p.then(() => { try { v.pause(); } catch (e) {} }).catch(() => {}); } catch (e) {}
  }
  function onFirstGesture() {
    if (userReady) return;
    userReady = true;
    SEGMENTS.forEach((s) => primeVideo(s.video));
  }
  const onScroll = () => { if (!ticking && inView) { ticking = true; requestAnimationFrame(read); } };
  function onResize() {
    if (coarse && window.innerWidth === laidOutW) return;
    layout();
  }
  window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
  window.addEventListener("touchstart", onFirstGesture, { once: true, passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", layout);
  window.addEventListener("load", layout);
  layout();

  function destroy() {
    destroyed = true;
    setRunning(false);
    io.disconnect();
    window.removeEventListener("pointerdown", onFirstGesture);
    window.removeEventListener("touchstart", onFirstGesture);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("orientationchange", layout);
    window.removeEventListener("load", layout);
    blobUrls.forEach((u) => URL.revokeObjectURL(u));
    pin.remove();
    track.remove();
    container.classList.remove("sw-root");
  }

  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }
  function pad(n) { return String(n).padStart(2, "0"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }

  return { destroy, jumpTo, layout };
}

function injectCSS() {
  if (document.getElementById("sw-css")) return;
  const css = `
  .sw-root{--sw-bg:#F5EDE0;--sw-ink:#241d2b;--sw-ink-soft:#6a6072;--sw-accent:#8a7bb5;
    --sw-font-display:system-ui,sans-serif;--sw-font-body:system-ui,sans-serif;
    position:relative;color:var(--sw-ink);font-family:var(--sw-font-body);}
  .sw-pin{position:sticky;top:0;height:100vh;overflow:hidden;z-index:1;background:var(--sw-bg);}
  .sw-sky{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:var(--sw-bg);}
  .sw-sky__grad{position:absolute;inset:-10%;background:linear-gradient(178deg,color-mix(in srgb,var(--sw-accent) 8%,var(--sw-bg)) 0%,var(--sw-bg) 55%,color-mix(in srgb,var(--sw-accent) 4%,var(--sw-bg)) 100%);}
  .sw-sky__glow{position:absolute;inset:0;background:radial-gradient(60% 42% at 74% 16%,color-mix(in srgb,var(--sw-accent) 10%,transparent),transparent 70%);}
  .sw-stage{position:absolute;inset:0;z-index:10;pointer-events:none;}
  .sw-scene{position:absolute;inset:0;opacity:0;overflow:hidden;will-change:opacity;}
  .sw-scene__media{position:absolute;inset:0;will-change:transform;}
  .sw-scene__video,.sw-scene__still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;}
  .sw-scene__float{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;}
  /* AVRA: no will-change on the float. Measured scrolling the journey at 1440x900: with a GPU it makes no
     difference (60 fps either way); with software compositing an extra layer per scene took frames over 50 ms from 10 to 41. */
  .sw-scene__overlay{position:absolute;inset:0;}
  .sw-scene__overlay>svg{width:100%;height:100%;display:block;}
  .sw-scene.has-clip .sw-scene__still{opacity:0;} .sw-scene__video{z-index:1;}
  .sw-copylayer{position:absolute;inset:0;z-index:20;pointer-events:none;}
  .sw-copylayer::before{content:"";position:absolute;inset:0;width:min(58vw,780px);background:linear-gradient(90deg,var(--sw-bg) 0%,color-mix(in srgb,var(--sw-bg) 86%,transparent) 38%,color-mix(in srgb,var(--sw-bg) 40%,transparent) 66%,transparent 100%);}
  .sw-copy{position:absolute;left:clamp(18px,5vw,64px);top:50%;margin-top:-6vh;width:min(42vw,470px);opacity:0;will-change:opacity,transform;}
  .sw-copy__num{font-size:.74rem;letter-spacing:.12em;color:var(--sw-ink-soft);}
  .sw-copy__eyebrow{display:block;margin-top:18px;font-weight:500;font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;color:var(--sw-accent);}
  .sw-copy__title{font-family:var(--sw-font-display);font-weight:700;color:var(--sw-ink);font-size:clamp(2rem,4.2vw,3.5rem);line-height:1.02;margin:12px 0 0;letter-spacing:-.02em;}
  .sw-copy__body{margin:18px 0 0;font-size:clamp(1rem,1.25vw,1.14rem);line-height:1.55;color:var(--sw-ink-soft);max-width:40ch;}
  .sw-copy__tags{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 0;padding:0;}
  .sw-copy__tags li{font-size:.8rem;font-weight:500;color:var(--sw-ink);padding:6px 12px;border-radius:6px;border:1px solid color-mix(in srgb,var(--sw-ink) 18%,transparent);}
  .sw-route{position:absolute;right:clamp(14px,2.4vw,30px);top:50%;z-index:40;transform:translateY(-50%);display:flex;flex-direction:column;gap:22px;padding:18px 10px;}
  .sw-route::before{content:"";position:absolute;left:50%;top:22px;bottom:22px;width:2px;transform:translateX(-50%);background:var(--sw-ink);opacity:.16;}
  .sw-route__dot{position:relative;border:0;background:transparent;cursor:pointer;width:24px;height:24px;display:grid;place-items:center;padding:0;}
  .sw-route__dot i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--sw-ink) 40%,transparent);transition:transform .2s,background .2s;}
  .sw-route__dot:hover i{transform:scale(1.25);background:var(--sw-ink);}
  .sw-route__dot.is-active i{background:var(--sw-accent);transform:scale(1.4);}
  .sw-route__label{position:absolute;right:30px;top:50%;transform:translateY(-50%) translateX(6px);white-space:nowrap;font-size:.78rem;font-weight:500;color:var(--sw-ink);background:var(--sw-bg);padding:5px 10px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;border:1px solid color-mix(in srgb,var(--sw-ink) 14%,transparent);}
  .sw-route__dot:hover .sw-route__label,.sw-route__dot:focus-visible .sw-route__label,.sw-route__dot.is-active .sw-route__label{opacity:1;transform:translateY(-50%) translateX(0);}
  .sw-track{position:relative;width:100%;pointer-events:none;}
  @media (max-width:860px){
    .sw-copylayer::before{width:100%;height:62%;top:auto;bottom:0;background:linear-gradient(0deg,var(--sw-bg) 22%,color-mix(in srgb,var(--sw-bg) 78%,transparent) 55%,transparent 100%);}
    .sw-copy{left:clamp(18px,5vw,64px);right:clamp(18px,5vw,64px);top:auto;margin-top:0;bottom:clamp(56px,10vh,110px);transform:none;width:auto;max-width:560px;}
    .sw-copy{bottom:calc(clamp(48px,9dvh,100px) + env(safe-area-inset-bottom));}
    .sw-copy__title{font-size:clamp(1.9rem,7.5vw,2.7rem);}
    .sw-copy__body{max-width:none;font-size:clamp(.98rem,3.6vw,1.1rem);}
    .sw-route{gap:10px;right:4px;top:38%;} .sw-route__label{display:none;}
  }
  @media (hover:none) and (pointer:coarse){ .sw-route__dot{width:32px;height:32px;} }
  `;
  const style = document.createElement("style");
  style.id = "sw-css";
  style.textContent = "@layer sw {\n" + css + "\n}";
  document.head.appendChild(style);
}
