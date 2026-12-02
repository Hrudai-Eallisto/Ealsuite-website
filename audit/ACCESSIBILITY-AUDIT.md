# Accessibility audit (WCAG 2.2 AA)

Evidence: `accessibility/axe-summary.json`, `accessibility/axe/*.json` (one file per page and viewport),
`accessibility/manual-interaction-checks.json`, screenshots in `screenshots/_interactions/`.
Lighthouse accessibility scores are in `PERFORMANCE-AUDIT.md` (96–97 on every tested page, which hides the problems below:
Lighthouse uses a subset of axe rules and the same blind spot for text over the canvas background).

## Summary

| | Result |
|---|---|
| Automated scans | 87 (58 URLs at 1440 × 900 + 29 English URLs at 390 × 844), axe-core 4.14.1, tags `wcag2a wcag2aa wcag21a wcag21aa wcag22aa best-practice` |
| Rules failing | 3: `color-contrast` (serious), `link-name` (serious), `heading-order` (moderate) |
| `color-contrast` | fails on **87 of 87 scans**, **1,142 nodes** |
| axe "needs review" | `color-contrast` 1,757 nodes (text over the ribbon canvas/gradients, which axe cannot measure), `video-caption` 15, `no-autoplay-audio` 2 |
| Manual checks | 6 confirmed keyboard/ARIA defects, 1 confirmed visual-contrast defect that axe cannot detect |
| Good | skip link is the first tab stop and becomes visible; a 2px orange focus outline on every focusable element tested; one `<h1>` per page; `<main>`, `<header>`, `<nav aria-label>`, `<footer>` landmarks; all `<img>` have `alt`; form-free site (booking is cal.com); `prefers-reduced-motion` stops the intro and freezes the ribbon; language switch uses `hreflang`/`lang`; 404s return HTTP 404 |

## A. Automated findings (axe-core)

### A1. Colour contrast fails on every page — design-token level (serious, WCAG 1.4.3)

The failures come from five tokens, so fixing tokens in `src/app/(site)/site.css` fixes most of the 1,142 nodes.

| Pair (as measured) | Ratio | Needed | Where (nodes across scans) | Compliant value (same hue, ≥ 4.5:1) |
|---|---|---|---|---|
| `#ffffff` on `--c-green #48a09e` (15px/600) | **3.08** | 4.5 | Every **"Book a demo"** button: hero `btnPrimary` (61), header `.cta` (58), in-page nav `sideCta` (11) | `#3a807e` (4.60) — note the hover `--c-green-dark #3a8886` is also only 4.16 |
| `--c-soft #8a8580` on white | **3.65** | 4.5 | in-page nav numbers `sideNo` (77), "On this page" title (13), breadcrumbs (16+8+8), dates and "x min read" on blog (14+8+6+4), story numbers (15), mega-menu group titles | `#797571` (4.57) |
| `--c-orange #e4740a` on white (12–13px) | **3.08** | 4.5 | card numbers `cardNo` "01–04" (12+7×4) | `#b95e08` (4.50) |
| `--c-orange-dark #c25f05` on `--c-peach #ffefe4` | **3.79** | 4.5 | active language pill `langOn` "EN" (29), blog tag chips (8+4+4+…) | `#af5505` on peach (4.54) |
| `--c-orange-dark #c25f05` on white (12–17px) | **4.25** | 4.5 | eyebrows, office cities, `mailto:` links, "Read more", inline article links, legal links | `#bc5c05` (4.50) — or keep the colour and make these ≥ 18.66px bold |

Pages with the most failing nodes: home (66 desktop / 64 mobile), `/ar/` (32), `/blog/` (31 / 29), `/features/` (20).

### A2. Empty link on Terms of Service (serious, WCAG 2.4.4 / 4.1.2)

`/terms-of-service/` and `/ar/terms-of-service/`: `<a href="mailto:triage@ealsuite.com" target="_blank" rel="noreferrer noopener"></a>` has no text.
It is an empty anchor carried over from WordPress. Source: `src/components/legal/Terms.tsx`, `src/components/legal/TermsAr.tsx`.

### A3. Heading level skipped on Terms of Service (moderate, WCAG 1.3.1 best practice)

`<h1>` is followed directly by `<h3 class="wp-block-heading" style="font-size:26px;font-weight:700">Parts of this Agreement</h3>`
(English and Arabic). Source: same files; WordPress markup with inline styles.

## B. Manually verified findings (scripted browser checks)

### B1. Text placed directly over the coloured ribbon background is hard to read (WCAG 1.4.3 / 1.4.11) — **not detectable by axe**

The page background (`PageBackground.tsx` + `RibbonCanvas.tsx`) is a fixed layer of saturated orange, pink, olive and teal
bands, and `html[data-bg]` makes sections translucent so it shows through (`site.css` last block). Grey body copy
(`--c-muted`, `--c-charcoal`) and orange links end up on top of the bands. axe reports these 1,757 nodes as
"needs review" because it cannot read colours from a canvas, which is why the issue is absent from automated scores.

Evidence (look at the copy over the coloured stripes):

- `screenshots/_interactions/product-tour-tax-invoice-section.jpg` — "Tax invoices carry your TRN…" and the "05" step number are
  close to unreadable on the orange/pink band.
