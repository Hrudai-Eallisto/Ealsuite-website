# Remediation roadmap

Priorities: **P0** fix before launch · **P1** high impact · **P2** medium · **P3** polish.
Type: **O** objective defect (measured) · **S** subjective recommendation · **V** needs verification by EalSuite.
Complexity: **S** < 1 day · **M** 1–3 days · **L** > 3 days or content-dependent.
Nothing here has been implemented; this audit changed no website code.

## P0 — before launch

| ID | Page / section | Issue | Evidence | Business impact | Correction | Source files | Type | Cx |
|---|---|---|---|---|---|---|---|---|
| P0-1 | All pages — every "Book a demo" button; numbers, breadcrumbs, dates, chips | Primary button white on #48a09e = 3.08:1; `--c-soft` 3.65:1; `--c-orange` 3.08:1; `--c-orange-dark` 3.79–4.25:1 | axe `color-contrast` on 87/87 scans, 1,142 nodes (`accessibility/axe-summary.json`) | The main conversion control fails WCAG AA everywhere; accessibility complaints and procurement checklists (public sector, enterprise) flag this first | Set `--c-green` ≈ #3a807e, `--c-green-dark` ≈ #2f6d6b, `--c-soft` ≈ #797571, small-text orange ≈ #b95e08, `--c-orange-dark` ≈ #af5505; re-run `audit/tooling/axe.mjs` | `src/app/(site)/site.css` | O | S |
| P0-2 | Hero leads, section intros, contact details, logo-strip caption (most pages, worse on mobile) | Body text sits on the saturated animated ribbon; unreadable in places; axe cannot measure (1,757 "needs review") | `screenshots/_interactions/product-tour-tax-invoice-section.jpg`, `contact/mobile-390-full.jpg`, `home/mobile-390-viewport.jpg` | Key selling copy is not read; looks unfinished to enterprise buyers | Give text blocks opaque surfaces, or confine the ribbon to art zones/dividers, or lighten bands behind text ≥ 60 % | `site.css` (`html[data-bg]` rules), `PageBackground.tsx`, `RibbonCanvas.tsx`, section backgrounds in `ui.module.css`, `home.module.css` | O | M |
| P0-3 | Header menu notes, home FAQ/flows, `/manufacturing-erp-uae/`, `/real-estate/` | Manufacturing (BOM, production) and real-estate (units, leases, rent) capabilities claimed with no supporting feature content or screens | `src/data/site.ts` lines with `"Bills of materials and production"`, `"Units, leases and rent"`; `/features/` has no manufacturing section; `/real-estate/` has no lease content | Misleading capability claims damage trust at demo stage and can create contractual exposure | Confirm each capability; if real, add features section + real screens; if not, change notes and flows | `src/data/site.ts`, `src/data/home.ts`, `src/data/pages/solutions.ts`, `src/data/ar/*` | V | S–L |
| P0-4 | Launch / cutover | All canonicals, OG images, hreflang and sitemap point to `ealsuite.com`, which still serves WordPress (`og:image` → 404 today); 156 redirects only work on LiteSpeed | `SEO-AUDIT.md` SEO-1, SEO-8 | Partial rollout would mix canonicals between old and new sites; broken share previews | Deploy whole site in one step (as `DEPLOYMENT.md` plans); on staging verify OG image URLs, 10 legacy redirects, `/ar/` and 404s; then submit sitemap | `DEPLOYMENT.md` steps 4–8, `public/.htaccess` | O | S |

## P1 — high impact

