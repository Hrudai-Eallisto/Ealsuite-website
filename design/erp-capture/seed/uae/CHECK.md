# UAE demo data check

Checked 24 Nov 2026 in hrudaiuae.ealsuite.com (read-only). Waha Crest Building Materials Trading L.L.C.

## 1. Dashboards

| Dashboard / widget | Shown | Expected / note | Status |
|---|---|---|---|
| Main: Cash In MTD | 296.1K, red badge -400.9K (-57.52%) | MTD is only 24 days of Nov; red down arrow looks poor | Cosmetic |
| Main: Cash Out MTD | 558.6K, red badge +101.3K (+22.15%) | Cash out > cash in for the month | Cosmetic |
| Main/Accounting: Outstanding Cheques | 9 rows listed (22 total). Includes 4 PDC rent cheques dated 02/04, 02/07, 06/07, 02/10/2026 and one issued cheque dated 23/11 | Past-dated cheques should be cleared | PROBLEM |
| Cash Flow (30 days) | Renders; one -500K net-flow dip on 10 Nov (PB payments), 0 on most other days | Spiky, no negative balance | OK, spiky |
| Profit & Loss (3 years) | 2024, 2025, 2026 lines all populated; 2026 dips below zero in Mar (about -15K) and Sep (about -55K); Dec point 0 | 3 years non-empty | OK, but negative months |
| Receivables Summary | Current about 550K, 1-30 small, 31-60 small, 61-90 none, 90+ about 350K | see section 5 | OK |
| Payables Summary | Current about 1.15M, rest empty | | OK |
| Invoice vs Purchase | Populated | | OK |
| Account Balances | ENBD 674,311.08; Mashreq 181,001.67; Petty Cash 10,471.81 | ENBD 502,636 | Differs (see 4) |
| Top Items / Customers / Suppliers | Populated (Ariston, Schneider...; Hassan Raz..., Saeed Al N...; Gulf Volt, Sahel Pipe...) | | OK |
| Latest Cash In / Out | 5 rows each, sensible | | OK |
| Sales dashboard: Sales by Salesperson | "No data available" | needs Sales Person on invoices | PROBLEM (empty) |
| Sales: New vs Repeat Revenue | Repeat only; new customer line flat 0; chart cut at 16 Nov | | Weak |
| Sales: Open Sales Orders | 0 | SO converted | Weak |
| Sales: Net Receivables | 951.4K | aging total 957K | OK |
| Sales: Cash Position | 865.8K | sum of 3 accounts | OK |
| Sales: Stock Value | 4.46M | | OK |
| Sales: Revenue by Sales L30D | 1.65M, +62.49% | | OK |
| Sales: Average Deal Size | 74.83K, -3.98% | | OK |
| Sales: Non Moving Inventory | List of items with last movement dates (21/02/2026 ...) | | OK |
| Sales: Inventory Value Flow | Populated, but Stock Out line stops at about 20 Nov | | Minor |
| Sales: Stock Value by Warehouse | Al Quoz about 2.36M, DIP about 2.0M, Sharjah about 0.1M | | OK |
| Sales: Operating Expense Breakdown (MTD) | Donut: Salary 121.8K, Ads 20K, Fuel 3.03K, ... | | OK |
| Purchase dashboard: Inventory Value Trend (12 mo) | Line ends at Sep 2026 (Oct/Nov empty), starts Dec 2025 at about 3.6M | | PROBLEM (truncated) |
| Purchase: Purchase Trend | Populated, stops 20 Nov | | Minor |
| Purchase: Purchase Spending L30D | 1.39M, +94.81% | | OK, red badge |
| Purchase: Open Purchase Orders | 0 | | Weak |
| Purchase: Net Payables | 1.2M | | OK |
| Purchase: Stock Value by Warehouse (first render) | bars near 0 while animating, then full on re-render | | Wait for render before capture |
| Accounting dashboard | Same widgets as main | | OK |
| Leads dashboard | Open Leads 0, Won 0, Lost 0, Lead Stage Overview chart empty, Lost Lead Overview chart empty | analytics: 15 open / 6 won / 7 lost | PROBLEM (empty) |
| Project dashboard | Active Projects 0; Stock Value; Stock Value by Warehouse | 4 projects exist, all status Pending | PROBLEM (0) |
| Inventory dashboard | Stock Alerts 4; Stock Value 4.46M; Active Stock Alert table 4 items; Trend/Flow/Warehouse charts present | | OK |

