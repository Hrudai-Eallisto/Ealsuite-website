# Technical, on-page and content SEO audit

Evidence: `evidence/page-inventory.json` (per-page metadata for all 58 URLs), `evidence/crawl/*.json` (raw extraction),
`evidence/link-check.json` (93 unique links, 45 images), Lighthouse SEO in `lighthouse/summary.json`.
No ranking or traffic claims are made: no Search Console or analytics data was available.

## Verdict

The on-page foundations are unusually clean for a migrated site: every page has one H1, a unique title and description,
a self-referencing canonical, en/ar/x-default hreflang, Open Graph and Twitter tags, and parseable JSON-LD; Lighthouse SEO is
100 on all 20 runs; no broken links or images. The risks are **launch sequencing** (all absolute URLs point at a domain that
still serves WordPress), **an indexable preview host**, **legacy WordPress schema** on landing pages, and **thin industry pages**.

## 1. Crawl results

| Check | Result |
|---|---|
| Sitemap URLs | 58 (29 en + 29 ar), all HTTP 200 on the preview host |
| Unique internal links found | 58 — every internal link resolves; no orphan in the sitemap |
| External links | 35 checked: 0 errors; 11 redirects (docs.ealsuite.com URLs without trailing slash → 301, `mof.gov.ae/einvoicing/` → 301, `wa.me` → 302) |
| Images | 45 unique, 0 broken |
| Console errors / JS exceptions | 0 across 203 page loads |
| Duplicate titles / descriptions | 0 / 0 |
| H1 count | exactly 1 on all 58 pages |
| Canonical | self-referencing on all 58 (`https://ealsuite.com/<path>`) |
| hreflang | en, ar, x-default on all 58, reciprocal |
| 404 handling | `/this-page-does-not-exist/` → 404; `/ar/…` → 404 |
| Robots meta | `index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large`; `/confirmation/` is `noindex, follow` and correctly left out of the sitemap |

## 2. Findings

### SEO-1 (P0 at launch) — Absolute URLs point at a domain that is not serving this site yet

`https://ealsuite.com/` currently returns the old WordPress home (`<title>Top ERP Software in UAE for All Business Sectors</title>`).
The new build's canonical, `og:url`, `og:image`, hreflang, sitemap and JSON-LD all use `https://ealsuite.com/...`.
Example: `og:image` `https://ealsuite.com/images/og/ealsuite-default.jpg` → **404** today. Shared preview links therefore
show no image, and search engines that see the preview are told the canonical is a different (old) page.
This is expected before cutover (`DEPLOYMENT.md`), but it means **the preview cannot be used to validate social cards or
rich results**, and the cutover must ship the whole site at once (no partial rollout). Source: `src/i18n/locales.ts` (`SITE_URL`), page SEO objects.

### SEO-2 (P1) — The Vercel preview is indexable

`https://ealsuiteweb.vercel.app/robots.txt` = `Allow: /` with a production sitemap; no `X-Robots-Tag` header. The repository
already supports `SITE_STAGING=1` (`src/app/robots.ts`) for exactly this case. Canonicals limit the damage, but the preview
can still be crawled and appear for brand searches. Set `SITE_STAGING=1` (or an `X-Robots-Tag: noindex` header) on the Vercel project.

### SEO-3 (P1) — Legacy WordPress (Rank Math) structured data on landing pages

Found in the JSON-LD of `/`, `/features/`, `/about/`, `/contact/`, `/support/`, `/privacy-policy/`, `/terms-of-service/` and all 12 size/industry pages:

- `@type: "Article"` with `headline` = the page title, `datePublished` 2025 dates and `keywords` — these are product/landing pages, not articles.
- `ImageObject` `@id`/`url` are **relative** (`"/images/arab-businessman-…-scaled.webp"`, `"/images/og/ERP-Software-for-SMEs-in-UAE.jpg"`); schema URLs must be absolute.
  The home `primaryImageOfPage` points at an image the page no longer shows.
- Home `twitter:label1 "Time to read" / twitter:data1 "3 minutes"` and `article:published_time` on a home page.
- The Arabic versions drop the `Article` node (`src/i18n/seo.ts`), so en and ar schema differ.

Recommendation: keep `Organization`, `WebSite`, `WebPage`, `SoftwareApplication` (home/features), `FAQPage`, `BreadcrumbList`,
`BlogPosting`; remove `Article` from non-blog pages; make every URL absolute. Source: `src/data/homeSeo.ts`, `src/data/pages/*.ts` (`schema` strings).

### SEO-4 (P2) — Breadcrumb schema missing where breadcrumbs are shown

Size and industry pages render a visible breadcrumb (`Home / Industries / Manufacturing`, `PageHero` `crumbs` in `src/components/site/ui.tsx`)
but only blog posts emit `BreadcrumbList`. Add it in `SolutionTemplate.tsx`.

### SEO-5 (P2) — `SoftwareApplication` lacks the properties that make it eligible for rich results