| ID | Page / section | Issue | Evidence | Business impact | Correction | Source files | Type | Cx |
|---|---|---|---|---|---|---|---|---|
| P1-1 | Vercel preview | `ealsuiteweb.vercel.app` is indexable (robots `Allow: /`, no `X-Robots-Tag`) | curl of robots.txt and headers | Duplicate host can surface in search | Set `SITE_STAGING=1` on the Vercel project or add `X-Robots-Tag: noindex` | `src/app/robots.ts` (existing switch), Vercel settings | O | S |
| P1-2 | Header ≤ 420px | "Book a demo" hidden; only logo + menu | `_interactions/mobile-390-header-closed.jpg` | Fewer demo requests from mobile traffic | Keep a compact CTA ("Demo") or add a sticky bottom CTA | `src/components/site/Header.module.css` (`@media (max-width:420px)`) | O | S |
| P1-3 | `/contact/` mobile booking | cal.com iframe 1,216px in an 886px `overflow: scroll` box; slots cut off; no non-calendar form | `contact/mobile-390-full.jpg`, `accessibility/manual-interaction-checks.json` | Friction at the final conversion step | Let the iframe size itself (`overflow: auto`, no fixed parent height); add a short fallback enquiry option; label the call accurately (15-min intro) | `src/components/CalEmbed.tsx`, contact page layout in `CompanyPages.tsx` | O | M |
| P1-4 | `/` booking section | cal.com embed loads 87 requests / 1.8 MB + Google tag scripts on page load; Best Practices 77 (third-party cookies) | `lighthouse/home-mobile.report.json` | Slower home page, privacy/cookie exposure from a section most visitors never reach | Mount on intersection or replace with a link to `/contact/`; mention cal.com cookies in privacy policy | `CalEmbed.tsx`, `HomePage.tsx`, `components/legal/Privacy*.tsx` | O | S |
| P1-5 | All pages, mobile | TBT 1.6–2.8 s on light pages; WebGL ribbon up to 1.6 s and React/Next runtime ~2 s of main thread | `PERFORMANCE-AUDIT.md` PERF-1 | Sluggish first interaction on mid-range phones; mobile Performance 54–73 on most pages | Static SVG ribbon on coarse-pointer/low-core devices, pause when idle/out of view, cap fps; keep client components minimal | `RibbonCanvas.tsx`, `PageBackground.tsx`, `Art.tsx` (`"use client"`) | O | M |
| P1-6 | Header menus, mobile sheet | Escape drops focus to `<body>`; menu stays open after focus leaves; sheet doesn't contain focus | `accessibility/manual-interaction-checks.json` | Keyboard and screen-reader users get lost; WCAG 2.4.3 | Return focus to trigger; close on focus-out; `inert` page behind sheet and focus first item | `src/components/site/Header.tsx` | O | S |
| P1-7 | 3 industry pages at 360; features + 12 solution pages at 768 | Horizontal scroll (up to 19px), menu button clipped at 360 | `RESPONSIVE-AUDIT.md` R1, `trading-and-wholesale-distribution-erp-uae/smallmobile-360-viewport.jpg` | Broken-looking layout on small phones | Let `.dimTop span` wrap/ellipsis; find 768 offender in DevTools; `overflow-x: clip` on `.site` | `src/components/art/art.module.css` | O | S |
| P1-8 | 12 size/industry pages | Generic, repeated screenshots (`dashboard` ×6, `cashFlow` ×6) captioned as industry features; 250–450 words | `UX-AND-ERP-AUDIT.md` PP-1, `SEO-AUDIT.md` SEO-6 | Buyers don't see their workflow; thin pages rank poorly | Rebuild each page around a real workflow (quote-to-cash, purchase-to-pay, project billing, stock) with matching crops and 800–1,200 words of specific copy | `src/data/pages/solutions.ts`, `src/data/crops.ts`, `SolutionTemplate.tsx` | O/S | L |
| P1-9 | Landing-page JSON-LD | `Article` schema on non-articles, relative `ImageObject` URLs, home "Time to read" meta | `SEO-AUDIT.md` SEO-3 | Invalid/misleading structured data; no rich-result benefit | Remove `Article` from non-blog pages; absolute URLs; generate JSON-LD from typed objects | `src/data/homeSeo.ts`, `src/data/pages/*.ts` | O | M |
| P1-10 | `/` first visit | Logo intro covers page ~5–6 s; Speed Index 6.1 s (9.1 s on `/ar/`); skip only via Escape | `_interactions/intro-fresh-visit-*.jpg`, Lighthouse | First-time visitors wait before seeing the offer | Shorten to ≤ 1.5 s or don't cover the hero; visible "Skip" | `src/components/intro/*` | O/S | S |
| P1-11 | Home metrics, testimonials, About H1 | "1.5M+ e-invoices processed" vs "e-invoicing on request"; "834 users" beside "4.4K+ employees"; testimonial without a person's name; "built in the UAE" vs India offices/phone | `UX-AND-ERP-AUDIT.md` §5 | Sceptical buyers question numbers; inconsistency reads as inflation | Clarify labels, add "as of" dates, name or drop the anonymous testimonial, align origin wording with facts | `src/data/site.ts`, `src/data/pages/company.ts`, `src/data/ar/*` | V | S |