## 2. P&L

| Item | Shown (1 Jan to 24 Nov 2026) | Expected | Status |
|---|---|---|---|
| Sales | 8,937,480.00 (Discount Allowed 143,906.87 shown as a direct expense; net 8,793,573) | about 8.8M excl. VAT | OK (gross vs net of discount) |
| Gross profit | 2,621,356.60 = 29.3% of 8.94M | 27 to 28% | Higher by 1.5 pts |
| Indirect expense | 1,579,225.58 (Salary 1,217,500; Rent 234,000) | opex 1,678,277 | Lower |
| Net profit | 1,042,131.02 = 11.7% | about 8 to 9% (758K) | Higher, still positive |
| Closing stock 4,463,543.20 / Opening 3,605,450.00 | consistent with 2025 closing | | OK |
| 2025 P&L | Sales 9,242,721; GP 2,426,602; net 580,563 (6.3%) | not empty | OK. Only Salary, Rent, Fuel, Electricity lines (summary journals) |
| 2024 | Line populated on dashboard chart; report not opened | | OK |

## 3. Balance sheet (as on 24/11/2026)

| Item | Shown | Status |
|---|---|---|
| Totals | Assets 8,115,186.03 = Liabilities 8,115,186.03 | Balances |
| Fixed assets | Furniture 68,000 | OK |
| Debtors / Bank / Cash / PDC Received / Closing stock | 951,424.76 / 855,312.75 / 10,471.81 / 1,766,433.51 / 4,463,543.20 | OK |
| Liabilities | Capital 600,000; Retained Earnings 5,745,360.56; Duties & Taxes 6,278.52; Creditors 1,197,679.89; PDC Issued 565,867.05; Advance Received 0.01 | Odd: Advance Received 0.01 (rounding), Retained Earnings 5.7M vs Capital 0.6M, VAT payable only 6K |
| Negative bank/cash/suspense | none | OK |

## 4. Bank balances

| Account | Shown | Expected today | Status |
|---|---|---|---|
| Emirates NBD - Current A/C | 674,311.08 | 502,636 | No negative. Difference 171,675 = the 4 past-dated outgoing rent PDCs still Uncleared (3 x 48,825 + 25,200) |
| Mashreq - Current A/C | 181,001.67 | 181,002 | OK |
| Petty Cash | 10,471.81 | 10,472 | OK |

## 5. Receivables aging

| Bucket | Shown | Expected | Status |
|---|---|---|---|
| Current | 561,077.46 | 0-30: 561,077 | OK |
| 1-30 days | 6,918.45 | 31-60: 6,918 | OK (app labels it 1-30) |
| 31-60 days | 31,771.96 | 0 | Extra (Mirage Fitout & Joinery 31,771.95) |
| 61-90 | 0.00 | 0 | OK |
| 91+ | 357,690.19 | 221,027 | Higher by about 136.7K |
| Total | 957,458.06 | 789,022 | Higher by about 168K (likely opening balances or the bounced cheque INV-01196) |

## 6. Cheques / PDC

| Item | Shown | Expected | Status |
|---|---|---|---|
| Incoming outstanding | 15 cheques, AED 1,766,433.51 | 15, 1,766,434 | OK |
| Outgoing outstanding | 7 cheques, AED 565,867.05 (4 rent cheques dated 2 Apr to 2 Oct are past due and uncleared) | none past due | PROBLEM |
| Bounced | 1 cheque 632700, Tariq Al Mansoori, AED 120,225.68, 19/04/2026 (REC-01372, INV-01196); PDC report lists it as 2 rows, total shows 240,451.36 | 1 bounced in April | OK, doubled in report total |

## 7. VAT 201 (2026)

