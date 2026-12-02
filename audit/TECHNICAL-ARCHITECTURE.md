# Technical architecture

Source inspected at commit `34400a4` on `Working-Branch` (clean tree). No source files were changed.

## Stack

| Layer | Implementation |
|---|---|
| Framework | Next.js 16.4.5 (App Router), React 19.3.1, TypeScript 5.9.3 |
| Rendering | Fully static export: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true` (`next.config.ts`) |
| Runtime dependencies | only `next`, `react`, `react-dom` — no UI kit, CSS framework, animation or icon library |
| Styling | Global tokens in `src/app/(site)/site.css` (79 lines) + CSS Modules per component (`ui.module.css` 316 lines, `home.module.css` 334, `Header.module.css` 106, `art.module.css`, `blog.module.css`, `why.module.css`, `tour.module.css`, `video.module.css`, `Footer.module.css`, `legal.module.css`, `brand.module.css`, `intro.module.css`) |
| Fonts | Readex Pro (variable; Latin preloaded, Arabic subset not preloaded) and Raleway 700 (logo wordmark) via `next/font/google`, self-hosted at build, `display: swap` (`src/components/site/SiteShell.tsx`, `src/components/brand/raleway.ts`) |
| Icons | Inline SVG (social icons in `src/components/SocialLinks.tsx`, chevrons, WhatsApp) |
| Animation | No library. CSS transitions/keyframes; a WebGL "ribbon" background (`RibbonCanvas.tsx`, `wave.ts`) with an SSR'd SVG first frame (`PageBackground.tsx`); a logo intro using a video + Web Animations API (`src/components/intro/`) |
| Images | Pre-converted WebP in `public/images/` (product crops in `public/images/product/`, OG images in `public/images/og/`); plain `<img>` (no `next/image` optimisation in static export) |
| Video | Self-hosted MP4 in `public/media/demos/` (intro-tour 5.0 MB, full-walkthrough 7.6 MB, quote-to-cash 4.2 MB, purchase-to-pay 2.7 MB, lead-to-customer 2.1 MB) with JPEG posters |
| Content model | Typed data files: `src/data/*.ts` (English), `src/data/ar/*.ts` (Arabic), `src/data/pages/*.ts` (per-page SEO + content), `src/i18n/*` (UI strings, locale helpers, Arabic SEO derivation) |
| SEO head | `src/components/Seo.tsx` renders title, meta, canonical, hreflang (en / ar / x-default) and JSON-LD per page; `src/i18n/seo.ts` derives Arabic tags from the English ones |
| Sitemap / robots | `src/app/sitemap.ts` (58 URLs, both languages, hreflang alternates), `src/app/robots.ts` (allow all; disallow all when `SITE_STAGING=1`) |
| Server rules | `public/.htaccess` and `public/ar/.htaccess` (Apache/LiteSpeed): 156 `Redirect`/`RewriteRule` lines for old WordPress URLs and uploads, `ErrorDocument 404`, cache headers, security headers (nosniff, SAMEORIGIN, Referrer-Policy, Permissions-Policy, HSTS). **None of this applies on Vercel.** |
| Release notes | `scripts/fetch-releases.mjs` runs as `prebuild`, writing `src/data/releases.json` from docs.ealsuite.com |
| Deploy | `.github/workflows/deploy.yml` (manual, FTPS to cPanel, dry run by default), `release-notes.yml` (daily), `server-inventory.yml`. The Vercel project that serves `ealsuiteweb.vercel.app` has no config in the repo (no `vercel.json`). |
| Third-party scripts | Ahrefs Web Analytics (`analytics.ahrefs.com`, async, every page, root `layout.tsx`); cal.com embed (`app.cal.com/embed/embed.js`, home + contact); outbound links to wa.me, LinkedIn, Instagram, YouTube, X, docs.ealsuite.com |

## Routing

Two route groups share one shell (`SiteShell`: fonts, page background, skip link, header, footer):

- `src/app/(site)/` — English at the root
- `src/app/(ar)/ar/` — Arabic under `/ar/`; `<html lang="ar" dir="rtl">` is set by an inline boot script before first paint
  (`src/components/intro/boot.ts`); the served HTML has `lang="en-US"` and the `.site` wrapper carries `lang="ar" dir="rtl"`.

### Public route inventory (58 indexable + 3 utility)

| Group | English | Arabic |
|---|---|---|
| Core | `/`, `/why-ealsuite/`, `/features/`, `/product-tour/`, `/about/`, `/contact/`, `/support/`, `/blog/` | same under `/ar/` |
| Legal | `/privacy-policy/`, `/terms-of-service/` | same under `/ar/` |
| By size (4) | `/erp-software-for-startups-in-uae/`, `/erp-software-for-smes-in-uae/`, `/erp-software-for-medium-businesses-in-uae/`, `/erp-software-for-large-businesses-in-uae/` | same under `/ar/` |
| By industry (8) | `/trading-and-wholesale-distribution-erp-uae/`, `/manufacturing-erp-uae/`, `/professional-services-erp-uae/`, `/construction-projects-erp-uae/`, `/erp-for-financial-services-uae/`, `/erp-for-retail-uae/`, `/saas-subscription-erp-uae/`, `/real-estate/` | same under `/ar/` |
| Blog posts (7) | `/blog/uae-corporate-tax-records-small-business/`, `/blog/month-end-close-checklist-uae/`, `/blog/stock-count-inventory-valuation-uae/`, `/blog/uae-e-invoicing-guide/`, `/blog/uae-vat-return-guide/`, `/blog/tally-to-cloud-erp-migration-checklist/`, `/blog/how-to-choose-erp-uae/` | same under `/ar/blog/` |
| Utility (not in sitemap) | `/confirmation/` (noindex, follow), `/page-not-found/`, `404.html` | `/ar/confirmation/`, `/ar/page-not-found/` |

There is **no pricing page, no individual module pages** (modules are anchors on `/features/`: `#sales`, `#purchase`,
`#inventory`, `#accounting`, `#reports`, `#integrations`), no case-study pages, and no security/trust page.
URL structure is inconsistent for one industry: `/real-estate/` lacks the `-erp-uae` pattern the others use (kept from WordPress).

## Component map

| Area | Files |
|---|---|
| Shell | `components/site/SiteShell.tsx`, `Header.tsx` (+`Header.module.css`), `Footer.tsx`, `PageBackground.tsx`, `RibbonCanvas.tsx`, `wave.ts` |
| Shared UI primitives | `components/site/ui.tsx` — `Section`, `Head`, `Buttons`, `Shot`, `PageHero`, `FeatureRows`, `Cards`, `Chips`, `Flow`, `Faq` (emits FAQPage JSON-LD), `Quote`, `CtaBand` |
| Templates | `components/site/SolutionTemplate.tsx` (all 12 size/industry pages), `FeaturesTemplate.tsx`, `pages/CompanyPages.tsx` (about, contact, support, product tour), `pages/HomePage.tsx`, `pages/WhyPage.tsx`, `pages/BlogPages.tsx`, `pages/LegalPage.tsx` |
| Home widgets | `components/home/HeroScreen.tsx`, `HeroLoop.tsx`, `ModuleTabs.tsx`, `OrderStory.tsx`, `Interactive.tsx` (bilingual invoice, growth slider), `NumbersGrid.tsx` |
| Art | `components/art/Art.tsx` — `Drafted` (blueprint frame round screenshots), `Lattice`, `Stamp`, `Duotone` |
| Media | `components/site/Shot.tsx` (screenshot crops from `src/data/crops.ts`), `ChapterVideo.tsx`, `LogoStrip.tsx` |
| Booking | `components/CalEmbed.tsx` (cal.com inline embed; redirects to `/confirmation/` on success) |
| Legal | `components/legal/Terms.tsx`, `TermsAr.tsx`, `Privacy.tsx`, `PrivacyAr.tsx` — WordPress block markup carried over (`wp-block-*` classes, inline `style` attributes) |

## Design tokens (as implemented)

`src/app/(site)/site.css`:

| Token | Value | Use count in `src/` |
|---|---|---|
| `--c-ink` | #0b0b0c | 82 |
| `--c-line` | #ebe5df | 61 |
| `--c-muted` | #5e5e5e | 58 |
| `--c-orange` | #e4740a | 43 |
| `--c-orange-dark` | #c25f05 | 38 |
| `--c-soft` | #8a8580 | 24 |
| `--c-peach` | #ffefe4 | 18 |
| `--c-charcoal` | #313131 | 17 (body text) |
| `--c-alt` | #faf8f6 | 10 |
| `--c-green` / `--c-green-dark` | #48a09e / #3a8886 | 4 / 4 (all primary buttons) |
| `--c-teal` | #0ea09e | 3 |
| `--c-teal-light`, `--c-black` | — | **0 (unused)** |
| `--w-page` | 1200px | 6 |
| `--gutter` | max(20px, safe-area) | 16 |

There are **no spacing, radius, shadow or type-scale tokens**; those values are hard-coded per module (see
`FRONTEND-QUALITY-AUDIT.md`). Breakpoints are hard-coded in 11 different `max-width` values.

## Discrepancies between documentation and code

- `README.md` says styles live in `src/app/globals.css` and fonts are Raleway + Open Sans in `public/fonts/`. Neither exists;
  styles are in `src/app/(site)/site.css` + CSS Modules and the body font is Readex Pro via `next/font`.
- `SiteShell.tsx` comment says "IBM Plex Mono stays for figures"; `--f-mono` is actually the body face.
- `README.md` says every push to `main` deploys; `deploy.yml` is manual-only until step 7 of `DEPLOYMENT.md`.

## Hosting state at audit time (important context)

- `https://ealsuiteweb.vercel.app/` serves this repository's build (HTTP 200 on all 58 URLs).
- `https://ealsuite.com/` **still serves the old WordPress site** (`<title>Top ERP Software in UAE for All Business Sectors</title>`,
  LiteSpeed). All canonicals, `og:url`, `og:image`, hreflang and sitemap URLs in the new build point at `ealsuite.com`, so
  until cutover they reference pages and images that do not exist there yet (for example
  `https://ealsuite.com/images/og/ealsuite-default.jpg` → **404**).
- The Vercel preview is indexable (robots.txt `Allow: /`, no `X-Robots-Tag`), while the repository already has a
  staging mode (`SITE_STAGING=1`) that disallows crawling.
