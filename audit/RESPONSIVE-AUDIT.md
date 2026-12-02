# Responsive audit

Viewports: desktop 1440 × 900, laptop 1366 × 768, tablet 768 × 1024, mobile 390 × 844, small mobile 360 × 800
(tablet and phones emulated with `isMobile` + touch). English pages at all five; Arabic pages at 1440 and 390.
Screenshots: `screenshots/<page>/<viewport>-viewport.jpg` (first screen) and `-full.jpg` (full page).
Overflow data: `evidence/crawl/<page>.json` → `overflow`; summary in `evidence/page-inventory.json` → `issues.overflow`.

## Coverage

| | Count |
|---|---|
| Pages captured | 58 (29 English × 5 viewports, 29 Arabic × 2 viewports) |
| Page loads | 203 |
| Page screenshots | 406 (viewport + full-page per page load) |
| Interaction screenshots | 20 in `screenshots/_interactions/` (menus, mobile sheet, intro, booking embed, keyboard focus, language switch, 404) |
| Total screenshot files | 426 |

Note: `product-tour` full-page captures were re-taken with a slower scroll because the first pass caught lazy images before they loaded;
a separate probe confirmed all 14 tour images load normally for real users.

## Layout behaviour by breakpoint

| Width | Header | Hero | Content |
|---|---|---|---|
| 1440 / 1366 | full nav, EN/عربي switch, "Book a demo" | split (copy left, screenshot right) on inner pages; stacked hero + full-width dashboard on `/` | 1200px column; sticky "On this page" card at left on features/industry pages |
| ≤ 1060 | language switch hidden from bar | | |
| ≤ 920 | nav replaced by menu button; switch moves into sheet | | |
| 768 | logo + "Book a demo" + menu button | single column, screenshot below copy | 2-column card grids |
| ≤ 420 (390, 360) | **logo + menu button only (CTA hidden)** | stacked | single column; in-page nav becomes a horizontal chip row |

No console errors, failed assets or JS exceptions on any viewport. Header, footer, cards and FAQ reflow cleanly. Arabic RTL mirrors correctly
(logo right, menu order reversed, arrows flipped with `.flip-rtl`) at both widths.

## Findings

### R1 (O, P1) — Horizontal scroll on 16 page/viewport combinations

| Width | Pages | Document width |
|---|---|---|
| 768 (tablet) | `/features/` and all 12 size/industry pages (13 pages) | 777px (9px too wide) |
| 360 | `/trading-and-wholesale-distribution-erp-uae/` 379px, `/professional-services-erp-uae/` 377px, `/erp-software-for-startups-in-uae/` 364px | up to 19px too wide |

Cause at 360 (confirmed): the screenshot caption in `Drafted` (`src/components/art/Art.tsx` → `.dimTop span { white-space: nowrap }` in
`art.module.css`) prints the full alt text, e.g. "Stock by item and warehouse with quantity and average cost", on one line. Visible in
`screenshots/trading-and-wholesale-distribution-erp-uae/smallmobile-360-viewport.jpg`: the caption runs off-screen and **the menu button is clipped at the
right edge**, because the fixed header stretches to the wider layout.
Cause at 768: reproduced without mobile emulation (`scrollWidth` 777 vs `clientWidth` 768) but no element box extends past 768px, which points to a
pseudo-element or transformed element in the industry/features template; inspect in DevTools with `* { outline: 1px solid red }`.
Fix: allow the caption to wrap/ellipsis (`white-space: normal` or `text-overflow: ellipsis; overflow: hidden; max-width: 100%`), and add
`overflow-x: clip` on `.site` as a safety net.

### R2 (O, P1) — Mobile header has no CTA (≤ 420px)

See `UX-AND-ERP-AUDIT.md` UX-1. Evidence `_interactions/mobile-390-header-closed.jpg`, `_interactions/smallmobile-360-header.jpg`.

### R3 (O, P2) — Product screenshots too small to read on phones

Hero dashboards and feature crops scale to ~330–350px wide at 390/360; text inside is 2–4px (`home/mobile-390-viewport.jpg`,
`manufacturing-erp-uae/mobile-390-full.jpg`). Use mobile-specific tighter crops (the `crops.ts` system can define them) or allow tap-to-zoom.

### R4 (O, P2) — Booking embed nested scrolling on mobile

`contact/mobile-390-full.jpg`: iframe 1,216px inside an 886px `overflow: scroll` box. See UX-2.

### R5 (O, P2) — Text over the ribbon is worse on mobile

On narrow screens the bands cross the hero copy diagonally and cover most of it (`contact/mobile-390-full.jpg` — email links in orange on orange;
`home/mobile-390-viewport.jpg`). See `ACCESSIBILITY-AUDIT.md` B1.

### R6 (S, P2) — Long pages on mobile

Home 11,899px at 390 (≈ 14 screens), features 7,902px, terms 20,484px, product tour 11,651px. A "back to top" control or collapsing the
long lists (product-tour screens, FAQ) would help. Blog posts at 360px are 9,700–11,250px — acceptable for long-form, but there is no table of contents.

### R7 (O, P3) — Laptop 1366 × 768

No breakage. The first screen at 768px tall shows hero copy and buttons but only the top 20–25 % of the product screenshot on inner pages; acceptable.
The sticky "On this page" card takes 230px of 1366px.

### R8 (O, P3) — Touch targets

Footer links are 19px tall at 390px; in-page chip nav and header controls are ≥ 39px. See `ACCESSIBILITY-AUDIT.md` B8.

## Breakpoint implementation

11 distinct `max-width` breakpoints are hard-coded across CSS modules: 1060, 1000, 980 (×10), 960, 920, 899, 760 (×5), 600, 560 (×7), 420 (×2).
980/960/920/899 and 600/560 are near-duplicates that will drift. Recommend three or four named breakpoints (e.g. 1080, 920, 760, 480) as custom media or
documented constants.