| Box | Q1 | Q2 | Q3 | Status |
|---|---|---|---|---|
| 1a Abu Dhabi | 448,632 / 22,432 | 716,749 / 35,837 | 683,324 / 34,166 | OK |
| 1b Dubai | 627,520 / 31,376 | 745,497 / 37,275 | 676,725 / 33,836 | OK |
| 1c Sharjah | 635,701 / 31,785 | 874,254 / 43,713 | 460,686 / 23,034 | OK |
| 1d Ajman | 225,297 / 11,265 | 107,705 / 5,385 | 4,968 / 248 | OK |
| 1f RAK | 0 | 8,950 / 448 | 14,110 / 706 | OK |
| 1g Fujairah | 0 | 0 | 140,378 / 7,019 | OK |
| 3 Reverse charge | 16,050 / 802.50 | 0 | 16,050 / 802.50 | Q2 empty |
| 4 Zero rated | 0 | 204,483.60 | 0 | Only Q2 |
| 8 Output total VAT | 97,659.99 | 122,657.83 | 99,812.10 | OK |
| 11 Input VAT (box 9+10) | 80,204.94 | 106,428.95 | 76,521.66 | OK |
| 14 Payable | 17,455.05 | 16,228.88 | 23,290.44 | OK |

## 8. Stock

| Item | Shown | Status |
|---|---|---|
| Items below alert (Inventory dashboard) | Ducab 4 sq.mm Single Core PVC Cable (100 m) 333/471; Grohe Rapid SL Concealed Cistern Frame 94/136; RAK Ceramics Porcelain Floor Tile 60x60 Beige 7300/10225; Tile Adhesive C2TE 25kg 1607/2254 | Matches |
| Current Stock report (52 rows) | no negatives | OK |
| Warehouse Stock report (88 rows) | 9 NEGATIVE rows at Al Quoz Main Store with 0.00 average cost and 0.00 total: WC-0006 Ducab 4 sq.mm (-117), WC-0017 RAK Washbasin (-68), WC-0019 PPR Pipe 32mm (-166), WC-0024 Midea 2.0 Ton Split AC (-37), WC-0028 Galvanized Duct Sheet (-460), WC-0046 RAK Porcelain Floor Tile (-3,700), WC-0047 RAK Wall Tile (-1,816), WC-0048 Tile Adhesive (-446), WC-0049 Gypsum Board (-18) | PROBLEM (transfers out of Al Quoz exceed its stock; other warehouses hold the balance) |

## 9. Leads

| Item | Shown | Expected | Status |
|---|---|---|---|
| Leads > Analytics | 15 Open, 6 Won, 7 Lost (28 total) | 28; 6 won; 7 lost | OK |
| Created / closed dates of won leads | all 24/11/2026 | spread over the year | Odd |
| Leads dashboard | all zeros / empty charts | | PROBLEM |

## 10. Projects

| Project | Customer | Due | Status | Milestone budget vs used |
|---|---|---|---|---|
| PRJ-00046 MEP Fit-out Supply - Urban Nest Office | Chloe Martin | 15/05/2026 | Pending | 38,000/34,701; 26,000/24,491; 21,000/18,493 |
| PRJ-00047 AC Replacement - Brightpath International School | Rebecca Lewis | 25/08/2026 | Pending | 62,000/61,565; 28,000/32,075 (over budget) |
| PRJ-00048 Villa Renovation - Jumeirah Park Villa 42 | Mohammed Rafiq | 20/12/2026 | Pending | 34,000/23,277; 18,000/6,449 |
| PRJ-00049 Clinic Electrical - Meraki Khalifa City | Dr. Hala Nasser | 15/01/2027 | Pending | 45,000/25,157; 22,000/2,155 |

Milestone Report works (only after widening the date range). Project workspace Dashboard tiles show Estimate 0.00, Budget 0.00, Received 0.00, Used 0.00 (checked PRJ-00046). Upcoming Milestone lists 15/05/2026 milestones as upcoming although past due. Milestone board tab shows only "Electrical first fix" with empty Listed / On Hold / In Progress / Completed columns.

## Problems to fix (worst first for marketing screenshots)

