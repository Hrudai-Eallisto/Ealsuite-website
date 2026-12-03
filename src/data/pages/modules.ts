// Module pages (/features/<id>/): one page per documented EalSuite module.
// Every statement is backed by docs.ealsuite.com (module pages) or the release notes; keep it that way.
// HR & payroll has no page: the documentation does not cover it (it stays a section on /features/).
import type { CropId, Faq, Item } from "./types";

export type ModulePage = {
  id: string; // URL segment and the anchor on /features/
  name: string; // short name, as in the menu
  seo: { title: string; description: string };
  hero: { title: string; lead: string };
  crop?: CropId; // hero screenshot
  capabilities: Item[];
  flow?: string[];
  rows: (Item & { crop: CropId })[];
  faqs: Faq[];
  docs: string; // docs.ealsuite.com path
  related: string[]; // other module ids
};

export const moduleUi = {
  features: "Features",
  capabilitiesTitle: (name: string) => `What you can do in ${name}`,
  flowTitle: "How the work flows",
  flowLead: "Each document is created from the one before it, so nothing is typed twice.",
  screensTitle: "In the product",
  relatedTitle: "Works with",
  docsLink: (name: string) => `${name} documentation`,
  more: (name: string) => `More about ${name}`,
};

export const modulePages: ModulePage[] = [
  {
    id: "sales",
    name: "Sales & CRM",
    seo: {
      title: "Sales and CRM Software for UAE Businesses | EalSuite",
      description: "Leads, quotes, pro formas, sales orders, deliveries, VAT invoices and payments in one cloud ERP, with stock and accounts updated as you sell.",
    },
    hero: {
      title: "Sales and CRM software for UAE businesses",
      lead: "Follow every deal from lead to quote, order, delivery, invoice and payment, with stock and accounts updated along the way.",
    },
    crop: "quoteConvert",
    capabilities: [
      { title: "Leads and appointments", text: "Track leads by source, industry and stage, book appointments and email them from EalSuite." },
      { title: "Quotes with revisions", text: "Add proposal text, an expiry date and payment terms; revising a quote keeps the original as the master." },
      { title: "Pro formas for advances", text: "Collect an advance with a pro forma invoice before any stock moves." },
      { title: "Orders that reserve stock", text: "A sales order reserves stock for the customer, shown as committed stock." },
      { title: "Deliver in stages", text: "Each delivery note reduces stock, and the order shows what is still to deliver." },
      { title: "VAT tax invoices", text: "VAT on every line, tax-inclusive or exclusive prices, line or bill discounts, English or Arabic templates." },
      { title: "Counter sales", text: "A five-step retail invoice from the customer's phone number to payment, with thermal print templates." },
      { title: "Credit notes and refunds", text: "Apply a credit to open invoices, redeem it on a later one or refund it." },
      { title: "One payment, many invoices", text: "Receive a payment against several invoices, with bank charges and cheque details." },
      { title: "Credit control", text: "Credit limits by amount or number of bills, and an option to block new invoices while one is overdue." },
    ],
    flow: ["Lead", "Quote", "Pro forma", "Sales order", "Delivery note", "Invoice", "Payment"],
    rows: [
      { title: "Convert instead of retyping", text: "An accepted quote converts to a pro forma, sales order, delivery note or invoice, and every document shows where it came from.", crop: "quoteConvert" },
      { title: "Invoices ready for UAE VAT", text: "Your TRN, place of supply and 5% VAT on each line, with the total in dirhams.", crop: "taxInvoice" },
      { title: "The pipeline at a glance", text: "Open, won and lost leads, filtered by salesperson and date range.", crop: "leadKpis" },
    ],
    faqs: [
      { q: "Can we deliver one order in parts?", a: "Yes. Create several delivery notes against one sales order. Each reduces stock, and the order shows as partially converted until everything is delivered." },
      { q: "Can invoices need approval before they go out?", a: "Yes. An approval rule sets an amount threshold and the approvers, and sharing can be blocked until the invoice is approved." },
      { q: "What happens when a lead becomes a customer?", a: "Convert the lead and its quotes move to the new customer's sales records; the lead is marked as won." },
    ],
    docs: "sales/overview",
    related: ["inventory", "accounting", "tax"],
  },
  {
    id: "purchase",
    name: "Purchase",
    seo: {
      title: "Purchase Management Software for UAE Businesses | EalSuite",
      description: "Purchase orders suppliers can accept online, goods received notes, receipts, bills with landing cost and reverse charge, debit notes and supplier payments.",
    },
    hero: {
      title: "Purchase management software for UAE businesses",
      lead: "Raise purchase orders, receive goods, record supplier bills and pay several at once, with stock and VAT updated as you go.",
    },
    crop: "purchaseOrder",
    capabilities: [
      { title: "Supplier records", text: "TRN, source of supply by emirate, currency, price list and payment terms for each supplier." },
      { title: "Purchase orders", text: "VAT per line and project links; share an expiring link and the supplier can accept or decline online." },
      { title: "Goods received notes", text: "Record received, rejected (with a reason) and excess quantities against a purchase order." },
      { title: "Receipts in several deliveries", text: "Record each delivery as a purchase receipt and combine receipts into one bill; stock goes up when they are saved." },
      { title: "Purchase bills", text: "Supplier invoice number, cost centre and project; the status moves from unpaid to paid by itself." },
      { title: "Landing cost", text: "Spread freight or duty from another bill or an expense over the items, by quantity or by value." },
      { title: "Reverse charge", text: "Apply reverse charge on a purchase receipt; the tax is accounted separately and summarised." },
      { title: "Debit notes", text: "Record returns and apply the credit to one or more bills." },
      { title: "Supplier payments", text: "Pay several bills at once, with bank charges; cheques go straight to the cheque register." },
      { title: "Approvals", text: "Approval rules for purchase bills, purchase receipts and debit notes." },
    ],
    flow: ["Purchase order", "Supplier accepts", "Goods received", "Purchase bill", "Payment"],
    rows: [
      { title: "Orders suppliers can act on", text: "Share a purchase order by link; the supplier accepts or declines it, and you see when it was opened.", crop: "purchaseOrder" },
      { title: "Know what you owe", text: "Payables by age, from current to more than 90 days overdue.", crop: "payables" },
      { title: "Where the money goes", text: "Your largest suppliers by spend over the last 30 days.", crop: "topSuppliers" },
    ],
    faqs: [
      { q: "Can we receive one order in several deliveries?", a: "Yes. Record each delivery as a purchase receipt, then combine the receipts into a single purchase bill." },
      { q: "How is VAT on imports handled?", a: "Apply reverse charge on the purchase receipt. The tax is kept separate, shown in a reverse-charge summary and included in the VAT 201 report." },
      { q: "Can freight be added to the cost of the goods?", a: "Yes. Landing cost spreads an amount from another bill or an expense over the items, by quantity or value." },
    ],
    docs: "purchase/overview",
    related: ["inventory", "accounting", "tax"],
  },
  {
    id: "inventory",
    name: "Inventory",
    seo: {
      title: "Inventory Management Software for UAE Businesses | EalSuite",
      description: "Stock by warehouse, batch, expiry date and serial number, with transfers, adjustments, reorder alerts, price lists and stock valuation reports.",
    },
    hero: {
      title: "Inventory management software for UAE businesses",
      lead: "Stock by warehouse, batch, expiry date and serial number, updated by every purchase, sale and transfer.",
    },
    crop: "warehouseStock",
    capabilities: [
      { title: "Products and services", text: "Track stock on products, not on services, with several units per item and conversion factors." },
      { title: "Warehouses and transfers", text: "Move stock from one warehouse to one or several others; it moves the moment the transfer is saved." },
      { title: "Batches, expiry and serials", text: "Choose FIFO, manual batch, expiry date or serial number tracking for each item." },
      { title: "Reorder alerts", text: "Set a stock alert level per item; the stock alert report lists what is below it and the shortfall." },
      { title: "Committed stock", text: "Sales orders reserve stock, so you can see what is free to sell." },
      { title: "Adjustments", text: "Correct stock up or down with a reason, cost centre and note, for damage, expiry or count differences." },
      { title: "Stock for internal use", text: "Issue stock for internal or project use with Inventory Out." },
      { title: "Price lists", text: "Sales and purchase catalogues per customer or supplier, with a minimum sales price per item." },
      { title: "Packages", text: "Bundle items and sell them at one price." },
      { title: "Stock reports", text: "Stock summary, valuation at average cost, ageing, expiry and stock by warehouse." },
    ],
    flow: ["Purchase receipt", "Warehouse", "Sales order (reserved)", "Delivery note", "Stock reports"],
    rows: [
      { title: "Every item, every warehouse", text: "Quantity and average cost for each item in each warehouse.", crop: "warehouseStock" },
      { title: "Reorder before you run out", text: "Items below their stock alert level, with the gap to fill.", crop: "stockAlert" },
      { title: "Value by location", text: "How much stock is held in each warehouse.", crop: "inventoryWarehouse" },
    ],
    faqs: [
      { q: "Can we track expiry dates?", a: "Yes. Items can be tracked by expiry date, and one stock line can be split across several expiry dates." },
      { q: "Can we stop sales below a set price?", a: "Yes. Set a minimum sales price per item; a price list can be allowed to override it." },
      { q: "Can stock go negative?", a: "That is your choice: a setting allows or blocks negative stock." },
    ],
    docs: "inventory/overview",
    related: ["purchase", "sales", "manufacturing"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    seo: {
      title: "Manufacturing Software with BOM for UAE Businesses | EalSuite",
      description: "Bills of materials, manufacturing orders, scrap and shared expenses, with total cost and cost per unit worked out for every order.",
    },
    hero: {
      title: "Manufacturing software for UAE businesses",
      lead: "Bills of materials, manufacturing orders, scrap and shared expenses, with the cost of every order worked out for you.",
    },
    capabilities: [
      { title: "Bills of materials", text: "Raw materials, quantities, expenses and a cost ratio for each finished product." },
      { title: "Manual or automatic BOMs", text: "Manual for flexible quantities and several outputs; automatic for fixed ratios that scale with the quantity." },
      { title: "Manufacturing orders", text: "Start from a bill of materials, with start, due and completion dates, cost centre and tags." },
      { title: "Cost per unit", text: "Total cost and cost per unit are calculated for every order." },
      { title: "Scrap", text: "Record scrap quantity and value against an order." },
      { title: "Shared expenses", text: "Spread one bill, such as electricity, across many orders at once." },
      { title: "Clear statuses", text: "Each order is In-Process, Completed or Cancelled." },
      { title: "Manufacturing reports", text: "Raw material consumption, finished goods and manufacturing expense, by BOM, tag or status." },
    ],
    flow: ["Item", "Bill of materials", "Manufacturing order", "Completed", "Reports"],
    rows: [
      { title: "Raw materials under watch", text: "Items below their reorder level, so production isn't held up.", crop: "stockAlert" },
    ],
    faqs: [
      { q: "What is the difference between a manual and an automatic BOM?", a: "A manual BOM allows flexible quantities and several outputs, with costs split by ratio. An automatic BOM keeps fixed ratios for a single output, and raw materials scale with the quantity." },
      { q: "Can one expense be split across orders?", a: "Yes. Expense Bulk Update spreads a single expense, such as an electricity bill, across several manufacturing orders." },
    ],
    docs: "manufacturing",
    related: ["inventory", "purchase", "accounting"],
  },
  {
    id: "accounting",
    name: "Accounting",
    seo: {
      title: "Cloud Accounting Software for UAE Businesses | EalSuite",
      description: "Chart of accounts, journals, banking, post-dated cheques, bank reconciliation, period locking and financial reports, posted from every transaction.",
    },
    hero: {
      title: "Cloud accounting software for UAE businesses",
      lead: "Ledgers, banking, post-dated cheques and reconciliation, posted from every sale, purchase and payment.",
    },
    crop: "pdcCheques",
    capabilities: [
      { title: "Chart of accounts", text: "Twelve account types with sub-accounts; accounts already used in a transaction can't be deleted." },
      { title: "Everyday entries", text: "Expenses, deposits, transfers and journals, with cost centres, and split across projects." },
      { title: "Uncleared transactions", text: "Keep a transaction uncleared and clear it on the bank date; it posts on that date." },
      { title: "Post-dated cheques", text: "Outstanding, incoming and outgoing cheques; clear, bounce or re-present them, with reminders before they fall due." },
      { title: "Cheque books", text: "Track every leaf as unused, used or cancelled; leaves fill in as you pay." },
      { title: "Bank reconciliation", text: "Tick matching transactions against the statement balance until the difference is zero." },
      { title: "Multi-currency", text: "Currencies per customer and supplier, journals in any enabled currency, totals in your base currency." },
      { title: "Period locking", text: "Lock sales, purchase, accounts and inventory up to a date once a period is closed." },
      { title: "Financial reports", text: "Day book, trial balance, profit and loss, balance sheet and ledgers." },
    ],
    flow: ["Transactions", "Cheques", "Bank reconciliation", "Financial reports", "Lock the period"],
    rows: [
      { title: "Cheques under control", text: "Every post-dated cheque with its due date, bank account and payer.", crop: "pdcCheques" },
      { title: "Reconciled, account by account", text: "How much of each bank account is reconciled, and what is left.", crop: "reconciliation" },
      { title: "A balance sheet on demand", text: "Assets, PDCs received, closing stock and liabilities as on any date.", crop: "balanceSheet" },
    ],
    faqs: [
      { q: "Can we track post-dated cheques?", a: "Yes. Cheques appear in outstanding, incoming and outgoing lists, can be cleared, bounced or re-presented, and you can set reminder days before they fall due." },
      { q: "Can we stop changes to a closed month?", a: "Yes. Transaction locking blocks changes to sales, purchase, accounts and inventory up to the date you set." },
    ],
    docs: "accounting/overview",
    related: ["tax", "sales", "purchase"],
  },
  {
    id: "tax",
    name: "UAE VAT",
    seo: {
      title: "UAE VAT Software with VAT 201 Report | EalSuite",
      description: "TRN on every document, place of supply, reverse charge, tax summaries and a VAT Return 201 report laid out like the FTA form, ready to export.",
    },
    hero: {
      title: "VAT software for UAE businesses",
      lead: "Your TRN on every document, place of supply, reverse charge and a VAT Return 201 report laid out like the FTA form.",
    },
    crop: "vat201",
    capabilities: [
      { title: "TRN set once", text: "Enter your TRN once and it fills in on documents; customers and suppliers carry theirs too." },
      { title: "VAT rates", text: "5% and 0% are ready to use; add more rates and choose a default." },
      { title: "Place of supply", text: "Place of supply on customers and source of supply by emirate on suppliers." },
      { title: "Inclusive or exclusive", text: "Enter prices with or without VAT on each document." },
      { title: "Reverse charge", text: "Apply reverse charge on purchases; it is kept separate and summarised." },
      { title: "Tax summary and payable", text: "VAT by rate, and the amount payable after input tax." },
      { title: "VAT Return 201", text: "Standard-rated supplies by emirate, zero-rated, exempt, reverse charge and imports, with an export." },
      { title: "Arabic invoices", text: "English, Arabic or bilingual invoice templates." },
      { title: "GCC", text: "A default place of supply for GCC countries and a Bahrain VAT return report." },
      { title: "E-invoicing on request", text: "UAE e-invoicing is available on request, and our team sets it up for you." },
    ],
    flow: ["Tax invoices", "Purchase bills", "Tax summary", "Tax payable", "VAT Return 201"],
    rows: [
      { title: "VAT 201, by emirate", text: "The return's figures from your transactions, laid out like the FTA form.", crop: "vat201" },
      { title: "Compliant tax invoices", text: "Your TRN, place of supply and VAT on each line.", crop: "taxInvoice" },
    ],
    faqs: [
      { q: "Does EalSuite file the VAT return for us?", a: "EalSuite prepares the VAT Return 201 figures from your transactions, laid out like the FTA form, and exports them. You submit the return on the FTA portal." },
      { q: "Is UAE e-invoicing supported?", a: "UAE e-invoicing is available on request; our team enables it for you." },
    ],
    docs: "reports/tax-report",
    related: ["accounting", "sales", "purchase"],
  },
  {
    id: "projects",
    name: "Projects",
    seo: {
      title: "Project Management and Costing Software | EalSuite",
      description: "Project budgets, milestones and tasks, with quotes, purchases, stock, expenses and invoices linked to each project and its profit in one report.",
    },
    hero: {
      title: "Project management and costing software",
      lead: "Budgets, milestones and tasks, with quotes, purchases, stock and invoices linked to each project so you can see its profit.",
    },
    crop: "projectTiles",
    capabilities: [
      { title: "Project dashboard", text: "Estimate, budget, amount received and amount used, with upcoming milestones and tasks." },
      { title: "Milestones with budgets", text: "Give each milestone a budget, manager and members; mark one as a sub-project." },
      { title: "Task board", text: "Move tasks between Listed, On Hold, In Progress and Completed; milestone progress updates itself." },
      { title: "Sales inside the project", text: "Quotes, pro formas, orders, delivery notes, invoices and payments created in a project link to it." },
      { title: "Purchases inside the project", text: "Purchase orders, bills, debit notes and payments link to the project too." },
      { title: "Stock on site", text: "Move stock into a project, record what is used and see what is left." },
      { title: "Shared costs", text: "Split an expense, deposit or journal across several projects." },
      { title: "More than one customer", text: "A project can run without a fixed customer and invoice several." },
      { title: "Project reports", text: "Project profit, a profit snapshot, cost of items and services, milestones and tasks." },
    ],
    flow: ["Project", "Milestones and tasks", "Purchases and stock", "Invoices", "Profit report"],
    rows: [
      { title: "Budget against actuals", text: "Estimate, budget, amount received and amount used on one screen.", crop: "projectTiles" },
      { title: "Every project, one list", text: "Each project with its customer, due date and status.", crop: "projectList" },
    ],
    faqs: [
      { q: "Can we see the profit on a project?", a: "Yes. The project report shows profit, invoices, purchases, journals and stock, and the cost report splits items from services." },
      { q: "Can one project bill several customers?", a: "Yes. A project can be created without a customer, so invoices can go to more than one." },
    ],
    docs: "project-management",
    related: ["accounting", "purchase", "inventory"],
  },
  {
    id: "reports",
    name: "Reports",
    seo: {
      title: "ERP Reports and Dashboards for UAE Businesses | EalSuite",
      description: "More than 60 reports across accounts, customers, suppliers, stock, projects, manufacturing and VAT, filtered by date, branch and cost centre and exportable.",
    },
    hero: {
      title: "Business reports and dashboards",
      lead: "More than 60 reports across accounts, customers, suppliers, stock, projects, manufacturing and VAT, from the same live data.",
    },
    crop: "profitLoss",
    capabilities: [
      { title: "Accounts", text: "Day book, account statement, trial balance, profit and loss, balance sheet and opening balances." },
      { title: "Ledgers", text: "All ledgers with drill-down, plus customer and supplier ledgers." },
      { title: "Customers", text: "Receivable ageing, due statements, sales by salesperson and profit per invoice." },
      { title: "Suppliers", text: "Payable ageing, due statements with PDC amounts, purchase orders and payments." },
      { title: "Inventory", text: "Stock valuation at average cost, ageing, expiry, stock alerts and stock by warehouse." },
      { title: "Tax", text: "Tax summary, tax payable and the VAT Return 201." },
      { title: "Projects and manufacturing", text: "Project profit and cost; raw material consumption and finished goods." },
      { title: "Filter and export", text: "Filter by date, branch and cost centre; export to Excel, CSV or PDF, or print." },
      { title: "Saved views", text: "Save list views with your columns and filters, and share them with colleagues." },
    ],
    rows: [
      { title: "Profit, year on year", text: "Profit by month, compared across three years.", crop: "profitLoss" },
      { title: "Who owes what", text: "Receivables by age, from current to more than 90 days.", crop: "receivables" },
      { title: "Cash, day by day", text: "Cash in, cash out and the net position for each day.", crop: "cashFlow" },
    ],
    faqs: [
      { q: "Can reports cover several branches?", a: "Yes. Reports can be filtered by one or more branches, as well as by date range and cost centre." },
      { q: "Can we export reports?", a: "Yes, to Excel, CSV or PDF, or print them." },
    ],
    docs: "reports/overview",
    related: ["accounting", "inventory", "projects"],
  },
  {
    id: "integrations",
    name: "API & integrations",
    seo: {
      title: "ERP API and Integrations | EalSuite",
      description: "A documented JSON API for sales, purchases, payments, journals and documents, with personal access tokens and the same permissions as the app.",
    },
    hero: {
      title: "ERP API and integrations",
      lead: "A documented JSON API for sales, purchases, payments, journals and documents, plus email, WhatsApp and SMS from one place.",
    },
    capabilities: [
      { title: "Sales records", text: "Create, update, list and share invoices, sales orders, quotes and credit notes." },
      { title: "Purchase records", text: "Purchase bills, purchase orders and debit notes." },
      { title: "Money movements", text: "Payments, transfers, expenses, deposits and journals." },
      { title: "Documents", text: "Upload a file with a signed URL and attach it to a bill." },
      { title: "Lookups", text: "Customers, suppliers, items, taxes, currencies, projects, cost centres and more." },
      { title: "Personal access tokens", text: "Tokens with an expiry of 7 to 365 days; changing your password revokes them all." },
      { title: "Same permissions as the app", text: "Calls run with the user's role and branch access, and rules such as credit limits and locked periods still apply." },
      { title: "Search and paging", text: "Cursor paging of up to 250 records, sorting, search and typed filters." },
      { title: "Messages from one place", text: "Email, WhatsApp and SMS from the Smart Communication Center, with your own email account." },
    ],
    rows: [],
    faqs: [
      { q: "How do we authenticate?", a: "Create a personal access token from your profile and send it as a Bearer token, with the branch you are working in." },
      { q: "Do business rules still apply through the API?", a: "Yes. Transaction locks, credit limits and disabled items are enforced on API calls just as in the app." },
    ],
    docs: "developer/api/overview",
    related: ["sales", "purchase", "accounting"],
  },
];
