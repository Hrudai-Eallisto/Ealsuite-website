# UX, ERP positioning, content and product presentation

Covers brief phases 4 (enterprise ERP benchmark), 5 (UX), 6 (content and brand) and 7 (product presentation).
Competitor references describe common conventions of SAP, Oracle NetSuite, Microsoft Dynamics 365 Business Central, Odoo, Zoho and
Salesforce marketing sites as general patterns; nothing is copied and no competitor page was crawled for this audit.
**O** = objective, **S** = subjective, **V** = statement that needs verification by EalSuite before it stays on the site.

## 1. Does a visitor understand EalSuite in 10 seconds?

Mostly yes. Above the fold on `/` (`screenshots/home/desktop-1440-viewport.jpg`): "Cloud ERP software for UAE businesses", a subline listing
sales, purchase, inventory, accounting, HR and projects with UAE VAT, three actions (Book a demo / Explore features / Take the product tour) and a
real dashboard screenshot. Category, market, scope and next step are all clear. That beats many ERP sites that lead with abstract outcomes.

What is missing above the fold: **who it is for in size terms** (the site later says SMEs to large businesses), **one proof point** (customers, years,
or the 1.5M+ e-invoices figure that appears just below), and on mobile ≤ 420px **the "Book a demo" button is not in the header** at all.

## 2. Enterprise ERP benchmark

| Dimension | Convention on SAP / NetSuite / Dynamics / Odoo / Zoho sites | EalSuite today | Gap |
|---|---|---|---|
| Unified-platform message | "One platform, one database" shown as an architecture or module map | "Every module, one database" section with tabs; "From quote to VAT return in one flow" 7-step story with live invoice | **Strong** — the quote-to-VAT story is the best section on the site |
| Module pages | One URL per module/app with screens, workflows, FAQs | Modules are anchors on `/features/`; Products menu lists 7 items | No module URLs; HR/Payroll, Projects and Manufacturing absent from the Products menu (O) |
| Industry pages | Industry-specific workflows, terminology, screens, customer story | 8 industry pages from one template, 250–350 words, generic screens | **Weak** (see §4) |
| Size segmentation | Common on SMB-focused vendors (Zoho, Odoo) | 4 size pages + growth slider on home | Good idea; pages are thin |
| Proof | Named customer stories with metrics, logos, analyst/peer reviews, user counts | 13 customer logos, 3 testimonials, 6 metrics | No case studies; one testimonial lacks a person's name |
| Trust / security | Security, data residency, uptime/SLA, backups, compliance page | none | **Missing** (enterprise buyers and IT ask first) |
| Pricing | Public pricing (Odoo, Zoho) or "contact sales" with a pricing approach page (SAP, NetSuite) | FAQ answer only ("quoted per company…") | Add a short pricing-approach page |
| Product tour | Interactive demos or video tours | 5 self-hosted videos + 14 annotated screens on `/product-tour/` | **Strong** |
| Release cadence | Release notes linked | "Latest releases" pulled from docs automatically, linked in menu | **Strong**, and rare for this segment |
| Localisation | Local tax, language | UAE VAT, TRN/QR tax invoice, AED, full Arabic site, bilingual invoice demo | **Strong** differentiator |
| Partner / implementation | Partner finder, implementation methodology | "From first demo to go-live" 4 steps on `/why-ealsuite/` | Adequate for SMB |

**Verdict:** EalSuite communicates a **unified ERP** better than a typical regional vendor — the home page story ties quote → order → delivery →
invoice → payment → ledger → VAT return in one record. Where it falls back to "collection of modules" is the **industry pages and Products menu**,
which list capabilities without showing how they connect for that industry.

## 3. UX findings

### UX-1 (O, P1) — Primary CTA hidden in the mobile header

`Header.module.css` `@media (max-width: 420px) { .actions .cta { display: none } }`. At 390/360px the bar shows only the logo and the menu button
(`screenshots/_interactions/mobile-390-header-closed.jpg`). Most UAE SMB traffic is mobile. Keep a compact "Demo" button (shorter label) or a sticky bottom CTA.

### UX-2 (O, P1) — Booking on mobile is a nested scroll inside a fixed-height box

`/contact/` at 390px: the cal.com iframe is 1,216px tall inside an 886px container with `overflow: scroll` (`CalEmbed.tsx` inline style). Time slots are cut
off after two (`screenshots/contact/mobile-390-full.jpg`, `_interactions/contact-booking-embed-mobile.jpg`). There is **no alternative form** — a visitor who
doesn't want to pick a slot can only email or WhatsApp. The cal event is titled "Enquiry", 15 minutes, while every button says "Book a demo" — set expectations
("15-minute intro call, then a tailored demo").