1. **Leads dashboard is empty** (Open/Won/Lost 0, both stage charts empty) while Analytics shows 15/6/7. Cause: dashboard widgets use last-30-days or a different date field; all leads were created and closed on 24/11/2026 (entry date), and the Open Leads "live" tile still shows 0. Fix: backdate lead creation dates over the year if the app allows, or screenshot Analytics instead.
2. **Project dashboard: Active Projects 0**, and project workspace tiles Budget/Used 0.00. Cause: all 4 projects are status Pending, and milestone budgets do not roll up to the project Budget tile. Fix: set projects to In Progress / Active (and Completed for the 2026-dated ones) and mark past-due milestones Completed or In Progress.
3. **Past-dated outgoing PDCs still Uncleared** (rent 100107, 100115, 100116, 100122 and PB cheque 100124 dated 23/11): they show in the Outstanding Cheques widget as overdue, and keep Emirates NBD at 674K instead of 502.6K. Fix: Mark as Cleared with the clearing date for those cheques.
4. **Warehouse Stock report has 9 negative quantities at Al Quoz Main Store** (e.g. RAK Porcelain Floor Tile -3,700, Galvanized Duct Sheet -460, Ducab 4 sq.mm -117) with 0.00 cost. Cause: Warehouse Transfers out of Al Quoz exceed its receipts. Fix: add an Inventory Adjustment (+) or Purchase Receipt into Al Quoz, or reduce transfer quantities. Avoid screenshotting this report until fixed.
5. **Sales by Salesperson widget: "No data available".** Cause: no Sales Person on invoices. Fix: not fixable without re-entering invoices (edit/bulk update Sales Person if available); otherwise leave this widget off the screenshot.
6. **Purchase dashboard Inventory Value Trend ends in Sep 2026** (Oct/Nov blank). Cause: snapshot data per month stops before the most recent stock movements. Crop or use another widget.
7. **Cash In MTD red badge -57.5%, Cash Out MTD red +22%** on the main dashboard (MTD on 24 Nov). Switch period chip to FYTD or QTD before the screenshot.
8. **Receivables aging differs from plan:** total 957K vs 789K; 31-60 bucket has 31,772 (Mirage Fitout & Joinery) and 91+ is 357.7K vs 221K. Cause: probably opening balances or the bounced cheque (INV-01196, 120K) reopening the invoice. Acceptable, but 91+ is 37% of AR.
9. **P&L margins higher than plan:** gross margin 29.3%, net 11.7% (plan 27.7% / 8.6%). Cause: COGS from stock movement plus purchases differs from the simulation, and Discount Allowed shows as a direct expense. Still positive and realistic. 2025 P&L shows only Salary/Rent/Fuel/Electricity lines.
10. **Minor:** Balance sheet "Advance Received 0.01"; Duties & Taxes only 6,278; PDC report doubles the bounced cheque (2 rows, 240K total); P&L chart on main dashboard dips negative in Mar and Sep; VAT zero-rated only in Q2, reverse charge only in Q1 and Q3; Open Sales Orders and Open Purchase Orders 0; New vs Repeat shows no new-customer revenue; Inventory Value Flow / Purchase Trend lines stop at about 20 Nov.

## Fixes 2026-11-24

| Fix | Before | After |
|---|---|---|
| Outgoing cheques 100107, 100115, 100116, 100122 (rent) cleared on cheque dates, 100124 (Crestline Tiles) cleared 23/11/2026. No other cheque dated on or before 23/11 was uncleared | ENBD 674,311.08 | ENBD 463,843.83 (down 210,467.25 = 171,675 rent + 38,792.25 PB cheque; the 502,636 in the check did not include 100124). Mashreq 181,001.67 and Petty Cash 10,471.81 unchanged. None negative |
| Negative stock at Al Quoz Main Store: one Warehouse Transfer WarehouseTransfer-00013 (20/11/2026, DIP Warehouse to Al Quoz, "Stock rebalancing to Al Quoz Main Store", 9 lines). DIP had surplus on every item, total stock untouched | 9 negative rows | 0 negative rows (88 rows re-read). Al Quoz now 30 / 20 / 50 / 10 / 100 / 400 / 300 / 100 / 40; DIP still 67 or more on every item |
| Projects: PRJ-00046 and 00047 (due dates passed) set Completed with all milestones Completed. PRJ-00048 and 00049 In Progress, milestones In Progress. The Estimate and Budget tiles are typed in by clicking the tile (projects/project_estimate_budget_post): Estimate 102,000 / 108,000 / 62,400 / 80,400, Budget (sum of milestone budgets) 85,000 / 90,000 / 52,000 / 67,000 | All Pending, tiles 0.00, Active Projects 0 | Active Projects 2, Estimate and Budget tiles filled; milestone report shows Completed / In Progress. Received and Used still 0.00: they come from documents (invoices, bills, expenses) with the Project field set, and none of the seeded documents carry one; not changed |
| Leads dashboard | Open/Won/Lost 0, empty charts | Unchanged. L30D, QTD and FYTD chips and the stage-chart FYTD all still 0 (Open Leads is a live tile that also shows 0). The lead form has no created-date or stage-date field, so no backdating. Use Leads > Analytics (15 / 6 / 7) for screenshots |
| INV-01196 0.01 advance | 0.01 due on the invoice | Not changed. The app only offers Write Off for it; not a clean allocation |

