# ealsuite.com

The EalSuite marketing site, built with [Next.js](https://nextjs.org) and exported as a fully static site
(plain HTML/CSS/JS, no server, no database). It replaces the old WordPress install and keeps the same
pages, URLs, look and SEO tags.

## Working on the site

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
```

To check the real production output:

```bash
npm run build      # writes the static site to ./out
npm start          # serves ./out like the live server does
```

## Where things are

| What | Where |
| --- | --- |
| Pages (one folder per URL) | English: `src/app/(site)/<url>/page.tsx` (home is `src/app/(site)/page.tsx`); Arabic: `src/app/(ar)/ar/<url>/page.tsx`; 404 is `src/app/not-found.tsx` |
| Page text, title, description, social previews | `src/data/` (English) and `src/data/ar/` (Arabic); per-page SEO in `src/data/pages/*.ts`, tidied on output by `src/components/Seo.tsx` |
| Header menu and footer links | `src/data/site.ts` (and `src/data/ar/site.ts`), assembled in `src/components/site/SiteShell.tsx` |
| Header, footer, menu behaviour, booking calendar | `src/components/` |
| Styles | design tokens (colours, type scale, spacing, radius, shadows, buttons) and base styles in `src/app/(site)/site.css`; component styles in `*.module.css` next to each component |
| Images | `public/images/` (WebP, sized for how they're displayed); `public/images/og/` for social previews |
| Fonts | Readex Pro (English and Arabic) and Raleway (logo) via `next/font`, self-hosted at build time |
| Server rules (redirects, caching, security headers) | `public/.htaccess` |
| Module pages (`/features/<module>/`) | content in `src/data/pages/modules.ts` and `src/data/ar/modules.ts` (only documented features: check docs.ealsuite.com before adding a claim); template `src/components/site/ModuleTemplate.tsx` |
| Quality checks | `.github/workflows/quality.yml` runs on every pull request: build, type-check, every sitemap page answers, axe accessibility, no sideways scroll, no JS errors (`audit/tooling/ci-check.mjs`) |
| Sitemap / robots.txt | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Arabic `<html lang>` | `scripts/arabic-html-lang.mjs` runs after `next build` (`postbuild`) and writes `lang="ar" dir="rtl"` into the Arabic pages |
| Vercel preview (ealsuiteweb.vercel.app) | `vercel.json` sends `X-Robots-Tag: noindex` so the preview never appears in search; the production server ignores this file |

Internal links are plain `<a href="/about/">` links (a full page load, as on the WordPress site). That's
on purpose: the cal.com booking calendar breaks when a page is swapped in client-side, so don't switch to
`next/link` without testing the booking pages. Keep the trailing slash on links (`/about/`), matching the
URLs Google already knows.

## Deploying

`.github/workflows/deploy.yml` builds the site and uploads only the changed files in `out/` to `public_html`
over FTPS. For now it runs only when started by hand (dry run by default); see `DEPLOYMENT.md` for the cutover
steps and when automatic deploys on push to `main` are switched on. A normal deploy takes about a minute.

The workflow needs three repository secrets (Settings → Secrets and variables → Actions):
`FTP_SERVER` (`integrity.herosite.pro`), `FTP_USERNAME` (`deploy@ealsuite.com`) and `FTP_PASSWORD`.

To preview what a deploy would change, open the Actions tab → **Deploy website** → **Run workflow**
with "Dry run" ticked.

Don't delete `.ftp-deploy-sync-state.json` from `public_html`: it's how the action knows what's
already uploaded. Without it, the next deploy re-uploads everything (still only a few minutes).