- `screenshots/home/desktop-1440-viewport.jpg` and `mobile-390-viewport.jpg` — hero lead "…HR and projects in one system…" crosses the bands.
- `screenshots/contact/mobile-390-full.jpg` — `info@ealsuite.com`, `support@ealsuite.com` and the phone number (orange text) sit on orange/red bands.
- `screenshots/about/desktop-1440-viewport.jpg` — hero lead over the bands.
- `screenshots/_interactions/home-logo-strip-and-booking.jpg` — "Trusted by businesses across the UAE and India" in light grey on the pink band.

Because the bands move (WebGL animation) the contrast changes over time, so a pass in one frame does not guarantee another.

### B2. Escape in a desktop mega-menu loses keyboard focus (WCAG 2.4.3 Focus Order)

Steps: focus "Products", press Enter (menu opens, `aria-expanded="true"`), Tab into the panel, press Escape.
Result: the panel closes (`visibility: hidden`) and focus falls to `<body>` (recorded `afterEscape.active = "BODY"`).
Keyboard users are sent back to the top of the document. Fix: on Escape, return focus to the trigger button.
Source: `src/components/site/Header.tsx` (`onKey` handler only calls `setOpen(null)`).

### B3. Mega-menu stays open after keyboard focus leaves it (WCAG 1.4.13 / 2.4.11 Focus Not Obscured)

Open "Solutions" with Enter, then Tab 25 times: focus has moved into page content ("01 Send a quote…") but the 900px
panel is still `visibility: visible` and covers the content that has focus. Fix: close on `focusout` when the new focus
target is outside the `<li>`. Source: `Header.tsx`.

### B4. Mobile menu has no focus containment (WCAG 2.4.3)

At 390px, after opening the menu sheet (body scroll is locked), Tabbing moves focus to page content behind the
full-screen sheet within 40 presses (`focusEscapesSheetWithin40Tabs: true`). Focus is not moved into the sheet either.
Fix: make the rest of the page `inert` while the sheet is open, and move focus to the first item.
Source: `Header.tsx` (`.sheet`), `Header.module.css`.

### B5. Home "module tabs" use tab roles without the tab keyboard pattern (WCAG 4.1.2)

`[role=tablist]` with six `[role=tab]` buttons (Sales, Purchase, Inventory, Accounting, Leads, Reports): ArrowRight does
not move selection (`arrowKeyMovesSelection: false`), tabs have no `aria-controls`, the `tabpanel` has no
`aria-labelledby`. Screen readers announce "tab" and users expect arrow keys. Either implement the APG tabs pattern or drop the
roles and keep plain toggle buttons with `aria-pressed`. Source: `src/components/home/ModuleTabs.tsx`.

### B6. Home intro overlay has no visible skip control (WCAG 2.2.2 Pause, Stop, Hide — advisory)

On a fresh tab the home page shows a logo intro for about 5–6 s (`data-intro` = `on` at 1.0–4.5 s, `done` by 6.0 s;
screenshots `_interactions/intro-fresh-visit-1000ms.jpg`, `-3000ms.jpg`). Escape skips it, but nothing on screen says so.
It is correctly suppressed for `prefers-reduced-motion`. It lasts under 5 s of motion plus glide, so it is borderline for 2.2.2;
the bigger cost is to LCP and first impression (see `PERFORMANCE-AUDIT.md`).

### B7. Mobile header hides the primary CTA at ≤ 420px (usability, not a WCAG failure)

At 390 and 360px the "Book a demo" button is removed from the bar (`@media (max-width: 420px) .actions .cta { display:none }`),
so the only persistent action is the WhatsApp bubble. Evidence: `_interactions/mobile-390-header-closed.jpg`, `smallmobile-360-header.jpg`.

### B8. Small touch targets in the footer (WCAG 2.5.8 Target Size — advisory)

Footer links render 19px tall at 390px (e.g. "Features" 60 × 19, "SMEs" 37 × 19). They pass 2.5.8 through the spacing
exception only if each has 24px clear around it; vertical gaps are tight in the two-column footer. Increase line height or padding to ≥ 24px.

### B9. Other observations

- Arabic pages: served HTML is `<html lang="en-US">`; the boot script switches it to `lang="ar" dir="rtl"` before paint and the `.site`
  wrapper also carries `lang="ar"`, so assistive tech gets the right language. Tools that read raw HTML (some crawlers, readers with JS off) see English.
- `/ar/this-page-does-not-exist/` returns 404 with an **English** title ("Page not found | EalSuite") on an Arabic page.
- The header logo link's text content is split into letter spans (innerText "E a l S u i t e"); it has `aria-label` so the accessible name is fine.
- Product videos (`public/media/demos/*.mp4`) contain **no audio track** (verified with ffprobe), so captions are not required; axe's
  15 `video-caption` "needs review" items can be closed. Chapters and the surrounding copy act as the text alternative for video-only content (WCAG 1.2.1).
- The cal.com iframe has a title ("Book a call"). On mobile the iframe is 1,216px tall inside an 886px box with `overflow: scroll`
  (`CalEmbed.tsx` inline style), creating a nested scroll area; the time slots are cut off (`screenshots/contact/mobile-390-full.jpg`).

## Prioritised accessibility fixes

1. Change `--c-green`, `--c-green-dark`, `--c-soft`, `--c-orange` (for small text), `--c-orange-dark` to the compliant values above (one file).
2. Give text sections an opaque or ≥ 92 % opaque surface, or confine the ribbon to non-text areas (hero art, section dividers).
3. Return focus to the trigger on Escape; close menus on focus-out; `inert` the page behind the mobile sheet.
4. Fix the Terms empty link and heading level.
5. Implement (or remove) the tab pattern on the home module tabs.