Home `SoftwareApplication` has name, category, OS, description, publisher; Google's software-app result needs `offers`
(price or price range) and `aggregateRating` or `review`. Only add them when real data exists (pricing is quoted per company today; no
rating source exists — `trust.rating` in `src/data/site.ts` is empty). Until then expect no rich result; do not invent values.

### SEO-6 (P2) — Thin industry and size landing pages

Main-content word counts (crawl, `<main>` only): real estate 250, contact 120, construction 323, manufacturing 309, financial services 309,
retail 310, SaaS 325, professional services 335, trading 350; sizes 406–452. Competitor ERP industry pages typically carry 1,000+ words with
industry-specific workflows, screens and FAQs. The pages also reuse the same generic screenshots (see `UX-AND-ERP-AUDIT.md`), so beyond the H1 and
a few headings they are near-duplicates of each other. Search intent for "manufacturing ERP UAE" expects BOM, production orders, costing,
batch/serial and quality — the page lists "Production scheduling" illustrated with the finance dashboard.

### SEO-7 (P2) — Arabic pages: served `<html lang="en-US">`; long titles

- Raw HTML of every `/ar/` page starts `<html lang="en-US" …>` (curl); `lang="ar" dir="rtl"` is set by JavaScript. Google mostly relies on
  content + hreflang, but other crawlers and link-preview bots read the raw attribute. Static export could emit a separate root layout per locale.
- Arabic titles run long: up to 81 characters (`/ar/blog/uae-corporate-tax-records-small-business/`), 78 (`month-end-close`), 76 (`vat-return-guide`);
  one Arabic description is 221 characters (`/ar/erp-software-for-smes-in-uae/`). English titles are 51–63 and descriptions 146–168, which is good.
- `/ar/` 404 has an English `<title>`.

### SEO-8 (P3) — URL and redirect hygiene

- `/real-estate/` breaks the `<industry>-erp-uae` pattern of the other seven industries (inherited URL; keep it, it is indexed — just note it).
- 156 legacy WordPress redirects live in `public/.htaccess`; they work only on Apache/LiteSpeed. On the preview, `/category/news/` and `/home/` return 404.
  Verify them on staging per `DEPLOYMENT.md` step 4.
- Internal links to docs omit the trailing slash and incur a 301 on every page (`src/data/site.ts` `DOCS_URL`, `RELEASE_NOTES_URL`, `API_DOCS_URL`; module doc links in `src/data/pages/features.ts`).

### SEO-9 (P3) — Security headers differ by host

Vercel preview sends only `Strict-Transport-Security`. Production `.htaccess` adds nosniff, `X-Frame-Options`, `Referrer-Policy`,
`Permissions-Policy`, HSTS (1 year, no preload). Neither sets a Content-Security-Policy. Lighthouse Best Practices is 77 on `/` and `/contact/`
for third-party cookie/console issues from cal.com (see `PERFORMANCE-AUDIT.md`).

## 3. On-page inventory (English)

| Page | Title len | Desc len | Words | Schema types |
|---|---|---|---|---|
| `/` | 55 | 168 | 902 | Organization, WebSite, ImageObject, WebPage, Article, SoftwareApplication, FAQPage |
| `/why-ealsuite/` | 60 | 156 | 542 | Organization, WebSite, WebPage, FAQPage |
| `/features/` | 60 | 156 | 555 | + ImageObject, Article, FAQPage |
| `/product-tour/` | 53 | 160 | 684 | + ImageObject, VideoObject |
| `/about/` | 58 | 154 | 308 | + ImageObject, Article |
| `/contact/` | 53 | 156 | 120 | + Article |
| `/support/` | 57 | 146 | 613 | + Article |
| `/blog/` | 58 | 155 | 391 | Organization, WebSite, CollectionPage |
| 7 blog posts | 51–63 | 147–158 | 1,032–1,519 | Organization, BlogPosting, BreadcrumbList |
| 4 size pages | 51–58 | 158–160 | 406–452 | + Article, FAQPage |
| 8 industry pages | 51–59 | 152–160 | 250–350 | + Article, FAQPage |

Full table including Arabic: `evidence/page-inventory.json`.

## 4. Content SEO opportunities (no claims invented)

- **Module pages.** "Accounting software UAE", "inventory management software UAE", "VAT software UAE" have their own search intent; the site
  answers them only with anchors on `/features/`. Dedicated module pages (with the real screenshots already in `public/images/product/`) would give
  each intent a URL.
- **Comparison and migration content.** The Tally migration post exists; a "Tally vs cloud ERP" or "Zoho Books / QuickBooks to EalSuite" page fits
  the stated audience (SMEs leaving Tally), only if the comparisons are factual.
- **Blog cadence.** All seven posts are dated 18–24 November 2026; there is no older archive. Keep the publishing schedule visible.
- **E-invoicing post** states dates and models (phased mandate from January 2027, Peppol 5-corner). Cite the Ministry of Finance source on the page
  (already linked) and add a "last reviewed" date, since regulations shift.