### UX-3 (O, P1) — Home page length and section count

13 H2 sections, 9,117px at 1440 (`screenshots/home/desktop-1440-full.jpg`), 11,899px at 390 and 12,408px at 360. Several sections repeat each other's job (numbers, starting points,
module tabs, UAE tax, growth slider, industries, releases, testimonials, FAQ, booking). The booking embed at the bottom costs 1.8 MB (see `PERFORMANCE-AUDIT.md`).
Recommendation (S): 7–8 sections: hero → proof strip → unified flow → modules → UAE tax/Arabic → industries → customers → CTA.

### UX-4 (O, P2) — Keyboard and menu behaviour

Escape loses focus; menus stay open after focus leaves; mobile sheet does not contain focus (`ACCESSIBILITY-AUDIT.md` B2–B4).

### UX-5 (S, P2) — In-page navigation card overlaps visual space

The sticky "On this page" card on features/industry pages occupies the left 230px and sits over the ribbon (`screenshots/features/desktop-1440-viewport.jpg`).
It works, but its "Book a demo" duplicates the header CTA, and on laptops (1366) it narrows content. Consider a horizontal sticky sub-nav.

### UX-6 (positive)

Language switch keeps the page (`/features/` → `/ar/features/`, verified); 404s are friendly and return 404; WhatsApp is one tap; breadcrumbs on solution pages;
FAQ accordions use native `<details>`; legacy URLs `/features` and `/about` resolve to the trailing-slash versions.

## 4. Product presentation

**Authenticity: strong.** All screenshots are real EalSuite UI with a coherent demo company ("Waha Crest Building Materials Trading L.L.C."), AED amounts with the
dirham symbol, UAE banks and TRNs — not mock-ups. Resolution is high (sources 1,800–2,400px), cropping via `src/data/crops.ts` keeps them focused.

### PP-1 (O, P1) — Industry pages illustrate industry workflows with unrelated screens

Across the 12 size/industry pages only ~12 distinct crops are used; `dashboard` and `cashFlow` appear **6 times each**, `topCustomers` 5, `stockAlert` 4,
`profitLoss` 4 (`src/data/pages/solutions.ts`). Example `/manufacturing-erp-uae/` (`screenshots/manufacturing-erp-uae/desktop-1440-full.jpg`):
"Production scheduling — Monitor production schedules with real-time data" is illustrated with the **finance dashboard** (cash in/out, outstanding cheques); the same
dashboard is also the hero. "UAE tax compliance" has a one-line description and no visual. A manufacturing buyer sees no BOM, production order, work order or costing screen.

### PP-2 (V, P1) — Manufacturing and real-estate capability claims have no supporting evidence on the site

- Manufacturing is claimed in the home FAQ ("…accounting, manufacturing, projects…"), the menu note "Bills of materials and production", the home flow
  `Raw material → BOM → Production → Finished goods` and the growth slider — but `/features/` has **no Manufacturing section** and no manufacturing screen exists in `public/images/product/`.
- Real estate: menu note "Units, leases and rent" and flow `Unit → Lease → Rent roll → Collection` (`src/data/site.ts`), but `/real-estate/` talks about accounting, project
  management, inventory and VAT, with **no lease or rent content**.
If these modules exist, add a features section and real screens; if they don't, change the notes and flows.

### PP-3 (O, P2) — Screenshots are unreadable on mobile

At 390px the hero dashboard renders ~350px wide; table text is ~3px (`screenshots/home/mobile-390-viewport.jpg`). On mobile, show a tighter crop (one KPI card or one table)
— the crop system already supports this.

### PP-4 (O, P2) — Captions are alt text, not explanations

The blueprint "dimension line" above each screenshot repeats the alt text (e.g. "EalSuite dashboard"), in 11.5px #8a8580, one line, no wrap. It neither explains what to look
at nor fits on small screens (causes overflow at 360px). Use a one-sentence caption that names the outcome ("Every post-dated cheque with its due date and bank").

### PP-5 (V, P2) — Real-looking contact details inside screenshots

The tax invoice / quote screenshots on `/product-tour/` show `javed@stonebridgemep.ae`, `+971 58 879 1869`, `accounts@wahacrest.ae`, `+971 4 338 6150` and a TRN
(`screenshots/_interactions/product-tour-tax-invoice-section.jpg`). If these are fictional, confirm the domains and numbers don't belong to real businesses or people;
blur or replace any that do.

### How well each area is explained

