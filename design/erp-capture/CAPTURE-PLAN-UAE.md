# UAE capture plan (phase 4)

Workspace: hrudaiuae.ealsuite.com, company "Waha Crest Building Materials Trading L.L.C.", data
Jan – 24 Nov 2026. Trial ends about 3 Dec 2026, so captures come first and video editing can follow
offline from the stills.

## What the site needs

Today every product visual on the site is cut from 7 old dashboard screenshots
(`src/data/productShots.ts` for the home page + product tour, `src/data/crops.ts` for the feature
and industry pages). Even the construction, trading and manufacturing pages show the same dashboard
crops. The new data lets each page show its own module.

| Output | Where it goes | Built from |
|---|---|---|
| 7 dashboard shots (replace the old ones, same ids) | Home, product tour, all existing `crop:` references | D1–D7 |
| ~20 module shots + crops | Product tour (new sections), features page, industry pages | M01–M20 |
| Annotated tour | `/product-tour`: notes + arrows per shot (existing `Note` system) | all shots |
| Tour video, 60–90 s | Product tour hero, YouTube, LinkedIn | stills, animated |
| 6 module loops, 12–20 s, muted | Industry pages | stills, animated |
| 1 live workflow recording | Tour page + social | screen recording |

## Capture specs
- **Workspace only, never the browser:** no tabs, address bar, bookmarks bar, extensions or Windows
  taskbar in any shot. Chrome's own "Capture screenshot" grabs only the page area, so this holds by
  default; anything captured another way gets cropped to the page area before use.
- Chrome window 1920 × 1080, zoom 100%, light theme, sidebar expanded.
- Final images 1800 px wide (like the current ones) + 960 px variants, WebP. Originals kept as PNG in
  `design/erp-capture/shots/uae/raw/`.
- Crop out on every shot: the "FREE TRIAL – n Days Remaining" bar, browser chrome, the workspace URL.
- Reports: range 1 Jan – 24 Nov 2026 and press Filter before capturing.
- Never capture the screens listed under "Avoid in captures" in `seed/uae/CHECK.md`.

## Shot list

### Dashboards (replace the current 7, same ids and crop boxes where possible)
| id | screen | setting | note |
|---|---|---|---|
| D1 dashboard | Main dashboard, top | period with the calmest Cash In/Out badges (check L30D/QTD) | crop or pick period so no red triple-digit % |
| D2 cash-flow | Cash flow widget | L30D | |
| D3 profit-and-loss | P&L 3-year chart | 2024 / 2025 / 2026 | |
| D4 aging-and-leads | Receivables + payables aging, lead stage, lost leads | | |
| D5 sales-vs-purchases | Sales vs purchases + Open / Won / Lost cards | L30D | |
| D6 balances-top-lists | Account balances + top items / customers / suppliers | FYTD | |
| D7 dirham-symbol | Latest cash in / cash out tables | | |

### Modules
| id | screen | shows | used on |
|---|---|---|---|
| M01 | Sales dashboard | sales KPIs, Sales by Salesperson | features, SMEs |
| M02 | Invoice list | 150+ real invoices, statuses | features, trading |
| M03 | Tax invoice view (a contractor invoice with delivery line) | logo, TRN, 5% VAT, AED | trading, retail, home |
| M04 | Quote with Convert ▾ menu open | quote → SO → delivery note → invoice | features, tour |
| M05 | Customer payment by post-dated cheque | cheque no. + date, invoice allocation | real estate, construction |
| M06 | Cheques → Incoming (PDC list) | 15 outstanding PDCs, one bounced | real estate, construction, financial |
| M07 | VAT Returns 201, Q3 2026 | emirate split, reverse charge, zero-rated | features, financial, all UAE pages |
| M08 | Receivables aging report | buckets by customer | financial |
| M09 | Purchase dashboard | open POs, spend | trading |
| M10 | Purchase order PO-00562 (Gulf Volt) | open PO, accepted | trading, manufacturing |
| M11 | Purchase bill with reverse charge (China supplier) | RCM tick, VAT lines | trading, financial |
| M12 | Inventory dashboard | stock value, alerts | trading, retail |
| M13 | Stock Alert report | 4 items below alert | trading, manufacturing |
| M14 | Warehouse Stock report | Al Quoz / DIP / Sharjah | trading, large businesses |
| M15 | Project workspace PRJ-00047 | estimate / budget / received / used, milestones, over budget | construction, professional services |
| M16 | Projects list + Project report | 4 projects, statuses | construction |
| M17 | Leads dashboard | Open 15 / Won 6 / Lost 7, stage charts | features (CRM), startups |
| M18 | Lead view with appointment + quote tabs | follow-up history | features (CRM) |
| M19 | Employees list | 16 staff, visa / Emirates ID expiry | features (HR) |
| M20 | Payroll cycle (Approved) + Net Salary | monthly payroll by category | features (HR) |
| M21 | Accounting dashboard (`type=transactions`) | reconciliation 87–92%, balances | financial |
| M22 | Balance Sheet or Trial Balance | balanced books | financial, large businesses |
| M23 | Retail invoice (walk-in customer) | quick POS-style sale | retail |

