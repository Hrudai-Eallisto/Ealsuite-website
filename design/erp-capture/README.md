# EalSuite showcase workspaces

Two empty demo workspaces, **India** and **UAE**, filled with realistic made-up data, then used
for annotated screenshots, the product tour and product videos.

## Phases

| Phase | Who | What | Output |
|---|---|---|---|
| 1. Map | Claude in Chrome, one run per workspace | Learn every module, form, setting and import option. Create only a few `TEST` records to trace the main flows. | `reports/india-map.md`, `reports/uae-map.md` |
| 2. Seed plan | Claude Code (this repo) | Design one fictional company per region and generate its data (masters, opening balances, 6–12 months of transactions) in the formats the app accepts | `seed/india/`, `seed/uae/` + a phase 3 prompt per region |
| 3. Enter data | Claude in Chrome | Import or type the seed data into the workspace, in the order the data depends on | `reports/<region>-seed-log.md` |
| 4. Capture | You + Claude Code | Screenshots from the shot list, annotations, tour, videos | `shots/<region>/` |

## Running phase 1

1. Sign in to the workspace in Chrome yourself.
2. Paste the whole of `prompt-india.md` or `prompt-uae.md` into Claude in Chrome.
3. Save Claude's final reply as `reports/india-map.md` or `reports/uae-map.md` and tell Claude Code.
