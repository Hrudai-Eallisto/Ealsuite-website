// Blog posts. Rendered at /blog/ (index) and /blog/<slug>/ (one page per post).
// Body is a list of simple blocks so posts stay easy to edit and translate.
// Inline text supports **bold** only. Links go in `sources` (shown under the post).

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string };   // highlighted call-out box

export type BlogPost = {
  slug: string;             // URL part, lowercase-with-dashes
  title: string;            // H1 and <title> (keep under ~60 characters)
  description: string;      // meta description, 140-160 characters
  date: string;             // publish date, YYYY-MM-DD
  updated?: string;         // last updated date, YYYY-MM-DD
  readMinutes: number;
  tags: string[];
  summary: string;          // 1-2 sentences shown on the blog index
  body: Block[];
  sources?: { label: string; url: string }[];   // official references cited in the post
};

export const posts: BlogPost[] = [
  {
    "slug": "uae-corporate-tax-records-small-business",
    "title": "UAE Corporate Tax for SMEs: records and deadlines",
    "description": "UAE Corporate Tax for small businesses: the 9% rate, filing within nine months, Small Business Relief to 2029, and records to keep for seven years.",
    "date": "2026-11-24",
    "readMinutes": 6,
    "tags": [
      "Corporate Tax",
      "UAE tax",
      "Small business"
    ],
    "summary": "What UAE Corporate Tax asks of a small business in practice: the 9% rate, the nine-month filing deadline, Small Business Relief to 2029, and the records you must keep for seven years.",
    "body": [
      {
        "type": "p",
        "text": "Most SME owners we speak to know the headline: 9% Corporate Tax. Fewer know what the Federal Tax Authority expects to see if it asks questions about a return. The tax itself is usually manageable. The paperwork behind it is where small businesses get caught out."
      },
      {
        "type": "p",
        "text": "This is a practical guide for owners and the accountants who look after their books. It covers who pays, when, what relief is available, and what to keep on file."
      },
      {
        "type": "h2",
        "text": "The rate: 0% up to AED 375,000, then 9%"
      },
      {
        "type": "p",
        "text": "Corporate Tax applies to financial years starting on or after 1 June 2023. Taxable income up to AED 375,000 is taxed at 0%. Anything above that is taxed at 9%."
      },
      {
        "type": "p",
        "text": "A quick example. A contracting LLC with AED 4.2 million revenue ends the year with taxable income of AED 615,000. The first AED 375,000 is at 0%. The remaining AED 240,000 is at 9%, so the tax is **AED 21,600**. Not 9% of the full profit, and certainly not 9% of revenue."
      },
      {
        "type": "h2",
        "text": "Who counts as a taxable person"
      },
      {
        "type": "p",
        "text": "If you run an LLC or other company incorporated in the UAE, you are in scope. That includes free zone companies. Foreign companies are in scope if they are managed and controlled from the UAE or have a permanent establishment here."
      },
      {
        "type": "p",
        "text": "Individuals are treated differently. A sole establishment owner or individual partner only becomes taxable when turnover from their UAE business goes **above AED 1,000,000 in a calendar year**."
      },
      {
        "type": "p",
        "text": "Every taxable person should register with the FTA and get a Corporate Tax registration number. Registration is done through the FTA's online services, which now sign you in with UAE Pass. Late registration carries a penalty, so if you have a client who is not registered yet, sort that before anything else."
      },
      {
        "type": "h2",
        "text": "File and pay within nine months of your year end"
      },
      {
        "type": "p",
        "text": "Your tax period is normally your financial year: the 12 months you prepare accounts for. The return and the payment are both due **within nine months of the end of that period**."
      },
      {
        "type": "ul",
        "items": [
          "Year end 31 December 2025: return and payment were due by 30 September 2026.",
          "Year end 31 March 2026: due by **31 December 2026**. If this is you, the return should be in preparation now.",
          "Year end 31 December 2026: due by 30 September 2027."
        ]
      },
      {
        "type": "p",
        "text": "Corporate Tax is self-assessed. Nobody sends you a bill. Late returns and late payments each carry their own penalties, which build up month by month, so check the current schedule on the Ministry of Finance website rather than relying on figures you heard last year."
      },
      {
        "type": "h2",
        "text": "Small Business Relief now runs to 31 December 2029"
      },
      {
        "type": "p",
        "text": "If your revenue is **AED 3 million or less**, you can elect for Small Business Relief. You are then treated as having no taxable income for that period, and you do not have to calculate taxable income or complete the full return. You still register and you still file."
      },
      {
        "type": "p",
        "text": "The relief was originally limited to tax periods ending on or before 31 December 2026. Ministerial Decision No. 131 of 2026, issued on 29 July 2026, extended it to **tax periods ending on or before 31 December 2029**."
      },
      {
        "type": "p",
        "text": "The conditions matter more than the headline:"
      },
      {
        "type": "ul",
        "items": [
          "Revenue must be AED 3 million or less in the current period **and in every previous tax period**. Go over once and you cannot come back to the relief in a later year.",
          "Qualifying Free Zone Persons cannot claim it.",
          "Members of a large multinational group that must file a Country-by-Country Report cannot claim it.",
          "It is an election, made period by period. If you do not elect, you are taxed normally."
        ]
      },
      {
        "type": "p",
        "text": "Worked example. A Dubai trading company sells building materials, with a December year end. Revenue for 2026 is **AED 2.4 million** and has never been above AED 3 million. It is not in a free zone and not part of a multinational group. It can elect for Small Business Relief for 2026 and file by 30 September 2027 with no tax to pay. If a big contract pushes 2027 revenue to AED 3.3 million, 2027 is taxed normally, and so is every year after that, even if revenue drops back."
      },
      {
        "type": "p",
        "text": "So watch revenue during the year, not only at year end. If you are at AED 2.6 million by October, you want to know before you sign the next large order."
      },
      {
        "type": "h2",
        "text": "Keep every record for seven years"
      },
      {
        "type": "p",
        "text": "Taxable persons must keep records and documents for **seven years after the end of the tax period they relate to**. Records for the year ending 31 December 2026 must be kept until at least 31 December 2033."
      },
      {
        "type": "p",
        "text": "The law does not give a fixed list, but the FTA's guidance expects a record of your transactions, your assets (including purchases and disposals), your liabilities, and stock held at year end. In practice that means:"
      },
      {
        "type": "ul",
        "items": [
          "Bank statements for every account, including the ones you rarely use.",
          "Sales and purchase ledgers, with the invoices behind them.",
          "Loan and financing agreements.",
          "Order records and delivery notes.",
          "Year-end stock counts.",
          "Contracts and business correspondence that explain unusual transactions."
        ]
      },
      {
        "type": "p",
        "text": "Scanned copies are acceptable. Paper receipts can be stored electronically, as long as you can produce them when the FTA asks. Failing to keep the required records carries a penalty of **AED 10,000** per violation, and AED 20,000 for a repeat within 24 months."
      },
      {
        "type": "note",
        "text": "The FTA can ask for tax records and documents in Arabic, and not providing them carries its own penalty. Keep that in mind for key contracts written only in English."
      },
      {
        "type": "h2",
        "text": "Cash basis, IFRS for SMEs, and when you need an audit"
      },
      {
        "type": "p",
        "text": "Your financial statements are the starting point for the return, so the accounting rules matter."
      },
      {
        "type": "ul",
        "items": [
          "Revenue up to AED 3 million: you may use the cash basis of accounting.",
          "Revenue above AED 3 million: you must use the accrual basis.",
          "Revenue up to AED 50 million: you may prepare accounts under IFRS for SMEs instead of full IFRS.",
          "**Audited financial statements** are required if revenue exceeds AED 50 million in the tax period, or if you are a Qualifying Free Zone Person, whatever your size."
        ]
      },
      {
        "type": "p",
        "text": "Most mainland SMEs therefore do not need an audit for Corporate Tax purposes. Free zone companies claiming the qualifying regime do, even when they are small."
      },
      {
        "type": "h2",
        "text": "What to do this month"
      },
      {
        "type": "ol",
        "items": [
          "Confirm you are registered for Corporate Tax and that the tax period on your FTA record matches your actual financial year.",
          "If your year ends 31 March, finalise the 2025/26 accounts and file before 31 December 2026.",
          "Pull your revenue figure for every period since your first tax period. If any was above AED 3 million, Small Business Relief is off the table.",
          "Reconcile every bank account to the ledger up to 31 October, and keep the statements.",
          "Plan a stock count for your year end and book a date now.",
          "Set up a folder structure by tax period, so seven years of documents stay findable."
        ]
      },
      {
        "type": "h2",
        "text": "Keep the books from the transactions, not from a shoebox"
      },
      {
        "type": "p",
        "text": "Almost every Corporate Tax problem we see starts with books rebuilt at year end from bank statements and loose invoices. If invoices, purchases and payments are recorded as they happen, the ledger is already there when you need it. An ERP such as EalSuite helps with that part: the accounting ledger is built from day-to-day transactions, audit logs show who changed what, and period reports, VAT reports and multi-branch figures come from the same data. It does not file your Corporate Tax return. That still goes through the FTA, prepared by you or your tax agent."
      },
      {
        "type": "p",
        "text": "Rules change, as the relief extension shows. Check the FTA and Ministry of Finance pages before you file, and use a registered tax agent if your case is not simple."
      }
    ],
    "sources": [
      {
        "label": "Federal Tax Authority (tax.gov.ae)",
        "url": "https://tax.gov.ae/en/"
      },
      {
        "label": "UAE Government portal (u.ae): Corporate tax",
        "url": "https://u.ae/en/information-and-services/finance-and-investment/taxation/corporate-tax"
      },
      {
        "label": "Federal Tax Authority: Corporate Tax General Guide (CTGGCT1)",
        "url": "https://tax.gov.ae/Datafolder/Files/Guides/CT/CT%20General%20Guide%20-%20EN%20-%2010%2009%202023.pdf"
      },
      {
        "label": "Ministry of Finance: Extension of Small Business Relief until 31 December 2029",
        "url": "https://mof.gov.ae/en/news/ministry-of-finance-announces-extension-of-small-business-relief-for-corporate-tax-purposes-until-31-december-2029/"
      },
      {
        "label": "Ministry of Finance: Ministerial Decision No. 131 of 2026 on Small Business Relief",
        "url": "https://mof.gov.ae/wp-content/uploads/2026/08/Ministerial-Decision-No.-131-of-2026-Amending-Certain-Provisions-of-Ministerial-Decision-No.-73-of-2023-on-Small-Business-Relief-for-the-Purposes-of-Federal-Decree-Law-No.-47-of-2022-EN.pdf"
      },
      {
        "label": "Ministry of Finance: Cabinet Decision No. 75 of 2023 and its amendments (Corporate Tax penalties)",
        "url": "https://mof.gov.ae/wp-content/uploads/2024/03/Cabinet-Decision-No.-75-of-2023-and-its-amendments-on-the-Administrative-Penalties-for-Violations-Related-to-the-Application-of-Federal-Decree-Law-No.-47-of-2022.pdf"
      }
    ]
  },
  {
    "slug": "month-end-close-checklist-uae",
    "title": "A month-end close checklist for UAE SMEs",
    "description": "A five-day month-end close for UAE SMEs: cut-off, bank and PDC reconciliation, aging, stock, accruals, VAT checks and a period lock before the VAT return.",
    "date": "2026-11-24",
    "readMinutes": 6,
    "tags": [
      "Accounting",
      "Month-end close",
      "UAE VAT"
    ],
    "summary": "A practical five-working-day close for a small UAE finance team, from sales cut-off and post-dated cheques to VAT checks and a locked period, so the quarterly return is a formality.",
    "body": [
      {
        "type": "p",
        "text": "Most small finance teams in the UAE don't have a month-end problem. They have a quarter-end problem. Three months of small misses, like a supplier bill posted to the wrong month, a cheque recorded before it cleared or an overseas subscription with no reverse charge, all land on the accountant in the same week the VAT return is due."
      },
      {
        "type": "p",
        "text": "A monthly close of four or five working days stops that. Below is the checklist we'd hand a one-person finance team, in the order we'd run it. It assumes a Saturday and Sunday weekend, and for the November close, keep in mind that the National Day break usually takes a bite out of the first week of December."
      },
      {
        "type": "h2",
        "text": "Before the month ends: agree the cut-off"
      },
      {
        "type": "p",
        "text": "Settle the rules with sales, stores and purchasing in the last week of the month, not after. Goods delivered by 30 November are November sales. Goods received by 30 November are November costs, even if the supplier's bill arrives on 6 December. Ask the warehouse for the last delivery note number and the last goods received note (GRN) number of the month. Those two numbers settle most cut-off arguments later."
      },
      {
        "type": "h2",
        "text": "The five-day close checklist"
      },
      {
        "type": "h3",
        "text": "Working day 1: cut-off and cash"
      },
      {
        "type": "ol",
        "items": [
          "**Close sales cut-off.** Match the last delivery notes of the month to invoices. Anything delivered but not invoiced gets invoiced now or accrued as unbilled revenue. The FTA expects a tax invoice to be issued within 14 days of the supply, so a delivery on 28 November can't wait for a January billing run.",
          "**Close purchase cut-off.** List every GRN without a supplier bill and accrue it at the purchase order price. A bill dated 3 December for goods received on 27 November belongs in November.",
          "**Reconcile every bank account.** Statement to ledger, line by line. Every unexplained item gets a name next to it and a date to clear it. Count petty cash on the same day and get missing receipts in writing.",
          "**Deal with post-dated cheques separately.** A customer hands over an AED 45,000 cheque dated 2 December in the last week of November. If it was posted as a bank receipt, November's bank balance and the customer's balance are both wrong by AED 45,000, and the reconciliation shows a difference nobody can explain. Hold received PDCs in a PDC receivable account until the cheque date, and cheques you have issued to suppliers in a PDC payable account. List both by maturity date: that list is also your cash forecast for the next 30 days. Reverse any bounced cheque the day you hear about it."
        ]
      },
      {
        "type": "h3",
        "text": "Working day 2: receivables, payables and stock"
      },
      {
        "type": "ol",
        "items": [
          "**Review receivables aging.** Look past the total. Pick out every customer over 90 days and every balance over an agreed amount, say AED 25,000, and decide on each: call, statement, hold further supplies, or provide for it. Unapplied receipts and credit notes sitting against the wrong invoice make aging look worse than it is, so clean those first.",
          "**Review payables aging.** Send statements to your top ten suppliers, or ask for theirs, and agree the balances. Old debit balances on supplier accounts are usually duplicate payments or unclaimed credit notes. Chase them.",
          "**Count or spot-check stock.** A full count may be quarterly, but spot-check the 20 highest-value or fastest-moving items every month. Investigate variances above a set threshold, for example AED 2,000 or 2% of the line. Flag anything with no movement for 180 days for a net realisable value review. VAT-registered or not, businesses are expected to keep inventory records with quantities and values at the end of each tax period, along with stock-count records, so file the count sheets."
        ]
      },
      {
        "type": "h3",
        "text": "Working day 3: accruals, assets and payroll"
      },
      {
        "type": "ol",
        "items": [
          "**Post accruals.** Utilities, telecom, audit fees, freight and commissions that relate to November but haven't been billed. Use last month's bill or the contract rate. Reverse them on the first day of the next month.",
          "**Release prepayments.** Annual rent paid by cheques, trade licence fees and insurance should be spread over the months they cover. If you paid AED 120,000 for a year's warehouse rent, November carries AED 10,000, not the full cheque.",
          "**Run depreciation.** Post the monthly charge from the fixed asset register, add assets bought in the month and remove anything sold or scrapped. Tie the register's net book value to the balance sheet.",
          "**Check payroll.** Reconcile the payroll register to the salary transfer on the bank statement and to the ledger. If you pay through WPS, check the salary file against the payroll register employee by employee, including joiners and leavers. Accrue end-of-service gratuity and leave salary every month, not once a year."
        ]
      },
      {
        "type": "h3",
        "text": "Working day 4: VAT and branch balances"
      },
      {
        "type": "ol",
        "items": [
          "**Reconcile output VAT.** Tie VAT on sales in the ledger to the sales register, split by standard-rated (5%), zero-rated and exempt. The return reports standard-rated supplies by Emirate, so check that each sale is tagged to the right one.",
          "**Check input VAT against the documents.** Only claim VAT where you hold a valid tax invoice. A full tax invoice shows the words \"Tax Invoice\", the supplier's name, address and TRN, your details, a unique invoice number, the date, and the VAT in AED. If a registered business is buying something over AED 10,000, a simplified invoice is not enough. Foreign currency invoices must show the VAT in AED with the exchange rate used. A bill with no TRN goes back to the supplier before you claim anything.",
          "**Apply reverse charge on imported services.** The USD 1,500 a month software subscription paid on the company card, the overseas consultant, the foreign marketing agency: VAT on these is accounted for by you, as output tax and, where recoverable, input tax. Since 1 January 2026 you no longer have to issue a self-invoice for reverse charge, but you still need the supporting documents.",
          "**Agree branch and intercompany balances.** Both sides of every intercompany account should match to the dirham. Branches of one company share a single TRN, so branch transfers are internal entries. Separate legal entities outside a VAT tax group trade with each other like any other customer and supplier."
        ]
      },
      {
        "type": "h3",
        "text": "Working day 5: lock and report"
      },
      {
        "type": "ol",
        "items": [
          "**Lock the period.** Once the reviews are done, close November in the system so nobody can post into it. Corrections after this go in December with a clear reference.",
          "**Send a short management pack.** Profit and loss against budget and last month, a balance sheet with receivables and payables aging attached, and a cash flow with the PDC maturity list. Add five bullet points explaining what moved. Owners read the bullets first."
        ]
      },
      {
        "type": "h2",
        "text": "What this does for the quarterly VAT return"
      },
      {
        "type": "p",
        "text": "The VAT return and any payment are due within 28 days of the end of the tax period. If your quarter runs September to November, that means 28 December 2026 for this quarter. If the date falls on a weekend or public holiday, it moves to the next working day. With three locked months behind you, the return is mostly a matter of running the VAT report, comparing it to the ledger and filing."
      },
      {
        "type": "p",
        "text": "Keep a close file for each month: bank reconciliations, aging reports, stock count sheets, the accruals schedule and the VAT workings. The FTA requires records to be kept for at least five years after the end of the tax period, and a tidy close file is the easiest way to meet that and to answer an auditor's question in minutes."
      },
      {
        "type": "note",
        "text": "Where software actually helps: an ERP such as **EalSuite** can match bank statement lines, produce receivables and payables aging, track post-dated cheques by maturity date, lock a closed period, generate the VAT 201 report and keep an audit log of who changed what. It doesn't replace the judgement calls above, but it removes most of the spreadsheet work."
      },
      {
        "type": "h2",
        "text": "Start with next month, not the backlog"
      },
      {
        "type": "p",
        "text": "If your books are already behind, don't try to fix the whole year first. Run this checklist properly for the next month end, lock it, and clean up older periods in parallel. One clean month gives you a reliable opening point. Three in a row give you a VAT return you can file with confidence."
      }
    ],
    "sources": [
      {
        "label": "Federal Tax Authority: Filing VAT returns and making payments",
        "url": "https://tax.gov.ae/en/taxes/Vat/vat.topics/filing.vat.returns.and.making.payments.aspx"
      },
      {
        "label": "Federal Tax Authority: Get to know your tax obligations (VAT)",
        "url": "https://tax.gov.ae/DataFolder/Files/Guides/VAT/Awareness/Get%20to%20know%20your%20Tax%20Obligations.pdf"
      },
      {
        "label": "Federal Tax Authority: Tax invoices (VAT)",
        "url": "https://tax.gov.ae/Datafolder/Files/Pdf/2023/Knowledge%20Center%20Page/VAT11%20-%20Tax%20invoices%20En.pdf"
      },
      {
        "label": "Ministry of Finance: VAT law amendments from January 2026",
        "url": "https://mof.gov.ae/en/news/ministry-of-finance-to-implement-vat-law-amendments-starting-january-2026/"
      }
    ]
  },
  {
    "slug": "stock-count-inventory-valuation-uae",
    "title": "Stock counts and inventory valuation for UAE traders",
    "description": "How UAE traders and distributors should run cycle and year-end stock counts, investigate variances, and value inventory under IAS 2, with AED examples.",
    "date": "2026-11-24",
    "readMinutes": 6,
    "tags": [
      "Inventory",
      "Trading",
      "IFRS"
    ],
    "summary": "A practical guide for UAE distributors on running cycle and year-end stock counts, posting variances with approval, and valuing stock under IAS 2, with what it means for VAT and Corporate Tax.",
    "body": [
      {
        "type": "p",
        "text": "Take a food distributor in Dubai: a main warehouse in Al Quoz, a smaller store in Sharjah, three vans on daily routes and about 900 active SKUs. Every year-end the system says one thing, the shelves say another, and the auditor wants to know why. The gap is rarely theft. It is usually paperwork that never caught up with the goods."
      },
      {
        "type": "h2",
        "text": "Where the gap between book stock and the shelf comes from"
      },
      {
        "type": "p",
        "text": "Book stock is only as good as the last transaction someone posted. In a trading business the usual leaks are:"
      },
      {
        "type": "ul",
        "items": [
          "**Unrecorded returns.** A customer sends back 14 bags of rice, the driver drops them in the warehouse, and nobody raises a return note.",
          "**Damages.** Leaking bottles and crushed cartons go to the scrap corner but stay in the system as saleable stock.",
          "**Picking errors.** The picker sends 400g tins instead of 800g tins. One SKU is now over, the other short.",
          "**Transfers.** Goods move from Al Quoz to Sharjah, or onto a van, on a handwritten load sheet. The transfer is posted two days later, or never.",
          "**Van stock.** Vans are small warehouses that move. If van loads and returns are not booked every evening, van stock is a guess."
        ]
      },
      {
        "type": "p",
        "text": "Most of these do not change what the company owns. They change where it sits and what condition it is in, and that is enough to make the count look wrong."
      },
      {
        "type": "h2",
        "text": "Full count or cycle count: use both"
      },
      {
        "type": "p",
        "text": "A full count closes everything and counts every location once. You need one at or near year-end, because it gives the auditor a single figure you can defend. It is also slow and stops shipping for a day or more."
      },
      {
        "type": "p",
        "text": "Cycle counting spreads the work across the year. The common method is ABC:"
      },
      {
        "type": "ul",
        "items": [
          "**A items:** the 15 to 20% of SKUs that carry most of the stock value. Count monthly.",
          "**B items:** the middle group. Count quarterly.",
          "**C items:** cheap, slow lines. Count twice a year."
        ]
      },
      {
        "type": "p",
        "text": "Add any SKU that showed a variance last time, and anything stored in two places. If cycle counts run well all year, the year-end full count becomes a confirmation exercise, not a discovery."
      },
      {
        "type": "h2",
        "text": "How to run the count day"
      },
      {
        "type": "ol",
        "items": [
          "**Fix the cut-off.** Announce the count date a week ahead. Post every GRN, delivery note, return and transfer up to the cut-off time. Vans come back, unload returns, and their loads are booked before counting starts.",
          "**Freeze movement.** No receiving or dispatch in the zones being counted. If trucks must arrive, park the goods in a marked area and count them separately.",
          "**Print count sheets by location,** not by SKU, so a team walks one aisle top to bottom. Each line shows item code, description, unit and batch, but no book quantity.",
          "**Count blind.** Counters who can see the expected number tend to find it. Blind counts give you the real figure.",
          "**Count in pairs.** One counts, one writes. Different teams take different zones.",
          "**Recount the differences.** Any line where the count differs from book by more than an agreed tolerance, for example 2% or AED 500, gets a second count by a different team before anyone investigates.",
          "**Sign and keep the sheets.** Auditors ask for them."
        ]
      },
      {
        "type": "h2",
        "text": "Investigating variances before you post them"
      },
      {
        "type": "p",
        "text": "Never post the raw count straight into the books. Investigate first, then adjust. Here is what a real count at our example distributor might show:"
      },
      {
        "type": "ul",
        "items": [
          "**Tomato paste, 400g x 24 (Al Quoz):** book 1,240 cartons, counted 1,212, short 28. Cost is AED 52 a carton, so AED 1,456. The van 2 load sheet from the day before shows 24 cartons that were never posted as a transfer. True shortage: 4 cartons, AED 208.",
          "**Basmati rice, 5kg (Sharjah):** book 860 bags, counted 874, over by 14. A customer return from the 3rd was received without a return note. Post the return, not a stock gain.",
          "**Olive oil, 1L, batch OL-2611:** 96 bottles leaking in the damage area, still shown as saleable. Write them off at cost."
        ]
      },
      {
        "type": "p",
        "text": "Once each line is explained, raise one inventory adjustment per warehouse with the reason on every line. The warehouse manager prepares it and the finance manager approves it. Above an agreed limit, the general manager signs too. The approval stops the person who controls the stock from also clearing the shortage."
      },
      {
        "type": "h2",
        "text": "Batches, serial numbers and expiry dates"
      },
      {
        "type": "p",
        "text": "For food, cosmetics and many spare parts, the count must happen at batch level. A total of 500 units means little if 120 of them expire next month. Count sheets should list batch and expiry for each line, and counters should record what is on the label, not what the sheet says."
      },
      {
        "type": "p",
        "text": "Serial-numbered goods such as phones or power tools are counted by scanning the serials. A missing serial is a missing unit, even if the total matches."
      },
      {
        "type": "p",
        "text": "Pull an expiry report on count day: what has expired and what expires in the next 90 days. That list feeds straight into valuation."
      },
      {
        "type": "h2",
        "text": "Valuing the stock under IAS 2"
      },
      {
        "type": "p",
        "text": "UAE companies normally report under IFRS, and the rule for inventory is IAS 2. Inventories are measured at the **lower of cost and net realisable value (NRV)**. NRV is the estimated selling price in the ordinary course of business, less the estimated costs to complete and sell."
      },
      {
        "type": "h3",
        "text": "Choosing a cost formula"
      },
      {
        "type": "p",
        "text": "For interchangeable goods, which covers most of what a distributor sells, IAS 2 allows **FIFO** or **weighted average cost**. Items that are not interchangeable are costed by specific identification. **LIFO is not allowed**: the IASB removed it from IAS 2 in 2003."
      },
      {
        "type": "p",
        "text": "The choice changes profit. Say you bought 1,000 cartons at AED 40, then 1,000 at AED 46, and sold 1,200. Under FIFO the 800 left are valued at AED 46, or AED 36,800. Under weighted average they sit at AED 43, or AED 34,400. Same goods, AED 2,400 difference in closing stock and in gross profit. Pick one method, apply it consistently, and do not switch it to manage results."
      },
      {
        "type": "h3",
        "text": "Writing down slow-moving and expired stock"
      },
      {
        "type": "p",
        "text": "Cost is the ceiling, not the floor. If stock will sell for less than it cost, write it down to NRV. Example: 1,800 cartons of juice at a weighted average cost of AED 38, expiring in January 2027. The best offer is AED 30 a carton from a discount retailer, and delivery costs AED 2 a carton. NRV is AED 28. The write-down is 1,800 x (38 - 28) = **AED 18,000**, charged to profit in that period. Expired stock that cannot be sold has an NRV of nil."
      },
      {
        "type": "p",
        "text": "Check the expiry report at every month-end and the slow movers every quarter. A list of items with no sales in 180 days is a good place to start."
      },
      {
        "type": "h2",
        "text": "What stock does to VAT and Corporate Tax"
      },
      {
        "type": "p",
        "text": "Under the UAE VAT Decree-Law, tax is imposed on taxable supplies and on deemed supplies. One deemed supply case matters for traders: goods that formed part of your business assets and are given away without consideration. Free stock handed to customers can therefore trigger output VAT. There are exceptions, for example where no input tax was recovered on the goods, and limits for samples and commercial gifts are set in the Executive Regulation. Check the current figures with your tax adviser before running a promotion."
      },
      {
        "type": "p",
        "text": "For Corporate Tax, the FTA's Accounting Standards guide says the starting point for taxable income is accounting income, adjusted under Article 20(2) of the Corporate Tax Law. Your closing stock value flows straight into that profit. The same guide works through a trader writing stock down by AED 100,000 because it expects to discount it, and concludes the loss stays in taxable income even though it is unrealised. A wrong count or a missed write-down is not only an accounting error. It changes your tax."
      },
      {
        "type": "note",
        "text": "Only write down stock you can support with evidence: count sheets, expiry reports, price offers and sales history. Your auditor will ask for the basis."
      },
      {
        "type": "h2",
        "text": "Where software helps"
      },
      {
        "type": "p",
        "text": "An ERP will not count the boxes for you. What it can do is hold stock by warehouse and by van, record transfers as they happen, track batch, serial and expiry, post inventory adjustments with an approval step, and give you stock and expiry reports on the day you need them. That closes most of the paperwork gaps where variances start."
      },
      {
        "type": "p",
        "text": "The rest is discipline: a fixed cut-off, blind counts, a second count on every difference, and nobody approving their own adjustments."
      }
    ],
    "sources": [
      {
        "label": "IFRS Foundation: IAS 2 Inventories",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"
      },
      {
        "label": "IASB press release, 18 December 2003: improvements to standards, LIFO eliminated from IAS 2",
        "url": "https://www.ifrs.org/content/dam/ifrs/about-us/our-history/2003-pr-on-improvements.pdf"
      },
      {
        "label": "Federal Tax Authority: Federal Decree-Law No. 8 of 2017 on VAT and its amendments",
        "url": "https://tax.gov.ae/Datafolder/Files/Legislation/2025/Federal-Decree-Law-No-8-of-2017-and-amendments.pdf"
      },
      {
        "label": "Federal Tax Authority: Corporate Tax Guide, Accounting Standards (CTGACS1)",
        "url": "https://tax.gov.ae/Datafolder/Files/Guides/CT/Accounting%20Standards%20Guide%20-%2006%2011%202023.pdf"
      }
    ]
  },
  {
    slug: "uae-e-invoicing-guide",
    title: "UAE e-invoicing: what businesses need to know",
    description: "UAE e-invoicing starts in phases from January 2027. Learn who is in scope, ASP deadlines, how the Peppol PINT AE 5-corner model works and what to prepare now.",
    date: "2026-11-18",
    readMinutes: 6,
    tags: ["E-invoicing", "UAE tax", "Compliance"],
    summary:
      "UAE e-invoicing becomes mandatory in phases from January 2027. Here is who is in scope, how the Peppol 5-corner model works, and what to prepare now.",
    body: [
      {
        type: "p",
        text: "UAE e-invoicing is mandatory for business-to-business (B2B) and business-to-government (B2G) transactions and is being rolled out in phases from **1 January 2027**. Businesses with annual revenue of AED 50 million or more must appoint an Accredited Service Provider (ASP) by 31 October 2026 and go live on 1 January 2027, while smaller businesses must appoint one by 31 March 2027 and go live on 1 July 2027. Invoices are exchanged over the Peppol network in the PINT AE format, and tax data is reported to the Federal Tax Authority (FTA) as part of the same flow.",
      },
      { type: "h2", text: "What is UAE e-invoicing?" },
      {
        type: "p",
        text: "Under the UAE Electronic Invoicing System, invoices and credit notes become structured XML files exchanged between the supplier's and buyer's systems through accredited service providers, with tax data reported to the FTA. The legal basis is **Ministerial Decision No. 243 of 2025** (scope and obligations) and **Ministerial Decision No. 244 of 2025** (implementation), announced by the Ministry of Finance (MoF) on 29 September 2025 and amended since. Version 2.0 of the MoF Electronic Invoicing Guidelines, dated 26 October 2026, is the best single reference.",
      },
      {
        type: "p",
        text: "According to the MoF guidelines, e-invoices **will not carry a QR code or barcode**. A tax invoice saved as a PDF, even one with a QR code, is not an e-invoice under this system.",
      },
      { type: "h2", text: "UAE e-invoicing timeline: key dates" },
      {
        type: "ul",
        items: [
          "**1 July 2026**: pilot programme with selected taxpayers who agreed in writing to take part; voluntary adoption also opened to any business.",
          "**31 October 2026**: last date for businesses with annual revenue of AED 50 million or more to appoint an ASP.",
          "**1 January 2027**: e-invoicing becomes mandatory for businesses with annual revenue of AED 50 million or more.",
          "**31 March 2027**: last date for businesses with revenue below AED 50 million, and for in-scope government entities, to appoint an ASP.",
          "**1 July 2027**: e-invoicing becomes mandatory for businesses with revenue below AED 50 million.",
          "**1 October 2027**: e-invoicing becomes mandatory for in-scope government entities.",
        ],
      },
      {
        type: "note",
        text: "The ASP deadline for the largest businesses was 31 July 2026 when first announced; version 2.0 of the MoF guidelines shows 31 October 2026. Dates have moved before, so check the MoF e-invoicing page before you plan.",
      },
      {
        type: "p",
        text: "Businesses that adopt e-invoicing voluntarily must meet all the technical requirements, but administrative penalties only apply from the date the business is required to implement e-invoicing under its mandatory phase.",
      },
      { type: "h2", text: "Who is in scope for e-invoicing in the UAE?" },
      {
        type: "p",
        text: "The scope is broad. Any person conducting business in the UAE is in scope for its business transactions, **regardless of VAT registration status**. A non-resident that has to issue UAE tax invoices under the VAT law should issue them as e-invoices. Supplies to individual consumers who are not acting in business (B2C) are outside the mandatory scope.",
      },
      { type: "p", text: "The current MoF guidelines list these exclusions:" },
      {
        type: "ul",
        items: [
          "Sovereign activities of government entities that are not in competition with the private sector.",
          "Certain international airline passenger services issued with an electronic ticket, plus a temporary 24-month exclusion for airline cargo under an air waybill.",
          "Financial services that are exempt from VAT, and certain zero-rated exports of those exempt services.",
        ],
      },
      {
        type: "p",
        text: "Transactions between members of the same **VAT group** are in scope, but the guidelines give a 24-month grace period for intra-group transactions starting on 1 January 2027. Your Peppol participant identifier is your **Tax Identification Number (TIN)**, which is the first 10 digits of your TRN. Each VAT group member uses its own TIN, and a business in scope that is not registered for any tax must register with the FTA to obtain one.",
      },
      { type: "h2", text: "How the Peppol 5-corner model works" },
      {
        type: "p",
        text: "The UAE uses a decentralised model built on the OpenPeppol standard. The MoF calls it the 5-corner model because five parties take part in every invoice:",
      },
      {
        type: "ol",
        items: [
          "**Corner 1, the supplier**, sends invoice data from its own system to its ASP.",
          "**Corner 2, the supplier's ASP**, validates the data, converts it into the UAE standard XML invoice, sends it to the buyer's ASP and reports tax data to the FTA.",
          "**Corner 3, the buyer's ASP**, validates the invoice, confirms receipt, delivers it to the buyer and also reports tax data to the FTA.",
          "**Corner 4, the buyer**, receives the invoice in its own system.",
          "**Corner 5, the FTA**, receives the tax data and sends electronic confirmations back through the ASPs.",
        ],
      },
      {
        type: "p",
        text: "**PINT AE** is the UAE version of the Peppol International billing specification. It defines which fields an invoice or credit note must contain for each scenario, and the MoF publishes a separate Mandatory Field Requirements document. Businesses cannot add their own optional fields to PINT AE.",
      },
      {
        type: "p",
        text: "Issued e-invoices cannot simply be cancelled. Corrections are made with **electronic credit notes**, which the rules require for cancellations, reductions in the agreed price, full or partial refunds and administrative or numerical errors.",
      },
      { type: "h2", text: "What is an Accredited Service Provider (ASP)?" },
      {
        type: "p",
        text: "An ASP is a service provider accredited by the MoF to connect businesses to the Peppol network and report tax data to the FTA. Each business in scope appoints **one ASP for both sending and receiving** e-invoices. The MoF publishes the official list of ASPs, and a guide to selecting one, on its e-invoicing page. Questions worth asking a provider:",
      },
      {
        type: "ul",
        items: [
          "Are you on the MoF's current list of accredited service providers?",
          "How do you connect to our accounting or ERP system?",
          "How are validation errors and rejected invoices reported back to us?",
          "How is pricing structured as our invoice volumes grow?",
        ],
      },
      { type: "h2", text: "What should businesses prepare now?" },
      {
        type: "ol",
        items: [
          "**Confirm your phase.** Check your revenue against the AED 50 million threshold with your tax adviser.",
          "**Appoint an ASP before your deadline** and plan the integration.",
          "**Clean your master data.** Correct legal names, addresses and TRNs for customers and suppliers, plus branch details.",
          "**Map your invoice data to PINT AE.** Compare what your system holds with the mandatory fields, including tax categories, units of measure and a payment due date.",
          "**Review your processes.** Replace cancellations with credit notes, and review intra-group billing and self-billing.",
          "**Test early** in the voluntary phase, before penalties apply.",
          "**Plan record retention.** Taxable persons must keep e-invoice data for 5 years after the relevant tax period (7 years for real estate records), longer during audits or disputes.",
        ],
      },
      { type: "h2", text: "What happens if you do not comply?" },
      {
        type: "p",
        text: "The MoF e-invoicing page lists **Cabinet Decision No. 173 of 2026**, which sets out violations and administrative penalties for the Electronic Invoicing System. Existing VAT penalties for failing to issue or keep compliant tax invoices can also apply. E-invoicing penalties do not apply to invoices issued voluntarily before your mandatory date. Check the decision itself for current amounts.",
      },
      { type: "h2", text: "Where your ERP fits in" },
      {
        type: "p",
        text: "The ASP handles transmission and reporting, but your ERP is where invoice data is created. If customer TRNs or tax codes are wrong there, invoices will be rejected later. Ask each vendor to show exactly how invoice data will reach the ASP you choose.",
      },
      {
        type: "p",
        text: "EalSuite issues UAE tax invoices with TRN, supports Arabic, English and bilingual invoices, and keeps sales, purchases and VAT in one ledger. If you are reviewing your systems ahead of your e-invoicing date, we are happy to walk through how your invoice data is set up today.",
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "E-invoicing covers B2B and B2G transactions for all businesses in the UAE, whether or not they are VAT registered.",
          "Revenue of AED 50 million or more: appoint an ASP by 31 October 2026, go live on 1 January 2027.",
          "Revenue below AED 50 million: appoint an ASP by 31 March 2027, go live on 1 July 2027.",
          "Invoices use the PINT AE format over Peppol, with tax data reported to the FTA through the 5-corner model.",
          "Start with clean master data, a chosen ASP and testing in the voluntary phase.",
        ],
      },
    ],
    sources: [
      {
        label: "Ministry of Finance: ministerial decisions on e-invoicing scope and timelines",
        url: "https://mof.gov.ae/en/news/ministry-of-finance-announces-the-issuance-of-two-ministerial-decisions-on-the-scope-of-obligations-and-the-timelines-for-implementing-the-electronic-invoicing-system-2/",
      },
      { label: "Ministry of Finance: UAE eInvoicing", url: "https://mof.gov.ae/en/about-us/initiatives/einvoicing/" },
      {
        label: "Ministry of Finance: UAE Electronic Invoicing Guidelines (V2.0, October 2026)",
        url: "https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf",
      },
      { label: "Federal Tax Authority: UAE e-invoicing", url: "https://tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx" },
    ],
  },
  {
    slug: "uae-vat-return-guide",
    title: "UAE VAT returns: a practical guide for finance teams",
    description: "How to file UAE VAT returns on EmaraTax: due dates, tax periods, records to keep, common mistakes, penalties and a period-end checklist for finance teams.",
    date: "2026-11-04",
    readMinutes: 5,
    tags: ["VAT", "UAE tax", "Finance teams"],
    summary:
      "How UAE VAT returns work, the records to keep, the mistakes that cause penalties and a period-end checklist that keeps each return accurate.",
    body: [
      {
        type: "p",
        text: "UAE VAT returns are filed online through the Federal Tax Authority's EmaraTax portal, and the return and any payment are due within **28 days of the end of each tax period**. Most businesses file quarterly, businesses with annual turnover of AED 150 million or more file monthly, and the FTA can assign a different period. Accurate returns come from clean records kept throughout the period, not from work done in the last week before the deadline.",
      },
      { type: "h2", text: "UAE VAT basics every finance team should know" },
      {
        type: "ul",
        items: [
          "**Rate:** the standard VAT rate is 5%, in place since VAT was introduced on 1 January 2018.",
          "**Mandatory registration:** required when taxable supplies and imports of a UAE business exceed AED 375,000 a year.",
          "**Voluntary registration:** available when supplies and imports exceed AED 187,500 a year.",
          "**Tax invoices:** must be issued and delivered within 14 calendar days of the date of each taxable supply.",
          "**Filing:** returns are submitted electronically on EmaraTax.",
        ],
      },
      { type: "h2", text: "When is a UAE VAT return due?" },
      {
        type: "p",
        text: "The return and payment are generally due within 28 days of the end of the tax period. Your tax period is the one assigned to you in EmaraTax, so check your registration record rather than assuming a calendar quarter.",
      },
      {
        type: "p",
        text: "Build your internal calendar back from the due date. A practical target is to close the books for the period within 10 working days, review VAT in the following week and leave time for approval and payment before day 28.",
      },
      { type: "h2", text: "What goes into a UAE VAT return?" },
      {
        type: "p",
        text: "The return summarises the value of your supplies and purchases for the period and the VAT due on them. In practice, finance teams prepare figures for:",
      },
      {
        type: "ul",
        items: [
          "Standard-rated supplies, reported **by emirate**.",
          "Zero-rated and exempt supplies.",
          "Supplies and imports where you account for VAT under the reverse charge.",
          "Standard-rated expenses on which you are recovering input tax.",
          "Adjustments, such as credit notes issued and received.",
        ],
      },
      {
        type: "p",
        text: "If output tax is higher than input tax, you pay the difference to the FTA. If input tax is higher, the excess can be set off against later payments due to the FTA. Box layouts on EmaraTax have changed over time, so follow the current FTA user guide when completing the form.",
      },
      { type: "h2", text: "Records to keep for UAE VAT" },
      {
        type: "p",
        text: "Good records are the foundation of an accurate return and your evidence in an audit. Keep, in a form you can produce on request:",
      },
      {
        type: "ul",
        items: [
          "Tax invoices and tax credit notes you issue and receive.",
          "Import and export documents, including customs declarations.",
          "Your general ledger, sales and purchase ledgers and VAT account.",
          "Records of zero-rated and exempt supplies and the evidence that supports them.",
          "Working papers for each return, including reconciliations and adjustments.",
        ],
      },
      {
        type: "p",
        text: "Taxable persons must generally keep records for **5 years after the end of the tax period** they relate to, 7 years for real estate records, and longer where there is an audit or dispute. Under the current penalty table, failing to keep required records can lead to a penalty of AED 10,000, rising to AED 20,000 for a repeat violation within 24 months.",
      },
      {
        type: "p",
        text: "A full tax invoice must show, among other details, the words \"tax invoice\", a sequential or unique number, the issue date, the supplier's name, address and TRN, the recipient's details and TRN where registered, and the VAT amount in UAE dirhams. A simplified tax invoice can be used when the recipient is not VAT registered, or when it is registered and the VAT-inclusive amount is AED 10,000 or less.",
      },
      { type: "h2", text: "Common VAT return mistakes and how to avoid them" },
      {
        type: "ul",
        items: [
          "**Using the wrong date.** VAT follows the date of supply rules, which may not match the date the invoice was entered.",
          "**Claiming input tax without a valid tax invoice.** A bill missing the supplier's TRN or the VAT amount is weak evidence for recovery.",
          "**Missing the reverse charge** on services bought from overseas suppliers.",
          "**Reporting sales in the wrong emirate**, often because branch or delivery locations are not set up correctly.",
          "**Foreign currency errors.** Where an invoice is in another currency, the VAT must be shown in AED with the exchange rate applied and its source.",
          "**Forgetting credit notes** or recording them in a different period from the related adjustment.",
          "**Recovering VAT on expenses where recovery is restricted.** Check the VAT Executive Regulation for the categories that apply.",
          "**Duplicate supplier bills** entered twice, which overstates input tax.",
        ],
      },
      { type: "h2", text: "Late filing and late payment penalties" },
      {
        type: "p",
        text: "The administrative penalties for tax violations were revised by Cabinet Decision No. 129 of 2025, effective from 14 April 2026. Under the current table published by the Ministry of Finance:",
      },
      {
        type: "ul",
        items: [
          "Late filing of a tax return: **AED 1,000** the first time and **AED 2,000** for a repeat within 24 months.",
          "Late payment of payable tax: a monthly penalty calculated at **14% per annum** on the unpaid amount, from the day after the due date.",
        ],
      },
      {
        type: "p",
        text: "If you find an error in a return you have already submitted, you may need to correct it through a voluntary disclosure. The rules depend on the size and type of error, so check current FTA guidance or speak to your tax adviser.",
      },
      { type: "h2", text: "A period-end checklist for UAE VAT" },
      {
        type: "ol",
        items: [
          "Confirm all sales invoices and credit notes for the period are posted.",
          "Confirm supplier bills are posted, with a valid tax invoice for every input tax claim.",
          "Reconcile the VAT control accounts in the general ledger to the draft return.",
          "Review reverse charge entries for imported services and goods.",
          "Check the emirate split of standard-rated sales.",
          "Review large or unusual transactions and any zero-rated or exempt supplies.",
          "Have a second person review the return before it is submitted.",
          "File and pay on EmaraTax before the due date, and save the submission with your working papers.",
        ],
      },
      { type: "h2", text: "How an ERP keeps VAT returns accurate" },
      {
        type: "p",
        text: "Most VAT errors start as data errors: a customer without a TRN, a sale coded to the wrong tax rate, a bill entered twice. An ERP reduces them by applying tax codes when the invoice or bill is created, flagging missing TRNs, and building the return directly from posted transactions so the figures always tie back to the ledger. It also keeps sales, purchases, inventory and banking in one place, which makes period-end reconciliation faster.",
      },
      {
        type: "p",
        text: "EalSuite's Accounting module includes taxation features for UAE VAT alongside the general ledger, accounts payable and receivable and invoicing. It issues tax invoices with TRN, supports multi-currency transactions and prepares UAE VAT returns from the same records your team already uses.",
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "File the return and pay on EmaraTax within 28 days of the end of your assigned tax period.",
          "Quarterly filing is the norm below AED 150 million turnover; check your own period in EmaraTax.",
          "Keep VAT records for at least 5 years after the tax period.",
          "Late filing costs AED 1,000 the first time; late payment accrues at 14% per annum.",
          "Reconcile the VAT accounts to the return every period and fix data errors at source.",
        ],
      },
    ],
    sources: [
      {
        label: "u.ae: Filing a tax return for VAT",
        url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/filing-a-tax-return-for-vat",
      },
      {
        label: "u.ae: Value added tax (registration)",
        url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat",
      },
      {
        label: "Federal Tax Authority: Tax invoices (VAT guide)",
        url: "https://tax.gov.ae/Datafolder/Files/Pdf/2023/Knowledge%20Center%20Page/VAT11%20-%20Tax%20invoices%20En.pdf",
      },
      {
        label: "Ministry of Finance: Cabinet Decision No. 40 of 2017 and its amendments (administrative penalties)",
        url: "https://mof.gov.ae/wp-content/uploads/2025/11/Cabinet-Decision-No.-40-of-2017-and-its-amendments-v14.11.25.pdf",
      },
      {
        label: "Ministry of Finance: UAE Electronic Invoicing Guidelines (record retention)",
        url: "https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf",
      },
    ],
  },
  {
    slug: "tally-to-cloud-erp-migration-checklist",
    title: "Moving from Tally to a cloud ERP: a checklist",
    description: "A step-by-step checklist for moving from Tally or spreadsheets to a cloud ERP in the UAE: data to migrate, opening balances, cut-over, training and pitfalls.",
    date: "2026-10-20",
    readMinutes: 5,
    tags: ["Migration", "Tally", "Cloud ERP"],
    summary:
      "A step-by-step checklist for moving from Tally or spreadsheets to a cloud ERP: what data to migrate, opening balances, cut-over, training and common pitfalls.",
    body: [
      {
        type: "p",
        text: "Moving from Tally or spreadsheets to a cloud ERP works best as a planned project with a fixed cut-over date, ideally the start of a financial year or a VAT period. Migrate master data, open items and opening balances rather than every historical transaction, reconcile before and after the move, and train people on their daily tasks before go-live. Most problems come from unclean data and an unclear cut-over, not from the software itself.",
      },
      { type: "h2", text: "When is it time to move off Tally or spreadsheets?" },
      {
        type: "p",
        text: "Tally and spreadsheets serve many businesses well for years. The signs that you have outgrown them are usually operational rather than technical:",
      },
      {
        type: "ul",
        items: [
          "Sales, stock and accounts live in different files, and month-end means reconciling them by hand.",
          "Only one or two people can work in the books, often from one office machine.",
          "Stock figures in the warehouse do not match the accounts.",
          "Managers wait days for reports that should be available on demand.",
          "VAT returns take longer each quarter because the data has to be collected first.",
        ],
      },
      { type: "h2", text: "Step 1: Choose your cut-over date" },
      {
        type: "p",
        text: "The cut-over date is the day the new system becomes your book of record. The cleanest choice is the first day of a financial year, because opening balances are simply the closing balances of the audited year. If that is too far away, use the first day of a **VAT tax period** so that no single VAT return is split across two systems. Avoid cutting over in the middle of a month.",
      },
      { type: "h2", text: "Step 2: Decide what data to migrate" },
      {
        type: "p",
        text: "Migrating every historical voucher is slow and rarely useful. A practical scope looks like this:",
      },
      {
        type: "ul",
        items: [
          "**Chart of accounts**, reviewed and simplified before import.",
          "**Customers and suppliers**, with legal names, addresses, TRNs, credit terms and contact details.",
          "**Items and services**, with units of measure, tax codes, prices, reorder levels and barcodes.",
          "**Warehouses and locations**, plus batch or serial numbers where you track them.",
          "**Open documents**: unpaid sales invoices, unpaid supplier bills, open sales and purchase orders and post-dated cheques.",
          "**Fixed assets**, with cost, accumulated depreciation and remaining life.",
          "**Employees**, if you are also moving HR, including visa and work permit dates.",
        ],
      },
      {
        type: "p",
        text: "Keep your old Tally company or spreadsheets accessible in read-only form. UAE rules generally require taxable persons to keep records for 5 years after the end of the tax period they relate to, so historical data must remain retrievable even after you stop using the old system.",
      },
      { type: "h2", text: "Step 3: Clean the data before you import it" },
      {
        type: "ul",
        items: [
          "Merge duplicate customers, suppliers and items.",
          "Check every customer and supplier TRN, as these appear on tax invoices.",
          "Close or write off old balances that will never be collected or paid, with approval.",
          "Agree naming rules for items and accounts so the new system stays tidy.",
          "Remove inactive records rather than carrying them forward.",
        ],
      },
      { type: "h2", text: "Step 4: Load and reconcile opening balances" },
      {
        type: "p",
        text: "Opening balances are where migrations most often go wrong. Work through them in this order:",
      },
      {
        type: "ol",
        items: [
          "Take a **trial balance** from the old system as at the day before cut-over.",
          "Load **receivables and payables as individual open invoices and bills**, not as one total, so you can allocate future payments correctly.",
          "Load **stock quantities and values** by item and warehouse.",
          "Load **bank balances** and agree them to the bank statements on the cut-over date.",
          "Load **VAT balances**, so the first return in the new system starts from the right position.",
          "Load the remaining general ledger balances and check that the trial balance in the new system matches the old one.",
        ],
      },
      {
        type: "note",
        text: "The customer ledger total must equal the receivables control account, the supplier ledger must equal payables, and stock valuation must equal the inventory account. Do not go live until all three agree.",
      },
      { type: "h2", text: "Step 5: Run a dry run before go-live" },
      {
        type: "p",
        text: "Before the real cut-over, import a copy of your data into a test company and process a typical week: quotations, sales invoices, purchases, stock transfers, receipts and payments. Compare the reports with what you expect. A dry run exposes missing tax codes, wrong units and incomplete item data while there is still time to fix them. Some businesses also run both systems side by side for one short period, but keep this brief, as double entry is tiring and error-prone.",
      },
      { type: "h2", text: "Step 6: Train people by role" },
      {
        type: "p",
        text: "Train people on the tasks they do every day, using your own data, rather than giving everyone a general product tour.",
      },
      {
        type: "ul",
        items: [
          "**Sales and counter staff**: quotations, invoices, returns and customer receipts.",
          "**Purchasing and stores**: orders, goods receipts, transfers and stock counts.",
          "**Accounts**: bills, payments, bank reconciliation, VAT and period-end close.",
          "**Managers**: approvals, dashboards and the reports they actually use.",
        ],
      },
      {
        type: "p",
        text: "Name one internal champion who knows the new system well and is the first point of contact for questions in the first month.",
      },
      { type: "h2", text: "Step 7: Go live and close the first month carefully" },
      {
        type: "p",
        text: "On cut-over day, stop posting in the old system and lock it. For the first month, review key reports weekly: receivables, payables, stock and bank. Close the first month with extra care and compare it with a typical month from the old system. The first VAT return from the new system deserves a second review before submission.",
      },
      { type: "h2", text: "Common migration pitfalls" },
      {
        type: "ul",
        items: [
          "Importing dirty data and planning to fix it later.",
          "Loading receivables and payables as single balances instead of open items.",
          "Cutting over in the middle of a VAT period.",
          "Leaving stock counts until after go-live.",
          "Training too early, so staff forget before they use the system.",
          "Deleting or losing access to the old data before the retention period ends.",
        ],
      },
      { type: "h2", text: "Moving from Tally to EalSuite" },
      {
        type: "p",
        text: "EalSuite includes migration tools in Settings for importing existing data, and it keeps Tally-style keyboard shortcuts so experienced accounts staff can keep working the way they are used to. Sales, purchase, inventory and accounting with UAE VAT run in one cloud system, so the reconciliations described above happen in one place.",
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "Cut over at the start of a financial year or a VAT period.",
          "Migrate masters, open items and opening balances; keep old data read-only.",
          "Clean data, especially TRNs and duplicates, before you import it.",
          "Do not go live until ledgers, control accounts and stock agree.",
          "Train by role close to go-live and review the first month closely.",
        ],
      },
    ],
    sources: [
      {
        label: "u.ae: Filing a tax return for VAT",
        url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/filing-a-tax-return-for-vat",
      },
      {
        label: "Federal Tax Authority: Tax invoices (VAT guide)",
        url: "https://tax.gov.ae/Datafolder/Files/Pdf/2023/Knowledge%20Center%20Page/VAT11%20-%20Tax%20invoices%20En.pdf",
      },
      {
        label: "Ministry of Finance: UAE Electronic Invoicing Guidelines (record retention)",
        url: "https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf",
      },
    ],
  },
  {
    slug: "how-to-choose-erp-uae",
    title: "How to choose an ERP for a growing UAE business",
    description: "How to choose an ERP for a growing UAE business: requirements by size and industry, VAT and e-invoicing needs, questions to ask vendors and total cost.",
    date: "2026-10-06",
    readMinutes: 4,
    tags: ["ERP selection", "UAE business", "Cloud ERP"],
    summary:
      "A practical guide to choosing an ERP in the UAE: requirements by size and industry, questions to ask vendors, total cost and how to plan implementation.",
    body: [
      {
        type: "p",
        text: "The right ERP for a growing UAE business is one that fits how you sell, buy, stock and bill today, handles UAE VAT and the coming e-invoicing rules, and can grow with you without being replaced. Start from written requirements, test shortlisted vendors with your own scenarios, and compare the total cost over several years rather than the licence price alone.",
      },
      { type: "h2", text: "What should an ERP do for a UAE business?" },
      {
        type: "p",
        text: "Every business is different, but some requirements apply to almost every company operating in the UAE:",
      },
      {
        type: "ul",
        items: [
          "**UAE VAT:** tax invoices with the required details, including TRNs, and VAT returns built from posted transactions. The standard VAT rate is 5%.",
          "**E-invoicing readiness:** mandatory B2B and B2G e-invoicing is being phased in from January 2027, using the Peppol PINT AE format through an Accredited Service Provider. Your ERP must be able to supply that data.",
          "**Corporate Tax records:** Corporate Tax applies from the first financial year starting on or after 1 June 2023, at 0% on taxable income up to AED 375,000 and 9% above it. Clean, auditable books matter more than ever.",
          "**Arabic and English documents**, as customers, authorities or your emirate may require Arabic.",
          "**Multi-currency** for imports, exports and foreign currency bank accounts, with reporting in AED.",
          "**Cloud access** for teams across branches, warehouses and sites.",
        ],
      },
      { type: "h2", text: "ERP requirements by business size" },
      { type: "h3", text: "Startups" },
      {
        type: "p",
        text: "Focus on invoicing, VAT, expenses and simple reporting. Choose a system you can set up quickly and grow into, so you do not have to migrate again in two years.",
      },
      { type: "h3", text: "Small and medium enterprises" },
      {
        type: "p",
        text: "SMEs replacing Tally or spreadsheets usually need integrated sales, purchase, inventory and accounting, role-based access for a growing team, and data import tools that make the move manageable.",
      },
      { type: "h3", text: "Medium businesses" },
      {
        type: "p",
        text: "Look for multiple branches and warehouses, approval workflows, budgets, HR and payroll, and reporting that managers can use without asking the accounts team.",
      },
      { type: "h3", text: "Large businesses and groups" },
      {
        type: "p",
        text: "Multi-company control, consolidation, detailed audit trails, integrations with other systems and clear service levels from the vendor become essential.",
      },
      { type: "h2", text: "ERP requirements by industry" },
      {
        type: "ul",
        items: [
          "**Trading and wholesale:** stock across warehouses, batch and serial tracking, price lists, credit control and delivery.",
          "**Manufacturing:** bills of materials, production orders, raw material planning and costing.",
          "**Professional services:** projects, timesheets, billable hours and resource planning.",
          "**Construction:** project costing, budgets, progress billing and retention.",
          "**Retail:** counter sales, barcodes, stock replenishment and fast VAT invoicing.",
          "**Real estate:** units, leases, rent schedules and collections.",
          "**SaaS and subscriptions:** recurring billing and renewals.",
        ],
      },
      { type: "h2", text: "Questions to ask ERP vendors" },
      {
        type: "ol",
        items: [
          "Can you demonstrate our own scenarios, using our documents, rather than a standard demo?",
          "How does the system produce UAE tax invoices and the VAT return, and can we trace each figure back to transactions?",
          "How will invoice data reach our chosen e-invoicing Accredited Service Provider?",
          "Which documents can be produced in Arabic, English or both?",
          "What does migration from our current system involve, and who does the work?",
          "How are user roles, approvals and audit trails handled?",
          "Where is our data hosted, how is it backed up, and can we export all of it if we leave?",
          "What support do you offer, in which time zone and languages, and at what cost?",
          "How often is the product updated, and how are changes communicated?",
          "Can we speak to a customer in a similar industry and size?",
        ],
      },
      { type: "h2", text: "Understanding the total cost of an ERP" },
      {
        type: "p",
        text: "The subscription or licence fee is only part of the cost. Compare vendors on a three to five year view that includes:",
      },
      {
        type: "ul",
        items: [
          "Subscription or licence fees, and how they change as you add users, companies or modules.",
          "Implementation and configuration services.",
          "Data migration and cleansing.",
          "Training, both at launch and for new staff later.",
          "Integrations, including your e-invoicing service provider, payment gateways and other systems.",
          "Support and maintenance.",
          "Internal staff time spent on the project, which is often the largest hidden cost.",
        ],
      },
      { type: "h2", text: "How to plan an ERP implementation" },
      {
        type: "ol",
        items: [
          "**Define scope and owners.** Appoint one internal project lead with authority to make decisions.",
          "**Document processes** as they are today and agree how they should work in the new system.",
          "**Configure and migrate.** Set up masters, tax codes and approvals, then import clean data.",
          "**Test with real scenarios**, including a full VAT period close.",
          "**Train by role** shortly before go-live.",
          "**Go live at a clean cut-over date**, such as the start of a financial year or VAT period.",
          "**Review after 30 and 90 days** and adjust settings, reports and workflows.",
        ],
      },
      {
        type: "p",
        text: "Phasing helps. Many businesses start with accounting, sales, purchase and inventory, then add projects, HR or integrations once the core is stable.",
      },
      { type: "h2", text: "Warning signs during selection" },
      {
        type: "ul",
        items: [
          "The vendor cannot show a VAT return being produced from transactions.",
          "Every requirement needs custom development.",
          "Pricing is unclear, or key features are only available at much higher tiers.",
          "There is no clear way to export your data.",
          "Claims about compliance or accreditation that cannot be checked against official lists.",
        ],
      },
      {
        type: "p",
        text: "On the last point, the Ministry of Finance publishes the official list of accredited e-invoicing service providers on its website, so you can check any accreditation claim yourself.",
      },
      { type: "h2", text: "Where EalSuite fits" },
      {
        type: "p",
        text: "EalSuite is a cloud ERP for UAE businesses covering sales, purchase, inventory, accounting with UAE VAT, projects and HR, including visa and work permit tracking. It produces Arabic, English and bilingual bills and supports multi-currency. If it is on your shortlist, book a demo and bring your own scenarios.",
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "Write down your requirements by process, size and industry before you see demos.",
          "Make UAE VAT, e-invoicing readiness and Arabic documents non-negotiable.",
          "Ask vendors to demonstrate your scenarios, not theirs.",
          "Compare total cost over three to five years, including your own team's time.",
          "Plan a phased implementation with a clean cut-over date.",
        ],
      },
    ],
    sources: [
      {
        label: "u.ae: Value added tax (VAT)",
        url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat",
      },
      {
        label: "u.ae: Corporate tax",
        url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/corporate-tax",
      },
      { label: "Ministry of Finance: UAE eInvoicing", url: "https://mof.gov.ae/en/about-us/initiatives/einvoicing/" },
      { label: "Federal Tax Authority: UAE e-invoicing", url: "https://tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx" },
    ],
  },
];
