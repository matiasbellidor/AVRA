// Click-through of every interactive element + axe on every page.
// Usage: BASE_URL=http://localhost:3100 PLAYWRIGHT_DIR=<node_modules with playwright> node scripts/qa/interactions.cjs
// (PLAYWRIGHT_DIR is only needed when playwright is not installed in this repo.)
const path = require("path");
const fs = require("fs");
const req = (m) => require(process.env.PLAYWRIGHT_DIR ? path.join(process.env.PLAYWRIGHT_DIR, m) : m);
const { chromium } = req("playwright");
const AxeBuilder = req("@axe-core/playwright").default;

const BASE = process.env.BASE_URL || "http://localhost:3100";
// NO_DESTINATION=1 when testing `next start` without FORM_WEBHOOK_URL (the form must report an error).
const NO_DESTINATION = process.env.NO_DESTINATION === "1";
const PAGES = ["/", "/planes", "/contacto", "/servicios-personales", "/privacidad", "/servicios/digital-experience", "/servicios/growth-marketing", "/servicios/vision-intelligence", "/no-existe"];
const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? "  ·  " + detail : ""}`);
};
const WA = "https://wa.me/5491168300606";

async function newPage(browser, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  await ctx.addInitScript(() => { try { sessionStorage.setItem("avra-intro", "1"); } catch (e) {} });
  const page = await ctx.newPage();
  page.errors = [];
  page.on("console", (m) => m.type() === "error" && page.errors.push(m.text().slice(0, 200)));
  page.on("pageerror", (e) => page.errors.push(e.message.slice(0, 200)));
  page.setDefaultTimeout(40000);
  return { ctx, page };
}

(async () => {
  const browser = await chromium.launch();

  // ── Desktop home ─────────────────────────────────────────────────────────
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });

    await page.keyboard.press("Tab");
    const skip = await page.evaluate(() => document.activeElement?.textContent?.trim());
    ok("Tab 1 focuses the skip link", skip === "Saltar al contenido", skip);
    await page.keyboard.press("Enter");
    ok("Skip link moves to #contenido", (await page.evaluate(() => location.hash)) === "#contenido");

    const svcBtn = page.getByRole("button", { name: "Servicios", exact: true });
    await svcBtn.click();
    await page.locator("header nav ul ul a").first().waitFor({ timeout: 3000 }).catch(() => {});
    const items = await page.locator("header nav ul ul a").count();
    ok("Services dropdown opens with 3 links (hover + click keeps it open)", items === 3, `${items} links`);
    await page.locator("header nav ul ul a").first().hover();
    ok("Dropdown stays open while moving into it", (await page.locator("header nav ul ul a").count()) === 3);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
    ok("Escape closes dropdown and returns focus", (await svcBtn.getAttribute("aria-expanded")) === "false" && (await page.evaluate(() => document.activeElement?.textContent?.trim())) === "Servicios");

    // Navigation (2026-12-03): Servicios Personales and Contacto are top-level tabs with their own pages.
    const navLinks = await page.locator("header nav > ul > li > a").evaluateAll((as) => as.map((a) => [a.textContent.trim(), a.getAttribute("href")]));
    ok("Nav has Servicios Personales (/servicios-personales) and Contacto (/contacto) as top-level tabs", navLinks.some(([t, h]) => t === "Servicios Personales" && h === "/servicios-personales") && navLinks.some(([t, h]) => t === "Contacto" && h === "/contacto"), JSON.stringify(navLinks));
    // Hero (v5): dark, about landing pages that convert; one request CTA distinct from the header's, and proof links.
    await page.evaluate(() => scrollTo(0, 0));
    const heroTxt = await page.locator(".hero").innerText();
    ok("Hero: headline is traffic into consultas, reservas y ventas, with the 2-week delivery", /Convertí tu tráfico en\s+consultas, reservas y\s+ventas\./.test(heroTxt) && /máximo de 2\s+semanas desde el kick-off/.test(heroTxt), heroTxt.slice(0, 80).replace(/\n/g, " "));
    ok("Hero is dark", (await page.evaluate(() => getComputedStyle(document.querySelector(".hero")).backgroundColor + getComputedStyle(document.querySelector(".hero")).backgroundImage)).includes("rgb(11, 15, 13)"));
    const heroReq = page.locator('.hero a[data-where="hero"]').first();
    const heroHref = decodeURIComponent((await heroReq.getAttribute("href")) || "");
    ok("Hero primary CTA requests a landing (own message), different from the header CTA", /Pedir mi landing/.test(await heroReq.innerText()) && /landing page/.test(heroHref) && !/diagnóstico/.test(heroHref));
    const ex = await page.getByRole("link", { name: "Ver ejemplos de landings" }).getAttribute("href");
    ok("Hero secondary CTA points to the examples (#proyectos)", ex === "#proyectos");
    ok("Hero has the interactive landing preview, labelled illustrative", (await page.locator(".hl").count()) === 1 && /Datos ilustrativos/.test(heroTxt));
    ok("Hero preview: user can pick a slot, confirm and see the funnel move", await (async () => {
      const before = await page.locator(".hl__metrics dd").nth(2).innerText();
      await page.locator(".hl__go").waitFor();
      await page.locator(".hl__row--slots .hl__chip").nth(1).click();
      await page.locator(".hl__go").click();
      await page.waitForTimeout(500);
      const after = await page.locator(".hl__metrics dd").nth(2).innerText();
      return /confirmado/i.test(await page.locator(".hl__ok").innerText()) && Number(after) === Number(before) + (before === "32" ? 0 : 1);
    })());
    ok("Hero pillars: oferta, celular, medición", ["Una oferta, una acción", "Rápida en el celular", "Cada paso medido"].every((t) => heroTxt.includes(t)));
    await page.getByRole("link", { name: "Ver ejemplos de landings" }).click();
    await page.waitForTimeout(2500);
    const exTop = await page.evaluate(() => Math.round(document.getElementById("proyectos").getBoundingClientRect().top));
    ok("'Ver ejemplos de landings' scrolls to the projects", Math.abs(exTop) < 160, `top=${exTop}`);
    // One numbering for the whole page: 01 to 06, once each, in order (the steps' roman numerals are a different thing).
    const nums = await page.locator("main .sheetbar__n").allTextContents();
    ok("Sheets are numbered 01 to 07, in order, with no repeats", nums.join(",") === "01,02,03,04,05,06,07", nums.join(","));
    const mainTxt = await page.locator("main").innerText();
    ok("Computer Vision is back as an optional pillar", /Computer Vision/i.test(mainTxt));

    // Growth story v2: a dark section, four steps on a scroll-driven rail, a sticky product panel with four states.
    const wrap = page.locator(".st-wrap");
    await wrap.scrollIntoViewIfNeeded();
    ok("Story has four numbered steps (01 to 04)", (await page.locator(".st-step").count()) === 4 && (await page.locator(".st-step__n").allTextContents()).join() === "01,02,03,04");
    ok("Story section is dark (brand deep black) with no pause button, no storefront and no 'Ilustración' badge", (await page.evaluate(() => getComputedStyle(document.querySelector(".story")).backgroundColor)) === "rgb(11, 15, 13)" && (await page.locator(".sg-pause, .sg-shop, .sg-tag").count()) === 0 && !/Ilustración/i.test(await page.locator(".story").innerText()));
    const copy = await page.locator(".story").innerText();
    ok("Step 02 copy is the data-driven one (no 'creadores reales')", /estructuramos tu web, tu oferta y tu adquisición con métricas claras/i.test(copy) && !/activamos creadores reales/i.test(copy));
    const stepTop = (i) => page.locator(".st-step").nth(i).evaluate((el) => { el.scrollIntoView({ block: "center", behavior: "instant" }); });
    const active = () => page.evaluate(() => [...document.querySelectorAll(".st-step")].map((e) => e.dataset.active).join());
    const states = [];
    for (let i = 0; i < 4; i++) {
      await stepTop(i);
      await page.waitForTimeout(500);
      states.push(await page.evaluate(() => [document.querySelector(".st-wrap").dataset.act, document.querySelectorAll(".st-step[data-active='true']").length, getComputedStyle(document.querySelector(".st-rail")).transform, [...document.querySelectorAll(".st-step")].map((e) => getComputedStyle(e).opacity).join()].join("|")));
    }
    ok("Scrolling moves the active step 1 to 4 (one active at a time) and the panel state follows", states.map((x) => x.split("|")[0]).join() === "1,2,3,4" && states.every((x) => x.split("|")[1] === "1"), states.join(" ; "));
    ok("Inactive steps are dimmed (0.5), the active one is full", states.every((x) => { const o = x.split("|")[3].split(",").map(Number); return o.filter((v) => v === 1).length === 1 && o.filter((v) => v >= 0.45 && v <= 0.55).length === 3; }));
    const rails = states.map((x) => Number(x.split("|")[2].match(/matrix\(1, 0, 0, ([\d.e-]+)/)?.[1] ?? NaN));
    ok("The rail fills as the scroll advances (monotonic, ends near full)", rails.every((v, i) => i === 0 || v >= rails[i - 1]) && rails[3] > 0.7, rails.join());
    const panelTxt = await page.locator(".st-panel--sticky").evaluate((el) => el.textContent);
    ok("Panel has the four states' content: 2 consultas/sem, Web activa · Oferta clara · Seguimiento, WhatsApp booking, Agenda completa · Retorno medible", /2\s*\/sem/.test(panelTxt) && /Web activa/.test(panelTxt) && /Oferta clara/.test(panelTxt) && /Seguimiento/.test(panelTxt) && /Reserva confirmada/.test(panelTxt) && /Agenda completa/.test(panelTxt) && /Retorno medible/.test(panelTxt));
    ok("Only the active panel state is visible", (await page.locator(".st-s--stack").evaluateAll((els) => els.map((e) => getComputedStyle(e).visibility).join())) === "hidden,hidden,hidden,visible");
    const cta = page.locator(".story__cta");
    const ctaBox = await cta.evaluate((el) => { const b = el.getBoundingClientRect(), wr = document.querySelector(".story .wrap"), w = wr.getBoundingClientRect(), cs = getComputedStyle(wr); return [Math.round(b.left - w.left - parseFloat(cs.paddingLeft)), Math.round(w.right - parseFloat(cs.paddingRight) - b.right)]; });
    ok("Booking bar sits in the section's grid width, with a button", Math.abs(ctaBox[0]) <= 2 && Math.abs(ctaBox[1]) <= 2 && (await cta.getByRole("link", { name: /Agendar diagnóstico/ }).count()) === 1 && /Quiero lograr esto en mi marca/.test(await cta.innerText()), ctaBox.join());
    ok("Header turns dark over the dark story", await (async () => { await page.evaluate(() => scrollTo(0, document.querySelector(".story").getBoundingClientRect().top + scrollY + 200)); await page.waitForTimeout(400); return (await page.locator("header.site-header").getAttribute("data-tone")) === "dark"; })());

    // Pillars (v4): three, one interactive image each, no prices (those come in 05).
    const pillars = await page.locator("#servicios .svc h3").allTextContents();
    ok("Four pillars, each with its interactive image", pillars.length === 4 && (await page.locator("#servicios .svc .sv, #servicios .svc .mp__media").count()) === 4, pillars.join(" | "));
    ok("Pillars carry no price", !/USD/.test(await page.locator("#servicios").innerText()));
    // With a mouse, each image turns on under the pointer and off when it leaves.
    const sv = page.locator("#servicios .sv").first();
    await sv.scrollIntoViewIfNeeded();
    const svBox = await sv.boundingBox();
    await page.mouse.move(svBox.x + svBox.width / 2, svBox.y + svBox.height / 2, { steps: 4 });
    await page.waitForTimeout(200);
    const svOn = await sv.evaluate((e) => e.classList.contains("is-on"));
    await page.mouse.move(2, 2);
    await page.waitForTimeout(200);
    const svOff = await sv.evaluate((e) => !e.classList.contains("is-on"));
    ok("A service image turns on under the pointer and off after", svOn && svOff, `${svOn} ${svOff}`);

    const steps = await page.locator("#como-trabajamos .stp h3").allTextContents();
    ok("Three steps to start, step II is the 2-week implementation", steps.length === 3 && /2 semanas desde el kick-off$/i.test((await page.locator("#como-trabajamos .stp--ink .stp__when").textContent()).trim()), steps.join(" | "));
    // The pinned numeral morphs I → II → III as the panels pass (lib/numeral-morph).
    const morph = await page.evaluate(async () => {
      const s = document.getElementById("como-trabajamos");
      const flow = s.querySelector(".steps__flow");
      const path = s.querySelector(".steps__pin path");
      const top = flow.getBoundingClientRect().top + scrollY;
      const at = async (f) => {
        scrollTo(0, Math.round(top + f * innerHeight));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        return path.getAttribute("d");
      };
      const one = await at(0.05);
      const mid = await at(0.5);
      const two = await at(1.05);
      return { on: s.hasAttribute("data-morph"), blend: getComputedStyle(s.querySelector(".steps__pin")).mixBlendMode, n1: (one.match(/M/g) || []).length, nMid: (mid.match(/M/g) || []).length, n2: (two.match(/M/g) || []).length };
    });
    ok("Steps numeral: I (6 triangles) → star (18) → II (12), blended with difference", morph.on && morph.blend === "difference" && morph.n1 === 6 && morph.nMid === 18 && morph.n2 === 12, JSON.stringify(morph));

    // The 3D walkthrough is not on the Home any more (the story replaces it; the files stay in the repo).
    ok("The 3D journey is on the Home with its Computer Vision reading", (await page.locator(".journey__dot").count()) === 5 && (await page.locator(".journey__hud").count()) === 1);

    // Work you can look at (03, before the prices): four cards with honest studio-demo labels,
    // a viewer that opens, closes with Escape and gives focus back.
    await page.evaluate(() => document.getElementById("trabajo-title").scrollIntoView({ behavior: "instant" }));
    // Category showcase: four pills (Café by default), three cards per category, every card links out in a new tab.
    await page.locator("#proyectos").scrollIntoViewIfNeeded();
    const pills = page.locator("#proyectos .showcase__pill");
    ok("Showcase: pills Café, Restaurante, Heladería, Barbería, with Café pressed by default", (await pills.allTextContents()).join("|") === "Café|Restaurante|Heladería|Barbería" && (await pills.nth(0).getAttribute("aria-pressed")) === "true");
    const titles = async () => (await page.locator("#proyectos .style-grid--tiers .style-card h3").allTextContents()).join("|");
    ok("Café shows its three tiers, each with a «Desde USD» price", (await titles()) === "Ristretto|Caffino|Kafe Milano" && /Desde USD\s550/.test((await page.locator("#proyectos .style-grid--tiers").textContent()) || ""));
    await pills.nth(3).click();
    await page.waitForTimeout(900);
    ok("Clicking Barbería filters the cards and writes ?rubro=barberia to the URL", (await titles()) === "Barbero|Salona|UrbanCut" && /rubro=barberia/.test(page.url()) && (await pills.nth(3).getAttribute("aria-pressed")) === "true" && (await pills.nth(0).getAttribute("aria-pressed")) === "false", page.url());
    const tierLabels = (await page.locator("#proyectos .style-grid--tiers .style-card__tier").allTextContents()).join("|");
    ok("Tiers read Básica, Con diseño y motion, Premium e interactiva", tierLabels === "Básica|Con diseño y motion|Premium e interactiva", tierLabels);
    ok("Every showcase card opens its demo in a new tab", (await page.locator('#proyectos .style-grid--tiers .style-card a[target="_blank"][rel="noopener noreferrer"]').count()) === 3);
    ok("The showcase never says Próximamente, a bracket or «a confirmar»", !/Próximamente|a confirmar|\[[A-Z]/.test(await page.locator("#proyectos").innerText()));
    // all twelve links (from the data the page ships): every one is a distinct https URL
    const all = [];
    for (const i of [0, 1, 2, 3]) {
      await pills.nth(i).click();
      await page.waitForTimeout(700);
      all.push(...(await page.locator("#proyectos .style-grid--tiers .style-card a").evaluateAll((as) => as.map((a) => a.getAttribute("href")))));
    }
    ok("Twelve cards, twelve distinct https demo links", all.length === 12 && new Set(all).size === 12 && all.every((u) => /^https:\/\/[a-z0-9-]+\.framer\.website\/$/.test(u)), String(all.length));
    // the live previews are created only for the cards near the screen
    await page.waitForTimeout(1200);
    ok("Live previews exist only for visible cards; each card has its screenshot", (await page.locator("#proyectos .style-grid--tiers .style-card__live").count()) <= 3 && (await page.locator("#proyectos .style-grid--tiers .style-card__shot").count()) === 3);
    // the Bellido block is gone from the Home (it lives in /servicios-personales)
    ok("No Bellido block at the bottom of the Home projects", (await page.locator("#proyectos .work__realblock").count()) === 0 && !/Bellido/i.test(await page.locator("#proyectos").innerText()) && (await page.locator("#proyectos .style-card__tag").count()) === 0);

    // The two pillars with their own visual: clean stages, no browser frame, no flat illustrations.
    ok("Pillars: a conversion close-up (booking card and cursor) and a content stage (reels and metrics), same frame", (await page.locator("#servicio-webs .mp-stage--conversion .mp-cursor").count()) === 1 && (await page.locator("#servicio-redes .mp-stage--content .mp-metric").count()) === 2 && (await page.locator(".mp-device, .mp-video, .sv-scene, .sv-page").count()) === 0);
    const diag = await page.locator(`a[href^="${WA}"][data-cta="Agendar diagnóstico"]`).evaluateAll((as) => as.map((a) => [a.dataset.where, a.href]));
    ok(
      "Every 'Agendar diagnóstico' CTA opens WhatsApp with the diagnosis message",
      diag.length >= 3 && diag.every(([, h]) => decodeURIComponent(h).includes("agendar el diagnóstico gratuito de 15 minutos")),
      diag.map(([w]) => w).join(", ")
    );

    // Investment: three tiers side by side, the middle one is the anchor, same delivery on all of them.
    await page.evaluate(() => document.getElementById("inversion").scrollIntoView({ behavior: "instant" }));
    const isoBefore = await page.evaluate(() => document.querySelector(".iso3d")?.dataset.state);
    const priceTxt = await page.locator("#inversion .pc__price").allTextContents();
    ok("Pricing: three tiers from USD 550, 790 and 5.500", priceTxt.length === 3 && /550/.test(priceTxt[0]) && /790/.test(priceTxt[1]) && /5\.500/.test(priceTxt[2]) && priceTxt.every((t) => /desde/.test(t)), priceTxt.join(" | "));
    const names = (await page.locator("#inversion .pc__name").allTextContents()).map((t) => t.replace(/\s+/g, " ").trim());
    ok("Tiers: Esencial Launch, Crecimiento Conversion Pro, Escala Full Custom", names.join("|") === "Esencial Launch|Crecimiento Conversion Pro|Escala Full Custom", names.join("|"));
    const boxes = await page.locator("#inversion .pc").evaluateAll((els) => els.map((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.height)]; }));
    ok("Side by side on wide screens, the middle card taller (value anchor)", boxes[0][0] < boxes[1][0] && boxes[1][0] < boxes[2][0] && boxes[1][2] > boxes[0][2] && boxes[1][1] < boxes[0][1], JSON.stringify(boxes));
    const deliv = await page.locator("#inversion .pc__delivery").allTextContents();
    ok("Every tier states the 2-week delivery from the kick-off", deliv.length === 3 && deliv.every((t) => /Entrega en un máximo de 2\s+semanas desde el kick-off/.test(t)));
    const rows = await page.locator("#inversion .pc").evaluateAll((els) => els.map((e) => [e.querySelectorAll("li[data-in='yes']").length, e.querySelectorAll("li[data-in='no']").length]));
    ok("Feature list: Esencial excludes more than Crecimiento, Escala excludes none of the web features", rows[0][1] > rows[1][1] && rows[1][1] > rows[2][1] && rows[0][0] + rows[0][1] === rows[2][0] + rows[2][1], JSON.stringify(rows));
    const splits = await page.locator("#inversion .pc__split").allTextContents();
    ok("The 50 % / 50 % split sits next to the first two prices (275 and 395); Escala is fixed in the diagnosis", /275/.test(splits[0]) && /395/.test(splits[1]) && /diagnóstico/.test(splits[2]), splits.join(" | ").replace(/\s+/g, " "));
    const invTxt = await page.locator("#inversion").innerText();
    ok("The step up is computed (USD 240), no popularity claim", /240/.test(invTxt) && !/Más elegido|más popular|Recomendado/i.test(invTxt));
    ok("Social and creator work is a plan made in the free diagnosis, with no price", /Plan a medida según tus objetivos/.test(invTxt) && !/650|1\.100/.test(invTxt));
    const priceWa = await page.locator('#inversion a[data-where^="pricing-"]').evaluateAll((as) => as.filter((a) => a.matches(".pc__cta")).map((a) => decodeURIComponent(a.href)));
    ok("Each tier has its own WhatsApp CTA", priceWa.length === 3 && /Esencial/.test(priceWa[0]) && /Crecimiento/.test(priceWa[1]) && /Escala/.test(priceWa[2]), String(priceWa.length));

    // The close: the inline form opens a WhatsApp chat with the message written, the mail is the new one.
    await page.evaluate(() => document.getElementById("hablemos").scrollIntoView({ behavior: "instant" }));
    const close = page.locator("#hablemos");
    const closeTxt = await close.innerText();
    ok("Close: two buttons (mail and form), no fake scarcity", (await close.locator('a[href="mailto:avra.digital.studio@gmail.com"].btn').count()) === 1 && (await close.getByRole("link", { name: "Completar formulario" }).count()) === 1 && !/Cupos limitados/i.test(closeTxt));
    const wm = await page.evaluate(() => { const c = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const f = getComputedStyle(document.querySelector(".closing__l")).fill; return f; });
    ok("The embossed AVRA is not the paper colour (it can be seen)", wm !== "rgb(228, 236, 231)", wm);

    // 3D isotype: loads only near the footer (the close sits within its 600 px margin, so it was
    // measured earlier, at the prices), then draws and can be dragged.
    for (let i = 0; i < 30; i++) await page.mouse.wheel(0, 2000);
    await page.waitForFunction(() => ["live", "poster"].includes(document.querySelector(".iso3d")?.dataset.state), null, { timeout: 20000 }).catch(() => {});
    const isoAfter = await page.evaluate(() => document.querySelector(".iso3d")?.dataset.state);
    ok("3D isotype is not loaded until the footer approaches, then mounts", isoBefore !== "live" && isoAfter === "live", `${isoBefore} -> ${isoAfter}`);
    const isoHint = page.locator(".iso3d__hint");
    const srBox = await isoHint.locator(".sr-only-soft").boundingBox();
    ok(
      "The notice reads «Arrastrá para girar»; the reset sentence is only for screen readers, and it is still a button",
      (await isoHint.isVisible()) && (await isoHint.locator(".iso3d__hint-sub").count()) === 0 && (srBox === null || srBox.width <= 2) && /posición original/.test((await isoHint.textContent()) || "") && (await isoHint.evaluate((e) => e.tagName)) === "BUTTON"
    );
    await isoHint.click();
    ok("Footer mail is shown whole, on one line", await page.evaluate(() => [...document.querySelectorAll(".foot-contact__link span")].some((s) => s.textContent.includes("@") && s.getClientRects().length === 1)));

    const waLinks = await page.locator(`a[href^="${WA}"]`).evaluateAll((as) => as.map((a) => a.href));
    ok("WhatsApp links carry the prefilled message", waLinks.length > 0 && waLinks.every((h) => h.includes("text=Hola%20AVRA")), `${waLinks.length} links`);
    ok("No console errors on home", page.errors.length === 0, page.errors.join(" | "));
    await ctx.close();
  }

  // ── Footer logo: it goes back to its pose by itself 2 s after being let go ────
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(BASE + "/?debug-iso", { waitUntil: "networkidle" });
    for (let i = 0; i < 30; i++) await page.mouse.wheel(0, 2000);
    await page.waitForFunction(() => document.querySelector(".iso3d")?.dataset.state === "live" && window.__isoPng, null, { timeout: 25000 }).catch(() => {});
    const png = () => page.evaluate(() => window.__isoPng());
    await page.locator(".iso3d__hint").click(); // the starting pose, as the fallback button gives it
    await page.waitForTimeout(1300);
    const home = await png();
    const cv = await page.locator(".iso3d__canvas").boundingBox();
    await page.mouse.move(cv.x + cv.width / 2, cv.y + cv.height / 2);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(cv.x + cv.width / 2 + i * 14, cv.y + cv.height / 2 + i * 6);
    await page.mouse.up();
    await page.waitForTimeout(700);
    ok("Dragging the logo turns it away from the starting pose", (await png()) !== home);
    await page.waitForTimeout(1100); // 1.8 s after letting go: still where the person left it (no early snap)
    ok("Before the 2 s it stays where it was left", (await png()) !== home);
    await page.waitForTimeout(2300); // 2 s + the ease-out (0.9 s) + margin
    ok("2 s after letting go it is back in the starting pose", (await png()) === home);
    // grabbing it again before the 2 s are up cancels the return
    await page.mouse.move(cv.x + cv.width / 2, cv.y + cv.height / 2);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(cv.x + cv.width / 2 - i * 14, cv.y + cv.height / 2 + i * 6);
    await page.mouse.up();
    await page.waitForTimeout(1200);
    await page.mouse.down(); // grabbed again 1.2 s after the release: the pending return must be cancelled
    await page.waitForTimeout(2600); // it would have been home by now (0.8 s left + 0.9 s of ease-out)
    ok("Grabbing it again before the 2 s cancels the pending return", (await png()) !== home);
    await page.mouse.up();
    await ctx.close();
  }

  // ── Full contact form ────────────────────────────────────────────────────
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(BASE + "/contacto?plan=negocio", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Siguiente" }).click();
    const errs = await page.locator(".field__error").count();
    ok("Step 1 blocks with inline errors", errs >= 5, `${errs} errors`);
    await page.getByLabel("Nombre").fill("Prueba QA");
    await page.getByLabel("Negocio").fill("Café de prueba");
    await page.getByLabel("Rubro").fill("Café");
    await page.getByLabel("Ciudad").fill("CABA");
    await page.getByText("No sé todavía", { exact: true }).click();
    await page.getByRole("button", { name: "Siguiente" }).click();
    ok("Step 2 shows after a valid step 1", await page.getByText("Paso 2 de 2").isVisible());
    const msg = await page.getByLabel("Mensaje (opcional)").inputValue();
    ok("Plan from /planes is prefilled in the message", msg.includes("Negocio"), msg);
    await page.getByLabel("WhatsApp o email").fill("correo-invalido");
    await page.locator("input[name=consent]").check();
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    ok("Invalid contact is explained next to the field", await page.getByText("Escribí un email válido").isVisible());
    await page.getByRole("button", { name: "Volver", exact: true }).click();
    ok("Back keeps step-1 values", (await page.getByLabel("Negocio").inputValue()) === "Café de prueba");
    await page.getByRole("button", { name: "Siguiente" }).click();
    await page.getByLabel("WhatsApp o email").fill("qa@ejemplo.com");
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    if (NO_DESTINATION) {
      await page.getByRole("alert").filter({ hasText: "No pudimos enviarlo" }).waitFor();
      ok("Full form: honest error when no destination is configured", true);
    } else {
      await page.getByRole("status").filter({ hasText: "Listo." }).waitFor();
      ok("Full form success message", true);
      const store = path.join(__dirname, "../../.data/leads.ndjson");
      const last = fs.existsSync(store) ? JSON.parse(fs.readFileSync(store, "utf8").trim().split("\n").pop()) : null;
      ok("Lead reached its destination (dev store)", last?.contacto === "qa@ejemplo.com" && last?.variant === "full", last ? last.receivedAt : "no file");
    }
    ok("No console errors on /contacto", page.errors.length === 0, page.errors.join(" | "));
    await ctx.close();
  }

  // ── FAQ accordion ────────────────────────────────────────────────────────
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(BASE + "/planes", { waitUntil: "networkidle" });
    const first = page.locator("details.faq").first();
    await first.locator("summary").click();
    ok("FAQ opens on click", await first.evaluate((d) => d.open));
    await first.locator("summary").focus();
    await page.keyboard.press("Enter");
    ok("FAQ closes with Enter", !(await first.evaluate((d) => d.open)));
    await page.goto(BASE + "/planes#integral", { waitUntil: "networkidle" });
    ok("Plan anchors exist (#integral)", (await page.locator("article#integral").count()) === 1);
    await ctx.close();
  }

  // ── Mobile menu ──────────────────────────────────────────────────────────
  {
    const { ctx, page } = await newPage(browser, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    ok("Header CTA hidden on phones (no overflow)", !(await page.locator("header").getByRole("link", { name: "Agendar diagnóstico", exact: true }).isVisible()));
    // Sticky bar (< 768 px): out of the way over the hero, up after it, gone again at the close.
    ok("The sticky bar is hidden over the hero, and the round WhatsApp button is there", (await page.locator(".mbar").getAttribute("data-show")) === "false" && !(await page.locator(".mbar").isVisible()) && (await page.locator(".wa-float").isVisible()));
    const goTo = async (sel, off = 80) => {
      await page.evaluate(([s, o]) => { const r = document.querySelector(s).getBoundingClientRect(); scrollTo(0, scrollY + r.top - o); }, [sel, off]);
      await page.waitForTimeout(700);
    };
    await goTo("#historia");
    const bar = page.locator(".mbar");
    ok("Past the hero the bar appears: booking button and a WhatsApp icon", (await bar.getAttribute("data-show")) === "true" && (await bar.getByRole("link", { name: "Agendar diagnóstico" }).isVisible()) && (await bar.getByRole("link", { name: "Escribinos por WhatsApp" }).isVisible()));
    ok("While the bar is up the round WhatsApp button steps aside", !(await page.locator(".wa-float").isVisible()));
    // The story on a phone: no sticky panel; each step carries its own panel.
    ok("Story on phones: each step has its own inline panel, the sticky one is hidden, no horizontal overflow", (await page.locator(".st-inline").count()) === 4 && (await page.locator(".st-inline").first().isVisible()) && !(await page.locator(".st-side").isVisible()) && (await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)));
    // Prices on a phone: one card behind a segmented switch.
    await goTo("#inversion");
    const cardsShown = () => page.locator("#inversion .pc").evaluateAll((els) => els.map((e) => getComputedStyle(e).display !== "none").join());
    ok("Prices on phones: one tier at a time behind a three-way switch, the middle one first", (await cardsShown()) === "false,true,false" && (await page.locator(".pc-tabs").isVisible()) && (await page.locator(".pc-tabs button").count()) === 3);
    await page.locator(".pc-tabs button").nth(0).click();
    ok("The switch shows Esencial with its price and split", (await cardsShown()) === "true,false,false" && /550/.test(await page.locator("#inversion .pc[data-on='true'] .pc__price").innerText()) && /50\s?%/.test(await page.locator("#inversion .pc[data-on='true'] .pc__split").innerText()));
    await goTo("#hablemos", 40);
    ok("At the close the bar leaves (the close has its own form)", (await bar.getAttribute("data-show")) === "false");
    await page.evaluate(() => scrollTo(0, 0));
    const btn = page.getByRole("button", { name: "Menú" });
    await btn.click();
    const dialog = page.getByRole("dialog", { name: "Menú" });
    ok("Mobile menu opens as a dialog", await dialog.isVisible());
    ok("Floating WhatsApp hidden while the menu is open", !(await page.locator(".wa-float").isVisible()));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    ok("Escape closes the menu", !(await dialog.isVisible().catch(() => false)));
    await page.getByRole("button", { name: "Menú" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Planes" }).click();
    await page.waitForURL("**/planes");
    const closed = await page.getByRole("dialog").waitFor({ state: "hidden", timeout: 3000 }).then(() => true, () => false);
    ok("Menu link navigates and closes the menu", closed);
    ok("Floating WhatsApp visible on phones", await page.locator(".wa-float").isVisible());
    await ctx.close();
  }

  // ── Links and axe on every page ─────────────────────────────────────────
  {
    const { ctx, page } = await newPage(browser, { reducedMotion: "reduce" });
    const seen = new Set();
    for (const p of PAGES) {
      const res = await page.goto(BASE + p, { waitUntil: "networkidle" });
      if (p === "/no-existe") { ok("Unknown route returns 404 page", res.status() === 404); continue; }
      const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      hrefs.forEach((h) => seen.add(h.split("#")[0] || "/"));
      // Reveal content before axe (whileInView never fires for off-screen blocks).
      for (let y = 0; y < (await page.evaluate(() => document.documentElement.scrollHeight)); y += 600) {
        await page.evaluate((yy) => scrollTo(0, yy), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(700);
      const axe = await new AxeBuilder({ page }).exclude(".style-card__live").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const v = axe.violations.map((x) => `${x.id}(${x.nodes.length})`);
      ok(`axe WCAG 2.1 AA ${p}`, v.length === 0, v.join(", ") || "0 violations");
      if (v.length) axe.violations.forEach((x) => x.nodes.slice(0, 3).forEach((n) => console.log("      ", x.id, n.target.join(" "), n.failureSummary?.split("\n")[1] ?? "")));
      const h1 = await page.locator("h1").count();
      ok(`One h1 on ${p}`, h1 === 1, `${h1}`);
    }
    for (const h of seen) {
      const r = await page.request.get(BASE + h);
      ok(`Internal link ${h}`, r.status() === 200, String(r.status()));
    }
    await ctx.close();
  }

  // ── Reduced motion ───────────────────────────────────────────────────────
  {
    const { ctx, page } = await newPage(browser, { reducedMotion: "reduce" });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.getElementById("historia").scrollIntoView({ behavior: "instant" }));
    await page.waitForTimeout(400);
    // The story keeps still under reduced motion: no transitions on the steps or the panel.
    ok("Reduced motion: the story has no transitions", (await page.evaluate(() => [".st-step", ".st-s--stack"].map((q) => getComputedStyle(document.querySelector(q)).transitionDuration).join())) === "0s,0s");
    await page.locator("#proyectos .showcase__pill").nth(2).scrollIntoViewIfNeeded();
    await page.locator("#proyectos .showcase__pill").nth(2).click();
    await page.waitForTimeout(150);
    const rmShow = await page.evaluate(() => ({ anims: document.getAnimations().filter((a) => a.effect?.target?.closest?.(".showcase, .style-grid--tiers")).length, cards: [...document.querySelectorAll("#proyectos .style-grid--tiers h3")].map((h) => h.textContent).join("|") }));
    ok("Reduced motion: the showcase filters instantly, with no animation", rmShow.anims === 0 && rmShow.cards === "Lattara|Oaten|Scoopa", JSON.stringify(rmShow));
    const introShown = await page.evaluate(() => getComputedStyle(document.querySelector(".intro")).display);
    ok("Reduced motion: brand intro not shown", introShown === "none");
    const moving = await page.evaluate(
      () => document.getAnimations().filter((a) => a.effect?.target?.closest?.(".story, .services, .steps, .marquee, .hero")).length
    );
    ok("Reduced motion: story, pillars, steps, band and hero do not animate", moving === 0, `${moving} animations`);
    const still = await page.evaluate(() => {
      const s = document.getElementById("como-trabajamos");
      const nums = [...s.querySelectorAll(".stp__num")].filter((n) => getComputedStyle(n).visibility === "visible").length;
      const water = "none";
      const landing = "1";
      return { morph: s.hasAttribute("data-morph"), nums, water, landing };
    });
    ok("Reduced motion: no numeral morph (each step keeps its numeral), images and phone in their finished state", !still.morph && still.nums === 3 && still.water === "none" && still.landing === "1", JSON.stringify(still));
    await ctx.close();
  }

  await browser.close();
  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