| Area | Where | Rating | Note |
|---|---|---|---|
| Accounting / finance | Home flow, features, tour (cash flow, P&L, PDC cheques, bank reconciliation, receivables aging) | Good | PDC cheques and VAT 201 are locally relevant and shown |
| Sales / CRM | Module tabs, features, tour (quote-to-invoice, leads) | Good | |
| Purchase / procurement | Features, tour (purchase order), purchase-to-pay video | Good | Approvals mentioned, not shown |
| Inventory | Features, stock alert, warehouse stock | Adequate | Batch/serial/barcode/RFID claimed (confirmed by owner) but not shown |
| HR / payroll | Features, payroll cycles screen | Adequate | Missing from Products menu |
| Projects | Project dashboard, tiles | Adequate | Missing from Products menu |
| Manufacturing | Menu, FAQ, industry page | **Weak** | No screen, no features section (PP-2) |
| Reporting | Reports anchor, dashboards | Adequate | |
| Automation | Mentioned as "Business automation" principle | Weak | No concrete automation (rules, approvals, reminders) shown |

**Realistic end-to-end workflows supported by what is already on the site:** quote-to-cash (video + home flow), purchase-to-pay (video), lead-to-customer (video),
month-end close and VAT return (blog + VAT 201 screen). Build industry pages around these four, not around generic dashboards.

## 5. Content and brand positioning

Tone is plain, specific and largely free of hype — "Tax invoices carry your TRN, the customer's TRN and the place of supply, with VAT worked out on every line" is
exactly the right register for finance managers. The weak spots are generic benefit copy on industry pages and unverified figures.

### Vague or generic copy (examples, `src/data/pages/solutions.ts`)

| Current | Problem | Direction |
|---|---|---|
| "Real-time data — Accurate, current figures for timely decisions." | Says nothing a competitor couldn't | Name the report and the decision: "Stock value by warehouse, updated as each delivery note posts" |
| "Less downtime — Fewer errors and clearer communication keep production running." (manufacturing) | Generic outcome without mechanism | Tie to a feature that exists |
| "UAE tax compliance — Built-in compliance with UAE tax rules." | "Compliance" is a claim; one line, no evidence | Say what it does: VAT 201 return figures, reverse charge, TRN on invoices (all shown elsewhere) |
| "Cost savings", "Ready to scale", "Reliable data" (benefit cards) | Abstract | Replace with one concrete before/after per industry |

### Statements requiring verification (V)

| Statement | Where | Why flag |
|---|---|---|
| "1.5M+ e-invoices processed" (top metric) | `/`, `src/data/site.ts` `metrics` | Owner has confirmed the figures are valid. But the site also says UAE e-invoicing is "available on request", so a reader may read "e-invoices" as UAE FTA e-invoicing. Clarify the label (e.g. "1.5M+ invoices issued") and add an "as of" date. |
| "834 Total users" beside "4.4K+ Employees onboarded" | `/` | Two different units side by side looks inconsistent to a sceptical buyer; explain ("employees managed in HR") or drop one. |
| "we increased our efficiency by 70%" + "70% higher efficiency" metric | `/`, testimonials | Customer's own words; keep only with the customer's written consent and note it is their estimate. |
| Testimonial attributed to name "Managing Director", company "Let's Talk Corporate Service" (logo file says "Let's Talk Group") | `src/data/site.ts` | No person named; company name differs from the logo strip. |
| "Cloud ERP software **built in the UAE**" (About H1) | `/about/` | Three of four listed offices are in India and the phone/WhatsApp number is Indian (+91). If engineering is in India, "built for the UAE" is safer. |
| "UAE e-invoicing becomes mandatory in phases from January 2027 … Peppol 5-corner model" | `/blog/uae-e-invoicing-guide/` | Regulatory dates change; cite the Ministry of Finance page (linked) and add "last reviewed" date. |
| Manufacturing (BOM, production) and real-estate (units, leases, rent) capabilities | menu notes, home | No supporting content (PP-2). |
| "UAE and GCC tax built in" / "Built for UAE and GCC" | `/why-ealsuite/`, footer tagline | GCC beyond UAE (and the Bahrain VAT mention on home) — confirm which GCC tax regimes are actually supported. |

### Trust signals present / missing

Present: 13 customer logos, 3 testimonials, 6 metrics, office addresses, live release notes, public docs and API docs, Arabic site.
Missing (add only with real facts): security & data-hosting page (where data is stored, backups, access control), uptime/SLA, implementation timeline ranges,
named case studies, partner/accreditation status (and do not imply FTA accreditation — `credentials` in `src/data/site.ts` is correctly empty).
