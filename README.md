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
| Pages (one folder per URL) | `src/app/<url>/page.tsx` — home is `src/app/page.tsx`, 404 is `src/app/not-found.tsx` |
| Page title, description, social previews | the `seo` object at the top of each page file |
| Header menu | `src/data/menu.ts` |
| Header, footer, menu behaviour, booking calendar | `src/components/` |
| Styles | `src/app/globals.css` (block styles carried over from WordPress, then the theme styles at the end) |
| Images | `public/images/` (WebP, sized for how they're displayed); `public/images/og/` for social previews |
| Fonts | `public/fonts/` (Raleway and Open Sans, self-hosted) |
| Server rules (redirects, caching, security headers) | `public/.htaccess` |
| Sitemap / robots.txt | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Vercel preview (ealsuiteweb.vercel.app) | `vercel.json` sends `X-Robots-Tag: noindex` so the preview never appears in search; the production server ignores this file |

Internal links are plain `<a href="/about/">` links (a full page load, as on the WordPress site). That's
on purpose: the cal.com booking calendar breaks when a page is swapped in client-side, so don't switch to
`next/link` without testing the booking pages. Keep the trailing slash on links (`/about/`), matching the
URLs Google already knows.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`: GitHub builds the site and uploads only the
changed files in `out/` to `public_html` over FTPS. A normal deploy takes about a minute.

The workflow needs three repository secrets (Settings → Secrets and variables → Actions):
`FTP_SERVER` (`integrity.herosite.pro`), `FTP_USERNAME` (`deploy@ealsuite.com`) and `FTP_PASSWORD`.

To preview what a deploy would change, open the Actions tab → **Deploy to cPanel** → **Run workflow**
with "Dry run" ticked.

Don't delete `.ftp-deploy-sync-state.json` from `public_html`: it's how the action knows what's
already uploaded. Without it, the next deploy re-uploads everything (still only a few minutes).
