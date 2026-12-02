# Performance audit

Tool: Lighthouse 13.6.0, Chrome 158 headless, default simulated throttling (mobile: Moto G Power profile, 4× CPU slowdown,
slow 4G; desktop: `--preset=desktop`). One run per page/form factor, run sequentially on an otherwise idle machine.
Reports: `lighthouse/<page>-<mobile|desktop>.report.html` (open in a browser) and `.report.json`; table data in `lighthouse/summary.json`.
Target: the Vercel preview (Vercel CDN, Brotli). Production will be LiteSpeed shared hosting with `.htaccess` caching rules, so
network-bound numbers (FCP/LCP) may differ after cutover; CPU-bound numbers (TBT) will not.

Single runs vary by roughly ±5–10 points; treat differences smaller than that as noise.

## Results

| Page | Form | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | Speed Index | Transfer | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | **88** | 97 | **77** | 100 | 1.1 s | 2.8 s | 161 ms | 0 | **6.1 s** | **2,575 KB** | 119 |
| `/` | desktop | 94 | 97 | **77** | 100 | 0.3 s | 0.7 s | 7 ms | 0.029 | 2.5 s | 2,962 KB | 121 |
| `/features/` | mobile | 94 | 96 | 100 | 100 | 1.0 s | 3.0 s | 80 ms | 0 | 1.5 s | 682 KB | 25 |
| `/features/` | desktop | 100 | 96 | 100 | 100 | 0.3 s | 0.7 s | 20 ms | 0 | 0.7 s | 682 KB | 25 |
| `/product-tour/` | mobile | 82 | 96 | 100 | 100 | 1.1 s | **4.6 s** | 157 ms | 0 | 2.2 s | 1,078 KB | 37 |
| `/product-tour/` | desktop | 97 | 96 | 100 | 100 | 0.4 s | 1.2 s | 17 ms | 0 | 0.8 s | 1,385 KB | 38 |
| `/contact/` | mobile | **72** | 96 | **77** | 100 | 1.0 s | 1.0 s | **1,605 ms** | 0 | 3.8 s | **2,318 KB** | 113 |
| `/contact/` | desktop | 85 | 96 | **77** | 100 | 0.4 s | 0.4 s | 268 ms | 0.044 | 2.1 s | 2,319 KB | 114 |
| `/manufacturing-erp-uae/` | mobile | **54** | 96 | 100 | 100 | 1.0 s | **4.4 s** | **2,754 ms** | 0 | 3.8 s | 538 KB | 23 |
| `/manufacturing-erp-uae/` | desktop | 72 | 96 | 100 | 100 | 0.4 s | 1.1 s | 592 ms | 0 | 1.7 s | 538 KB | 23 |
| `/why-ealsuite/` | mobile | 73 | 96 | 100 | 100 | 1.0 s | 1.0 s | **1,634 ms** | 0 | 2.7 s | 312 KB | 18 |
| `/why-ealsuite/` | desktop | 100 | 96 | 100 | 100 | 0.3 s | 0.3 s | 1 ms | 0 | 0.6 s | 320 KB | 19 |
| `/about/` | mobile | **70** | 96 | 100 | 100 | 1.1 s | 1.1 s | **2,296 ms** | 0 | 3.7 s | 475 KB | 27 |
| `/about/` | desktop | 80 | 96 | 100 | 100 | 0.4 s | 0.4 s | 431 ms | 0 | 1.4 s | 484 KB | 28 |
| `/blog/` | mobile | 72 | 96 | 100 | 100 | 1.0 s | 1.0 s | **1,946 ms** | 0 | 2.8 s | 318 KB | 19 |
| `/blog/` | desktop | 91 | 96 | 100 | 100 | 0.4 s | 0.4 s | 236 ms | 0 | 1.1 s | 318 KB | 19 |
| `/blog/how-to-choose-erp-uae/` | mobile | 72 | 96 | 100 | 100 | 1.0 s | 1.0 s | **2,042 ms** | 0 | 2.8 s | 313 KB | 18 |
| `/blog/how-to-choose-erp-uae/` | desktop | 88 | 96 | 100 | 100 | 0.4 s | 0.4 s | 275 ms | 0 | 1.4 s | 313 KB | 18 |
| `/ar/` | mobile | **57** | 97 | **77** | 100 | 2.0 s | 2.6 s | **2,709 ms** | 0 | **9.1 s** | 2,580 KB | 120 |
| `/ar/` | desktop | 66 | 97 | **77** | 100 | 0.6 s | 0.8 s | 609 ms | 0.007 | 4.0 s | 2,967 KB | 121 |