## P2 — medium

| ID | Page / section | Issue | Evidence | Correction | Source files | Type | Cx |
|---|---|---|---|---|---|---|---|
| P2-1 | Global | No type scale (33 sizes, H2 at 5 sizes), no spacing/radius/shadow tokens, 4 primary-button heights, 11 breakpoints | VIS T1, L1–L5; FE-4 | Define tokens; map H1–H3/body/lead; 2 button sizes; 4 breakpoints | `site.css`, all `*.module.css` | O | M |
| P2-2 | Legal pages | WordPress block markup: empty `mailto:triage@` link, H1→H3, 71 inline styles | axe `link-name`, `heading-order`; FE-5 | Rewrite as semantic markup/MDX | `src/components/legal/*.tsx`, `legal.module.css` | O | M |
| P2-3 | Home module tabs | `role=tab` without arrow keys / `aria-controls` / `aria-labelledby` | ACC B5 | Implement APG tabs or use `aria-pressed` buttons | `ModuleTabs.tsx` | O | S |
| P2-4 | Features, industry, tour (mobile) | LCP 3.0–4.6 s; hero crop lacks `srcset`/`fetchpriority`; tour poster not preloaded | PERF-4 | `fetchpriority="high"`, mobile variant, preload poster | `Shot.tsx`, `ui.tsx` `PageHero`, `ChapterVideo.tsx` | O | S |
| P2-5 | All pages (mobile) | Screenshots unreadable at 390/360; full-res crops shipped to phones (211–579 KB savings) | R3, PERF-5, FE-11 | Mobile-specific tighter crops / 2× variants; resize logo mark and team photos | `src/data/crops.ts`, `Shot.tsx`, `BrandLockup.tsx`, `public/images/` | O | M |
| P2-6 | Solution pages | Visible breadcrumbs without `BreadcrumbList` | SEO-4 | Emit JSON-LD in template | `SolutionTemplate.tsx` | O | S |
| P2-7 | Arabic pages | Served `lang="en-US"`; long titles (≤ 81 chars); English 404 title on `/ar/` | SEO-7, ACC B9 | Separate root layout for `/ar`; shorten titles; localise 404 title | `src/app/layout.tsx`, `(ar)` layout, `src/data/ar/*` | O | M |
| P2-8 | Information architecture | Products menu lacks HR & Payroll, Projects (and Manufacturing if real); no module URLs | UX §2 | Add menu items; consider module pages for search intents | `src/components/site/SiteShell.tsx`, `src/data/site.ts` | O/S | M–L |
| P2-9 | Trust | No security/data-hosting page, no case study, no pricing-approach page | UX §2, §5 | Publish only verified facts: hosting location, backups, access control, implementation timeline; one named case study | new pages | S | L |
| P2-10 | Home | 13 sections, 9,117px desktop / 11,899px mobile | UX-3 | Consolidate to 7–8 sections | `HomePage.tsx`, `src/data/home.ts` | S | M |
| P2-11 | Screenshots | Real-looking emails/phones/TRN of third parties in demo data | PP-5 | Confirm fictional or blur | `public/images/product/*` | V | S |
| P2-12 | Screenshot captions | Caption = alt text, 11.5px, fails contrast, no explanation | PP-4 | One-sentence outcome captions, ≥ 13px, compliant colour | `Art.tsx` `Drafted`, `art.module.css` | S | S |
| P2-13 | Visual language | Orange links + green buttons = two action colours | VIS C5 | Pick one action colour | `site.css` | S | S |

## P3 — polish

