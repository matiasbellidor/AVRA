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

    const svcBtn = page.getByRole("button", { name: "Servicios" });
    await svcBtn.click();
    await page.locator("header nav ul ul a").first().waitFor({ timeout: 3000 }).catch(() => {});
    const items = await page.locator("header nav ul ul a").count();
    ok("Services dropdown opens with 3 links (hover + click keeps it open)", items === 3, `${items} links`);
    await page.locator("header nav ul ul a").first().hover();
    ok("Dropdown stays open while moving into it", (await page.locator("header nav ul ul a").count()) === 3);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
    ok("Escape closes dropdown and returns focus", (await svcBtn.getAttribute("aria-expanded")) === "false" && (await page.evaluate(() => document.activeElement?.textContent?.trim())) === "Servicios");

    await page.evaluate(() => scrollTo(0, 0));
    await page.getByRole("link", { name: "Ver cómo funciona" }).click();
    await page.waitForTimeout(400);
    const worldTop = await page.evaluate(() => Math.round(document.getElementById("recorrido").getBoundingClientRect().top));
    ok("'Ver cómo funciona' scrolls to the journey", Math.abs(worldTop) < 120, `top=${worldTop}`);

    const dots = page.locator(".sw-route__dot");
    ok("Journey mounted with 5 scene buttons", (await dots.count()) === 5);
    await page.evaluate(() => window.scrollBy(0, 20));
    await dots.nth(2).click();
    await page.waitForTimeout(900);
    ok("Route dot 3 jumps to scene 3", (await dots.nth(2).getAttribute("aria-current")) === "step");
    const videos = await page.locator(".sw-root video").count();
    ok("No video loaded while clips are not generated (stills mode)", videos === 0);
    const fallbackHidden = await page.evaluate(() => getComputedStyle(document.querySelector(".world__fallback")).position === "absolute");
    ok("Server-rendered scene list hidden visually when the engine runs", fallbackHidden);
    const overlay = await page.locator(".sw-scene__overlay .ov-d text", { hasText: "SIMULACIÓN" }).count();
    ok("Scene 4 overlay carries the SIMULACIÓN label", overlay > 0);

    // Short form: empty submit, then a valid one.
    const form = page.locator("#hablemos form");
    await form.scrollIntoViewIfNeeded();
    await form.getByRole("button", { name: "Enviar consulta" }).click();
    const errs = await form.locator(".field__error").allTextContents();
    ok("Short form shows inline errors when empty", errs.length >= 3, errs.join(" | "));
    const focused = await page.evaluate(() => document.activeElement?.getAttribute("name"));
    ok("First invalid field receives focus", focused === "nombre", focused);
    await form.getByLabel("Nombre").fill("Prueba QA");
    await form.getByText("Web", { exact: true }).click();
    await form.getByLabel("WhatsApp o email").fill("11 2345 6789");
    await form.locator("input[name=consent]").check();
    await form.getByRole("button", { name: "Enviar consulta" }).click();
    if (NO_DESTINATION) {
      // Production build without FORM_WEBHOOK_URL: the form must admit it did not send.
      await page.getByRole("alert").filter({ hasText: "No pudimos enviarlo" }).waitFor();
      ok("No destination configured: honest error with WhatsApp fallback", (await page.getByRole("alert").getByRole("link", { name: "escribinos por WhatsApp" }).count()) === 1);
      ok("Typed data kept after the error", (await form.getByLabel("Nombre").inputValue()) === "Prueba QA");
    } else {
      await page.getByRole("status").filter({ hasText: "Listo." }).waitFor();
      ok("Short form success message", true, (await page.getByRole("status").filter({ hasText: "Listo." }).textContent()).trim());
    }

    const waLinks = await page.locator(`a[href^="${WA}"]`).evaluateAll((as) => as.map((a) => a.href));
    ok("WhatsApp links carry the prefilled message", waLinks.length > 0 && waLinks.every((h) => h.includes("text=Hola%20AVRA")), `${waLinks.length} links`);
    ok("No console errors on home", page.errors.length === 0, page.errors.join(" | "));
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
    await page.getByRole("button", { name: "Volver" }).click();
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
    ok("Header CTA hidden on phones (no overflow)", !(await page.locator("header").getByRole("link", { name: "Hablemos", exact: true }).isVisible()));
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
    await page.evaluate(() => document.getElementById("recorrido").scrollIntoView({ behavior: "instant" }));
    await page.evaluate(() => scrollBy(0, innerHeight * 2));
    await page.waitForTimeout(400);
    // Computed transform of every layer (base media and 2.5D float): none or the identity.
    const t = await page.evaluate(() =>
      [...document.querySelectorAll(".sw-scene__media, .sw-scene__float")].map((m) => getComputedStyle(m).transform)
    );
    ok("Reduced motion: journey stills do not zoom", t.length > 0 && t.every((x) => x === "none" || x === "matrix(1, 0, 0, 1, 0, 0)"), t.join(" "));
    const introShown = await page.evaluate(() => getComputedStyle(document.querySelector(".intro")).display);
    ok("Reduced motion: brand intro not shown", introShown === "none");
    await ctx.close();
  }

  await browser.close();
  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
