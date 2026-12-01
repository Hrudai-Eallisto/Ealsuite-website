# EalSuite UAE: app map for showcase data design

> Phase 1 report from Claude in Chrome, 23 Nov 2026, saved here verbatim in substance (condensed where
> the original repeated itself). Workspace `hrudaiuae.ealsuite.com`, build v1.6 / dv26.103.346, user
> Hrudai (USER-001), branch BRNCH-0001 "Hrudai Companies - UAE", company name on documents "Ealsuite UAE".
> URLs are relative to `https://hrudaiuae.ealsuite.com/` in the form `?app=<path>`.

## Settings changed during mapping
Lead Management / Project / Advanced HRMS apps enabled for BRNCH-0001. Tax enabled (**irreversible**),
TRN **100482735900003**. Sales Preferences ON: Retail Invoice, Delivery Note, Pro Forma Invoice,
Packing Slip. Purchase Preferences ON: Purchase Order, Purchase Receipt, GRN, Show Last Purchase Price.
Unit "Pcs" created.

## 1. Summary

| Module | Status | Notes |
|---|---|---|
| Dashboard | Live | Dashboard Builder (BETA), 45 widgets |
| Approval | Live | inbox; rules in Settings → Approval |
| E-Invoicing | Placeholder | info page + "Request this feature" |
| Sales | Live | Customers, Invoices, Retail Invoice, Sales Order, Pro Forma, Credit Note, Delivery Note, Quotes, Packing Slip, Payment |
| Purchase | Live | Suppliers, Purchase Bills, Purchase Order, Purchase Receipt, Debit Note, GRN, Payment |
| Accounting | Live | Transactions (Expense/Deposit/Transfer/Journal/Uncleared), Chart of Accounts, Cheques (PDC), Reconcile, Banking |
| Leads | App | Leads, Appointments, Lead Quotes, Analytics |
| Project | App | Projects, milestones with budget + manual expenditure |
| HRMS | App | registers: Employee Master, Attendance, Leave, Payroll Cycle/Earnings/Deductions/Net Salary, Organisation, Holidays, EOSB, Salary Increment |
| Documents, Reminder, Announcements | Live | |
| Items | Live | Inventory, Item Group, Catalogue, Inventory Adjustment, Warehouse Transfer (2+ warehouses), Inventory Out |
| Reports | Live | 64 reports in 9 groups incl. VAT Returns 201 |
| Off | | Manufacturing, Service Request, Relay |

