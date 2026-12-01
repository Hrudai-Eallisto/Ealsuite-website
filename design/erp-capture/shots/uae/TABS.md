# UAE capture tabs (set up 24/11/2026)

Base URL `https://hrudaiuae.ealsuite.com/`. 31 tabs, tab titles prefixed with the shot id. Read-only: nothing created, edited or saved.
Original tab 998457951 (Leads Dashboard) was left alone.

Environment notes
- resize_window to 1920x1080 reported success, but the page viewport measures about 1707x889 CSS px at devicePixelRatio 1.5 (Windows scaling), so the layout is the 1.5x-scaled one. Browser zoom was not touched (100%). Re-check Chrome window size before capturing.
- Dashboard pages (D1-D7, M01, M09, M12, M21) keep the sidebar inside the page, so when scrolled down the left sidebar is off-screen. Capture shows a blank left strip; crop or accept.
- Report pages open with the icon-only sidebar; I clicked the hamburger on M07, M08, M13, M14, M16, M22 to expand it. Re-opening a report resets it.
- Every document view shows the company email accounts@wahacrest.ae in the header. Customer or supplier emails also show on M03 (accounts@qasralnakhla...), M04, M10 (sales@gulfvolt.ae), M11 (sales@zhejianghengda.cn), M18 (lead email). Crop those lines.

