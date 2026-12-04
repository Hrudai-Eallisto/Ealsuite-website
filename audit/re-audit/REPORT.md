# Re-audit, 3 December 2026

This re-audit replaces the scores in `../AUDIT-SCORES.md` and `../EXECUTIVE-SUMMARY.md`. Those files describe the site as it was
before the P0, P1 and P2 fixes and the follow-up round. They are kept unchanged as the "before" record.

## How it was measured

- **What was tested:** a fresh production build of the current working tree (`npm run build`, static export in `out/`).
- **Where:** `audit/tooling/serve.mjs` on `http://localhost:3200`. It serves `out/` with Brotli/gzip, long cache headers on hashed files,
  308 trailing-slash redirects, real 404 status codes and the same security headers and Content-Security-Policy as `public/.htaccess`.
- **Why not the live URL:** https://ealsuiteweb.vercel.app still serves the old build. Nothing was deployed during this audit.
- **Same tools and scripts as the first audit:** Playwright 1.65.2 with system Chrome, axe-core 4.14.1, Lighthouse 13.6.0.
  The scripts now take `AUDIT_BASE` / `AUDIT_ROOT` so they can point at any host.
- **Caveat:** Lighthouse uses simulated mobile throttling, so local and CDN numbers are close but not identical. Real-network numbers
  should be confirmed after the Vercel redeploy.

Evidence is in this folder: `evidence/` (crawl, page inventory, link check, logs), `accessibility/` (axe per page, interaction checks),
`lighthouse/` (HTML and JSON reports), `screenshots/` (549 files at 5 widths).

## Results, before and after

| Check | First audit | Re-audit |
|---|---|---|
| Pages in sitemap | 58 | **76** (adds 9 module pages in English and Arabic) |
| HTTP errors, broken links, broken images | 0 / 0 / 0 | **0 / 0 / 0** (113 links, 45 images checked) |
| Horizontal scroll (page × width) | 16 | **0** |
| JavaScript page errors | 0 | **0** |
| Missing alt text | 0 | **0** |
| Pages without exactly one H1 | 0 | **0** |
| Duplicate titles / descriptions | 0 / 0 | **0 / 0** |
| axe WCAG 2.2 AA violations | 1,142 nodes, on 87 of 87 scans | **0 on 114 of 114 scans** |
| Lighthouse mobile performance, median (range) | 72 (54–94) | **100 (79–100)** |
| Lighthouse desktop performance, median (range) | 90 (66–100) | **100 (82–100)** |
| Lighthouse accessibility | 96 | **100 on every page** |
| Lighthouse best practices | 100, but 77 on `/`, `/ar/`, `/contact/` | **100, but 77 on `/contact/` only** |
| Lighthouse SEO | 100 | **100** |
| Intro overlay | 5–6 s | **finished by 3 s**; skipped with reduced motion |
| Module tabs keyboard | no arrow keys | **arrow keys move selection; panels labelled** |
| Escape on a menu | focus lost | **focus returns to the menu button** |
| Mobile header "Book a demo" at 390px | hidden | **visible** |
| Booking embed | nested scroll, no fallback | **sized to content (570 / 1,344 px), enquiry form below it** |
| Arabic 404 | English title | **Arabic title, `lang="ar"`** |

The 266 console warnings in the crawl are all `Ignoring Event: localhost` from Ahrefs analytics, which skips localhost. The 35 "failed"
requests are demo videos whose loads were cancelled when the crawler resized the window. Neither happens to a normal visitor.

Canonical URLs show as mismatched in `evidence/analyze.txt` only because the pages point at `https://ealsuite.com` while the test host
is localhost. That is correct.

### Lighthouse per page (mobile / desktop performance)

| Page | Mobile | Desktop | Note |
|---|---|---|---|
| `/` | 94 | 98 | Mobile LCP 2.9 s |
| `/features/` | 100 | 100 | |
| `/features/sales/` (new) | 92 | 100 | Mobile LCP 3.3 s |
| `/product-tour/` | 79 → **90** | 98 → 100 | Fixed after the re-audit: 1280px WebP posters (628 → 112 KB) and one font download instead of two. Mobile LCP 5.9 → 3.6 s, page weight 930 → 426 KiB |
| `/contact/` | 100 | 100 | Best practices 77: cal.com sets third-party cookies |
| `/manufacturing-erp-uae/` | 92 | 100 | Mobile LCP 3.4 s |
| `/why-ealsuite/` | 100 | 100 | |
| `/about/` | 100 | 100 | |
| `/blog/` | 100 | 100 | |
| `/blog/how-to-choose-erp-uae/` | 100 | 100 | |
| `/ar/` | 88 → **91–92** | 82 → **98** | Fixed after the re-audit. The desktop 82 was a run on a slowed-down machine (Lighthouse CPU benchmark 604, normal is about 4,000). Mobile: the Arabic font is now preloaded, so the page no longer lays out twice when it arrives (TBT 160–260 ms → 20–60 ms over three runs each) |

