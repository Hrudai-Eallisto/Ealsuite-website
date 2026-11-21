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
      { label: "Ministry of Finance: UAE eInvoicing", url: "https://mof.gov.ae/einvoicing/" },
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
      { label: "Ministry of Finance: UAE eInvoicing", url: "https://mof.gov.ae/einvoicing/" },
      { label: "Federal Tax Authority: UAE e-invoicing", url: "https://tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx" },
    ],
  },
];
