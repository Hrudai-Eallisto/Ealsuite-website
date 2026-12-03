# Audit scores

> **Superseded (3 December 2026).** This describes the site before the fixes. Current scores and results are in [re-audit/REPORT.md](re-audit/REPORT.md) (overall 7.7 / 10, was 6.4).

Scale: 10 = best-in-class for an enterprise software site, 7 = solid professional work with clear gaps, 5 = noticeable problems a buyer or
auditor would find, 3 = broken. Scores are not inflated: a category with a defect on every page cannot score above 6.

| Category | Score | Evidence (short) | Detail |
|---|---|---|---|
| Visual design | **7.0** | Distinctive palette and ribbon, real framed screenshots, polished Arabic; undermined by text over the ribbon and drift between templates | `VISUAL-DESIGN-AUDIT.md` |
| Typography | **6.0** | One well-chosen bilingual face, correct Arabic settings; 33 font-size values, H2 at 5 sizes, mixed 650/700 heading weights, no scale | VIS T1–T3 |
| Spacing and layout | **6.5** | Consistent 1200px column, clean grids, good header; no spacing tokens, 4 button heights, tight 48px section padding, very long home page | VIS L1–L6 |
| Colour consistency | **5.0** | Coherent palette, but the primary button colour fails contrast (3.08:1), 49 literal hex values, two competing accent colours, text on saturated bands | VIS C1–C5, ACC A1 |
| Enterprise credibility | **6.0** | Real product UI, live release notes, public docs/API, office addresses, customer logos; no security/hosting page, no case studies, one unnamed testimonial, India/UAE signals not reconciled | UX §2, §5 |
| ERP positioning | **7.0** | "One record from quote to VAT return" is a genuinely unified-platform story; industry pages and Products menu fall back to generic modules; manufacturing claimed but not shown | UX §2, PP-1, PP-2 |
| UX | **6.5** | Clear 10-second message, three CTAs, language switch keeps page; mobile header loses its CTA, booking is a nested scroll with no form fallback, 13-section home, keyboard focus defects | UX-1–UX-6 |
| Responsive design | **6.5** | Works at all 5 widths with no console errors; horizontal scroll on 16 page/width combos (menu button clipped at 360), unreadable screenshots on phones | `RESPONSIVE-AUDIT.md` |
| Content | **6.5** | Plain, specific, honest tone; generic benefit cards on industry pages; several statements need verification or clearer labels | UX §5 |
| SEO | **7.5** | 58/58 pages: one H1, unique title/description, canonical, reciprocal hreflang, valid JSON-LD; Lighthouse SEO 100; legacy Article schema, relative schema URLs, thin industry pages, preview host indexable | `SEO-AUDIT.md` |
| Performance | **6.5** | Desktop median 90, CLS ≈ 0, FCP ≈ 1 s; mobile median 72 with TBT 1.6–2.8 s on light pages, cal.com 1.8 MB on home, 5–6 s intro | `PERFORMANCE-AUDIT.md` |
| Accessibility | **5.0** | Good landmarks, skip link, focus ring, alt text, reduced-motion; axe contrast failure on 87/87 scans (1,142 nodes), unmeasurable text-on-canvas, 3 keyboard/focus defects, tabs without keyboard pattern | `ACCESSIBILITY-AUDIT.md` |
| Frontend implementation | **7.5** | Minimal dependencies, typed content model, clean i18n, zero runtime errors, type-check clean; no token layer beyond colour, WordPress residue in legal pages and schema, whole-site hydration | `FRONTEND-QUALITY-AUDIT.md` |

**Overall: 6.4 / 10** (unweighted mean of the 13 categories: 83.5 / 13).

## Lighthouse snapshot (lab, 10 pages)

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile median | 72 (range 54–94) | 96 | 100 (77 on `/`, `/ar/`, `/contact/`) | 100 |
| Desktop median | 90 (range 66–100) | 96 | 100 (77 on `/`, `/ar/`, `/contact/`) | 100 |

Lighthouse accessibility (96–97) overstates real accessibility: it shares axe's blind spot for text over the canvas and checks a subset of rules.

## What would move the overall score most

| Change | Categories lifted | Est. effort |
|---|---|---|
| Contrast-safe tokens + opaque text surfaces over the ribbon | Colour, Accessibility, Visual, UX | 1–2 days |
| Lazy-load cal.com on home, throttle/stop the ribbon on mobile, shorten intro | Performance, UX | 1–2 days |
| Industry pages rebuilt around real workflows and matching screens; verify claims | ERP positioning, Content, SEO, Credibility | 1–2 weeks (content-led) |
| Type and spacing scale tokens | Typography, Spacing, Frontend | 2–3 days |
| Security/hosting page + one named case study (only with real facts) | Credibility | content-dependent |
