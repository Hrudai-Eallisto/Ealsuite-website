# EalSuite website audit — executive summary

> **Superseded (3 December 2026).** This describes the site before the fixes. Current scores and results are in [re-audit/REPORT.md](re-audit/REPORT.md) (overall 7.7 / 10, was 6.4).

**Audited:** https://ealsuiteweb.vercel.app/ (Vercel preview of this repository, commit `34400a4`) and the source code · **Date:** 2 December 2026
**Scope:** all 58 sitemap pages (29 English, 29 Arabic), 5 viewports, live browser automation, Lighthouse, axe-core, manual keyboard checks, code review.
**Method:** assessment only; no website code, content, configuration or deployment was changed. All measurements come from tools run during this audit.

## Overall score: 6.4 / 10

| Visual | Type | Layout | Colour | Credibility | ERP positioning | UX | Responsive | Content | SEO | Performance | Accessibility | Frontend |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7.0 | 6.0 | 6.5 | 5.0 | 6.0 | 7.0 | 6.5 | 6.5 | 6.5 | 7.5 | 6.5 | 5.0 | 7.5 |

## In one paragraph

The new site is a technically clean, fast-to-paint static build with an unusually honest, specific voice and a real product story: "one
record from quote to VAT return" with genuine EalSuite screens, a full Arabic version, live release notes and public API docs. Those are
real differentiators against regional ERP competitors. What holds it back is concentrated and fixable: the brand's primary button colour and
several text colours fail WCAG contrast on every page, the signature ribbon background runs under reading text, mobile visitors lose the
demo button and get a cramped booking calendar, and the industry pages show generic finance screens instead of the workflows they promise —
including manufacturing and real-estate capabilities that nothing on the site demonstrates.

## Five most critical findings

1. **Contrast failures on every page (P0-1).** "Book a demo" is white on #48a09e at 3.08:1 (needs 4.5:1); grey and orange small text 3.1–4.25:1.
   axe: `color-contrast` on 87/87 scans, 1,142 elements. One token file (`src/app/(site)/site.css`) fixes most of it.
2. **Text over the animated ribbon (P0-2).** Hero leads, section intros and contact details sit on saturated orange/pink bands and are hard to
   read, worst on mobile; automated tools can't see it (1,757 "needs review" nodes). Evidence: `screenshots/_interactions/product-tour-tax-invoice-section.jpg`.
3. **Unsupported capability claims (P0-3, verify).** Menu and home copy promise manufacturing ("Bills of materials and production") and real estate
   ("Units, leases and rent"), but `/features/` has no manufacturing section and `/real-estate/` has no lease content; the manufacturing page illustrates
   "Production scheduling" with the finance dashboard.
4. **Mobile conversion path (P1-2, P1-3).** At ≤ 420px the header drops "Book a demo"; on `/contact/` the cal.com calendar is a 1,216px iframe in an
   886px scroll box with time slots cut off and no fallback form.
5. **Mobile performance (P1-4, P1-5, P1-10).** Mobile Lighthouse Performance median 72 (54 on manufacturing, 57 on `/ar/`). Light text pages block the
   main thread for 1.6–2.8 s (WebGL ribbon + React/Next hydration); the home page loads 1.8 MB / 87 requests of cal.com for a section at the very bottom;
   the first-visit intro covers the page for ~5–6 s.

## Results at a glance

| Area | Result |
|---|---|
| Pages inspected | 58 (all sitemap URLs) + 404, legacy-URL and interaction checks |
| Screenshots | 426 (406 page captures at 1440/1366/768/390/360 + 20 interaction states) |
| Lighthouse (10 pages × 2) | Performance mobile median **72**, desktop **90** · Accessibility **96** · Best Practices **100** (77 on 3 pages with cal.com) · SEO **100** |
| Core lab metrics (mobile) | FCP ~1.0 s · LCP 1.0–4.6 s · TBT 80–2,754 ms · CLS 0 |
| Accessibility (axe, 87 scans) | 3 failing rules: `color-contrast` (87 scans, 1,142 nodes), `link-name` (Terms, 2 pages + mobile), `heading-order` (Terms) |
| Manual accessibility | focus lost on Escape in menus; menus stay open after focus leaves; no focus containment in mobile menu; tab widget without arrow keys |
| Links / images | 93 links, 45 images: 0 broken |
| Runtime errors | 0 console errors, 0 JS exceptions across 203 page loads |
| SEO basics | 58/58: one H1, unique title + description, self-canonical, en/ar/x-default hreflang, parseable JSON-LD |
| Responsive | horizontal scroll on 16 page/width combinations (up to 19px at 360px, menu button clipped) |

## Context that affects the launch

- **ealsuite.com still serves the old WordPress site.** Every canonical, OG image and hreflang in the new build points there; `og:image` URLs 404 today.
  Cut over the whole site at once, as `DEPLOYMENT.md` plans, and validate on staging first.
- **The Vercel preview is indexable**; the repo already has a `SITE_STAGING=1` switch to prevent this.
- Redirects and security headers live in `public/.htaccess` and only apply on the LiteSpeed production host, not on Vercel.

## Recommended first week

Fix the colour tokens; put text on solid surfaces; restore the mobile header CTA; fix menu focus handling and the 360px overflow; lazy-load cal.com on the
home page; shorten the intro; confirm or correct the manufacturing/real-estate and metric claims; set the preview to noindex. Then re-run the audit
scripts in `audit/tooling/` and cut over. Full list with source files: `REMEDIATION-ROADMAP.md`.

## Report index

| File | Contents |
|---|---|
| `TOOL-INVENTORY.md` | Environment, tools installed and verified, limitations |
| `TECHNICAL-ARCHITECTURE.md` | Stack, routes, components, tokens, hosting state |
| `VISUAL-DESIGN-AUDIT.md` | Typography, colour, spacing, components (computed values) |
| `UX-AND-ERP-AUDIT.md` | ERP benchmark, UX, product presentation, content and claims to verify |
| `SEO-AUDIT.md` | Crawl, metadata, structured data, content SEO |
| `PERFORMANCE-AUDIT.md` | Lighthouse results and causes |
| `ACCESSIBILITY-AUDIT.md` | axe results and manual keyboard/visual findings |
| `RESPONSIVE-AUDIT.md` | 5-viewport findings |
| `FRONTEND-QUALITY-AUDIT.md` | Code-level findings with file references |
| `AUDIT-SCORES.md` | Category scores with evidence |
| `REMEDIATION-ROADMAP.md` | P0–P3 findings with impact, fix, files, complexity |
| `screenshots/`, `evidence/`, `lighthouse/`, `accessibility/` | Raw evidence |
| `tooling/` | Re-runnable audit scripts (isolated npm package) |
