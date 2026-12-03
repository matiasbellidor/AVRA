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
const PAGES = ["/", "/planes", "/contacto", "/privacidad", "/servicios/digital-experience", "/servicios/growth-marketing", "/servicios/vision-intelligence", "/no-existe"];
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

    // Hero (v4): clean and pressure-free: it asks for nothing and prices nothing; the invitation is to look.
    await page.evaluate(() => scrollTo(0, 0));
    const heroTxt = await page.locator(".hero").innerText();
    ok("Hero asks for nothing and prices nothing (no USD, no 'agendar')", !/USD|\$|agendar/i.test(heroTxt), heroTxt.slice(0, 60).replace(/\n/g, " "));
    const heroLinks = [await page.getByRole("link", { name: "Mirá cómo funciona" }).getAttribute("href"), await page.getByRole("link", { name: "Ver proyectos" }).getAttribute("href")];
    ok("Hero: eyebrow, headline and the two invitations (cómo funciona, proyectos)", /Estudio creativo y digital/i.test(heroTxt) && /Creamos la presencia digital que llena tu marca de\s+clientes\./.test(heroTxt) && heroLinks.join(",") === "#historia,#proyectos", heroLinks.join(","));
    ok("Hero pillars: diseño web, redes y creadores, medición clara", ["Diseño web", "Redes y creadores", "Medición clara"].every((t) => heroTxt.includes(t)));
    await page.getByRole("link", { name: "Mirá cómo funciona" }).click();
    await page.waitForTimeout(700);
    const storyTop = await page.evaluate(() => Math.round(document.getElementById("historia").getBoundingClientRect().top));
    ok("'Mirá cómo funciona' scrolls to the growth story", Math.abs(storyTop) < 120, `top=${storyTop}`);
    // One numbering for the whole page: 01 to 06, once each, in order (the steps' roman numerals are a different thing).
    const nums = await page.locator("main .sheetbar__n").allTextContents();
    ok("Sheets are numbered 01 to 07, in order, with no repeats", nums.join(",") === "01,02,03,04,05,06,07", nums.join(","));
    const mainTxt = await page.locator("main").innerText();
    ok("The Home no longer pitches Computer Vision or its prices", !/Computer Vision/i.test(mainTxt) && !/3\.500|9\.500|2\.200/.test(mainTxt));

    // Growth story: four acts, steps to click, a stage that follows, a timer that stops when touched.
    const wrap = page.locator(".sg-wrap");
    await wrap.scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    ok("Story has four steps and starts at act 1", (await page.locator(".sg-step").count()) === 4 && (await page.locator(".sg").getAttribute("data-act")) === "1");
    const advanced = await page.waitForFunction(() => document.querySelector(".sg")?.dataset.act === "2", null, { timeout: 14000 }).then(() => true, () => false);
    ok("Story moves on by itself while it is in view (about 7 s per act)", advanced);
    await page.locator(".sg-stage").hover();
    await page.waitForTimeout(300);
    ok("Pointing at the story pauses its timer", (await wrap.getAttribute("data-run")) === "false");
    await page.mouse.move(2, 2);
    await page.waitForTimeout(200);
    ok("Moving away lets it run again", (await wrap.getAttribute("data-run")) === "true");
    // the explicit pause (more than 5 s of automatic motion needs one)
    const pause = page.getByRole("button", { name: "Pausar la historia" });
    await pause.click();
    await page.mouse.move(2, 2);
    await page.waitForTimeout(200);
    ok("The pause button stops the timer and stays pressed", (await pause.getAttribute("aria-pressed")) === "true" && (await wrap.getAttribute("data-run")) === "false");
    await pause.click();
    await page.mouse.move(2, 2);
    await page.waitForTimeout(200);
    ok("Pressed again, it plays on", (await pause.getAttribute("aria-pressed")) === "false" && (await wrap.getAttribute("data-run")) === "true");
    // keyboard focus inside the story pauses it too (a mouse click on a control does not keep it paused)
    await page.keyboard.press("Shift+Tab"); // from the pause button back onto the last step
    const focusInStory = await page.evaluate(() => !!document.activeElement?.closest(".sg-wrap"));
    ok("Keyboard focus inside the story pauses its timer", focusInStory && (await wrap.getAttribute("data-run")) === "false");
    await page.evaluate(() => document.activeElement?.blur());
    await page.locator(".sg-step").nth(2).click();
    ok("Clicking a step jumps to its act and ends the auto-advance for good", (await page.locator(".sg").getAttribute("data-act")) === "3" && (await page.locator(".sg-step").nth(2).getAttribute("aria-current")) === "step" && (await wrap.getAttribute("data-auto")) === "false");
    await page.locator(".sg-step").nth(3).click();
    await page.waitForTimeout(400);
    ok("Last act: the full-local badge and the booking line under the stage", (await page.locator(".sg").getAttribute("data-act")) === "4" && /local completo/.test((await page.locator(".sg-badge--good").textContent()) || "") && ((await page.locator(".story__cta a").getAttribute("href")) || "").startsWith(WA));
    await page.locator(".sg-step").nth(0).click();
    ok("Every figure on the stage says it is an example", /ejemplo/i.test((await page.locator(".sg-tag").textContent()) || ""));

    // Pillars (v4): three, one interactive image each, no prices (those come in 05).
    const pillars = await page.locator("#servicios .svc h3").allTextContents();
    ok("Three pillars, each with its image and its service link", pillars.length === 3 && (await page.locator("#servicios .svc .sv").count()) === 3 && (await page.locator("#servicios .svc a[href^='/servicios/']").count()) === 3, pillars.join(" | "));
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

    // Band (Matías's carousel rule): always moving, 35 % speed under the mouse, draggable.
    await page.evaluate(() => document.querySelector(".marquee").scrollIntoView({ block: "center", behavior: "instant" }));
    await page.mouse.move(2, 2);
    await page.waitForTimeout(600);
    const bandX = () => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector(".marquee__track--big")).transform).m41);
    const bx0 = await bandX();
    await page.waitForTimeout(800);
    ok("Band moves on its own", Math.abs((await bandX()) - bx0) > 20, `${Math.round(Math.abs((await bandX()) - bx0))} px`);
    const bandBox = await page.locator(".marquee").boundingBox();
    await page.mouse.move(bandBox.x + bandBox.width / 2, bandBox.y + 60);
    await page.waitForTimeout(1500);
    const rate = await page.evaluate(() => document.querySelector(".marquee__track--big").getAnimations()[0]?.playbackRate);
    ok("Band slows to 35 % under the mouse, without stopping", Math.abs(rate - 0.35) < 0.02, String(rate));
    const bx1 = await bandX();
    await page.mouse.down();
    for (let i = 1; i <= 6; i++) await page.mouse.move(bandBox.x + bandBox.width / 2 - i * 50, bandBox.y + 60);
    const dragged = Math.round((await bandX()) - bx1);
    await page.mouse.up();
    await page.mouse.move(2, 2);
    ok("Band follows a drag", Math.abs(dragged + 300) < 30, `${dragged} px for a 300 px drag`);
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
    ok("The 3D journey is on the Home with no Computer Vision overlay", (await page.locator(".journey__dot").count()) === 5 && (await page.locator(".journey__hud").count()) === 0);

    // Work you can look at (03, before the prices): four cards with honest studio-demo labels,
    // a viewer that opens, closes with Escape and gives focus back.
    await page.evaluate(() => document.getElementById("trabajo-title").scrollIntoView({ behavior: "instant" }));
    const cards = page.locator(".work-card__shot");
    ok("Work shows four projects (three studio demos and one real landing)", (await cards.count()) === 4);
    const badges = await page.locator(".work-card__tags span:first-child").allTextContents();
    ok("Demo labels read «Demo de estudio · rubro»; the real one says «Proyecto real · Marca del fundador»", badges.join("|") === "Demo de estudio · Gastronomía|Demo de estudio · Belleza|Demo de estudio · Profesionales|Proyecto real · Marca del fundador" && !/Concepto, no es un cliente/.test(await page.locator("#proyectos").innerText()), badges.join(" | "));
    await cards.nth(0).click();
    await page.waitForTimeout(500);
    const opened = await page.evaluate(() => document.querySelector(".work-modal")?.open === true);
    await page.getByRole("button", { name: "Celular" }).click();
    const phoneImg = await page.locator(".work-modal__scroll img").getAttribute("src");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    const closed = await page.evaluate(() => !document.querySelector(".work-modal")?.open && (document.activeElement?.textContent || "").includes("Café de barrio"));
    ok("Project viewer opens, switches to phone, closes with Escape and returns focus", opened && phoneImg === "/work/cafe-m.webp" && closed, phoneImg || "");
    await cards.nth(3).click();
    await page.waitForTimeout(500);
    const real = await page.evaluate(() => [!!document.querySelector(".work-modal video"), document.querySelector(".work-modal__live")?.getAttribute("href")]);
    ok("Real landing plays its recording and links to the live site", real[0] && real[1] === "https://matiasbellido.vercel.app/bellido-asesoramientos", String(real[1]));
    await page.keyboard.press("Escape");

    const diag = await page.locator(`a[href^="${WA}"][data-cta="Agendar diagnóstico"]`).evaluateAll((as) => as.map((a) => [a.dataset.where, a.href]));
    ok(
      "Every 'Agendar diagnóstico' CTA opens WhatsApp with the diagnosis message",
      diag.length >= 3 && diag.every(([, h]) => decodeURIComponent(h).includes("agendar el diagnóstico gratuito de 15 minutos")),
      diag.map(([w]) => w).join(", ")
    );

    // Investment (05, the only place with prices): two cards, the split next to the price, no invented claims.
    await page.evaluate(() => document.getElementById("inversion").scrollIntoView({ behavior: "instant" }));
    const isoBefore = await page.evaluate(() => document.querySelector(".iso3d")?.dataset.state);
    const priceTxt =await page.locator("#inversion .pc__price").allTextContents();
    ok("Pricing: landing from USD 550 and corporate site from USD 790", priceTxt.length === 2 && /550/.test(priceTxt[0]) && /790/.test(priceTxt[1]) && priceTxt.every((t) => /desde/.test(t)), priceTxt.join(" | "));
    const splits = await page.locator("#inversion .pc__split").allTextContents();
    ok("The 50 % / 50 % split sits next to each price, as half of it (275 and 395)", /50\s?%/.test(splits[0]) && /275/.test(splits[0]) && /395/.test(splits[1]) && /online/.test(splits[0]), splits.join(" | ").replace(/\s+/g, " "));
    const invTxt = await page.locator("#inversion").innerText();
    ok("The step up is computed (USD 240), the badge says who it is for, nothing claims popularity", /240/.test(invTxt) && /Para marcas con varios servicios/.test(invTxt) && !/Más elegido|más popular|Recomendado/i.test(invTxt));
    ok("Social and creator work is a plan made in the free diagnosis, with no price", /Plan a medida según tus objetivos/.test(invTxt) && !/650|1\.100/.test(invTxt));
    const priceWa = await page.locator('#inversion a[data-where="pricing-landing"], #inversion a[data-where="pricing-corporativo"]').evaluateAll((as) => as.map((a) => decodeURIComponent(a.href)));
    ok("Each format has its own WhatsApp CTA", priceWa.length === 2 && priceWa[0].includes("landing") && priceWa[1].includes("sitio corporativo"), String(priceWa.length));
    ok("The full comparison is closed until asked for, then lists both formats", (await page.locator("#inversion details.webs__more").getAttribute("open")) === null);
    await page.locator("#inversion .webs__more summary").click();
    const formats = await page.locator("#inversion .webs__table thead .webs__name").allTextContents();
    ok("Opened, the comparison table lists landing page and corporate site", formats.join("|") === "Landing page profesional|Sitio corporativo", formats.join(" | "));

    // The close: the inline form opens a WhatsApp chat with the message written, the mail is the new one.
    await page.evaluate(() => document.getElementById("hablemos").scrollIntoView({ behavior: "instant" }));
    const close = page.locator("#hablemos");
    ok("Close has the inline form (brand, what to boost, WhatsApp) and says what the 15 minutes give", (await close.locator("form input").count()) >= 5 && /plan de acción concreto en 15 min/.test(await close.innerText()) && !/Cupos limitados/i.test(await close.innerText()));
    await close.getByRole("button", { name: /Agendar diagnóstico gratuito/ }).click();
    ok("An empty form blocks with a message", (await close.locator('[role="alert"]').count()) === 1);
    await close.getByLabel("Tu marca o rubro").fill("Barbería Prueba");
    await close.getByLabel("Tu WhatsApp").fill("11 6830 0606");
    await close.getByText("Redes & Creadores", { exact: true }).click();
    const [popup] = await Promise.all([page.context().waitForEvent("page", { timeout: 8000 }).catch(() => null), close.getByRole("button", { name: /Agendar diagnóstico gratuito/ }).click()]);
    const popUrl = popup ? decodeURIComponent(popup.url()) : "";
    if (popup) await popup.close().catch(() => {});
    const sentUrl = decodeURIComponent((await close.getByRole("link", { name: /Abrir de nuevo/ }).getAttribute("href")) || "");
    ok("The form builds a WhatsApp message with the brand, the need and the number", sentUrl.startsWith(WA) && /Barbería Prueba/.test(sentUrl) && /Redes & Creadores/.test(sentUrl) && /11 6830 0606/.test(sentUrl), popUrl.slice(0, 60) || sentUrl.slice(0, 60));
    ok("Close shows the studio mail and links to the full form", (await close.locator('a[href="mailto:hola@avra.com.ar"]').count()) === 1 && (await close.getByRole("link", { name: "Formulario completo" }).getAttribute("href")) === "/contacto");
    ok("The old address is gone from the page", !(await page.content()).includes("avra.digital.studio"));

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
    // The story on a phone: a card with Anterior / Siguiente instead of the list.
    ok("Story on phones: a card with controls, not the list", (await page.locator(".sg-card").isVisible()) && !(await page.locator(".sg-steps").isVisible()) && (await page.getByRole("button", { name: "Anterior" }).isDisabled()));
    await page.getByRole("button", { name: "Siguiente" }).click();
    ok("Siguiente moves to act 2 and turns the auto-advance off", (await page.locator(".sg").getAttribute("data-act")) === "2" && (await page.locator(".sg-wrap").getAttribute("data-auto")) === "false");
    // Prices on a phone: one card behind a segmented switch.
    await goTo("#inversion");
    const cardsShown = () => page.locator("#inversion .pc").evaluateAll((els) => els.map((e) => getComputedStyle(e).display !== "none").join());
    ok("Prices on phones: one card at a time behind a segmented switch", (await cardsShown()) === "true,false" && (await page.locator(".pc-tabs").isVisible()));
    await page.locator(".pc-tabs button").nth(1).click();
    ok("The switch shows the corporate site with its price and split", (await cardsShown()) === "false,true" && /790/.test(await page.locator("#inversion .pc[data-on='true'] .pc__price").innerText()) && /50\s?%/.test(await page.locator("#inversion .pc[data-on='true'] .pc__split").innerText()));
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
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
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
    // The story keeps still: no auto-advance (the timer is a CSS animation and there is none), and every control works.
    const a0 = await page.locator(".sg").getAttribute("data-act");
    await page.waitForTimeout(8500);
    const a1 = await page.locator(".sg").getAttribute("data-act");
    ok("Reduced motion: the story does not advance by itself", a0 === "1" && a1 === "1", `${a0} -> ${a1}`);
    await page.locator(".sg-step").nth(1).click();
    ok("Reduced motion: the story still answers to clicks", (await page.locator(".sg").getAttribute("data-act")) === "2");
    const introShown = await page.evaluate(() => getComputedStyle(document.querySelector(".intro")).display);
    ok("Reduced motion: brand intro not shown", introShown === "none");
    const moving = await page.evaluate(
      () => document.getAnimations().filter((a) => a.effect?.target?.closest?.(".story, .services, .steps, .marquee, .hero")).length
    );
    ok("Reduced motion: story, pillars, steps, band and hero do not animate", moving === 0, `${moving} animations`);
    const still = await page.evaluate(() => {
      const s = document.getElementById("como-trabajamos");
      const nums = [...s.querySelectorAll(".stp__num")].filter((n) => getComputedStyle(n).visibility === "visible").length;
      const water = getComputedStyle(document.querySelector(".sv--water .sv__media")).filter;
      const landing = getComputedStyle(document.querySelector(".sg-landing")).opacity;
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
