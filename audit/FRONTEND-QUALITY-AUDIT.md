# Frontend implementation review

Read-only review of `src/`, `public/`, `scripts/`, configs. No code was changed. `npx tsc --noEmit --incremental false` → **exit 0, no type errors**.
Runtime: **0 console errors, 0 page errors, 0 hydration warnings, 0 HTTP ≥ 400** across 203 page loads (`evidence/page-inventory.json`).

## Strengths

- **Tiny dependency surface**: `next`, `react`, `react-dom` only; no UI framework, no CSS framework, no animation library. Nothing to prune.
- **Content separated from presentation**: typed data files per page and language (`src/data/`, `src/data/ar/`, `src/data/pages/`) drive shared templates
  (`SolutionTemplate`, `FeaturesTemplate`, `ui.tsx` primitives). Adding an industry page is a data change.
- **Thoughtful comments** explaining non-obvious decisions (why plain `<a>` instead of `next/link` — the cal.com embed; why the ribbon has an SSR'd SVG
  first frame; why the intro is session-scoped; why crops load full-resolution files).
- **i18n done properly**: one component tree for both languages, locale-aware paths, `dir`/`lang` on the wrapper, RTL-safe logical CSS properties
  (`padding-inline-start`, `border-inline`), Arabic SEO derived from English with translated text.
- **Static export + immutable hashed assets**, `generateBuildId` from `GITHUB_SHA` for minimal deploy diffs, daily release-notes rebuild.
- **Accessibility basics in code**: skip link, `aria-expanded`/`aria-controls` on menu buttons, `aria-label` on icon links, `prefers-reduced-motion` honoured
  in CSS, intro and WebGL.

## Findings

### FE-1 (O, P1) — Colour tokens fail contrast (single-file fix)

`src/app/(site)/site.css` `--c-green`, `--c-green-dark`, `--c-soft`, `--c-orange`, `--c-orange-dark`. Details and replacement values in `ACCESSIBILITY-AUDIT.md` A1.

### FE-2 (O, P1) — Translucent sections over a fixed animated canvas

`site.css` → `html[data-bg] .site > main … z-index: 1` plus module backgrounds using `rgba(255,255,255,.85/.86)` (e.g. blog cards, tour tabs) let the
WebGL ribbon show through text. This is both the legibility issue (ACC B1) and a performance cost (PERF-1): `RibbonCanvas.tsx` runs a
`requestAnimationFrame` loop on every page for the life of the page.

### FE-3 (O, P1) — Header focus management

`src/components/site/Header.tsx`: Escape closes menus without restoring focus; menus don't close on focus-out; the mobile sheet doesn't trap focus or
set `inert` on the page; `aria-hidden` on the closed sheet is fine because it is also `visibility: hidden`. (ACC B2–B4.)

### FE-4 (O, P2) — No design-token layer beyond colour

- 33 distinct `font-size` values and 14 heading `font:` shorthands across modules (`ui.module.css`, `home.module.css`, `why.module.css`, `blog.module.css`, `tour.module.css`, `art.module.css`).
- 49 hard-coded hex colours outside the token file (most in `home.module.css`, `art.module.css`).
- 15 `box-shadow` recipes, 9+ radius values, 11 breakpoint values (1060, 1000, 980, 960, 920, 899, 760, 600, 560, 420).
- Unused tokens: `--c-black` (0 uses), `--c-teal-light` (0); `--c-white` 1 use while `#fff` is written literally 46 times.
- 15 `!important` declarations (`legal.module.css` 7, `art.module.css` 4, `home.module.css` 2, `site.css` 2 — the reduced-motion and Arabic letter-spacing ones are legitimate).

### FE-5 (O, P2) — WordPress markup still inside the legal pages

`src/components/legal/Terms.tsx` contains 73 `wp-block-*` class references and 71 inline `style` attributes (same pattern in `TermsAr.tsx`, `Privacy.tsx`,
`PrivacyAr.tsx`). This produces the empty `mailto:triage@` link and the H1→H3 skip (ACC A2/A3), and `legal.module.css` needs 7 `!important`s to override it.
Convert to plain semantic markup or MDX.

### FE-6 (O, P2) — Legacy/incorrect structured data embedded as strings

Page `schema` values are large hand-copied JSON strings from the WordPress SEO plugin (`src/data/homeSeo.ts`, `src/data/pages/company.ts`, `features.ts`, `solutions.ts`),
including `Article` nodes, 2025 publish dates and relative `ImageObject` URLs. Generate JSON-LD from typed objects instead (as `Faq` in `ui.tsx` already does). See SEO-3.

### FE-7 (O, P2) — Whole site hydrates, 13 client components