Side effects: the Inventory dashboard Stock Value and warehouse sum are now 4.18M (was 4.46M) because the transfers moved stock into Al Quoz at the correct cost where it was valued 0 before; Inventory Value Trend now runs to Nov 2026 (it stopped at Sep). Re-check the balance sheet closing stock if it is used in screenshots.

## Fixes round 2

Done 24 Nov 2026 in hrudaiuae.ealsuite.com. Every row is in entry-log.csv (fix-proj-*, fix-leads-dashboard-2, fix-payroll-net-1, fix-inv-01196-advance-2, fix-salesperson).

| Fix | Before | After |
|---|---|---|
| Project Received / Used tiles | All 4 projects Received 0.00, Used 0.00 | 7 milestone invoices with Project set (INV-01300 to INV-01306, item MEP Installation Labour, Net 30, 304,800.00 excl VAT), 6 payments by transfer into ENBD allocated (REC-01499 to REC-01504, 263,340.00 incl VAT) and 9 expenses with Project set (EXP-02328 to EXP-02336, payee Al Saqr Technical Services, category Maintenance Expense because no Subcontract category exists, 228,362.13). Tiles now: PRJ-00046 Estimate 102,000 / Budget 85,000 / Received 107,100 / Used 77,685.14. PRJ-00047 108,000 / 90,000 / 113,400 / 93,639.13 (over budget, the only one). PRJ-00048 62,400 / 52,000 / 42,840 / 29,725.92. PRJ-00049 80,400 / 67,000 / 0.00 (INV-01306 unpaid, current) / 27,311.94. Inline milestone expenditures do not feed Used (it was 0 before), so nothing doubled. Payments for project invoices only show in the payment form when the project id is passed (get_unpaid_bills/<cid>/<project id>/). Received is incl VAT |
| Leads dashboard | Open/Won/Lost 0, empty charts | Cause: the widgets count only leads with an assigned staff member, and every lead had Assigned to N/A (dates were not the problem; TODAY chip was also 0). Assigned all 28 leads to Hrudai (leads/modal_lead_staff_assign_post, status and stage unchanged). Dashboard: Open Leads 15, Won 6 (L30D), Lost 7 (L30D), Lead Stage Overview and Lost Lead Overview charts filled |
| Payroll Net Salary | 0 rows; NET SALARY button fails with Invalid option for Hold Salary in create a record block | The button posts only record_workflow_button_id 64, record_id and register_id 10; the Hold Salary value comes from the button's own block config, which is not reachable in the UI (no Hold Salary field on Employee, Earnings or Deductions registers). Workaround: created 48 Net Salary records (16 employees x Aug, Sep, Oct) through the Net Salary create form POST with Hold Salary Released, using the Payroll Earnings rows (basic, allowance, total earnings; all deductions are 0, so net = total earnings). Total net payable 282,563.34. Cycles still show status Open; GENERATE WPS not touched |
| INV-01196 / Advance Received 0.01 | INV-01196 due 0.01; balance sheet Advance Received 0.01 | The advance was REC-01445 (Qasr Al Nakhla, paid 79,758.40 on INV-01253 of 79,758.39), not INV-01196. Applied that 0.01 to INV-01195 (same customer, 0.01 due) with Apply Credits. INV-01196 written off for 0.01 (Write Off, 24/11/2026). Balance sheet no longer lists Advance Received; Bad Debt 0.01 appears in the P&L |
| Sales by Salesperson | No data | Not fixed. The Sales Person field offers only app users (Hrudai); there is no sales person list or free text, and creating users is not allowed. Faisal Rahman, Anil Kumar Nair and Usman Tariq were not added |
| ENBD balance | 463,843.83 | 498,821.70 (+263,340.00 receipts, -228,362.13 project expenses). Mashreq 181,001.67 and Petty Cash 10,471.81 unchanged; bank accounts on the balance sheet 679,823.37 |
| P&L 1 Jan to 24 Nov 2026 | Net profit 1,042,131.02 (11.7%) | Net profit 832,837.88 (9.0% of sales 9,242,280.00). Gross profit 2,640,425.60, indirect expense 1,807,587.72 (Maintenance 236,902.78, Bad Debt 0.01). Includes the earlier closing stock revaluation (4,177,812.20) |
| Balance sheet 24/11/2026 | Assets = Liabilities 8,115,186.03 | 7,710,665.63 both sides. Debtors 1,008,124.74, Duties & Taxes 21,518.52, PDC Issued 355,399.80, Retained Earnings 5,536,067.42, no Advance Received |