Website vs app:
- **No Purchase Request.** PO → Purchase Receipt → Purchase Bill. GRN list exists, no way found to create one.
- Reorder level = one "Stock Alert" per item vs **total** stock across warehouses.
- Projects: milestones with budget + manually typed expenditure (doesn't post to GL). **No task creation found**, no timesheets/resources.
- Visa/work permit = **fields on Employee Master**, no separate tracker. Leave requests only for the logged-in user's linked employee, via a workflow. Payroll has WPS generator (unused).
- **No Cash Flow report** (dashboard chart only). No HR reports.
- Integrations (Smart Comm Center, tokens) not opened.

UAE-specific: tax registration types (Vat Registered / Non Vat Registered / Vat Registered - Designated
Zones / Non Vat Registered - Designated Zones / GCC Vat Registered / GCC Non VAT Registered / Non GCC);
Place of Supply (customers) and Source of Supply (suppliers, expenses) = 7 emirates, or GCC countries for
GCC types; tax rates VAT 5% (default) and Zero Rate 0% (no Exempt seeded); reverse charge checkbox on
all docs; VAT 201 by emirate; full PDC support (PDC Received/Issued accounts, clear/bounce/cancel,
cheque books, 7-day reminder); HR fields for Emirates ID, visa, labour card, MOL ID, UID, ILOE, health
card; WPS; EOSB. AED with the new Dirham symbol (icon font, copies as `ê`). Arabic only as **secondary
document language** (secondary name/address fields on customers and items). UI is English only.

## 2. Menu map

| Menu | Submenu | Path |
|---|---|---|
| Dashboard | | `dashboard/` |
| Approval | | `register/approval_list` |
| E-Invoicing | | `e_invoice/request/` |
| Sales | Dashboard | `dashboard/canvas/&type=invoices` |
| | Customers | `contacts/list/` (add `contacts/add/`, view `contacts/view/{id}`) |
| | Invoices | `invoices/list/invoice` (add `invoices/add/`, view `invoices/view/{id}/`) |
| | Retail Invoice | `invoices/list/pos` (add `invoices/add/&retail_invoice=1`) |
| | Sales Order | `sales_order/list/` (add `sales_order/add/`) |
| | Pro Forma Invoice | `proforma/list/` (add `proforma/add/`) |
| | Credit Note | `sales_return/list/` (add `sales_return/add/`) |
| | Delivery Note | `delivery_challan/list/` (add `delivery_challan/add/`) |
| | Quotes | `quotes/list/` |
| | Packing Slip | `packingslip/list/` (from DN or invoice) |
| | Payment | `transactions/invoice_payment/` |
| Purchase | Dashboard | `dashboard/canvas/&type=purchase` |
| | Suppliers | `contacts/list/supplier` (add `contacts/add/supplier`) |
| | Purchase Bills | `purchase_bill/list/` (add `purchase_bill/add/`) |
| | Purchase Order | `purchases/list/` (add `purchases/add/`) |
| | Purchase Receipt | `purchase-receipt/list/` (add `purchase-receipt/add/`) |
| | Debit Note | `purchases_return/list/` (add `purchases_return/add/`) |
| | GRN | `grn/list/` |
| | Payment | `transactions/purchase_payment/` |
| Accounting | Dashboard | `dashboard/canvas/&type=transactions` |
| | Transaction | `transactions/expense/` (tabs Expense, Deposit, Transfer, Journal, Uncleared) |
| | Chart of Accounts | `accounts/categories/` |
| | Cheques | `transactions/outstanding_cheques/` |
| | Reconcile | `accounts/reconciliation/` |
| | Banking | `accounts/list/` (add `accounts/add/`) |
| Leads | Dashboard / Leads / Appointments / Quotes / Analytics | `dashboard/canvas/&type=leads` · `leads/list` (add `leads/add`, view `leads/lead_view/{id}`) · `leads/appointment` · `leads/quotes_list` (add `leads/quotes_add/&cid={leadId}`) · `leads/lead_analytics/` |
| Project | Dashboard / Projects | `dashboard/canvas/&type=project` · `projects/` (view `projects/project_main/{id}/dashboard/`) |
| HRMS | registers | `register/list&register_id=` 7 Employee Master, 8 Attendance, 9 Leave Requests, 10 Payroll Cycle, 11 Earnings, 12 Deductions, 13 Net Salary, 14 Organisation, 15 Holidays, 20 EOSB, 22 Salary Increment; create `register/create&register_id={n}` |
| Documents / Reminder / Announcements | | `documents/` · `reminder/list` · `announcements/manage/` |
| Items | Dashboard / Inventory / Item Group / Catalogue / Inventory Adjustment / Warehouse Transfer / Inventory Out | `dashboard/canvas/&type=inventory` · `ps/inventory_list/` (add `ps/p-new`, view `ps/product_view/{id}`) · `item_group/list/` · `catalog/c-list/` · `ps/product_adjustment_list/` (add `ps/product_adjustment//list`) · `ps/warehouse_transfer/` (add `ps/warehouse_transfer_console`) · `ps/inventory_out/` |
| Reports | | `reports/list/` |
| Settings | | `preference/all/1` |

Top bar: "Create new" quick-add, Release Notes, Notifications, user menu (profile, Admin Portal, Change Password, Logout).

Settings (all `/1`): Organization Settings `branch/branch_settings/1` · Users `branch/users/1` · Tax `tax/list/1` · Currencies · Warehouse `branch/warehouse/1` · Cost Center `branch/cost_center/1` · Approval · Smart Comm Center · Series Manager `multiple_series/list/1` · Forms `forms/module_list/1` · Payment Terms · Payment Method · Terms · Proposal Text · Delivery Slip · Custom Fields · Record Update Button · Tags · Transaction Locking · Item Attributes · Template Preferences `preference/pdf_template/1` · Inventory / Sales / Purchase / Additional / Discount preferences · Template Builder V2 · Default Language Terms · **Opening Balance** `preference/opening_balance/1` · **Import Data** `default-settings/import_data/1` · Create Branch `settings/branches_add` · Apps `branch/apps_management/1&module=` · Report Snapshots · Activity Logs.

## 3. Setup checklist

| Setting | Current value | Notes |
|---|---|---|
| Company name | Ealsuite UAE | every PDF header |
| Company address | placeholder junk ("BFDHDGD / DBDBDB / CBDBVD", Sharjah, 00000) | replace before screenshots; also PO ship-to |
| Emirate | Sharjah | default Place/Source of Supply |
| Logo | empty (150×60 px preferred) | PDFs show broken image |
| Financial year | Jan–Dec | |
| Tax | Vat Registered, TRN 100482735900003, Tax Exclusive default; VAT 5% (default), Zero Rate 0% | |
| Currency | AED (others available, off) | |
| Branches | 1 | Create Branch exists, untested |
| Warehouses | Default + TEST Warehouse Jebel Ali | |
| Cost centers | empty | |
| Chart of accounts | 63 seeded + TEST bank | see below |
| Bank/cash | Petty Cash + TEST Bank - Emirates NBD Current | |
| Payment terms | Due on Receipt (default), Net 3/5/7/10/15/30/45/60 | |
| Payment methods | Cash, Cheque, Credit Card, Debit Card, Electronic Transfer, Paypal | |
| Units | no master; created inline ("Pcs" exists) | |
| Price lists | Catalogue: Default, POS Catalog | |
| Departments | Operations / Administration / Finance / Technical (fixed) | |
| Designations | 124 fixed, construction-heavy | |
| Employee category | A / B / C1 / C2 | payroll per category |
| HR Organisation (WPS) | empty | |
| Holidays | empty | |
| Transaction locking | off | |
| PDC reminder days | 7 | |
| Opening-balance migration date | **01/01/2023** (read-only) | |
| Sales prefs | ON: Retail Invoice, Quotes, SO, DN, Pro Forma, Packing Slip, price editable. OFF: credit limit (would set 0 for all), salesperson mandatory, last sales price | quote expiry default 30 days |
| Purchase prefs | ON: PO, Purchase Receipt, GRN, Landing Cost, Show Last Purchase Price | |
| Inventory prefs | Inventory Out ON, negative stock allowed, precision 2, FIFO, transfer Single, item code Series+Custom | |

Series (start 1, 5-digit padding): Customer CUS-, Supplier SUP-, Quote QUOTE-, Lead LEAD-, Lead Quote
L_QUOTE-, Sales Order SO-, Delivery Note DC-, Invoice INV-, Retail Invoice RINV-, Pro Forma PINV-,
Credit Note CN-, Customer Payment REC-, PO PO-, Purchase Receipt PR-, Purchase Bill PB-, Debit Note DN-,
Supplier Payment PAY-, Expense EXP-, Income INC-, Transfer CONTRA-, Journal JNL-, Inventory Adjustment
InventoryAdjustment-, Warehouse Transfer WarehouseTransfer-, Project PRJ-.

Chart of accounts:
- Sales: Sales, Sales Return, Sales Discount · Purchase: Purchase, Purchase Return, Purchase Discount
- Direct Income: Freight Charges Income, Consultancy Charges Income, Discount Received · Indirect Income: Interest on Investment, Foreign Exchange Gain
- Direct Expense: Wages, Electricity, Loading Unloading Expense, Freight & Cartage, Export Duty, Discount Allowed
- Indirect Expense: Salary, Advertisement Expense, Maintenance Expense, Rent Expense, Printing Expense, Stationary Expense, Audit Fees, Professional Charges, Penalty, Royalty, Bank charges, Donation & charity, Interest on loan, Postage & courier, Fuel Expenses, Food & Beverages, Bad Debt, Round Off, Depreciation (+ Furniture, Buildings), Foreign Exchange Loss
- Fixed Asset: Furniture, Buildings · Current Asset: Sundry Debtors, Petty Cash, Cash in hand, Bank Accounts, PDC Received, Advance Salary, Advance Paid
- Current Liabilities: Sundry Creditors, Salary Payable, PDC Issued, Duties & Taxes (Output Tax, Input Tax), Advance Received
- Loans: Secured Loans, Unsecured Loans, Credit Card, Bank O/D Account · Capital: Capital, Retained Earnings, Drawings
- New account types: Sales / Purchase / Direct Income / Direct Expense / Indirect Income / Indirect Expense / Fixed Asset / Current Asset / Loans (Liability) / Current Liabilities / Capital Account / Suspense Account; optional sub-account of a parent.

## 4. Forms (fields that matter for seeding)

Common: lists have saved views, filters, Export (CSV/Excel/Print), Options → Bulk Update / Bulk Delete /
Import. Transaction header: series · Customer/Supplier · Status · Title · Tax Inclusive · Billing/Shipping
address · TRN (auto from contact) · Date (dd/mm/yyyy, any past/future date) · Payment Terms · Project ·
Reference · Sales Person · Discount Method · Apply reverse charge. Lines: Item + description · Qty ·
Price · Discount (% / AED) · Tax Rate (VAT / Zero Rate) · Total; an empty extra line is auto-added
(remove before saving). Footer: extra-charge rows (category = account), Adjustment, Terms. Document
Share ▾ items send messages: never click.

**Customer** (`contacts/add/`): Customer* (display name) · Company (legal name, shown first on docs) · Tax type · Place of Supply (emirate; blank → company emirate) · TRN · Email · Secondary Email · Phone · Catalogue · Currency · Tags · Payment Terms · Assign Staff · Opening Balance (Amount Receivable/Payable; category Sales Return / Credit Note / Advance Received; amount) · Tax Method · Billing Address, City, State Region, ZIP, Country (default UAE) · Shipping same as billing / shipping fields · secondary-language Customer, Address, City, State, ZIP, Country.
**Supplier**: same with Supplier*, Source of Supply, categories Purchase Return / Debit Note / Advance Paid, no Assign Staff.
**Quote**: + Expiry Date (+30d), Proposal Text; Mark As Draft / Delivered / On Hold / Accepted / Lost / Dead; Convert to Invoice / Sales Order / Delivery Note / Pro Forma.
**Sales Order**: + Shipment Date; status Pending; Mark As Pending / Cancelled; Convert to Invoice / Delivery Note.
**Delivery Note** (DC-): Status In Transit / Delivered / Draft; Challan Type Supply of liquid gas / Job work / Supply on approval / Others; Convert to Invoice; + Packing Slip.
**Invoice** (INV-): Unpaid → Partially Paid → Paid; Payments ▾ Add Payment; Mark As Published / Cancelled; Write Off.
**Add Payment modal**: Account* · Date · Narration · Amount · Method (Cash / Cheque / Credit Card / Debit Card / Electronic Transfer / Paypal) · Cheque Number* + Cheque Date (if Cheque; future date = PDC) · Cost Center · Ref.
**Customer Payment** (REC-, open from list **Create**, not the direct URL): Customer* · Date · Account* · Amount* · Bank Charges · Narration* · Method · Cheque Number/Date · Reference · Project · Cost Center · allocation grid across invoices.
**Credit Note** (CN-): Customer, Reference (New or invoice), lines. **Pro Forma** (PINV-): Status Sent / Draft. **Retail Invoice** (RINV-): phone lookup, free-text customer, Catalogue.
**Purchase Order** (PO-): Supplier, Published/Draft, shipping = company address; status Pending → Converted; Mark As Pending / Accepted / Declined / On Hold / Cancelled; Convert to Purchase Bill / Purchase Receipt.
**Purchase Receipt** (PR-): Received / Draft; adds stock; Convert to Purchase Bill.
**Purchase Bill** (PB-): Supplier* · **Bill Number** (supplier's invoice no.) · Date · Payment Terms · Invoice (link to a sales invoice) · Project · lines; Unpaid → Paid; Add Payment; + Debit Note.
**Debit Note** (DN-): Supplier, Reference (New or bill), lines.
**Expense** (EXP-): Date · Account* · Category* (expense account) · Amount* · Narration* · Payee Type (Payee text / Supplier) · Method · Cheque Number* (from cheque book) · Cheque Date · Project · Cost Center · Status Cleared/Uncleared · Ref# · Tags · Landing Cost · **Taxed** → Tax Excl/Incl, Tax, Tax type, Source of Supply, TRN.
**Deposit** (INC-): like Expense with income Category and Payer. **Transfer** (CONTRA-): From*, To*, Amount*, Narration*, Method, Cheque Number, Status. **Journal** (JNL-): Date, lines Account / Debit / Credit / Narration.
**Bank account**: Type (Bank Accounts / Cash in hand / Credit Card / Bank O/D Account) · Account Title* · Currency · Payment Method · Account Number · Contact Person · Phone · Internet Banking URL.
**Cheques**: tabs Outstanding / Incoming / Outgoing / My Cheques (cheque books: account, book number, leaf from–to). Row actions Mark as Cleared (clearing date) / Cancelled / Bounced.
**Lead** (LEAD-): Name* · Company · Stage (Lead / Opportunity / Demo / Quote) · Designation · Email · Phone · Notes · TRN · Catalogue · Source (Advertisement / Customer Event / Employee Referral / Google AdWords / Other / Partner / Purchased List / Trade Show / Webinar / Website / Facebook) · Industry (Agriculture … Construction, Consulting, Engineering, Hospitality, Healthcare, Retail, Transportation, Utilities, etc.) · address fields. View: Update (Staff, Status Open / Lost, Stage) · Convert to Customer (Last Revised Quote / All quotations) → Won.
**Appointment**: Lead* · Date · Time (HH:mm) · **Send Appointment mail (leave off)**; Scheduled → Completed / Rescheduled / Cancelled + Feedback.
**Lead Quote** (L_QUOTE-): like a quote; Mark As Accepted etc.
**Item** (`ps/p-new`): Type (Product / Service) · Item Code Type (Series / Custom) · Item Number · Name* · Name in Secondary Language · Unit (type to create) · TAX (VAT 5% / Zero Rate) · HSN/SAC (leave blank) · Description · Image · Purchasable / Purchase Account / Rate (cost) · Sellable / Sales Account / Price Type (Amount / % of cost) / Rate · Minimum Sales Price · Attributes · Track Inventory (No / FIFO) · Opening Stock · Warehouse · Opening Stock Value · **Stock Alert** · Item Group.
**Inventory Adjustment**: Date, Category, Narration, lines Item / Adjustment (+warehouse). **Warehouse Transfer**: Date, Warehouse Out, Warehouse In, Narration, lines.
**Warehouse** (Settings modal): Name, Address, City, State, Zip, Country, Geo Location.
**Project** (PRJ-, modal): Project Name* · Duedate · Customer · Project Manager · Milestone Manager · Narration. No project-level budget. Workspace: Dashboard tiles Estimate / Budget / Received / Used; Milestones (Title*, Due Date, Manager, Members, **Budget**, Narration, sub-project) with inline Expenditure; documents link to projects via their Project field. Status Pending (dashboard "Active Projects" counts only active).
**Employee Master** (reg 7): User · Full Name* · Designation* (124 options) · Job Title (Visa) (Supervisor / Sales / Accountant / Manager / Administrator / Assist Accountant / Technical Head / Technician / Operator / Civil Engineer) · Department* (Operations / Administration / Finance / Technical) · Date of Joining* · Employee Category* (A/B/C1/C2) · Employment Status (Active / Resigned / Terminated / Outside Cancellation / Absconding) · Probation · Assets (SIM, ENOC Card, Laptop, Desktop, Hard Disc, Vehicle) · Emirates ID Number/Expiry (784-YYYY-NNNNNNN-N) · First Visa Stamping Date · Visa Number/Expiry (e.g. 201/2025/7654321) · Driving License/Expiry · Date of Birth* · Gender* · **Nationality* (India / Pakistan / Nepal only)** · Qualification* (ITI, Diploma in Engineering, B.E./B.Tech Civil/Mechanical/Electrical/Other, B.Arch, BCA/MCA, M.E./M.Tech, MBA, Professional Certification, NA, …, MCOM) · addresses · phones · emails · Health Insurance / Workmen's Comp (Yes/No) · Passport Number/Expiry* · Passport Status (IN / OUT / IN HAND) · UID, Labour ID, MOL Personal ID, Labour Card Expiry · Contract Type* (Limited / Unlimited) · Basic Salary* · Other Allowances* · Bank, Account, IBAN, Routing · HRA, Total Salary · leave days · ILOE / Health Card / OHC / Food Certificate numbers and expiries · Contract Expiry · Cost Center (Partners Salary / Operating Salary / Admin Salary) · Marital Status.
**Attendance** (reg 8): Employee* · Date · Type (Present / Absence / Vacation / Sick Leave / … / Weekend / Public Holiday) · In/Out Time · Overtime Hours · Remarks · Site Number · Engineer Name.
**Leave Requests** (reg 9): no Create; workflow for the logged-in user's employee only.
**Payroll Cycle** (reg 10): Start, End, Notes, Category; row buttons EARNING / DEDUCTION / NET SALARY (payslips) / GENERATE WPS (never).
**Holidays** (reg 15): Name, From, To, Days. **EOSB** (reg 20): Employee*, last day, reason (auto-calculated gratuity). **Salary Increment** (reg 22).

Designations (selection): Supervisor, Sales, Accountant, Manager, Administrator, Assist Accountant, Technical Head, Technician, Operator, A/c Technician, Assistant Electrician, Assistant Plumber, Asst.Store Keeper, Carpenter, Duct Fitter, Electrician, Helper, Helper-Electrical, Pipe Fitter, Plumber, Plumber Chargehand, Welder, Admin Assistant, Chief Accountant, Civil Engineer, Driver, Electrical Foreman, Foreman, HR Assistant, Jr.Electrical Engineer, Jr.Mechanical Engineer, Mechanical Engineer, MEP Divion Manager, MEP Store Keeper, MEP_Accounts Assistant, MEP_Procurement Engineer, PRO, Procurement Assistant, Project Manager, Purchase Manager, Receptionist, Site Engineer, Store keeper, System Administrator, Technical Manager, Timekeeper (spellings as in the app).

## 5. Imports
CSV only via Settings → Import Data (`default-settings/import_data/1`) or list Options: **Customer,
Suppliers, Leads, Items, Chart of Accounts**; HR registers via each register's Options → Import. Upload
→ Next → column mapping. **No template download; headers unknown until mapping.** Use headers matching
form labels and test with a small file first. **Sales and purchase transactions cannot be imported**
(UI or API only).
Opening balances (`preference/opening_balance/1`, migration date 01/01/2023): tabs Account (Dr/Cr per
GL account), Stock (item, qty, value, warehouse), Customer and Supplier (Fixed Balance or Bill Wise
Split Up).

## 6. Flows traced
1. Lead → Appointment (mail off) → Lead Quote → Accepted → Convert to Customer (creates customer + sales
   quote, lead Won) → Convert to Sales Order → Convert to Delivery Note (stock out) → Convert to Invoice →
   Add Payment (cash) → Customer Payment with **Cheque + future cheque date = PDC** (Cheques → Incoming,
   Uncleared) → Mark as Cleared (not submitted).
2. PO (backdated OK) → Convert to Purchase Receipt (stock in, PO Converted) → Convert to Purchase Bill
   (Bill Number) → Add Payment (bank transfer) → Paid. No Purchase Request; GRN unreachable.
3. Item with opening stock + Stock Alert → second warehouse → Warehouse Transfer (Completed). Alert
   compares **total** stock; to show alerts set Stock Alert above total qty.
4. Project → milestone with Budget → manual Expenditure. No task creation. Docs link via Project field.
5. Employee → Payroll Cycle → EARNING. Stopped before DEDUCTION / NET SALARY / WPS. Leave not submitted.
Converted documents default to **today's date**: set the date on every conversion form.

## 7. Reports and dashboards
Reports: Day Book, Account Statement, Trial Balance, P&L (+ horizontal, compare), Balance Sheet, Opening
Balance, All Ledger, Customer/Supplier reports, Invoices, Purchases, Sales vs Purchase, Cash In/Out,
**Post Dated Cheque**, Daily Sales, Receivable Aging, Customer Due Statement, Customer Trend, Customer
Credits, Sales Person Summary, Invoice Profit, Invoice Item Profit, Quotes, Sales Order, Delivery Note,
Credit Note, Payment; supplier equivalents incl. Payable Aging, Purchase Receipt, GRN; Lead Quotes,
Appointments; Tax Summary, Tax Payable, **VAT Returns 201** (boxes 1a–1g per emirate from Place of
Supply, 4 zero-rated, 9 expenses, 12–14 net); Item Sales/Purchases/Profit, Stock Summary/Movement/In/Out,
Current Stock, Warehouse, Stock Valuation, Stock Alert, Stock Aging, Warehouse Stock; Project Report,
Project Profit Snapshot, Milestone, Task. Export Excel/PDF. Missing: Cash Flow statement, HR reports.

Dashboard widgets (45) incl. Cash In/Out cards, Outstanding Cheques, Cash Flow, P&L (3 years),
Receivables/Payables Summary, Invoice vs Purchase, Account Balances, Top Items/Customers/Suppliers,
Latest Cash In/Out, Cash Position, Inventory Value Trend (12 months), Sales Trend, **Sales by
Salesperson** (needs Sales Person on invoices), Purchase Trend, Stock Value by Warehouse, Operating
Expense Breakdown, Open POs, Active Projects, Non Moving Inventory, Active Stock Alert, New vs Repeat
Revenue, Net Receivables/Payables, Tax Payable, Average Deal Size, Open Sales Orders. Period chips TODAY /
WTD / MTD / L30D / QTD / FYTD.
Observed: PDC not counted in Cash In until cleared; Outstanding Cheques widget empty despite an
uncleared PDC; Leads dashboard Won = 0 while Analytics = 1; opening stock dated 01/01/2023 shows as history.

## 8. Dates, numbers, currency
Backdating works on all transaction forms (PO saved 15/05/2026; joining date 15/01/2025). Future cheque
dates allowed. Earliest effective date = migration date 01/01/2023. Date dd/mm/yyyy; money "1,365.00";
dashboards abbreviate (2.1K); amount in words "… Dirhams only". AED only. UI English only; Arabic is the
secondary document language.

## 9. TEST records (to clean up)
Customer TEST Customer A (CUS-00001) · Supplier TEST Supplier A (SUP-00001) · Item TEST Item A - Office
Chair (0001) · Warehouse TEST Warehouse Jebel Ali · Lead TEST Lead A - Omar Haddad (LEAD-00001, Won) ·
Appointment 23/11/2026 · L_QUOTE-00001 · Customer TEST Lead A - Omar Haddad (CUS-00002) · QUOTE-00001 ·
SO-00001 · DC-00001 · INV-00001 · REC-00001 (cash 365) · Bank TEST Bank - Emirates NBD Current ·
REC-00002 (PDC 000451, 1,000, 23/12/2026, Uncleared) · PO-00001 · PR-00001 · PB-00001 (TSA-INV-7781) ·
PAY-00001 · WarehouseTransfer-00001 · Project TEST Project - Office Fit-out Business Bay (PRJ-00001) ·
Milestone TEST Milestone - Partitions & Furniture · Employee TEST Employee A - Rahul Menon · Payroll
Cycle-00001 · Payroll Earnings-00001.

## 10. Skipped / unclear
Not done (rules): Share ▾ message templates, appointment mail, GENERATE WPS, payroll DEDUCTION / NET
SALARY / approve, E-Invoicing request, Smart Comm Center / integrations / tokens / Admin Portal, users and
billing, leave submission, CSV uploads, PDF/export downloads, credit limit.
Unclear: GRN creation; project tasks; visa expiry alerts; Nationality limited to India/Pakistan/Nepal and
construction-specific Designation/Qualification lists (maybe editable in Settings → Forms); 5 duplicate
LEAVE REQUEST workflows; Outstanding Cheques widget and Leads Won counter; Customer Payment direct URL
breaks (use list Create); unsaved "Add" forms trigger a "Leave site?" prompt that blocks navigation;
multi-branch untested.