`"use client"` in `Art.tsx`, `CalEmbed.tsx`, `HeroLoop.tsx`, `HeroScreen.tsx`, `Interactive.tsx`, `ModuleTabs.tsx`, `NumbersGrid.tsx`, `OrderStory.tsx`,
`IntroPlayer.tsx`, `ChapterVideo.tsx`, `Header.tsx`, `InPageNav.tsx`, `RibbonCanvas.tsx`. `Art.tsx` is a client module although most of its exports
(`Drafted`, `Lattice`, `Duotone`) are static markup — check which export needs client APIs and split the file. React DOM + Next runtime (≈ 400 KB raw) dominate
mobile script time (PERF-1).

### FE-8 (O, P2) — Caption overflow in `Drafted`

`src/components/art/art.module.css` `.dimTop span { white-space: nowrap }` → horizontal scroll at 360px on three industry pages (R1).

### FE-9 (O, P2) — Booking embed sizing

`src/components/CalEmbed.tsx` returns `<div style={{ width: "100%", height: "100%", overflow: "scroll" }} id="my-cal-inline">` — inline styles, a forced
scrollbar, and a fixed-height parent produce the nested scroll on mobile (UX-2). It also mounts on page load on the home page (PERF-2).
Use `overflow: auto`, let cal.com's `ui` resize the iframe height, and mount on intersection.

### FE-10 (O, P3) — Tabs widget semantics

`src/components/home/ModuleTabs.tsx` declares `role="tablist"/"tab"/"tabpanel"` without arrow-key handling, `aria-controls` or `aria-labelledby` (ACC B5).

### FE-11 (O, P3) — Image sizing

- `Shot.tsx` intentionally always loads the full-resolution crop source ("a smaller file would blur") — on phones this ships 1,800–2,400px WebPs into ~350px slots
  (Lighthouse `image-delivery-insight`: 211–579 KB per page). Offer a mobile crop or a 2× variant per crop.
- `intro-logo-end.webp` (1080 × 1080) is used for a 24–48px logo mark in `BrandLockup.tsx` and `Art.tsx`; `Ealsuit-Logo.webp` (372px) shown at 63–81px; team photos 670px shown at 278px.
- `<img>` without `width`/`height` attributes on solution/feature pages (5–9 per page) are inside `Shot`'s `aspect-ratio` figure, so they cause **no CLS** (measured CLS 0) — not a defect.

### FE-12 (O, P3) — Unreferenced public assets

118 files (~3.9 MB) in `public/images` and `public/media` whose file stem appears nowhere in `src/` (check: for each file, `grep -rF <stem> src`). Largest:
`using-stickers-glass-muslim-businessman-traditional-outfit-with.webp` 120 KB, `ealsuite-erp-uae.webp` 120 KB, `group-people-standing-table-scaled.webp` 116 KB,
`Are-these-some-of-the-challenges-you-are-facing_*.webp` (4 files, 84–108 KB). Some are targets of `.htaccess` image redirects from old WordPress URLs — keep those;
remove the rest after checking the redirect list.

### FE-13 (O, P3) — Tooling and docs drift

- `npm run lint` is `tsc --noEmit`; there is no ESLint config although 17 `eslint-disable` comments exist. No tests (no Playwright smoke test, no link check in CI).
- `README.md` points to `src/app/globals.css` and `public/fonts/` (Raleway, Open Sans) — neither exists. `SiteShell.tsx` comment mentions IBM Plex Mono, which isn't used.
- `<body>` has no font (computed Times New Roman); the font is on `.site` (VIS T3).
- Arabic HTML is served with `lang="en-US"` and fixed by JS (SEO-7). A second root layout for `/ar` would emit the right attribute statically.
- Filenames carry typos from WordPress (`Ealsuit-Logo.webp`, `ealuite-team.webp`); harmless, but they are public URLs.

### FE-14 (O, P3) — Duplicate/near-duplicate code

- Two components named `Shot`: `components/site/Shot.tsx` (default export) and the `Shot` wrapper in `components/site/ui.tsx` that adds localized alt text — intentional, but the shared name invites wrong imports.
- `Testimonial` data and `customerLogos` both carry company names that disagree ("Let's Talk Corporate Service" vs "Let's Talk Group").
- Header `MenuLink`/`LanguageSwitch` are rendered twice (desktop bar and mobile sheet) — acceptable.

## Suggested CI additions (audit-only tooling already exists in `audit/tooling/`)

1. `axe.mjs` against a local `npm start` build, fail on new serious violations.
2. `links.mjs` for broken links.
3. Lighthouse CI budget: mobile TBT < 600 ms, LCP < 2.5 s, CLS < 0.1 on 5 key pages.