Medians across the 10 pages: **mobile Performance 72**, desktop 90; Accessibility 96; SEO 100.
INP cannot be measured in a lab navigation run; TBT is the proxy, and it is the weak metric here.

## What is good

- **No layout shift**: CLS 0 on 8 of 10 mobile runs, worst 0.044 (desktop contact, cal.com iframe sizing).
- **Fast first paint**: FCP ≈ 1.0 s mobile / 0.3–0.4 s desktop. Static HTML, fonts self-hosted via `next/font` with `display: swap`,
  the ribbon's first frame is inline SVG so the page is never blank.
- **Small own payloads**: blog, why, about pages are 310–480 KB in total.
- Images are WebP, the hero dashboard uses `srcset` (`dashboard-960.webp` / `dashboard.webp`), product videos use `preload="metadata"` and posters.
- Own third-party footprint is tiny: Ahrefs analytics is 3 KB and ~1–7 ms of main thread.

## Findings

### PERF-1 (P1) — Mobile main-thread blocking of 1.6–2.8 s on light pages

Text pages of ~300 KB (blog, why, about) still block the main thread for ~2 s on a mid-range phone. Attribution from
`bootup-time` and `mainthread-work-breakdown`:

| Page (mobile) | Main-thread total | Biggest contributors |
|---|---|---|
| `/blog/` | 5.5 s | `0mehiav_crma8.js` 1,877 ms (React DOM/Next runtime, 230 KB raw), page HTML/hydration 1,537 ms, `3pd57e70jllrc.js` 488 ms (Next runtime, 172 KB raw), `34tsj9_46c-hy.js` 646 ms (**WebGL ribbon**, 12.7 KB), style & layout 1,218 ms |
| `/contact/` | 6.5 s | `0mehiav_crma8.js` 2,013 ms, **WebGL ribbon chunk 1,574 ms**, page 1,432 ms |
| `/manufacturing-erp-uae/` | 7.9 s | TBT 2,754 ms, max potential FID 2,000 ms |
| `/ar/` | 15.1 s | TBT 2,709 ms, Speed Index 9.1 s |

Two causes:

1. **The animated WebGL background** (`src/components/site/RibbonCanvas.tsx`) runs a `requestAnimationFrame` shader loop on every page,
   forever, plus style/layout and raster work each frame. It is the single largest *own* script cost on contact (1.6 s) and
   is behind much of the "Other" and "Style & Layout" time. It already freezes for `prefers-reduced-motion` and hidden tabs.
2. **Whole-page hydration** of a site that is static: React 19 + Next 16 runtime (~400 KB raw) parse and hydrate even on pages whose only
   interactive parts are the header menus, FAQ `<details>` and a few widgets.

Recommendations (measurable): render the ribbon as the static SVG only on mobile/low-end devices (`navigator.hardwareConcurrency`, `matchMedia('(pointer: coarse)')`)
or pause it after the first few seconds / when out of view; cap its frame rate (e.g. 24 fps); keep client components to the header and widgets.
Target: mobile TBT < 300 ms on blog/why/about, mobile Performance ≥ 90.

### PERF-2 (P1) — The cal.com booking embed costs 1.8 MB and 87 requests, and loads Google tag manager