## Fixes round 3

Done 24 Nov 2026 in hrudaiuae.ealsuite.com. Rows are in entry-log.csv (fix3-*).

| Fix | Result |
|---|---|
| Payroll cycle status | Done. Each cycle row has a STATUS button (Open / Processed / Approved). All 12 cycles (Payroll Cycle-00002 to 00013) set to Approved. Net Salary still 48 rows, WPS not touched |
| NET SALARY button config (Hold Salary) | Not fixed. No UI exposes the "create a record" block: Record Update Button settings list only sales and purchase documents, Forms has no HRMS module, Advanced HRMS is a branch toggle, register Options only has Import. The 48 Net Salary records stay as the workaround |
| Users (Faisal, Anil, Usman, Vishnu) | Not created. Settings > Users > +User is a picker of existing organisation users (empty); no create form, no password field. Creating users is done in the Admin Portal, which is off limits |
| Sales Person / Project Manager / Lead tagging, Sales by Salesperson widget | Not done, depends on the users above. Leads remain assigned to Hrudai (Open 15 / Won 6 / Lost 7) |

## Fixes round 4

Done 24 Nov 2026 in hrudaiuae.ealsuite.com (Admin Portal, users only).

| Fix | Result |
|---|---|
| Faisal Rahman (hrudai+faisal@eallisto.com) | Created in Admin Portal > User Settings > Users > Create (Full Name, Email, Phone, then the EalSuite Ultimate User license; roles are set inside the workspace). User Type App User. Invite goes to the plus-address |
| Anil Kumar Nair, Usman Tariq, Vishnu Prasad | Not created. Submit fails with "License limit exceeded for EalSuite Ultimate User": the workspace has a single extra seat and Faisal took it (Hrudai holds the other). More seats mean a purchase or plan change, which was off limits, so stopped. No billing page was opened |
| Sales Person tagging (invoices, quotes, SOs, credit notes), Project Manager on PRJ-00046 to 00049, lead reassignment, Sales by Salesperson widget | Not done: need the other three users. Leads remain with Hrudai (Open 15 / Won 6 / Lost 7). Next step once seats exist: create Anil, Usman, Vishnu the same way, then tag |

## Showcase readiness 2026-11-24

Done 24 Nov 2026 in hrudaiuae.ealsuite.com. Faisal Rahman deleted in the Admin Portal (users now: Hrudai only). Sales Person set to Hrudai on 153 invoices/retail invoices, 26 quotes, 20 sales orders, 3 credit notes (202 documents); every view page compared before and after and only gained the "Sales Person: Hrudai" line. Sales Person Summary 1 Jan to 24 Nov: Hrudai 153 invoices, 9,248,026.00 amount, 9,549,101.07 total. One side effect: closing stock and retained earnings moved by 172.00 (4,177,812.20 to 4,177,640.20), most likely the invoice re-save re-costing stock-out; balance sheet still balances, quantities unchanged. No data was changed in step 3 (no fix5 data fixes needed).

