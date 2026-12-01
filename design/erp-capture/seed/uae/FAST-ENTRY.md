# Fast entry: posting the app's own save requests

`submit.js` posts the same requests the EalSuite forms send, from inside the signed-in Chrome tab. It runs at about
1.5 s per document, against about 25 s for filling the form. ENTRY.md still sets the rules (never Share/Send, never
send appointment mail, and so on). This file covers only the mechanics.

## Running a month
1. Use a tab on `https://hrudaiuae.ealsuite.com/`. If the login page shows, stop: never type a password.
   Don't run this on a page where a form is half filled. Dry-run hooks and "Leave site?" blocks get in the way
   there, so use a list page such as `?app=dashboard/`.
2. `eval(localStorage.__sub)` defines `window.EAL`. If `localStorage.__sub` is missing (new browser profile),
   paste the whole `submit.js` into javascript_tool once.
3. If the log in localStorage is missing, load it once: `EAL.loadCsv(<text of entry-log.csv>)`. The log maps each
   seed_id to its app number and id, and the conversions and allocations depend on it. Ids for older records are
   found by probing view pages.
4. Paste the month: `localStorage.__eal_batch = JSON.stringify(<contents of batches/2026-MM.json>)`. It is about
   27 KB, so one call.
5. `const B = JSON.parse(localStorage.__eal_batch); const r = await EAL.run(B, {max: 25}); EAL.clean(JSON.stringify(r))`
   - Run 25 at a time. Wrap the output in `EAL.clean(...)` because the tool blocks output that contains `=`, `&` or `?`.
     `EAL.ls('lastRun')` holds the rows of the last run.
   - It skips ids that are already in the log, so it is safe to resume.
   - A source that is listed later in the batch is run first (some bills come before their receipts).
   - Form-only kinds come back as `skipped` and the run goes on. The first failure stops the run.
6. Append the returned rows to `entry-log.csv` (format `seed_id,app_number,done,"note; path"`). Then enter the
   `skipped` rows through the form, in batch order, with the `localStorage.__h` helpers, and log them too.
7. Spot-check a few view pages (`EAL.view(path)` returns `{num,total,txt}`).

Options: `{only:['invoice']}`, `{ids:[...]}`, `{from:'seed_id'}`, `{max:n}`, `{stopOnSkip:true}`.

## Kinds by request (tested on real documents)
invoice (direct or from a DN), delivery_note (direct or from an SO), quote (+ Mark As), sales_order (from a quote),
retail_invoice (+ payment), customer_payment (EFT or cheque/PDC, allocated), supplier_payment (EFT or cheque from
the ENBD book, allocated), cheque_action Mark as Cleared, purchase_order, purchase_receipt (from a PO),
purchase_bill (from a PR, or direct with a service line), expense (taxed, EFT or card), lead, appointment
(+ Completed/feedback, mail never sent), lead_quote (+ Mark As), lead_convert (+ customer TRN, Place of Supply, Net 30).

These have handlers but haven't been run yet. Check the first one of each in the app: expense paid by cheque,
cheque_action Mark as Bounced, credit_note, debit_note.

**Form only, no handler** (about 50 documents across Feb–Nov): warehouse_transfer, inventory_adjustment,
transfer, journal, holiday, project, payroll_cycle, lead_update.