On `/` the inline booking calendar at the very bottom of the page pulls **87 requests / 1,795 KB from `app.cal.com`**, plus
`googletagmanager.com/gtag/js` (194 KB), `analytics.google.com`, `stats.g.doubleclick.net` — loaded by cal.com, not by EalSuite.
That is ~70 % of the home page's bytes, loaded on page load for a section most visitors never reach. It is also what drops
**Best Practices to 77** on `/`, `/ar/` and `/contact/` (`third-party-cookies`: 3 cookies; `inspector-issues`).
Recommendations: on the home page, load the embed only when the booking section approaches the viewport (IntersectionObserver)
or replace it with a "Book a demo" button to `/contact/`; on `/contact/` keep it but load after first interaction/idle. Mention cal.com's
cookies in the privacy policy. Source: `src/components/CalEmbed.tsx`, `src/components/pages/HomePage.tsx`.

### PERF-3 (P1) — Home intro delays visual completeness on first visit

On a fresh tab the logo intro covers the page for ~5–6 s (`accessibility/manual-interaction-checks.json`). Lighthouse loads a fresh
tab, so the home Speed Index is **6.1 s mobile** (vs 1.5 s on `/features/`) and **9.1 s on `/ar/`**. Real first-time visitors — the
people most likely to bounce — see the same delay. `intro-logo.webm` (159 KB) is the second-largest request on `/`.
Recommendation: shorten to ≤ 1.5 s or show it only after the hero has painted (don't cover the hero), and add a visible "Skip".
Source: `src/components/intro/`.

### PERF-4 (P2) — LCP on mobile is late on screenshot-led pages

`/product-tour/` LCP 4.6 s (LCP element: the hero `<video>` poster `/media/demos/intro-tour.jpg`), `/manufacturing-erp-uae/` 4.4 s and
`/features/` 3.0 s (LCP element: `/images/product/dashboard.webp`, loaded `eager` but without the 960w `srcset` variant the home hero uses, and
without `fetchpriority="high"`). Lighthouse flags `lcp-discovery-insight` on these pages.
Recommendations: give the hero crop in `Shot.tsx`/`PageHero` the same `srcset`/`sizes` as the home hero and `fetchpriority="high"`;
preload the tour poster. Target LCP < 2.5 s on mobile.

### PERF-5 (P2) — Image delivery savings

`image-delivery-insight` estimated savings: product tour 579 KB, features 294 KB, manufacturing 211 KB, about 148 KB.
Crawl evidence (`evidence/page-inventory.json`): team photos on `/about/` are 670px wide rendered at 278px; `intro-logo-end.webp` is
1080×1080 rendered at 33–48px (used in the header lockup on every page); `Ealsuit-Logo.webp` is 372px rendered at 63–81px.
Provide 1×/2× sizes (e.g. 96px and 192px for the logo mark).

### PERF-6 (P3) — Smaller items

- `legacy-javascript-insight`: 14 KB of polyfills shipped to modern browsers on every page (Next build target).
- `unused-javascript`: 23–55 KB on product tour, contact, about, blog.
- `render-blocking-insight`: CSS is render-blocking (expected; files are small).
- `forced-reflow-insight` on `/`, `/contact/`, `/ar/` (layout read after write — likely the header scroll handler or cal.com).
- 118 files in `public/images` and `public/media` (~3.9 MB) are not referenced by any source file (WordPress leftovers such as
  `Are-these-some-of-the-challenges-you-are-facing_*.webp`, `Smart-Automation.webp`). They don't slow pages but are deployed; keep the ones the
  `.htaccess` redirects point to. List: run the check in `FRONTEND-QUALITY-AUDIT.md`.

## Network / delivery observations

| Item | Finding |
|---|---|
| Caching (Vercel) | HTML `max-age=0, must-revalidate`; `_next/static/immutable/*` long-lived — correct |
| Caching (production `.htaccess`) | immutable 1 year for hashed assets, 30 days for media, revalidate for HTML — correct |
| Compression | Brotli on Vercel; LiteSpeed config not verifiable until cutover |
| Fonts | Readex Pro Latin preloaded, Arabic subset not preloaded (good for English pages); `display: swap` |
| Third parties (own) | Ahrefs analytics only. Everything else heavy comes through the cal.com iframe |
