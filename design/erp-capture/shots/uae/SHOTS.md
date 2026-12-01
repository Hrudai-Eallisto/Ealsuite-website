# UAE captures (Waha Crest demo workspace)

All captured automatically by `design/erp-capture/capture/` (page area only, 1800×900 at 2×, trial
banner hidden). Raw files are in `raw/`, videos in `video/`. Captured 24–25 Nov 2026.

## Screenshots: first pass (used on the site, see `src/data/crops.ts`)
| id | screen | site file |
|---|---|---|
| D1 | Main dashboard (QTD cash cards) | dashboard |
| D2 | Cash flow, last 30 days | cash-flow |
| D3 | Profit & loss, 3 years | profit-and-loss |
| D4 | Receivables + payables aging | receivables-payables |
| D5 | Invoice vs purchase | sales-vs-purchases |
| D6 | Account balances + top lists | balances-top-lists |
| D7 | Latest cash in / out (dirham symbol) | dirham-symbol |
| M01 | Sales trend | sales-trend |
| M02 | Invoice list | invoice-list |
| M03 | Tax invoice INV-01299 | tax-invoice |
| M04 | Quote with Convert menu | quote-convert |
| M05 | Cheque receipt REC-01498 | pdc-receipt |
| M06 | Outstanding cheques | pdc-cheques |
| M07 | VAT 201, Q3 2026 | vat-201 |
| M08 | Receivable aging report | receivables-aging |
| M09 | Purchase trend | purchase-trend |
| M10 | Purchase order PO-00562 | purchase-order |
| M11 | Reverse-charge bill PB-00779 | reverse-charge-bill |
| M12 | Inventory dashboard | inventory-dashboard |
| M13 | Stock alert report | stock-alert |
| M14 | Warehouse stock | warehouse-stock |
| M15 | Project PRJ-00047 dashboard | project-dashboard |
| M16 | Projects list | project-list |
| M17 | Leads dashboard | leads-dashboard |
| M18 | Lead view with appointment | lead-view |
| M19 | Employees | employees |
| M20 | Payroll cycles | payroll-cycles |
| M21 | Accounting dashboard, reconciliation | bank-reconciliation |
| M22 | Balance sheet | balance-sheet |
| M23 | Retail invoice | retail-invoice |

## Screenshots: second pass (not on the site yet)
| id | screen |
|---|---|
| N01 | Customers list (sorted by ID) |
| N02 | Customer view, Tamr Electromechanical Works |
| N03 | Suppliers list |
| N04 | Sales order SO-00442 |
| N05 | Delivery note DC-00980 |
| N06 | Invoice PDF INV-01307 (cropped above the terms; `N06-invoice-INV-01307.pdf` is the full PDF) |
| N07 | Profit and loss statement, 1 Jan – 25 Nov 2026 |
| N08 | Trial balance |
| N09 | Reports library |
| N10 | Outgoing cheques |
| N11 | Expenses list |
| N12 | Chart of accounts |
| N13 | Item view, Schneider Easy9 MCB |
| N14 | Items list |
| N15 | Inventory adjustments |
| N16 | Warehouse transfers |
| N17 | Appointments |
| N18 | Lead analytics |
| N20 | Holidays |
| N21 | Credit notes |
| N22 | Post-dated cheque report |
| N23 | Stock valuation |

Left out: payables aging (shows every bill as 91+ days), milestone board (empty).

## Live recordings (raw, page only, visible cursor; to be edited down)
| file | flow | records created |
|---|---|---|
| live-quote-to-cash-raw.mp4 (3:51) | quote → accepted → sales order → delivery note → invoice → post-dated cheque | QUOTE-00668, SO-00442, DC-00980, INV-01307, REC-01505 (cheque 418275, 25/12/2026) |
| live-purchase-to-pay-raw.mp4 (2:29) | PO → accepted → purchase receipt → purchase bill → bank transfer | PO-00565, PR-00548, PB-00794, supplier payment 21,420.00 |
| live-lead-to-customer-raw.mp4 (2:25) | new lead → appointment → lead quote (accepted) → convert to customer | LEAD-00368, appointment 30/11/2026 10:30, L_QUOTE-00018, CUS-00241 |

`seg1`–`seg13.mp4` are the individual steps.

## Known issues in the app (not fixable from the workspace)
- Invoice PDF footer reads "We makes it easy to get paid" (EalSuite branding text).
- Documents created before 25 Nov carry the old default terms with "desecration" (should be
  "discretion"). The default was fixed in Settings → Terms, so new documents are correct.
- NET SALARY payroll button errors ("Invalid option for Hold Salary").