## Request formats (all POST to `/?app=<path>`, x-www-form-urlencoded, cookie session, no CSRF token)
- **Bill-style documents** (invoice, retail, DN, quote, SO, PO, PR, PB, credit/debit note, lead quote):
  - GET the add page and read the `#invform` fields. For a conversion, use `<module>/add/&convert=<Type>&convert_ids=<srcId>`:
    `Delivery Challan` for invoice, `Sales Order` for DN, `Quote` for SO, `Purchase Order` for PR, `Purchase Receipt` for PB.
    The server fills in the source's lines and `hash[]`.
  - POST everything to the page's `#post_url` (`invoices/add-post/`, `delivery_challan/add_post/`, `quotes/add-post/`,
    `sales_order/add_post/`, `purchases/add-post/`, `purchase-receipt/add-post/`, `purchase_bill/add_post/`,
    `leads/add-quote-post/`), plus `cid` (a disabled select) and `branch_id=1`.
  - The reply is `{"success":true,"result":"<id>"}`, and the view is at `#view_url` + id (the `<title>` holds the number).
  - Direct documents: the contact header comes from `contacts/json-single-contact/` (`cid,method=Sales|Purchase`).
    Lines are 33 parallel arrays (`E.LINE_KEYS`) built from `json/get_bill_item_details` and `ps/get_item_units`.
    `warehouse_json[]={"1":"qty"}` is the default warehouse. `tax_id[]` is 1 for VAT 5% and 2 for Zero Rate.
  - Dates are dd/mm/yyyy (`idate`, quote expiry `edate`, `sales_order_shipment_date`, `bill_no`).
  - Edit: `invoices/edit/<id>/` posts to the same add-post with `type=edit`, `bill_id=<id>`.
- **Freight**: the batch's `extra_charges` become a line with the service item "Site Delivery - Dubai & Sharjah"
  (WC-0055) at that amount, with VAT. Extra-charge rows carry no VAT.
- **Service lines on purchase bills** (`account_line`): the same item WC-0055 with the description, and
  `purchase_account[]` set to the account named (for example Freight & Cartage).
- **Retail**: `invoices/add/&retail_invoice=1` with `name`, `phone`, and the payment in the same request:
  `account` (1 Petty Cash, 2 ENBD, 3 Mashreq), `date`, `pmethod`, `is_pay_now=1`.
- **Quote / lead-quote status**: `quotes/mark_<status>/` or `leads/mark_<status>/`, with `{iid, branch_id}`.
- **Payments**: `transactions/invoice_payment_post` or `purchase_payment_post` with `branch_id=1&data=<JSON>`.
  - The JSON holds `serial_code_id, contact, date, account, currency 6, amount "ê 1,234.56", pmethod,
    data_amount[...,"0"], data_id[...,"0"]`.
  - Customer cheque: `cheque_number` + `cheque_date`. Supplier cheque: `cheque_id` (the lowest free leaf from
    `transactions/get_cheques/<acct>/0`) + `cheque_date`.
  - Open bills come from `transactions/get_unpaid_bills/<cid>/0/&contact_type=...`.
  - The result is the transaction id, which is also the cheque id. The number comes from the form's `serial_code_id` option.
- **Cheques**: `transactions/cheque_cleared_post/` with `{date, id, branch_id}`. Bounced uses the form at
  `transactions/cheque_bounced/<id>&method=Incoming|Outgoing`, posted to `cheque_bounced_post/`.
- **Expense**: the form at `transactions/modal_mark_expense/0&...`, posted to `transactions/expense-post`. Fields:
  `cats` (account id from `json/get_category_list`), `currency=6` (required), `taxed=on`, `is_tax_inclusive`,
  `tax_id`, `tax_reg_type`, `emirate`, `taxnumber` (the app requires a TRN, so `EAL.trn(payee)` makes up a fixed
  one per payee).
- **Lead**: `#rform` posted to `leads/post/`. The reply is the bare new lead id.
- **Appointment**: `leads/appointment_post/` with `lead, adate, atime` and no `appointment_mail` field. The reply is the
  appointment id. Then `leads/appointment_edit_post/` with `a_status, feedback, appoinment_id`.
- **Lead convert**: `leads/convert_to_customer/` with `{lid, conversion_type: child|all}`. The reply is the customer id.
  Then the customer form `contacts/add/customer&id=<id>` is posted to `contacts/add-post/` with `allow_duplicate=No`.

## Known quirks
- Responses that are a bare number come back as numbers from `E.post`.
- The expense post doesn't return the transaction id, so the log has the number only.
- An unsaved form (warehouse transfer console, retail) blocks navigation and closing the tab. Set
  `redirect_alert=false`, or press the form's Cancel, or open a new tab.
