# Deploying ealsuite.com

How the new website (this repository, a static Next.js export) replaces the old WordPress site on the
cPanel server, step by step, and how it is deployed after that.

## Where things stand

- **Server:** cPanel shared hosting with LiteSpeed. FTP account `deploy@ealsuite.com` opens in `public_html`.
  Use `integrity.herosite.pro` as the FTP host: `ftp.ealsuite.com` points at an unrelated machine.
- **GitHub `main`:** still holds the full WordPress site and its old deploy workflow, which uploaded the
  repository straight to `public_html` on every push to `main`.
- **GitHub `Working-Branch`:** the new website, with two workflows that only run when started by hand:
  - `Deploy website` builds the site and uploads `out/` to **staging** or **production**, as a **dry run** by default.
  - `Server inventory (read-only)` lists what is on the server without changing anything.
- **Repository secrets** (Settings → Secrets and variables → Actions): `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.

Nothing deploys automatically until step 7.

## Step 1: Back up the server

In cPanel → **Backup** (or **Backup Wizard**), download:
- a **home directory** backup (covers `public_html`), and
- a **MySQL database** backup of the WordPress database.

Keep both somewhere safe. Nothing else in this guide needs WordPress, but this is the way back.

## Step 2: Put the new site on `main` (no deploy happens)

GitHub only lets you start a hand-run workflow from the default branch, so the new workflows have to be on `main`.

1. Open a pull request from `Working-Branch` into `main`.
2. Check the pull request changes `.github/workflows/deploy.yml` to the new version: it has **no** `push:` trigger.
   Because the merged commit no longer contains the old WordPress workflow, merging does **not** upload anything.
3. Merge it.

The WordPress files disappear from the repository, not from the server.

## Step 3: See what is on the server

Actions → **Server inventory (read-only)** → Run workflow. In the log, check:
- which files and folders sit at the top of `public_html` (WordPress files, an earlier `_next` export, other folders);
- whether `.ftp-deploy-sync-state.json` exists (the old workflow's record of what it uploaded).

Keep this list: it is the starting point for the cleanup in step 6.

## Step 4: Test on a staging subdomain

1. In cPanel → **Domains**, create `staging.ealsuite.com` with the document root `public_html/staging.ealsuite.com`.
   Wait for AutoSSL to issue its certificate (the site redirects to https).
2. Actions → **Deploy website** → Run workflow → target **staging**, **Dry run ticked**. Read the list of files.
3. Run it again with **Dry run unticked**.
4. Open `https://staging.ealsuite.com` and check: home page and intro, `/ar/`, a solution page, the blog,
   booking on `/contact/` (cancel the test booking), the "page not found" pages (`/nope/` and `/ar/nope/`),
   and an old WordPress address such as `/category/news/` (it should redirect).

Staging builds ask search engines not to index them (`robots.txt` disallows everything).

## Step 5: Deploy to production

1. Actions → **Deploy website** → target **production**, **Dry run ticked**. The first run uploads every file
   and deletes nothing: it keeps its own record (`.ftp-deploy-nextjs-state.json`), separate from the old WordPress one.
2. Run it again with **Dry run unticked**.
3. In cPanel → **LiteSpeed Web Cache Manager**, purge the cache.
4. Check `https://ealsuite.com` the same way as staging.

## Step 6: Remove the old WordPress files

With the new site live and checked, use cPanel → **File Manager** and the inventory from step 3. Move these
from `public_html` into a folder outside it (for example `~/wordpress-old/`) rather than deleting them:
`wp-admin/`, `wp-content/`, `wp-includes/`, `wp-*.php`, `index.php`, `xmlrpc.php`, `license.txt`, `readme.html`,
`.ftp-deploy-sync-state.json`, `deploy-test.html`.

Don't move anything the new site uploaded (it is listed in `.ftp-deploy-nextjs-state.json`) or the
`staging.ealsuite.com` folder. Purge the LiteSpeed cache again. After a few weeks without problems,
the WordPress database and `~/wordpress-old/` can be deleted.

## Step 7: Switch on automatic deploys

In `.github/workflows/deploy.yml`, add the triggers back:

```yaml
on:
  push:
    branches: [ main ]
  schedule:
    - cron: "17 0 * * *"   # daily, so "Latest releases" picks up new release notes
  workflow_dispatch: …
```

and make pushes and scheduled runs deploy to production for real (they have no inputs, so default
`target` to production and `dry_run` to false when `github.event_name` isn't `workflow_dispatch`).

## Step 8: After launch

- Google Search Console: submit `https://ealsuite.com/sitemap.xml` (English and Arabic pages) and watch
  for crawl errors on old addresses.
- Optional: under Settings → Environments → **production**, add yourself as a required reviewer, so every
  production deploy waits for a click.
