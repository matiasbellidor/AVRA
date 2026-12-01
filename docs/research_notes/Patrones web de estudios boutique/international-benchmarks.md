# International benchmarks: productized studio websites for AVRA

Pages fetched on 2026-12-01. WebFetch returns a model-made summary of each page, not raw HTML. Quotes are short and attributed, and CTA counts come from page text, so blocks duplicated for responsive or marquee layouts may be counted twice. No fetched page contained instructions aimed at an AI or reader (no commands, settings changes or data requests beyond ordinary forms).

## Which 2 studios, and why (selection)

### Takeaway
The two benchmarks are **Designjoy** (a productized design subscription with one public price) and **Krishna Solanki Designs (KSD), "Website in a Week"** (a founder-led UK Squarespace studio selling a fixed 5-page, 5-day site for a published £2,500 + VAT). I checked four other studios and rejected each: one is an agency rather than a small studio, one hides its prices, one could not show real clients, and one could not be fetched.

### Cited Findings
- **Designjoy:** a one-person studio (founder "Brett"), launched in 2017 and headquartered in Phoenix, Arizona. It says it keeps a "limited roster of clients" and sells one plan, "Monthly Club," at $4,995/month — [designjoy.co](https://www.designjoy.co/)
- **KSD:** founder-led ("FOUNDER-LED DIGITAL DESIGN STUDIO"), based in Cambridge, and says it has run for "nearly a decade." It shows Squarespace Marketplace Expert and Squarespace Circle badges and names four case-study clients (The Good Plant Company, Gray Matters, Avanzanite Bioscience B.V., Deeper Foundations) — [krishnasolankidesigns.com](https://www.krishnasolankidesigns.com/)
- **KSD's trading entity** is named in the footer as AariKiki Ltd. The offer page gives the price as £2,500 + VAT for up to 5 pages in 5 working days — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **Rejected: Redefine Web.** It publishes prices ($2,500 / $4,500 / $7,500 / from $12,000), but it calls itself a "data-driven digital marketing agency" and claims "300+ clients since 2021," so it is not a small independent studio. Several of its claims have no source (see anti-patterns) — [Redefine Web packages](https://redefineweb.com/services/small-business-website-packages/)
- **Rejected: Hedgehog Digital (Cornwall and London, "since 2010").** Its packages say "Scoped after discovery" and show no prices. The first FAQ question is "Why don't the packages have prices?" — [Hedgehog Digital packages](https://hedgehogdigital.co.uk/web-design-packages)
- **Rejected: Clear Day Studio.** It targets local businesses and publishes US$750 / US$1,250 / US$1,950. However, it calls itself "a new studio building our portfolio," names its founders by first name only, shows no testimonials, and its footer says "Portfolio pieces are studio design work," so the named "clients" may not be paying clients — [cleardaystudio.com](https://cleardaystudio.com/)
- **Not evaluated: coordinate.studio.** It returned HTTP 402 and could not be read.

### Inferences
- KSD sells to "established independent businesses, startups, and SMEs" rather than strictly to local shops, but it is the closest verifiable match to the brief: a small studio, a published price, a fixed scope and real named clients.
- Designjoy's audience is startups and brands that buy design continuously. It is a benchmark for how to present a productized offer, not for AVRA's price point.

### Gaps
- I did not check KSD against Companies House or Squarespace's Marketplace directory. Identity rests on the site's own footer, badges and case studies.
- I found no verifiable small studio that both targets brick-and-mortar local businesses and shows real client proof. The local-business studios I found (Clear Day, plus several on github.io or pages.dev hosting that came up in search) were new or showed only spec work.

## Page anatomy: section order, hero, CTAs and contact path

### Takeaway
Both pages follow the same arc: promise, then how it works or what's included, then the price, then the FAQ, then a call. Each runs one primary action through the whole page: Designjoy pairs buying with booking a call, and KSD has only the booking call.

### Cited Findings
**Designjoy, section order (11 sections)** — [designjoy.co](https://www.designjoy.co/)
1. Hero: "Design subscriptions for everyone." The subhead is "Pause or cancel anytime." The brand line is "One subscription to rule them all." Visuals are a product mockup and hand-drawn illustrations. There are no metrics in the hero.
2. "The way design should've been done in the first place": a 3-step how-it-works (Subscribe, Request, Receive), a note that the studio is founder-run, and client logos.
3. "It's 'you'll never go back' better": benefit cards (design board, flat monthly rate, speed, quality, flexibility, ownership).
4. Two testimonials (no heading), plus logo strips.
5. Awards strip (Product Hunt and Switchboard "Product of the Year" badges).
6. "We're talking 'Product of the Year' good.": a "Recent work" label and a button linking to an external Figma prototype. No portfolio images appear on the page.
7. "Apps, websites, logos & more": the list of services.
8. "One subscription, endless possibilities": a single pricing card.
9. "Frequently asked questions": 14 questions in an accordion.
10. "Book a 15-min intro call", with "Prefer to email?" and hello@designjoy.co.
11. "See if Designjoy is the right fit for you (it totally is)", then the footer (Phoenix HQ, terms and privacy hosted on Notion).
- **CTAs (from page text):** "See pricing" ×2, "Book a call" ×2, "Schedule now" ×1, "Join" ×2, "Join today" ×1 (opens a Stripe checkout), "See recent work" ×1, "Login" ×1 (Stripe billing portal), and an email link. That is two action paths, buy now or book a call, each repeated about twice. The two fetch summaries disagreed on whether the hero's buttons are "See pricing" and "Book a call" or "Start today / Join." Both appear near the top.
- **Contact path:** a 15-minute call or email. There is no contact form. A buyer can also check out directly through Stripe without talking to anyone — [designjoy.co](https://www.designjoy.co/)

**KSD "Website in a Week", section order (10 sections)** — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
1. Announcement bar promoting a course for designers ("Package your Services Course").
2. Hero: "Website in a week," with the subhead "Your website live in just 5 days." The hero has no button.
3. Price intro: "Small budget, big impact – in 5 days," with the price and the first CTA.
4. "What is Website in a Week?": the pain points it solves.
5. "What's included": the scope list.
6. "Benefits of investing in a Website in a Week": six benefits.
7. "HOW YOUR WEEK WILL WORK": a Monday-to-Friday schedule.
8. "Frequently Asked Questions": 12 questions.
9. Newsletter signup ("Get KSD in your inbox").
10. Footer: links, badges, social and legal links, and a Squarespace free-trial link.
- **CTAs:** "Book your 30-min complimentary discovery call" ×4 and a variant inside one FAQ answer ×1. Besides that there is only "Sign Up" (newsletter) and the footer Squarespace trial link, so in practice the page has one CTA.
- **Contact path:** the call is booked through Acuity Scheduling. The footer has an email address. The page has no contact form; the only form is the newsletter — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **KSD homepage, for context:** the hero reads "Squarespace website design and visual branding" with a founder photo and Squarespace badges, and has no hero CTA. Below it are "Tailored packages" and "Off-the-shelf packages" ("Designer for the Day" and "Website in a Week"), four case studies, the course promotion, a contact prompt, the blog and the newsletter. No prices appear on the homepage. CTAs are "Tell me more" ×5 and "Get in touch" ×1 — [krishnasolankidesigns.com](https://www.krishnasolankidesigns.com/)

### Inferences
- Both put the price in the main path. Designjoy links to it from the nav and hero ("See pricing"); KSD shows it in the second content block. On both pages the FAQ comes after the price, so it handles the doubts the price raises.
- Each page asks for one thing: KSD only for the call, Designjoy for a purchase or a call.

### Gaps
- Visual treatment (colors, type, motion, sticky header) could not be observed through text extraction. A screenshot pass with Playwright would settle it.
- Whether Designjoy's $5,995 is shown struck through was not confirmed by the text extraction.

## How do productized studios present price and scope so a non-technical owner understands it fast?

### Takeaway
They name the product after its scope ("Website in a Week," "Monthly Club"), show one price for it, and describe the scope in units an owner can count: pages, days, revisions, requests at a time, users. Each also lists what is excluded or what the client must supply.

### Cited Findings
- **Designjoy's one plan, "Monthly Club":** $4,995/month under a "Lifetime Discount - Limited Time" label, next to $5,995. The currency appears as "$" with no code — [designjoy.co](https://www.designjoy.co/)
- **Designjoy's scope in countable units:** "One request at a time," "Avg. 48 hour delivery," "Unlimited brands," "Webflow development," "Unlimited stock photos," "Up to 2 users," "Pause or cancel anytime" — [designjoy.co](https://www.designjoy.co/)
- **Designjoy's exclusions:** 3D, animated graphics (GIFs), video, document design, complex packaging, extensive print and InDesign documents — [designjoy.co](https://www.designjoy.co/)
- **Designjoy's pause rule:** unused days carry over. The FAQ works through a 31-day cycle in which 21 days are used and 10 are left for later — [designjoy.co](https://www.designjoy.co/)
- **KSD's price:** £2,500 + VAT, paid as a 50% deposit at booking and 50% before the Friday launch — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **KSD's scope:** up to 5 custom pages, a strategy call, a questionnaire, a Squarespace build, one revision round, mobile and tablet optimisation, basic SEO (titles, descriptions, alt text), a handover training video and a short post-launch support period (length not stated) — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **What KSD's client must supply:** final copy, photos and brand details before the week starts. Extra pages, extra revision rounds and ongoing support cost extra — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **KSD's schedule:** Mon–Tue strategy call and first design, Tue–Wed review and refinements, Thu–Fri build and launch by Friday — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **Comparison, Clear Day:** "One price. No monthly contract." Three tiers differ by page count (1 / up to 5 / up to 15). Clients can start for US$100, see the design, and pay the rest only if they approve; otherwise the US$100 is refunded. After year 1, hosting and changes cost US$29/month — [cleardaystudio.com](https://cleardaystudio.com/)
- **Comparison, Redefine Web:** tiers are defined by page caps (8 / 15 / 25 / unlimited) and week ranges, with a feature table under the cards — [Redefine Web packages](https://redefineweb.com/services/small-business-website-packages/)

### Inferences
- The fastest units for a non-technical owner are a calendar ("live by Friday," "48 hours"), a page count, and a price that says once or monthly. Both benchmarks put these on the price card or right next to it.
- Listing what the client must bring (copy, photos, logo) is part of the scope. KSD's 5-day promise only holds if those inputs are ready, and the page says so before the sale.
- For AVRA's three lines (web, growth, Vision Intelligence), each package card could carry one deliverable, one deadline, one price, what's included, what's not, and what the client brings.

### Gaps
- I could not confirm whether Designjoy's "Lifetime Discount - Limited Time" has a real end date.
- Designjoy's earlier tiers were not documented in this session, so the history of its pricing is not covered.

## Which objections do their FAQs answer, and in what order?

### Takeaway
Designjoy's FAQ starts with speed and how the service works and ends with money (refunds, a single month). KSD's starts with control after launch (can I edit it myself?) and the time it demands of the client, and ends with payment, refunds and how to book. Both put refunds near the end and answer them plainly. Neither hides a no-refund rule.

### Cited Findings
- **Designjoy FAQ order (14):**
  1. Speed
  2. Onboarding
  3. Who the designers are
  4. Request limits
  5. How pausing works
  6. Larger requests
  7. Design tools
  8. Webflow development
  9. How requests are made
  10. "What if I don't like the design?"
  11. Unsupported requests
  12. Single-request clients
  13. Refunds
  14. "Can I use Designjoy for just a month?"

  [designjoy.co](https://www.designjoy.co/)
- **Designjoy's guarantees:** revisions "until you're 100% satisfied," plus "Not loving it after a week? Get 75% back, no questions asked." The FAQ also says there are no refunds after the first week or for completed work. Onboarding runs through a Trello board, usually set up about an hour after subscribing — [designjoy.co](https://www.designjoy.co/)
- **KSD FAQ order (12):**
  1. Can I edit the site myself afterwards?
  2. How available do I need to be during the week?
  3. What's included?
  4. Can I add pages later?
  5. What happens after launch?
  6. Is it the right fit?
  7. What do I need ready?
  8. "How do you build it so fast?!"
  9. How does payment work?
  10. Anything to do in advance?
  11. Refund if I don't like the design?
  12. How do I book?

  [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **KSD's refund rule:** "refunds are not available once work has started." The page sells fixed price, a clear process and no scope creep as its commitments — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **Comparison, Hedgehog:** five questions, in this order: price ("Why don't the packages have prices?"), duration, which package, content writing, after launch. It also says it will not upsell ("we won't sell you a Store" when a smaller site will do) — [Hedgehog Digital packages](https://hedgehogdigital.co.uk/web-design-packages)
- **Comparison, Clear Day:** eight questions, starting with cost and then redesigns, custom vs template, phones, Google/local search, who writes content, contract and domain ownership. It states: "Nobody can honestly promise a position on Google, and we do not." — [cleardaystudio.com](https://cleardaystudio.com/)
- **Comparison, Redefine Web:** the FAQ opens with cost questions and ends with ownership at handoff. Its page commits to "no change orders during build," a launch date locked before design, and "Delay is on us." — [Redefine Web packages](https://redefineweb.com/services/small-business-website-packages/)

### Inferences
- The recurring objections, roughly in order:
  1. How fast?
  2. What exactly do I get?
  3. How much of my time does it take?
  4. Can I control or edit it afterwards, and do I own it?
  5. What if I don't like it?
  6. Refunds and contract
  7. How do I start?
- For AVRA's local owners, "do I own my domain and site?" and "do I have to write the copy and take the photos?" are worth putting early, as Clear Day and KSD do.
- An honest "we can't promise X" line (Clear Day on Google rankings) suits AVRA's growth and analytics packages, where outcome guarantees would be dishonest.
- Designjoy's two refund statements (75% back in week 1; no refunds after week 1) are consistent but take a second read. One sentence would be clearer.

### Gaps
- The full answer texts were summarized, not read verbatim, so tone and length per answer are not captured.

## How do they prove competence without fake metrics?

### Takeaway
Neither benchmark shows conversion or revenue numbers. Designjoy relies on a recognisable endorser, platform awards and client logos. KSD relies on named case-study clients, platform certification badges and how long it has been running. The rejected studios show the opposite: metrics with no baseline and spec work presented like client work.

### Cited Findings
- **Designjoy's proof:** two testimonials, one from Kevin O'Leary ("Design is everything, and these guys have nailed it."). It also shows Product Hunt and Switchboard "Product of the Year" badges and unlabeled logo strips. Its portfolio sits off-site in Figma, and the page has no client metrics — [designjoy.co](https://www.designjoy.co/)
- **KSD's proof:** four named case studies on the homepage, Squarespace Marketplace Expert and Circle badges, "nearly a decade," and speaking roles mentioned in blog posts. It describes itself as "award-winning" without naming an award. The offer page shows no testimonials, only a link to Google reviews — [krishnasolankidesigns.com](https://www.krishnasolankidesigns.com/), [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **Counter-example, Hedgehog:** "400%" "more visible in search, the average site we build," with no method or baseline. Its single testimonial is a Google review attributed to "TT H" — [Hedgehog Digital packages](https://hedgehogdigital.co.uk/web-design-packages)
- **Counter-example, Redefine Web:** its FAQ answers include unsourced figures, such as ADA letters "up 78% since 2020" and a Starter package paying back "inside 90 days." One case study's "900% patient growth" mixes SEO, PPC and video — [Redefine Web packages](https://redefineweb.com/services/small-business-website-packages/)
- **Counter-example, Clear Day:** it shows 17 named sample businesses, while its footer says they are "studio design work." It cites a survey of 2,640 sites (17 November 2026) without explaining its method — [cleardaystudio.com](https://cleardaystudio.com/)

### Inferences
- These sources suggest the honest proof stack for a small studio is: named real clients with a link, platform certifications, a visible founder with a face and name, a concrete process, and capacity limits ("one project at a time," "limited roster").
- AVRA already labels its Vision Intelligence demos as simulated (AVRA project note (notas internas)). Clear Day's footer disclaimer shows why a label matters, and that it has to sit next to the work, not only in the footer.

### Gaps
- I did not verify Designjoy's awards or the O'Leary endorsement off-site.

## What is the single memorable element on each site, and how is the rest kept quiet?

### Takeaway
On Designjoy the memorable idea is the one-card subscription with pause and cancel. It is repeated in the hero subhead, the price badge, the feature list and the FAQ, and the hand-drawn doodles and cheeky copy give it a visual voice. On KSD it is the Monday-to-Friday calendar, backed by a stated limit of one project at a time. Both keep the rest quiet by offering a single plan or product and very few CTA wordings, and by not putting a portfolio gallery on the page.

### Cited Findings
- **Designjoy repeats "Pause or cancel anytime"** in the hero subhead, the pricing badge and the feature list, and FAQ #5 explains the pause rule. Its tone shows in lines like "It's 'you'll never go back' better" and "(it totally is)." The portfolio sits off-site in Figma — [designjoy.co](https://www.designjoy.co/)
- **KSD frames the offer around a fixed five-day, Monday-to-Friday delivery** and says it takes only one Website in a Week project at a time. The page has one CTA wording — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **What competes with KSD's message:** a top announcement bar promoting a course for designers, and a footer Squarespace free-trial link. On the live page the newsletter block shows a site-builder notice that it "needs a storage option," which suggests the form is not set up — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **Comparison, Clear Day:** a before/after redesign slider ("Drag the handle to compare") stands out, but the page uses about 12 different CTA wordings — [cleardaystudio.com](https://cleardaystudio.com/)

### Inferences
- The memorable element is the offer's mechanic, not a visual effect. It works because the page repeats it in several places and nothing competes with it.
- For AVRA, the scroll-world tour is a visual signature. The benchmarks suggest pairing it with one memorable offer mechanic (for example a fixed delivery date or "fixed price in writing"), repeated in the hero, the plan card and the FAQ.
- Clear Day's long list of CTA wordings is the opposite pattern to Designjoy's and KSD's restraint.

### Gaps
- Without screenshots I cannot judge how loud each page's visuals are (color, motion, density).

## What would not transfer to an Argentine audience (pricing in USD, tone, channels)?

### Takeaway
The price structure transfers well. What doesn't transfer: a bare "$" sign (in Argentina it reads as pesos), card self-checkout as the main path, contact by email or calendar only, US celebrity proof, and fake-urgency discount labels.

### Cited Findings
- **Designjoy shows "$4,995" with no currency code**, and its purchase path is a Stripe checkout with billing through a Stripe portal — [designjoy.co](https://www.designjoy.co/)
- **KSD gives prices excluding VAT ("+ VAT")** and splits payment into a 50/50 deposit and balance — [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **Neither benchmark offers WhatsApp or a phone number.** Designjoy offers a 15-minute call and email; KSD offers an Acuity-booked 30-minute call and email — [designjoy.co](https://www.designjoy.co/), [KSD Website in a Week](https://krishna-solanki-designs.squarespace.com/website-in-a-week)
- **AVRA's own conversion goals are WhatsApp clicks and form submissions.** Its open placeholders include the exchange rate (tipo de cambio) and VAT (IVA) — AVRA project note (notas internas)
- **Designjoy's social proof leans on a US TV personality** (Kevin O'Leary, Shark Tank) and Product Hunt awards — [designjoy.co](https://www.designjoy.co/)

### Inferences
- If AVRA prices in USD, the code should be written out ("USD") and the page should say whether IVA is included and which exchange rate applies when paying in pesos. If it prices in ARS, it should say how long the price holds. A bare "$" is ambiguous in Argentina.
- Swap "book a call / email" for WhatsApp as the primary path, consistent with AVRA's KPI, and keep a short form as the second path. A 15-minute call is still a useful low-commitment option.
- Self-serve card checkout for a fixed monthly USD fee (Designjoy) is unlikely to be the main path for local owners. Payment rails like bank transfer or Mercado Pago would need confirming. This is an untested inference.
- Tone: Designjoy's cheeky US copy and KSD's British "complimentary discovery call" would sound translated in Rioplatense Spanish. Plain voseo phrasing, such as "Charlemos 15 minutos" or "Escribinos por WhatsApp," fits better (inference).
- "Lifetime Discount - Limited Time" style urgency conflicts with Matías's rule of never using a tactic that requires lying, unless the deadline is real and dated.

### Gaps
- I did not research how Argentine consumer-protection rules (for example, a right of withdrawal on remote sales) affect a no-refund clause like KSD's, or whether they apply to B2B sales to small businesses. This needs a legal check.
- I found no data in this session on Argentine small-business owners' channel preferences. The WhatsApp choice rests on AVRA's own decision, not on external evidence.

## Cross-cutting patterns and anti-patterns for AVRA

### Takeaway
To copy: a named product, one visible price, scope in countable units, a clear list of exclusions and what the client brings, a short calendar-style process, an FAQ that ends with money and next steps, one primary CTA repeated, and founder-led capacity as honest proof. To avoid: hidden prices, metrics with no source, spec work dressed as client work, fake-urgency discounts, competing banners, too many CTA wordings, and broken forms left on live pages.

### Cited Findings
- **Pattern, one named unit of purchase:** "Monthly Club" ([designjoy.co](https://www.designjoy.co/)) and "Website in a Week" ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)).
- **Pattern, scope in countable units plus exclusions:** 1 request at a time, 48 h average and up to 2 users, plus an unsupported list ([designjoy.co](https://www.designjoy.co/)); up to 5 pages, 1 revision and 5 days, with client-supplied copy and photos ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)).
- **Pattern, a short process:** 3 steps, Subscribe / Request / Receive ([designjoy.co](https://www.designjoy.co/)); a day-by-day week ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)).
- **Pattern, a low-commitment call:** 15 minutes ([designjoy.co](https://www.designjoy.co/)) or 30 minutes ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)).
- **Pattern, honest limits:** "limited roster of clients" ([designjoy.co](https://www.designjoy.co/)); one project at a time ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)); no promised Google rankings ([Clear Day](https://cleardaystudio.com/)); not upselling a bigger package ([Hedgehog](https://hedgehogdigital.co.uk/web-design-packages)).
- **Pattern, a low-risk start:** 75% back in week 1 ([designjoy.co](https://www.designjoy.co/)); a US$100 start refunded if the design isn't approved ([Clear Day](https://cleardaystudio.com/)).
- **Anti-pattern, hidden price with "scoped after discovery":** the FAQ then has to defend it as its first question ([Hedgehog](https://hedgehogdigital.co.uk/web-design-packages)).
- **Anti-pattern, metrics with no source or baseline:** "400%" ([Hedgehog](https://hedgehogdigital.co.uk/web-design-packages)); "up 78% since 2020" and "inside 90 days" ([Redefine Web](https://redefineweb.com/services/small-business-website-packages/)).
- **Anti-pattern, spec work shown as a named-client portfolio** with the disclaimer only in the footer ([Clear Day](https://cleardaystudio.com/)).
- **Anti-pattern, urgency label without a visible end date:** "Lifetime Discount - Limited Time" ([designjoy.co](https://www.designjoy.co/)).
- **Anti-pattern, a banner for another audience and a misconfigured form** on a client-facing offer page ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)).
- **Anti-pattern, about 12 CTA wordings on one page** ([Clear Day](https://cleardaystudio.com/)), compared with KSD's single wording.
- **Anti-pattern, a hero with no action:** KSD's first CTA only appears after the price block ([KSD](https://krishna-solanki-designs.squarespace.com/website-in-a-week)).

### Inferences
- A possible layout for AVRA's `/planes`:
  1. Package name, with its deliverable and deadline in the name or subtitle
  2. Price with currency and IVA status
  3. What's included, what's not, and what the client brings
  4. A 3–4 step calendar
  5. An FAQ in the order speed → scope → client time → ownership/editing → "what if I don't like it" → payment and exchange rate → how to start
  6. One WhatsApp CTA repeated, with the form as the second path
- Proof for AVRA: real named clients with permission, a visible founder, platform or tool credentials if real, the measured performance of its own site (it has local Lighthouse and axe results in the project note), and simulated demos labeled right next to them.
- Pick one memorable offer mechanic (for example "precio fijo por escrito" or a dated delivery) and repeat it in the hero, the plan card and the FAQ. Keep the scroll-world tour as the only loud visual.

### Gaps
- I did not fetch outside commentary on Designjoy's conversion approach. Within the tool budget, the primary pages were the stronger source.
- No conversion data is available for any of these pages, so "converts well" is inferred from clarity and structure, not measured.