| Screen | Status | Note |
|---|---|---|
| Main dashboard, default MTD | Problem | Cash In 338.9K red -51.37%, Cash Out 631.1K red +24.71%. Outstanding Cheques shows 4 rows, fine |
| Main dashboard, FYTD | Problem | Cash In 6.77M (+1491%), Cash Out 7.71M (+28758%): silly percentages, cash out above cash in. Use L30D/QTD or crop the badges |
| Main: Cash Flow 30 days | Ready, spiky | One -540K dip on 10 Nov (PB payments) |
| Main: Profit & Loss 3 years | Problem | 2026 line drops to 0 for Nov and Dec, dips below zero in Mar and Sep. Nov P&L report shows 23K profit, so the chart point is 0 while the report is not |
| Accounting dashboard | Problem | Bank Reconciliation Status 0% (0/257 ENBD, 0/39 Mashreq), Unreconciled 296. Rest as main |
| Sales dashboard | Ready | Sales by Salesperson now one Hrudai bar (single bar, looks sparse). Revenue L30D 1.75M +72%. Open Sales Orders 0, New vs Repeat has no new-customer revenue (unchanged from before). Cash position 690.3K, Stock 4.18M |
| Purchase dashboard | Ready, weak | Spending L30D 1.39M red-badge +94.8%, Open POs 0, Net Payables 1.2M, charts end about 20 Nov. Wait for charts to finish animating |
| Leads dashboard | Ready | Open 15, Won 6, Lost 7, stage charts filled |
| Project dashboard | Weak | Active Projects 2, plus Stock Value 4.18M and Stock by Warehouse only; no project-specific charts |
| Inventory dashboard | Ready | Stock Alerts 4, Stock Value 4.18M, Active Stock Alert table lists the 4 planned items (Grohe 94/136, Ducab 4 sq.mm 333/471, Tile Adhesive 1607/2254, RAK Floor Tile 7300/10225) |
| HRMS | No dashboard | Only registers |
| Invoices list | Ready | 153 rows, INV-01306 newest, dates not clustered on today |
| Retail invoices, Quotes (26), Sales Orders (20, all Converted), Credit notes (3 Open), Debit note (1) | Ready | No test names. Open SO/PO views will be empty (all converted) |
| Delivery Notes (75), Payments (144), Purchase Orders (50, all Converted), Receipts (50), Bills (63), Supplier payments (57), Expenses (123) | Ready | No dummy records found; PB-00793 and PAY-00744 dated 23 Nov, nothing dated today |
| Items (55), Customers (60), Suppliers (8) | Ready | Customers list includes about 30 auto-created POS walk-in names (POS-000xx), fine |
| Leads (28) | Problem | All created 24/11/2026 (app stamps today); stage "Demo" is a pipeline stage, not dummy data |
| Appointments (22), Projects (4), Employees (16), Payroll Cycles (12, all Approved), Holidays (7) | Ready | Projects: 2 Completed, 2 In Progress |
| Sample documents: invoice INV-01250, quote QUOTE-00660, PO-00561, PB-00793 | Ready | Logo, Waha Crest name, Al Quoz address, TRN 100482735900003, 5% VAT lines, totals, Sales Person Hrudai. No Arabic secondary text appears on the view pages (customer Arabic name is stored but not displayed); address reads "Dubai / Dubai PO Box 128457" (city repeated). Payment receipt print not opened |
| P&L (default 1 month) | Problem | Defaults to the current month: sales 1,687,141.50, net 23,065.87 (1.4%). Pick 1 Jan to 24 Nov before capturing |
| Balance Sheet 24/11/2026 | Ready | Balances at 7,710,493.63. Retained earnings 5.5M vs capital 0.6M |
| Trial Balance | Ready | Balances (9,374,569.26 both sides, current month) |
| VAT 201 Q1 to Q3 | Ready | Q1 box 8 97,659.99, Q2 127,757.83, Q3 105,212.10 (Q2 and Q3 up by the project invoices added earlier); input VAT unchanged. Box 3 only Q1 and Q3, box 4 only Q2 |
| Receivables aging | Problem | Total 1,014,158.04 vs balance sheet debtors 1,008,124.74 (6,033.30 = credit notes); 91+ is 357.7K (35%) |
| Payables aging | Ready, weak | 1,200,787.89 all in Current |
| Cheques / PDC | Ready | Outstanding Cheques list 17 rows, none past due. PDC report is empty for the default one-day range, set a wider range; bounced cheque still shows twice |
| Stock Alert report | Ready | Lists all items with the difference column; Ducab and Grohe appear with negative differences on page 1, the other two (RAK Floor Tile, Tile Adhesive) are on later rows/pages |
| Current Stock, Warehouse Stock | Ready | 0 negative quantities |
| Project Report (PRJ-00049) | Ready | Income 54,000, expense 27,311.94, profit 26,688.06 |
| Sales Person Summary report | Ready | Hrudai only, 153 invoices, but default range is today (empty): set 1 Jan to 24 Nov and press Filter |