Manufacturing has no production data; keep its current visuals (dashboard crops + M10, M13).

## How the capture runs
1. **Set-up (Claude in Chrome agent):** opens each shot in its own tab, in shot-list order, with the
   period / filters / scroll position set, menus open where the shot needs it (M04), and the tab title
   prefixed with the shot id. It changes no data.
2. **Capture (you, ~10 min):** first undock DevTools into its own window (F12 → ⋮ → Dock side →
   "Undock into separate window") so the page keeps its full width. Then in each tab press F12 →
   Ctrl+Shift+P → "Capture screenshot". It saves a PNG of the page area only (no tabs, address bar or
   taskbar) to Downloads. Ctrl+Tab to the next. Drop the PNGs in `design/erp-capture/shots/uae/raw/`.
   The live recording likewise records only the page: OBS "Window Capture" cropped to the page area,
   or Chrome in full-screen (F11) with Win+Alt+R.
3. **Processing (Claude Code):** crop the trial bar, size to 1800 / 960 WebP into
   `public/images/product/`, write the notes and arrow points, update `productShots.ts` (+ Arabic),
   `crops.ts` and the `crop:` references on the feature and industry pages, run the site locally and
   check every page.

## Product tour page
From 7 dashboard sections to about 12, ordered like a working day:
Dashboard → Sales & VAT invoicing → Quote to invoice → Cheques & PDCs → VAT 201 → Purchasing →
Inventory & warehouses → Projects → CRM → HR & payroll → Banking & reports → Dirham symbol.
Each keeps the current layout: number, title, one-line summary, 3–4 notes with arrows.

## Videos
Built from the stills (no screen recording needed), so they can be made after the trial ends:
- **Tour video, 60–90 s, 1920×1080:** one module per beat, slow push-in on each shot, the note arrows
  animate in, captions for muted autoplay. Same visual language as `design/ad-20s` (HyperFrames /
  Remotion). Cut-downs 1:1 and 9:16 for LinkedIn and Reels.
- **Module loops, 12–20 s, muted, WebM + MP4:** Trading (stock alert → PO → warehouse stock),
  Construction (project budget vs used → PDC), Retail (retail invoice → stock), Financial
  (VAT 201 → reconciliation → balance sheet), CRM (leads → appointment → quote), HR (employees →
  payroll).
- **One live recording, 45–60 s:** quote → sales order → delivery note → invoice → payment by PDC,
  done on new demo documents (logged like the rest). You record the screen with Win+Alt+R (Xbox Game
  Bar) or OBS while the agent clicks through; pauses are cut in editing. Done before the trial ends.

## Before publishing
- Search the invented company, customer and supplier names (Google + UAE trade-licence search) and
  swap any that match a real firm (see `seed/uae/COMPANY.md`).
- Check no shot shows an email address, the workspace URL or the trial banner.
- Claims in captions must follow the site facts: no UAE e-invoicing / Peppol claim.

## Order of work
1. Set-up agent + your capture pass (today or tomorrow).
2. Live workflow recording (same session, before the trial ends).
3. Processing, annotations, site update, local check.
4. Tour video and module loops.
5. Name search, then publish.
6. India workspace afterwards with the same pipeline.