| # | Shot | Tab id | URL | Record | Setting used | Notes / before capturing |
|---|---|---|---|---|---|---|
| 1 | D1 | 998457963 | `?app=dashboard/` | Main dashboard top | Cash In / Cash Out chips set to L30D. L30D = 516.6K -36.37% / 1.07M +40.28%; QTD = 1.21M -24.38% / 1.58M +52.04% (MTD -51%/+25%, FYTD huge). L30D chosen (smallest, no triple digits) | Scroll 0. Badges are red but two-digit. FREE TRIAL bar visible: crop |
| 2 | D2 | 998457964 | `?app=dashboard/` | Cash Flow widget | Last 30 days (default) | Scrolled 695 px so widget block starts at top. Spiky -540K dip on 10 Nov |
| 3 | D3 | 998457965 | `?app=dashboard/` | Profit & Loss, last 3 years | 2024/2025/2026 lines | Scroll 1495. KNOWN ISSUE: 2026 line is 0 for Nov and Dec, dips below zero in Mar and Sep (see CHECK.md "Avoid") |
| 4 | D4 | 998457966 | `?app=dashboard/` | Receivables + Payables Summary (aging) | Live | Scroll 2295. The dashboard no longer has Lead Stage / Lost Leads widgets (they live on the Leads dashboard, M17), so D4 shows aging only. Receivables 91+ bucket is about 35% |
| 5 | D5 | 998457967 | `?app=dashboard/` | Invoice VS Purchase | Last 30 days | Scroll 2695. No Open/Won/Lost cards on this dashboard (Leads dashboard has them) |
| 6 | D6 | 998457968 | `?app=dashboard/` | Account Balances + Top Items / Customers / Suppliers | All three Top widgets set to FYTD via dropdown | Scroll 3495 |
| 7 | D7 | 998457969 | `?app=dashboard/` | Latest Cash In / Latest Cash Out tables | n/a | Scroll 4295 (bottom). Dirham symbol visible |
| 8 | M01 | 998457970 | `?app=dashboard/canvas/&type=invoices` | Sales dashboard | Scrolled to 2500: Sales by Salesperson (Last 30 days) | Single Hrudai bar looks sparse. Sales KPI tiles (Revenue 1.75M) are further down at about 4720; the page is long (6000 px) and the layout is not tidy |
| 9 | M02 | 998457971 | `?app=invoices/list/invoice` | Invoice list | default, INV-01306 first | List says 123 entries (plan says 150+). Customer + status columns fine |
| 10 | M03 | 998457972 | `?app=invoices/view/147/` | INV-01299 Qasr Al Nakhla Building Contracting, 20/11/2026, AED 179,636.21, has Site Delivery line | n/a | Top of page. Emails visible (crop). Totals/VAT are below the fold: scroll if wanted |
| 11 | M04 | 998457973 | `?app=quotes/view/23/` | QUOTE-00663 Stonebridge MEP, 05/08/2026, Accepted, AED 4,469.85 | Substitute: the only Oct/Nov quote (QUOTE-00667, id 27) is Converted and has no Convert button, so an Accepted August quote with the Convert menu was used | BEFORE CAPTURING: click Convert ▾ (top toolbar) to open the menu. Email visible |
| 12 | M05 | 998457974 | `?app=transactions/payment_transactions_view/624` | REC-01498 Al Fajer Bluewater, Cheque 336867, cheque date 16/01/2027, Uncleared, allocated to INV-01296 | n/a | Scrolled 120 px so Cheque Details are visible |
| 13 | M06 | 998457975 | `?app=transactions/incoming_cheques` | Incoming Cheques tab | n/a | Shows 53 entries (plan expects 15 outstanding + 1 bounced); the Outstanding tab has 17. Switch tab if you prefer Outstanding |
| 14 | M07 | 998457976 | `?app=reports/vat_201` | VAT Returns 201 | 01/07/2026 - 30/09/2026 (Q3), applied | Sidebar expanded. Box 3 reverse charge 16,050 / 802.50 shown |
| 15 | M08 | 998457977 | `?app=reports/aging_report/Receivable` | Receivable Aging Report | n/a (no date range) | Total 1,014,158.04; 91+ is 357.7K (35%) |
| 16 | M09 | 998457978 | `?app=dashboard/canvas/&type=purchase` | Purchase dashboard | Scrolled to bottom (KPI tiles) | Purchase Spending badge red +94.8%; Open POs 3. Charts above end about 20 Nov. Page layout puts KPIs at the very bottom |
| 17 | M10 | 998457979 | `?app=purchases/view/52/` | PO-00562 Gulf Volt, 19/11/2026, Accepted, AED 114,030.00 | n/a | Top of page. Email sales@gulfvolt.ae visible |
| 18 | M11 | 998457980 | `?app=purchase_bill/view/50/` | PB-00779 Zhejiang Hengda Electrical (China), AED 16,050.00, Reverse Charge Summary present | n/a | Only China bills with reverse charge: PB-00779 (id 50) and PB-00742 (id 13). Email visible. Scroll down to show RCM / VAT lines if wanted |
| 19 | M12 | 998457981 | `?app=dashboard/canvas/&type=inventory` | Inventory dashboard | Scrolled to bottom | Active Stock Alert table (4 items), Stock Alerts 4, Stock Value 4.18M |
| 20 | M13 | 998457982 | `?app=reports/stock_alert` | Stock Alert report | defaults (all groups / warehouses) | Lists all items with Diff; Ducab 4 sq.mm shows -138; RAK Floor Tile and Tile Adhesive are lower on the page |
| 21 | M14 | 998457983 | `?app=reports/warehouse_stock` | Warehouse Stock report | date 24/11/2026, all warehouses | Al Quoz Main / DIP / Sharjah Store rows visible |
| 22 | M15 | 998457984 | `?app=projects/project_main/3/dashboard/` | PRJ-00047 AC Replacement, Brightpath International School | Dashboard tab | Estimate 108,000 / Budget 90,000 / Received 113,400 / Used 93,639.13 (Used > Budget, red). Upcoming Milestone / Task panels read "No Data Available"; Milestone tab is an empty board, so the Dashboard tab is the better shot |
| 23 | M16 | 998457985 | `?app=reports/project_profit/filter` | Project Report, PRJ-00049 Clinic Electrical Package | 01/01/2026 - 24/11/2026, applied | Income 54,000, expense 27,311.94, profit 26,688.06. The Projects list (4 rows) is a separate page `?app=projects/`: not in this tab, open it if you want the list shot |
| 24 | M17 | 998457986 | `?app=dashboard/canvas/&type=leads` | Leads dashboard | Open 15 / Won 6 / Lost 7, charts Last 30 days | Lost Lead Overview chart shows one full-width bar |
| 25 | M18 | 998457987 | `?app=leads/lead_view/18/appointment/` | LEAD-00356 Javed Akhtar, Stonebridge MEP (Won, Quote stage) | Appointment tab open (03/08/2026 Completed). Quotes tab has L_QUOTE-00013 | Email shown in header and Summary (crop). Click Quotes tab if you want the quote instead |
| 26 | M19 | 998457988 | `?app=register/list&register_id=7` | Employee Master, 16 employees | n/a | List shows ID / name / date of joining only; visa / Emirates ID expiry are not columns |
| 27 | M20 | 998457989 | `?app=register/list&register_id=10` | Payroll Cycle list, 12 cycles, all Approved | n/a | NET SALARY buttons are in the Action columns (not clicked; do not click). Net Salary register is `register/list&register_id=13` if wanted |
| 28 | M21 | 998457990 | `?app=dashboard/canvas/&type=transactions` | Accounting dashboard | Scrolled to bottom | Bank Reconciliation Status ENBD 92.2%, Mashreq 87.2%; Unreconciled 25; Tax Payable 21.52K. Top Cash In/Out tiles (MTD, red) are off-screen at this scroll |
| 29 | M22 | 998457991 | `?app=reports/balance_sheet/` | Balance Sheet | as on 24/11/2026 | Balances 7,710,493.63. Sidebar expanded |
| 30 | M23 | 998457992 | `?app=invoices/view/146/` | RINV-00262 Saleem Technical (walk-in), 19/11/2026, AED 2,375.10, Paid | n/a | Only the company email shows |

(Rows total 30 shots; D1-D7 + M01-M23 = 30.)

## Not set up / deviations
- None skipped. Deviations: M04 uses an Accepted Aug quote (no Oct/Nov quote has a Convert menu); M06 is the Incoming tab with 53 rows, not 15; D4/D5 lack the lead cards (not on this dashboard); M16 shows the Project Report only.

## Before capturing
- M04: open Convert ▾ first.
- M18: optionally switch to the Quotes tab.
- D1 focused at the end.
