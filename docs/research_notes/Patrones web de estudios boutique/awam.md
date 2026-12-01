# awam.lat: design and conversion teardown (reference for AVRA)

Scope and method: the home page was fetched 3 times with different extraction prompts (structure, copy, links and headings). Seven linked pages were also fetched: /como-funciona, /como-funciona/atencion-con-ia, /para-peluquerias, /seguridad, /about, /agendar-reunion and /calculadora-costo-whatsapp. I also fetched the press article the home links to. Snapshot date: 2026-12-01. AWAM is not a studio. It is a SaaS that sells an AI WhatsApp/Instagram sales agent plus a management panel to Argentine shops, so its patterns transfer to AVRA only partly. The fetch tool returns a model-summarized markdown version of each page, so verbatim strings may have small errors, and visual design (colour, type, motion, CTA visual weight) could not be observed. No fetched page contained instructions aimed at AI agents or automated readers. Phrases like "Reglas para tu agente" describe the product's own AI agent, not instructions to me.

## 1. What is the exact section order and what job does each section do?

### Takeaway
The home is a long SaaS sales page. It runs hero with two CTAs, then a "what happens next" reassurance line, then a product mockup, then a one-line proof figure, then a 3-step self-setup, then capability blocks, integrations, testimonials, press, public pricing, FAQ, a screenshot gallery and a closing CTA. Every inner page reuses the same skeleton (hero, concrete blocks, FAQ, "Mirá también", the same signature closing line), and every nav item carries a one-line description.