## Updated scores

Same scale and rules as the first audit: 10 is best in class, 7 is solid professional work with clear gaps.

| Category | Before | After | Why it moved, and what holds it back |
|---|---|---|---|
| Visual design | 7.0 | **7.5** | Ribbon background removed, so no text sits over moving art; templates share one section rhythm. Holds back: some art still uses its own colour literals. |
| Typography | 6.0 | **7.0** | Type scale tokens used 86 times; 13 one-off sizes remain. |
| Spacing and layout | 6.5 | **7.5** | Spacing tokens used 255 times (103 pixel values remain, mostly fine detail); size slider removed; "On this page" bar at the top. |
| Colour consistency | 5.0 | **7.0** | Primary button and all text pass contrast; one green for actions. 41 distinct hex values remain in CSS modules, 54 uses of them in the illustration file. |
| Enterprise credibility | 6.0 | **6.5** | Content-Security-Policy, enquiry fallback, module pages, claims checked against the docs. Still no security/hosting page or named case study. |
| ERP positioning | 7.0 | **8.0** | Each industry page now shows its own workflow; 9 module pages; menu and feature claims match the documentation. |
| UX | 6.5 | **7.5** | Mobile CTA visible, booking has a fallback, embed no longer scrolls inside the page, intro shorter, Skip button gone. |
| Responsive design | 6.5 | **8.0** | No horizontal scroll at any width; screenshots use phone crops below 560px. |
| Content | 6.5 | **7.5** | Industry workflows and one-line screenshot captions; 28 claim corrections. HR leave and visa claims are still not in the docs. |
| SEO | 7.5 | **8.0** | 76 pages, new module pages with breadcrumb schema, sitemap and `llms.txt` updated. 5 Arabic descriptions over 170 characters, 2 Arabic titles over 65. |
| Performance | 6.5 | **8.5** | Mobile median 72 → 100. Product tour on mobile (79) and the Arabic home page (82–88) are the weak spots. |
| Accessibility | 5.0 | **8.5** | Zero axe violations; keyboard checks pass. Not yet tested with a real screen reader. |
| Frontend implementation | 7.5 | **8.0** | CI quality gate, CSP, animated drawing split into its own client component, `Shot` renamed to `CropImage`. |

**Overall: 7.7 / 10** (was 6.4). Unweighted mean of the 13 categories: 99.5 / 13.

## What is still open

### Needs the owner, not code

| Item | Why it matters | Who |
|---|---|---|
| Redeploy to Vercel | The new headers (CSP, `noindex` on the preview host) and every fix in this report only reach visitors after a deploy. | Owner |
| Cutover per `DEPLOYMENT.md` (P0-4) | The production domain still runs the old site. | Owner |
| Privacy policy line about cal.com cookies | `/contact/` loads cal.com, which sets third-party cookies. The policy should say so. | Owner / legal |
| HR leave and visa claims | Not found in the product docs. Confirm or remove. | Owner |
| Security/hosting page, named case study | Biggest remaining credibility gap. Needs real facts. | Owner |
| Push `Working-Branch` | Nothing from this work is on GitHub yet. | Owner |

### Code work that would lift the scores further

| Item | Effect | Effort |
|---|---|---|
| ~~Smaller poster images on `/product-tour/`~~ | Done: mobile 79 → 90 (four clean runs: 90, 90, 90, 91) | — |
| ~~Reduce main-thread work on `/ar/`~~ | Done: 91–92 mobile, 98 desktop, now level with the English home | — |
| Home page LCP (3.1–3.2 s) and Speed Index (3.7–3.9 s) on mobile, both languages | Mostly the intro animation and the hero screenshot. `content-visibility` was tried and rejected: it halved layout work but made below-the-fold screenshots load late | Medium |
| Shorten 5 Arabic meta descriptions and 2 Arabic titles | SEO tidy-up | Small |
| Move the remaining 13 font sizes and 103 spacing values to tokens | Typography, spacing | Small |
| Manual screen-reader pass (NVDA, VoiceOver) | Confirms the accessibility score | Half a day |

## How to repeat this

```
npm run build
cd audit/tooling
PORT=3200 node serve.mjs ../../out
AUDIT_BASE=http://localhost:3200 AUDIT_ROOT=../re-audit node crawl.mjs      # then axe.mjs, interactions.mjs, links.mjs, lighthouse.mjs, analyze.mjs
```

On pull requests, `.github/workflows/quality.yml` runs a shorter version (`ci-check.mjs`): every sitemap URL returns 200, axe on
16 key pages at desktop and mobile, no horizontal scroll, no JavaScript errors.