### Avoid in captures
- Main dashboard Cash In / Cash Out tiles with MTD or FYTD badges (red -51% / +28758%); crop the badges or use L30D.
- Main dashboard Profit & Loss chart (Nov and Dec at 0, negative Mar and Sep).
- Accounting dashboard Bank Reconciliation Status (0%) and Unreconciled 296.
- Purchase dashboard red +94.8% badge and trend lines that stop about 20 Nov; Open Sales/Purchase Orders tiles (0).
- Sales by Salesperson with a single bar if a multi-person story is wanted.
- Project dashboard (only stock widgets); Project workspace is better.
- Leads list created-date column (all 24/11/2026) and the PDC report's doubled bounced cheque.
- Receivables aging 91+ bucket (35% of total) unless intended.
- P&L, Sales Person Summary and PDC reports at their default date range (month or day): always set 1 Jan to 24 Nov first.

## Fixes round 6

Done 24 Nov 2026 in hrudaiuae.ealsuite.com.

**1. Bank reconciliation** (Accounting > Reconcile, per account; ticked rows, Bank Balance edited to the book balance so Difference is 0, then Reconcile; no entries created)
| | Before | After |
|---|---|---|
| Emirates NBD | 0/257 (0%) | 237/257 (92.2%), balance 498,821.70 unchanged |
| Mashreq | 0/39 (0%) | 34/39 (87.2%), balance 181,001.67 unchanged |
| Petty Cash | 0/50 | 44/50, balance 10,471.81 unchanged |
| Dashboard "Unreconciled" tile | 296 | 25 (ENBD 20 + Mashreq 5) |

Everything dated up to 31/10/2026 is reconciled; November items are left open. Statement date is the screen default 24/11/2026 (the date field in the pop-up did not take 31/10). The one screen reconciles all ticked rows at once (no per-month statements). The dashboard is at `?app=dashboard/canvas/&type=transactions`; `type=accounting` shows "No widgets configured". Statement reports: `accounts/reconcile_statement/1` (ENBD), `/2` (Mashreq), `/3` (Petty Cash).

**2. Open orders**
| | Before | After |
|---|---|---|
| Open Sales Orders | 0 | 4: SO-00438 to SO-00441, 267,125.00 excl VAT (280,481.25 incl) |
| Open Purchase Orders | 0 | 3: PO-00562 to PO-00564, 235,950.00 excl VAT (247,747.50 incl) |

SOs: Urban Nest 78,700 (ship 01/12), Sandstone 53,800 (03/12), Ras Al Khor Joinery 63,150 (07/12), Tamr 71,475 (10/12), all Sales Person Hrudai, Net 30, copied items and prices from each customer's recent documents. POs: Gulf Volt 108,600 (Net 45), Bluecoast 72,150 (Net 30), Fixline 55,200 (Net 30). The Open Purchase Orders widget counts status Accepted, not Pending, so the three POs were marked Accepted (not received, no receipt). Widget values read from `widget/get_dashboard_widget`: 4 and 3. Stock: on-hand quantities unchanged (PVC Conduit 45,998, Ariston 295); only the Committed column shows 6,000 and 25 for the SOs. Bank balances unchanged.