### Cited Findings
**Home section order (top to bottom) and the job each section does**
- 0. "Saltar al contenido" skip link (to #main-content), logo, and a "Producto" mega-menu plus a top-level "Precios" link (/#planes) — [awam.lat](https://www.awam.lat/)
- 1. Hero. The H1 is "Tu comercio, atendido por IA." The subhead chains four verbs: answers on WhatsApp/Instagram, builds the order, sends the payment link, records the sale in your panel. The CTAs are "Demo por WhatsApp" and "Arrancar ya", with the microcopy "Prueba de 7 días gratis, sin tarjeta." Job: state the outcome and give two entry doors (talk or self-serve) — [awam.lat](https://www.awam.lat/)
- 2. An unheaded secondary CTA block with "Escribinos por WhatsApp" and "Probar gratis". It promises the reply will contain "el link de la prueba o dos horarios para hablar". Job: say what happens after you click, which lowers the fear of contacting them — [awam.lat](https://www.awam.lat/)
- 3. Hero product mockup. A panel labelled "awam.lat/panel" with sales KPIs sits next to a simulated WhatsApp chat with the fictional shop "Ámbar Indumentaria". A 4-item list follows (Ventas / Panel / Asistente / Soporte), one short line each. Job: show the product instead of describing it — [awam.lat](https://www.awam.lat/)
- 4. A one-line proof figure: "Más de 15.000 ventas y 87 comercios con AWAM". Job: early proof right after the demo — [awam.lat](https://www.awam.lat/)
- 5. H2 "Lo dejás andando vos, en tres pasos." Three steps: Creás tu cuenta, Cargás tus productos, Conectás WhatsApp. There is a mock setup form and a "Tu agente ya está listo" card, plus the subtext "Sin reunión y sin tarjeta, con 7 días para probarlo." Job: kill the "this will be hard to set up" objection — [awam.lat](https://www.awam.lat/)
- 6–9. H2 "Qué hace AWAM por tu comercio." holds H3 blocks: "Vende por WhatsApp e Instagram, las 24 horas." and "Todo tu negocio, en un panel." Next comes the H2 "Y se ocupa del resto." with 3 H3 blocks: multichannel publishing, abandoned-sale recovery and order fulfilment. Each block has a mockup. Job: show capabilities as outcomes — [awam.lat](https://www.awam.lat/)
- 10. H2 "Se conecta con lo que ya usás." Eight logos: WhatsApp, Instagram, Mercado Pago, Mercado Libre, Tiendanube, ARCA, Google Calendar and Gmail. Job: tie the product to the local tools the merchant already trusts and uses — [awam.lat](https://www.awam.lat/)
- 11. H2 "Lo que dicen los comercios." Four testimonials with names, businesses and photos: Mónica (Futura Mamá), Benjamín Jaber (Big Sur Mates), Federico Raizman (Federico Textil) and Gonzalo Paz (Facto Barber). The 15.000/87 figures are repeated in the header — [awam.lat](https://www.awam.lat/)
- 12. "Salimos en": a link to a Universidad de San Andrés news article. Job: third-party credibility — [awam.lat](https://www.awam.lat/)
- 13. H2 "Probalo gratis. Pagá cuando venda." Monthly/annual toggle, 4 plans and an expandable comparison table ("Ver la comparación completa") — [awam.lat](https://www.awam.lat/)
- 14. H2 "Preguntas frecuentes." Seven questions in an accordion (see Q3) — [awam.lat](https://www.awam.lat/)
- 15. A screenshot gallery of about 20 repeated panel images with no text — [awam.lat](https://www.awam.lat/)
- 16. H2 "Tu próximo cliente ya te está escribiendo." Closing CTA "Probar 7 días gratis" with the microcopy "Sin tarjeta. ¿Preferís hablar antes?" and "Seguís usando tu WhatsApp." — [awam.lat](https://www.awam.lat/)
- 17. Footer: tagline, Instagram and WhatsApp icons, link groups (Conocé AWAM, Vender y atender, Gestionar el negocio, Rubros, Recursos, Compañía), Términos, Privacidad and "© 2026 AWAM". The link groups appear twice in the extracted text, once in a mobile layout and once in a desktop layout — [awam.lat](https://www.awam.lat/)
- Heading levels (inferred from the extraction, not verified in the HTML): one H1 (hero), H2 per section, H3 for sub-blocks and plan names — [awam.lat](https://www.awam.lat/)

**Navigation: every item has a one-line description**
- The mega-menu groups are: Conocé AWAM (5 items), Vender y atender (7), Gestionar el negocio (6), Nuevo (3 promo cards, one with a customer review), Rubros (10 industries in 3 sub-groups), "Tu rubro" (2 WhatsApp catch-alls), Recursos (Blog, Centro de ayuda, Comparativas, 2 free tools) and Precios. That is about 35 entries. All have a subtitle except "Precios" — [awam.lat](https://www.awam.lat/)
- Example nav subtitles, which are concrete and written in the merchant's own vocabulary:
  - Cómo funciona: "Una venta de punta a punta, en cuatro pasos."
  - Indumentaria: "Talles, colores y stock en cada respuesta."
  - Reportes y asistente: "Preguntale a tu negocio y te contesta."
  - Calculadora de WhatsApp: "Cuánto te cobra Meta por mes."
  - [awam.lat](https://www.awam.lat/)
- Catch-all nav cards written in the prospect's own voice: "Tengo una ferretería, ¿me sirve?" (answered "¡Sí! Te mostramos cómo.") and "¿No ves tu rubro?". Both go to WhatsApp — [awam.lat](https://www.awam.lat/)

**Linked pages and their structure**
- /como-funciona: H1, then the H2 "Así se ve una venta con AWAM.", then four numbered H3 steps (La IA atiende → Cobrás y facturás → Todo queda anotado → El pedido sale listo), then linked feature cards, then the closing line "Esta noche alguien te va a escribir. Que le contesten." It has no FAQ and no breadcrumbs — [awam.lat/como-funciona](https://www.awam.lat/como-funciona)
- /como-funciona/atencion-con-ia is labelled "Paso 1 de 4". It contains capability blocks, a "La configurás con tus palabras" block (rule editor), a "Vos tomás la charla cuando quieras" block (human handoff), a 4-question FAQ, "Mirá también" and the closing CTA. It ends with a "Sigue: Cobrás y facturás" link, which turns the docs into a linear tour — [awam.lat/como-funciona/atencion-con-ia](https://www.awam.lat/como-funciona/atencion-con-ia)
- /para-peluquerias (an industry page) has its own hero, "Tu peluquería da turnos por WhatsApp mientras vos atendés.", then 2 scenario blocks with industry-specific chats, then a "También incluye" tile set, a plan-availability note, a "Cómo elegir" mini-Q&A, a 3-question FAQ, "Mirá también" and the same closing line — [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)
- /about: "Somos AWAM…", then 3 pillars ("WhatsApp primero", "Vos decidís", "Hecho en Argentina"), then a mission line ("Que ningún comercio pierda una venta por no llegar a responder."), then a problem/solution text and the closing CTA. It has no founders, no legal entity, no CUIT and no address — [awam.lat/about](https://www.awam.lat/about)
- /seguridad: hero "Tus datos y los de tus clientes, cuidados.", then 6 protection items, a "Lo que hacemos y lo que no." list, a vulnerability-report email, a 4-question FAQ and the closing CTA — [awam.lat/seguridad](https://www.awam.lat/seguridad)

**Accessibility affordances observed**
- The skip link "Saltar al contenido" → #main-content appears on the home and on /como-funciona — [awam.lat](https://www.awam.lat/); [awam.lat/como-funciona](https://www.awam.lat/como-funciona)
- Descriptive alt text on many screenshots (for example, a phone view of the panel showing monthly sales and money owed) and on testimonial photos. Integration logos, avatars and some screenshots have empty alt — [awam.lat](https://www.awam.lat/)
- The footer Instagram and WhatsApp icons are icon-only, with no visible text — [awam.lat](https://www.awam.lat/)
- The mockups contain fake browser chrome (a Safari-style bar and a "Buscar⌘K" field) that is decorative, not functional — [awam.lat](https://www.awam.lat/)

### Inferences
- The structure follows a strict "show, prove, de-risk, price, answer, ask again" order. Proof (the figure line) comes right after the first mockup rather than at the end, and pricing comes before the FAQ, so the FAQ handles post-price doubts.
- The nav subtitles act as a second value proposition. A visitor who only opens the menu learns what each part does. For AVRA, with 3 services, a small menu with 3 described items (plus "Precios" and "Contacto") would carry the same benefit without AWAM's 35-item weight.
- Repeating the same closing line on every page gives the site a signature, and the CTA block never has to be rewritten.
- Mockup text was extractable as text (for example "Buscar⌘K"), which suggests at least part of the UI is coded HTML rather than flat images. Other parts are images with alt text. This is not confirmed.

### Gaps
- I could not observe visual hierarchy, colours, type, motion, sticky header behaviour, or which CTA is visually primary.
- Mobile layout, Core Web Vitals, page weight and the keyboard/ARIA behaviour of the mega-menu, accordion and pricing toggle were not measured.
- /alternativas, /blog, /contact, /docs, /terms-of-service and /privacy-policy were not fetched.

## 2. How is the product demo presented and why does it beat illustration?

### Takeaway
There is no video and no interactive sandbox. The demo is realistic product UI, as mockups and screenshots, running believable Argentine scenarios (named shop, real carriers, peso prices, sizes, cities). It is paired chat-plus-panel, so the visitor sees cause and effect. The live demo is offered as a human channel: WhatsApp or a 30-minute Cal.com video call.

### Cited Findings
- Hero: a simulated WhatsApp chat with "Ámbar Indumentaria" sits next to the panel. The customer asks about a jacket, its stock and price, then gets a photo and a Mercado Pago link. Next they ask about jeans and shipping to Córdoba. The shipping quote is $8.400 via Andreani, and the chat says "nos quedan 2 en talle M" — [awam.lat](https://www.awam.lat/)
- The panel mockup is labelled "últimos 30 días" and shows sales of $ 1,86 M (▲ 32 %, 51 ventas), a profit margin of 48,2 %, an average ticket of $ 36.465, and a channel split of WhatsApp 62% / Instagram 27% / Mostrador 11% — [awam.lat](https://www.awam.lat/)
- Other mockups show a desktop and mobile panel, Mercado Libre/Tiendanube publications, WhatsApp campaigns, order picking on a tablet ("21 de 42 productos agarrados"), stock, a 3-step onboarding form and an owner-assistant chat. A ~20-image gallery closes the page. The page has no video and no interactive demo — [awam.lat](https://www.awam.lat/)
- None of these mockups is labelled as sample data. No "datos de ejemplo" note was found — [awam.lat](https://www.awam.lat/)
- /como-funciona shows the effect of a sale through a stock before/after pair, "Antes de la venta" vs "Después, sin cargar nada", plus images of a payment-confirmed ticket and a packed box — [awam.lat/como-funciona](https://www.awam.lat/como-funciona)
- /atencion-con-ia uses 3 annotated inbox screenshots: a stock, price and payment-link reply; a shipping quote for Rosario; and a human taking over after the AI announces the handoff — [awam.lat/como-funciona/atencion-con-ia](https://www.awam.lat/como-funciona/atencion-con-ia)
- The industry page tailors the demo. A barbershop chat books "corte y barba" at $14.000 with "Nico" at 10:30. A salon chat books a colour with a $10.000 seña and a pre-visit instruction. The panel shows per-stylist columns (Nico, Sofi, Mati) — [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)
- The live demo is a 30-minute video call booked through Cal.com (fallback cal.com/awam-ai/30min) with no form fields. Microcopy: "Sin compromiso", "Respuesta humana", "Implementación acompañada", "¿No carga? Abrir el calendario aparte" — [awam.lat/agendar-reunion](https://www.awam.lat/agendar-reunion)

### Inferences
- Why this beats illustration:
  1. The visitor sees the actual interface they will use, so the "what do I get" question is answered visually.
  2. The scenarios use the merchant's own world (talles, seña, Andreani, Mercado Pago, Córdoba), so the prospect recognises their own day.
  3. Pairing the chat with the panel shows the whole result (message → sale recorded → stock deducted) rather than a feature list.
  4. Per-industry scenarios make the product feel built for this specific shop.
- Risk: the KPI mockups (+32 %, 48,2 % margin, the channel split) read like real performance data and carry no "sample data" label. A careful visitor could take them as AWAM results. For AVRA's Vision Intelligence, whose site data is simulated, copying this without a visible "Datos simulados" label would cross into misleading territory.
- AVRA equivalents:
  - Vision Intelligence: a dashboard mockup showing a fictional store's people counts by hour and zone, labelled as simulated, next to a "what the camera sees" panel (anonymous blobs or count lines, no faces).
  - Digital Experience: real pages AVRA built, even if they are its own site or demos.
  - Growth: a campaign report mockup, labelled as an example.

### Gaps
- I could not confirm which mockups are coded HTML and which are images, or whether any of them animate.
- I did not verify whether the gallery images lazy-load or how much weight they add.

## 3. Which FAQ questions exist and which buying objection does each one neutralize?

### Takeaway
The home FAQ has 7 questions written in the buyer's own words. They target switching cost, loss of control, AI capability, spam or brand risk, channel coverage, owner value and scale. The answers are concrete: limits, numbers and honest "no"s. Price is not in the FAQ because it is shown openly above it. Inner pages carry their own FAQs, which state plainly what the product does not do.

### Cited Findings
**Home FAQ (questions verbatim) → objection it neutralizes → how the answer works**
- 1. "¿Tengo que dejar de usar WhatsApp Business?"
  - Objection: switching cost and fear of losing their number or app.
  - Answer: no. The official Meta connection lets you keep using the app on your phone while AWAM answers from the same number.
  - [awam.lat](https://www.awam.lat/)
- 2. "¿Qué pasa si quiero tomar una conversación?"
  - Objection: losing control to a bot.
  - Answer: you can take over any chat, and the team sees the history in the same inbox.
  - [awam.lat](https://www.awam.lat/)
- 3. "¿La IA realmente puede vender?"
  - Objection: scepticism about what the AI can actually do.
  - Answer: a concrete list (checks stock and price, shows photos, builds the order, sends payment links, quotes shipping, books appointments), "depending on setup".
  - [awam.lat](https://www.awam.lat/)
- 4. "¿No molesta que les vuelva a escribir?"
  - Objection: annoying customers or damaging the brand.
  - Answer: each automation must be turned on by the owner. The cap is 2 messages per client per week, sent 9–21 h by default. Nothing goes out after a purchase or a handoff, and Meta templates are required after 24 h.
  - [awam.lat](https://www.awam.lat/)
- 5. "¿Funciona con Instagram y Messenger?"
  - Objection: channel coverage.
  - Answer: yes, in the same inbox. AI actions depend on the channel.
  - [awam.lat](https://www.awam.lat/)
- 6. "¿Qué puede hacer el asistente del dueño?"
  - Objection: what's in it for the owner, and is it safe.
  - Answer: the owner can query sales, stock and clients. For actions it asks for confirmation.
  - [awam.lat](https://www.awam.lat/)
- 7. "¿Puedo tener más de un empleado IA?"
  - Objection: scale, several brands or tones.
  - Answer: up to 8 agents, each with its own name, tone and schedule.
  - [awam.lat](https://www.awam.lat/)

**Inner-page FAQs with honest "no" answers**
- /atencion-con-ia:
  - "¿La IA puede guardarle un producto a un cliente?" → no (only appointments are reserved).
  - "¿Qué pasa si el cliente manda el comprobante de una transferencia?" → a person reviews it.
  - "¿Puede hacer descuentos o facturar?" → no, only the discounts and installments you configured.
  - [awam.lat/como-funciona/atencion-con-ia](https://www.awam.lat/como-funciona/atencion-con-ia)
- /para-peluquerias:
  - "¿Sirve si cada uno del equipo tiene su agenda?" → yes, slots are shown per person.
  - "¿Manda recordatorios del turno?" → no automatic reminders today.
  - "¿Cobra la seña solo?" → no. The booking stays unconfirmed until the owner confirms payment.
  - [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)
- /seguridad: a 4-question FAQ covers:
  - where the data is stored: Railway plus Neon PostgreSQL, in Virginia, USA
  - who sees conversations
  - deletion: anonymisation, with fiscal data retained as the law requires
  - "¿Tiene SOC 2 o ISO 27001?": answered "not currently"
  - [awam.lat/seguridad](https://www.awam.lat/seguridad)
- The free calculator FAQ handles cost objections. Its answers say AWAM plans do not include Meta's message fees and that each number gets 1,000 free service replies per month — [awam.lat/calculadora-costo-whatsapp](https://www.awam.lat/calculadora-costo-whatsapp)

### Inferences
- The questions are phrased as the buyer would actually say them ("¿No molesta…?", "¿realmente puede…?"), not as marketing. That makes the FAQ feel like a conversation rather than a brochure.
- Answering with hard limits (2 a week, 9 to 21 h, 8 agents) and admitting what is missing (no reminders, no SOC 2) builds more trust than vague reassurance. For a studio without clients this kind of honesty is a cheap trust signal.
- Likely AVRA FAQ equivalents:
  - Pricing: "¿Qué incluye el precio desde USD 550?", "¿Pago en pesos?"
  - Process: "¿Cuánto tarda?", "¿Qué necesito darles?", "¿Qué pasa si no me gusta?"
  - Ownership: "¿El sitio es mío?"
  - Vision Intelligence: "¿Las cámaras graban caras?", "¿Es legal contar personas?", "¿Necesito cámaras nuevas?"
  - Trust: "¿Tienen clientes?", answered honestly.
  - These are suggestions derived from AWAM's pattern, not AWAM content.

### Gaps
- The home FAQ does not cover data privacy or cancellation or contract terms. Those are only on /seguridad and possibly in the Terms, which I did not fetch.

## 4. What does the copy do well in Rioplatense Spanish (voseo, concreteness)?

### Takeaway
Consistent voseo, very short headlines (roughly 5–8 words, each ending in a period), body lines built from chains of concrete verbs and nouns from the merchant's day, and microcopy that removes one fear at a time. The tone is informal and local (even "quilombo" survives in a testimonial) without being jokey.

### Cited Findings
- Voseo shows up everywhere:
  - "Lo dejás andando vos", "Creás tu cuenta", "Cargás tus productos", "Conectás WhatsApp" — [awam.lat](https://www.awam.lat/)
  - "Probalo gratis. Pagá cuando venda." — [awam.lat](https://www.awam.lat/)
  - "Pedí tu demo por WhatsApp" — [awam.lat/como-funciona](https://www.awam.lat/como-funciona)
  - "Vos decidís" — [awam.lat/about](https://www.awam.lat/about)
- Home H2/H1 lengths, counted from the extracted headings:
  - "Tu comercio, atendido por IA." (5 words)
  - "Lo dejás andando vos, en tres pasos." (7)
  - "Se conecta con lo que ya usás." (7)
  - "Tu próximo cliente ya te está escribiendo." (7)
  - "Probalo gratis. Pagá cuando venda." (5)
  - All end with a period.
  - [awam.lat](https://www.awam.lat/)
- The hero subhead chains 4 verbs in sequence (contesta, arma, manda, anota), describing the process as the promise — [awam.lat](https://www.awam.lat/)
- The 4-item list under the mockup gives one short line per function, for example "Le preguntás cómo va el negocio y anota ventas." — [awam.lat](https://www.awam.lat/)
- Signature closing line on every inner page: "Esta noche alguien te va a escribir. Que le contesten." — [awam.lat/como-funciona](https://www.awam.lat/como-funciona); [awam.lat/seguridad](https://www.awam.lat/seguridad); [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)
- Fear-removing microcopy:
  - "sin tarjeta", "Seguís usando tu WhatsApp." — [awam.lat](https://www.awam.lat/)
  - "Si no es para vos, no pasa nada." — [awam.lat/como-funciona/atencion-con-ia](https://www.awam.lat/como-funciona/atencion-con-ia)
  - "Si te trabás, te ayudamos por WhatsApp." — [awam.lat](https://www.awam.lat/)
- Testimonials keep colloquial voice:
  - Federico Raizman: "Antes era un quilombo"
  - Mónica (Futura Mamá): "Tenía miedo de que mis clientas sintieran que les contestaba un robot"
  - None of the quotes contains a number.
  - [awam.lat](https://www.awam.lat/)
- Prefilled WhatsApp messages are written in the visitor's voice: "Hola! Quiero pedir la demo de AWAM para mi negocio." — [awam.lat](https://www.awam.lat/)

**Copy patterns, described in my own words**
- Possessive outcome headline: "your [thing], [already solved]". The noun the reader owns comes first, then the result as a past participle, then a full stop.
- Verb-chain subhead: 3–4 present-tense verbs in the order the work happens, so the sentence doubles as a mini how-it-works.
- Two-beat imperative slogan: an action plus a low-risk condition, each as its own sentence ("Probalo gratis. Pagá cuando venda.").
- Time-specific scene closer: a concrete moment ("esta noche") and a person who is about to act, followed by a Rioplatense subjunctive wish ("Que…") instead of a hard sell.
- "Vos" as control marker: steps and pillars put the owner as subject ("Lo dejás andando vos", "Vos tomás la charla cuando quieras"). This answers the fear of losing control through grammar.
- Prospect-voiced question as a nav item or CTA, in first person ("Tengo una ferretería, ¿me sirve?"), answered with a short yes and an offer to show.
- Unit translation: abstract quotas restated as daily reality (300 conversations a month becomes "unas 10 consultas por día") — [awam.lat](https://www.awam.lat/)

### Inferences
- What makes it work: almost every sentence names something visible or countable (link de pago, talle M, seña, Andreani). There are almost no adjectives like "innovador" or "potente".
- The period-ended short headline is a strong, repeatable formula that AVRA could adopt across its 3 services.
- "Quilombo" works because it sits inside a customer quote. AVRA should keep that register out of its own institutional voice unless it is quoting someone.

### Gaps
- I could not verify the exact punctuation of every string, because the extractor may normalise punctuation.
- I did not analyse blog copy.

## 5. Which real figures appear and how are they framed?

### Takeaway
There is only one pair of business figures: "+15.000 ventas" and "87 comercios". It appears twice on the home, with no date and no counting note. It matches a university-republished press article from November 2026, which acts as the external backing. Every other number is either pricing (very transparent, USD with ARS) or unlabelled mockup data.

### Cited Findings
**The business figures and their external backing**
- "Más de 15.000 ventas y 87 comercios con AWAM" appears right after the hero mockup, and again as "+15.000 ventas con AWAM" / "87 comercios" in the testimonials header. There is no date, no "actualizado" stamp and no footnote on how sales are counted — [awam.lat](https://www.awam.lat/)
- The press link goes to a UdeSA news piece headlined "Fran Lebrero: el joven de 21 años que… ya llega a 87 comercios" — [awam.lat](https://www.awam.lat/)
- The article itself:
  - dated 5 Nov 2026, republished from *El Debate*
  - names co-founders Fran Lebrero (21, AI engineering student at UdeSA, handles the tech) and Lucio Michanie (20, handles sales)
  - reports 87 businesses and more than 15,000 sales on the platform, with the first code written on 15 March 2026
  - says growth came through referrals, including wholesale clothing sellers on Avenida Avellaneda in Flores
  - quotes Michanie: "cada mensaje sin respuesta es una venta perdida"
  - [UdeSA](https://www.udesa.edu.ar/noticias/fran-lebrero-el-joven-de-21-anos-que-desarrolla-inteligencia-artificial-y-ya-llega-87-comercios)
- Source conflict: a web search snippet suggested the article was about 795 days old. The fetched article page shows 5 Nov 2026, and I treat the primary page as authoritative — [UdeSA](https://www.udesa.edu.ar/noticias/fran-lebrero-el-joven-de-21-anos-que-desarrolla-inteligencia-artificial-y-ya-llega-87-comercios)
- /about has no customer, sales or years figures. Its only number is the trial offer — [awam.lat/about](https://www.awam.lat/about)

**Pricing figures**
- Plans:
  - Prueba: USD 0 for 7 days, no card, 100 conversations
  - Inicial: USD 49/month or ARS 75.900/month; 300 conversations, 1 number, 1 user
  - Pro ("Recomendado"): USD 119/month or ARS 184.900/month; 2.000 conversations, up to 3 numbers and 10 users
  - Empresa: custom pricing
- Annual billing is "10% menos". Extra conversations cost USD 10 per 100.
- Footnote: "Pagás en pesos; el precio en dólares es de referencia." Meta bills messages separately.
- [awam.lat](https://www.awam.lat/)
- One extraction noted that the comparison table may conflict with the plan copy. It lists some features as included in the trial but not in Inicial, while the trial is described as "everything in Pro except campaigns". This is unconfirmed and could be an extraction artifact — [awam.lat](https://www.awam.lat/)

**Mockup, calculator and security figures**
- The mockup KPIs ($ 1,86 M, ▲ 32 %, 48,2 % margin, ticket $ 36.465, channel split 62/27/11) and the industry mock amounts carry no sample-data label — [awam.lat](https://www.awam.lat/); [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)
- The calculator sources its Meta rates from Meta's official per-country pricing, states they are valid from 01/10/2026, links to Meta, shows the formula, and outputs a USD and ARS estimate plus a recommended plan — [awam.lat/calculadora-costo-whatsapp](https://www.awam.lat/calculadora-costo-whatsapp)
- The security page gives technical specifics: AES-256-GCM for integration credentials, HTTPS, Railway and Neon hosting in Virginia, and Meta "Tech Provider" status (self-declared) — [awam.lat/seguridad](https://www.awam.lat/seguridad)

### Inferences
- The figure framing is minimal: two round numbers, no time window, no method. Its credibility comes from a third party (a university site republishing a newspaper) that states the same numbers. That works well for AWAM. AVRA has no equivalent numbers yet and should not imitate the pattern with invented or vague figures.
- Real figures AVRA can honestly show:
  - public prices ("desde USD 550"), with what is included
  - delivery times and process steps
  - Vision Intelligence technical specs (for example anonymised counts, no image storage, if true)
  - any public benchmark it cites, with source and date, the way AWAM handles Meta rates.
- The "unas 10 consultas por día" translation is a reusable pattern. For example, AVRA could restate a monthly fee as a daily cost, or state a counting accuracy in terms of people per hour, as long as the claim is true and sourced.
- Possible (unverified) link: the "Futura Mamá" testimonial (a maternity store) may be the maternity clothing store in Flores from the founding story. The article does not name the store, so this is speculation.

### Gaps
- I found no explanation of how "ventas" are counted (for example orders created in AWAM vs paid sales), and no date on the home figures.
- The original *El Debate* article was not fetched.

## 6. What should a studio selling web, marketing and camera-based people counting to local businesses in Argentina borrow, and what should it avoid?

### Takeaway
Borrow these: described nav items, short voseo headlines, dual CTAs (WhatsApp with a prefilled message, plus a self-serve or booking option) with fear-removing microcopy, realistic scenario-based UI demos, an objection-led FAQ with honest "no"s, open pricing, a "lo que hacemos y lo que no" honesty list, and a form-free Cal.com booking. Avoid these: unlabelled mock KPIs, figure or testimonial patterns AVRA cannot back, a 35-item mega-menu, a text-less screenshot gallery, and an About page with no people or legal identity.

### Cited Findings
**Conversion mechanics observed**
- Primary and secondary CTAs:
  - Every page pairs a WhatsApp CTA ("Demo por WhatsApp" / "Pedí tu demo por WhatsApp") with a self-serve one ("Arrancar ya" / "Empezar ya" → /auth/sign-up) — [awam.lat](https://www.awam.lat/); [awam.lat/como-funciona](https://www.awam.lat/como-funciona)
  - The plan CTAs are "Empezar la prueba", "Elegir Inicial", "Probar Pro 7 días gratis" and "Hablemos por WhatsApp" (Empresa) — [awam.lat](https://www.awam.lat/)
- Contact channels:
  - WhatsApp wa.me links with prefilled text that changes by context (demo, general query, industry-specific) — [awam.lat](https://www.awam.lat/); [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)
  - Cal.com 30-minute video call with no form — [awam.lat/agendar-reunion](https://www.awam.lat/agendar-reunion)
  - Instagram, plus a /contact page
  - The home shows no email, phone or contact form — [awam.lat](https://www.awam.lat/)
- Trust signals:
  - aggregate figures, 4 named testimonials with photos (only one with a logo; none linked; no cities), the UdeSA press link and local integration logos — [awam.lat](https://www.awam.lat/)
  - a security page with specifics and an explicit "no SOC 2/ISO" — [awam.lat/seguridad](https://www.awam.lat/seguridad)
  - an About page with 3 pillars, including "Hecho en Argentina", but no founders, entity, CUIT or address — [awam.lat/about](https://www.awam.lat/about)
- Lead magnets: free tools in the nav (WhatsApp cost calculator, wa.me link and QR generator) that end in the same CTAs and recommend a plan — [awam.lat/calculadora-costo-whatsapp](https://www.awam.lat/calculadora-costo-whatsapp)
- The "Lo que hacemos y lo que no" list on /seguridad commits that AWAM does not sell data and does not train models on conversations. It also discloses that conversation text goes to third-party LLM providers and that support access is logged — [awam.lat/seguridad](https://www.awam.lat/seguridad)
- The security page does not mention Argentina's data protection law, even though data is hosted in the US — [awam.lat/seguridad](https://www.awam.lat/seguridad)

**Friction points and weaknesses observed**
- unlabelled mock data — [awam.lat](https://www.awam.lat/)
- empty alt on integration logos — [awam.lat](https://www.awam.lat/)
- icon-only footer links — [awam.lat](https://www.awam.lat/)
- footer link groups duplicated in the DOM — [awam.lat](https://www.awam.lat/)
- ~20 text-less gallery images — [awam.lat](https://www.awam.lat/)
- a possible inconsistency between the pricing table and the plan copy — [awam.lat](https://www.awam.lat/)
- testimonials without city or link — [awam.lat](https://www.awam.lat/)
- an About page missing the founders, who are publicly named in the press — [awam.lat/about](https://www.awam.lat/about); [UdeSA](https://www.udesa.edu.ar/noticias/fran-lebrero-el-joven-de-21-anos-que-desarrolla-inteligencia-artificial-y-ya-llega-87-comercios)
- the industry page admits a missing feature (no reminders), which is honest but also a gap — [awam.lat/para-peluquerias](https://www.awam.lat/para-peluquerias)

### Inferences
**Borrow**
1. Nav with one-line descriptions per item. With AVRA's 3 services, each item can say the result in the client's words (for example, a line on Vision Intelligence about knowing how many people come in per hour, anonymously). Keep the menu to roughly 5 entries.
2. Hero formula: a short possessive-outcome H1 ending in a period, a verb-chain subhead, two CTAs (WhatsApp with a prefilled message, plus "Ver precios" or "Agendar"), and one microcopy line removing the main fear. Add a line that says what the reply will contain, like AWAM's "link or two time slots".
3. Realistic UI demos built on local scenarios (a café in Palermo, a clothing store in Flores). For Vision Intelligence, show the real dashboard with a visible "Datos simulados" label and a fictional store name. This keeps AWAM's concreteness without its unlabelled-KPI risk.
4. A 3-step process section in voseo with the client as subject ("Nos contás…", "Ves la propuesta…", "Lo lanzamos…"), plus "Si te trabás…"-style support microcopy.
5. Open pricing with units translated into daily or monthly reality and a footnote on currency (USD reference / pesos). AWAM proves that showing prices on an Argentine SMB site is normal.
6. An objection-led FAQ with buyer-voiced questions and concrete limits. Admit what AVRA does not do yet.
7. A "Lo que hacemos y lo que no" block, especially for camera counting (no faces, no recordings, anonymous counts, where the data lives). AWAM shows this format works. AVRA should also name the Argentine legal framework that AWAM omits, checked against AVRA's own legal guidelines.
8. One signature closing line repeated on every page, AVRA's equivalent of "Esta noche alguien te va a escribir…".
9. Booking with no form (Cal.com embed plus a fallback link), plus the microcopy "Sin compromiso" and "Respuesta humana".
10. A small free tool as a lead magnet. For example, a foot-traffic or conversion-rate calculator for shops that shows its formula and the source and date of any external rate, as the WhatsApp calculator does.
11. A skip link and descriptive alt text on demo screenshots.

**Avoid**
1. KPI mockups that read as real results without a label.
2. Aggregate "X clientes / Y ventas" lines and testimonial blocks. AVRA has none and must not invent them. Replace them with process transparency, founder identity, the demo, public prices and any guarantee AVRA really offers.
3. A 35-item mega-menu and industry pages before there are industries with real work.
4. A gallery of repeated screenshots with no caption, which adds weight but does no job.
5. An About page without people and legal identity (founder name, location, and legal data as required).
6. Icon-only links without accessible names, and empty alt on logos that carry meaning.
7. Pricing tables that contradict plan descriptions. Run one consistency check before publishing.
8. Copying the SaaS-specific mechanics (free trial, "sin tarjeta", self-serve sign-up). A studio's equivalent low-risk entry is a free diagnostic call or a fixed-scope starter package, but only if AVRA actually offers one.

### Gaps
- No conversion data for AWAM (CTR, conversion rate) was found, so I cannot say which CTA performs better.
- I could not judge AWAM's visual design quality, load speed or mobile experience from text extraction.
- I did not check whether AWAM's legal pages meet Argentine consumer or data-protection requirements.