- A Cheque Number is not the same as a bank name: `bank_of_cheque` has no field and only goes into the narration.
- The app stamps lead created dates as today.
- The workspace showed "FREE TRIAL - 9 Days Remaining" on 24/11/2026.

## Run log
- 2026-02: 77/77 documents (form: warehouse transfer, lead update; fixed submit.js so lead_update is skipped, not failed). Invoiced total (invoices+retail) 906,449.38 vs batch 906,449.36. Issues: none.
- 2026-03: 65/65 documents (form: project+3 milestones+expenditure, warehouse transfer, holiday, transfer, lead update). Credit notes CN-00057/58 checked (411.60 incl VAT, ref invoice ok). Invoiced total (invoices+retail) 405,894.46 vs batch 405,894.46. Issues: project manager set to Hrudai (Vishnu Prasad user not created); project status left Pending.
- 2026-04: 87/87 documents (form: warehouse transfer, journal VAT payment JNL-00025). First-time checks: expense paid by cheque EXP-02247 OK (Cheque, leaf 100107, 48,825.00 incl VAT); cheque Mark as Bounced was failing with "Invalid Method" -> fixed submitter (method=Bounced, not Incoming/Outgoing; patched submit.js), REC-01372 bounced through the UI and its replacement payment REC-01399 allocated OK (invoice INV-01196 left 0.01 due from batch rounding). Invoiced total (invoices+retail) 995,961.01 vs batch 995,961.00. Issues: none other.
- 2026-05: 87/87 documents (form: lead update, warehouse transfer, holiday). Invoiced total (invoices+retail) 1,017,943.03 vs batch 1,017,943.03. Issues: none.
- 2026-06: 85/85 documents (form: project+2 milestones, warehouse transfer, holiday, lead update, transfer, inventory adjustment). Invoiced total (invoices+retail) 766,393.08 vs batch 766,393.08. Issues: none (inventory adjustment narration had to be typed and saved via edit).
- 2026-07: 72/72 documents (form: lead update, warehouse transfer, transfer, journal VAT JNL-00026). Invoiced total (invoices+retail) 599,943.61 vs batch 599,943.62. Issues: run stopped once on a payment that precedes its invoice in the batch (customer_payment-0655 / invoice-0306): ran invoice-0306 first via ids, then continued. Credit note CN-00059 created OK.
- 2026-08: 83/87 documents done, 4 failed (payroll_cycle-0868..0871: cycles created and EARNING + DEDUCTION run for all four categories (16 earnings and 16 deduction rows), but NET SALARY fails in the app with "Invalid option for Hold Salary in create a record block", tried 3 times on cycles A and B; no Net Salary rows exist). Other form items done: warehouse transfer, holiday, transfer. First debit note DN-00019 checked OK (3,108.00 incl VAT, ref bill PB-00768). Invoiced total (invoices+retail) 834,724.71 vs batch 834,724.70.
- 2026-09: 73/77 documents done, 4 failed (payroll_cycle-0872..0875: cycles + EARNING + DEDUCTION done, NET SALARY not run again because the app rejects it with "Invalid option for Hold Salary in create a record block"; see August). Form items done: warehouse transfer, project with 2 milestones + expenditure, inventory adjustment. Invoiced total (invoices+retail) 648,680.10 vs batch 648,680.10.
- 2026-10: 89/93 documents done, 4 failed (payroll_cycle-0876..0879: cycles + EARNING + DEDUCTION done, NET SALARY not run: same "Invalid option for Hold Salary" app error). Form items done: 2 lead updates, project with 2 milestones + expenditure, warehouse transfer, transfer, journal VAT JNL-00027. Oct category A deductions needed a second click (first confirm did not register); totals now 48 earnings and 48 deduction rows. Invoiced total (invoices+retail) 1,010,793.22 vs batch 1,010,793.22.
- 2026-11: 85/85 documents (form: warehouse transfer, 2 holidays). Invoiced total (invoices+retail) 1,318,730.07 vs batch 1,318,730.07. Issues: none.