| ID | Issue | Correction | Source files | Type | Cx |
|---|---|---|---|---|---|
| P3-1 | 118 unreferenced assets (~3.9 MB) | Remove those not used by `.htaccess` redirects | `public/images`, `public/media` | O | S |
| P3-2 | Docs links without trailing slash → 301 on every page | Add trailing slashes | `src/data/site.ts`, `src/data/pages/features.ts` | O | S |
| P3-3 | `<body>` computed font Times New Roman | Move font to `body` | `site.css` | O | S |
| P3-4 | README/comments out of date (globals.css, public/fonts, IBM Plex Mono) | Update docs | `README.md`, `SiteShell.tsx` | O | S |
| P3-5 | No ESLint despite 17 disable comments; no automated a11y/link/perf checks | Add ESLint and CI jobs reusing `audit/tooling` scripts | `package.json`, `.github/workflows/` | S | M |
| P3-6 | Footer link targets 19px tall on mobile | Line-height/padding to ≥ 24px | `Footer.module.css` | O | S |
| P3-7 | No Content-Security-Policy on either host | Add a CSP (allow self, cal.com, analytics.ahrefs.com) | `public/.htaccess` | O | M |
| P3-8 | Section padding 48px desktop | 96px desktop / 56px mobile | `ui.module.css`, `home.module.css` | S | S |
| P3-9 | Unused tokens `--c-black`, `--c-teal-light`; 46 literal `#fff` | Clean up token file | `site.css` | O | S |
| P3-10 | `/real-estate/` URL pattern differs | Keep (indexed); note for future pages | — | S | — |

## Suggested sequence

1. **Week 1 (pre-launch):** P0-1, P0-2, P0-3 (verification), P1-1, P1-2, P1-6, P1-7, P1-4, P1-10, P1-11. Re-run `axe.mjs`, `crawl.mjs`, `lighthouse.mjs`.
2. **Launch:** P0-4 per `DEPLOYMENT.md`.
3. **Weeks 2–3:** P1-3, P1-5, P1-9, P2-1, P2-2, P2-3, P2-4, P2-6, P2-7.
4. **Month 2:** P1-8 (industry pages), P2-5, P2-8, P2-9, P2-10 and remaining P2/P3.

## Status update — P0 fixes applied (2 December 2026, not yet committed or deployed)

| ID | Status | What changed | Verification |
|---|---|---|---|
| P0-1 | **Fixed** | `site.css` tokens: `--c-green` #357876 (white text 5.1:1), `--c-green-dark` #2f6b69, `--c-soft` #6e6a65, `--c-orange-dark` #ad5305; skip link on `--c-orange-dark`; small orange text (eyebrows, card/step numbers, active in-page nav number, story number) and large orange figures moved to `--c-orange-dark`. `--c-orange` kept for borders, rules and icons. | `tooling/verify-p0.mjs` on 12 pages × desktop/mobile against the local dev server: **0 axe violations on 24/24 scans** (was `color-contrast` on every scan). Results: `evidence/p0-verification/axe-results.json` |
| P0-2 | **Fixed** | Hero text blocks get a soft paper "clearing" (`.heroCopy::before`, 92 % paper with a 40px feathered edge) in `ui.module.css` and `home.module.css`; sections over the ribbon now cover it 90–92 % (`.white`, `.alt`, `.peach`, `.cta`, home `.section`/`.bookSection`, why `.section`/`.numbers`, footer 94 %); translucent cards raised to 94–96 % (blog cards/article, tour tabs, in-page nav card); logo-strip caption on a paper pill. The ribbon stays at full strength around the hero text and in the margins. | Screenshots `evidence/p0-verification/after__*.jpg` (compare with `screenshots/_interactions/product-tour-tax-invoice-section.jpg`, `screenshots/contact/mobile-390-full.jpg`) |
| P0-3 | **Fixed against docs** | Checked docs.ealsuite.com: Manufacturing is documented (BOMs with raw materials, expenses and cost ratio; manufacturing orders In-Process/Completed/Cancelled; scrap; bulk expense update), production scheduling is not; nothing documents leases/rent. Added a Manufacturing section to `/features/` (en + ar, docs link); manufacturing page: "Production scheduling" (finance dashboard image) replaced by "Bills of materials" and "Manufacturing orders", "UAE tax compliance" replaced by a concrete "UAE VAT" row with the VAT 201 screen; real-estate menu note/flow changed from "Units, leases and rent" to "Projects, accounts and VAT" (en + ar). The blog's generic "ERP requirements by industry" list was left as is (buyer guidance, not a product claim). | `tsc --noEmit` passes; pages render (`after__features-manufacturing-desktop.jpg`, `after__manufacturing-capabilities-desktop.jpg`) |
| P0-4 | **Open (your action)** | Cutover is a deployment step: follow `DEPLOYMENT.md` steps 4–8 and check OG images, legacy redirects, `/ar/` and 404s on staging. | — |
