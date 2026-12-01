// Home page copy (English). The Arabic version, src/data/ar/home.ts, has exactly the same shape.
// Components only render this; edit the words here.
import type { CropId, Faq } from "./pages/types";

export const homeContent = {
  dateLocale: "en-GB",
  hero: {
    title: "Cloud ERP software for UAE businesses",
    lead: "Sales, purchase, inventory, accounting, HR and projects in one system, with UAE VAT returns and tax invoices built in.",
    bookDemo: "Book a demo",
    launchDemo: "Launch demo",
    explore: "Explore features",
    tour: "Take the product tour",
  },
  numbersLabel: "EalSuite in numbers",
  startTitle: "Choose your starting point",
  flowTitle: "From quote to VAT return in one flow",
  modulesTitle: "Every module, one database",
  uaeTitle: "Built for UAE tax rules",
  uaePoints: [
    { title: "VAT returns", text: "Prepared automatically from your transactions." },
    { title: "Tax invoices", text: "With your TRN and VAT shown in AED." },
    { title: "Arabic invoicing", text: "Print in Arabic, English or both." },
    { title: "GCC VAT", text: "Place of supply rules and the Bahrain VAT return." },
    { title: "Multi-currency", text: "AED base currency, shown with the dirham symbol." },
  ],
  growTitle: "Grows with your business",
  industriesTitle: "Industries we serve",
  iso: { title: "Every location, one system", text: "Shops, warehouses, offices and deliveries work from the same live data." },
  releases: { title: "Latest releases", lead: "A new release roughly every two weeks.", all: "All release notes" },
  customersTitle: "What our customers say",
  faqTitle: "Frequently asked questions",
  // Answers use only confirmed facts (release notes, docs, existing site copy).
  faq: [
    { q: "What does EalSuite include?", a: "Sales, purchase, inventory, accounting, manufacturing, projects, HR, leads, documents and reports on one database, in multiple currencies and languages. UAE e-invoicing is available on request." },
    { q: "Can EalSuite print Arabic invoices?", a: "Yes. Invoices can be printed in Arabic, English or both." },
    { q: "Can we migrate from Tally?", a: "Yes. EalSuite includes migration tools and Tally-style keyboard shortcuts, so your team keeps its pace." },
    { q: "How often is EalSuite updated?", a: "About every two weeks. Every change is listed in the release notes on docs.ealsuite.com." },
    { q: "How is EalSuite priced?", a: "Pricing depends on your users and modules. We quote after a short call about your needs." },
    { q: "Does EalSuite connect to other software?", a: "Yes. The EalSuite API connects your own systems, and integrations include GitHub, Zoom and Slack." },
  ] as Faq[],
  book: { title: "Book a demo", lead: "See EalSuite with your own data and get pricing for your team." },

  /** "Follow one order" story: one sale from quote to VAT return. */
  story: {
    steps: [
      { key: "quote", label: "Quote", no: "QT-2026-0418", status: "Sent", title: "Send a quote", body: "Prices and discounts come from your catalogue." },
      { key: "order", label: "Sales order", no: "SO-2026-0312", status: "Confirmed", title: "Confirm the order", body: "The quote becomes an order and reserves stock." },
      { key: "delivery", label: "Delivery note", no: "DN-2026-0577", status: "Delivered", title: "Deliver the goods", body: "Stock updates when the delivery note is saved." },
      { key: "invoice", label: "Tax invoice", no: "INV-2026-04812", status: "Issued", title: "Issue the invoice", body: "Tax invoice with TRN, 5% VAT and QR code." },
      { key: "payment", label: "Payment", no: "RCPT-2026-0931", status: "Paid", title: "Receive payment", body: "Recording the payment clears the balance." },
      { key: "ledger", label: "Ledger", no: "JV auto-posted", status: "Balanced", title: "Post to the ledger", body: "Each step posts its own entries automatically." },
      { key: "vat", label: "VAT return", no: "Q4 2026", status: "Ready", title: "File the VAT return", body: "Output VAT flows straight into the return." },
    ],
    items: ["Energy Meter 3 Phase", "PVC Cable 4 Sqmm (100 m)"],
    cols: { item: "Item", qty: "Qty", amount: "Amount", account: "Account", debit: "Debit", credit: "Credit", box: "VAT return box", vat: "VAT" },
    stock: "Stock",
    subtotal: "Subtotal",
    vat5: "VAT 5%",
    totalAed: "Total AED",
    total: "Total",
    received: "Received · bank transfer",
    ledger: ["Accounts receivable", "Sales", "VAT payable", "Bank – Emirates NBD", "Accounts receivable"],
    vatRows: ["1b · Standard rated supplies, Dubai", "8 · Totals"],
    qrLabel: "Invoice QR code and TRN",
    qrNote: "Tax invoice",
    customer: "Al Falah General Trading LLC",
    seller: "Sunrise Trading LLC · Dubai",
  },

  /** Module explorer tabs. `id` is the section on the features page. */
  tabs: {
    label: "Modules",
    /** "{name}" is replaced with the tab label. */
    more: "More about {name}",
    items: [
      { id: "sales", label: "Sales", title: "Quote, invoice and collect payment", text: "Quotes, orders, delivery notes and tax invoices in one flow.", points: ["One-click conversion from quote to order", "Tax invoices with TRN and VAT", "Customer payments and statements"], crop: "topCustomers" },
      { id: "purchase", label: "Purchase", title: "Purchasing under control", text: "Purchase orders, goods received notes, bills and supplier payments.", points: ["Approvals before bills are released", "Supplier statements and aging", "Stock updated when goods arrive"], crop: "payables" },
      { id: "inventory", label: "Inventory", title: "Stock across every warehouse", text: "Warehouses, transfers, batches, serial numbers and expiry dates.", points: ["Reorder levels and stock alerts", "Batch, serial and expiry tracking", "Transfers between branches"], crop: "topItems" },
      { id: "accounting", label: "Accounting", title: "Books that stay current", text: "Every sale, purchase and payment posts to the ledger automatically.", points: ["Bank, cash and cheque management", "Receivables and payables aging", "VAT reports from your own data"], crop: "cheques" },
      { id: "crm", label: "Leads", title: "Every lead, from enquiry to sale", text: "A pipeline from first enquiry to won deal, with reminders.", points: ["Lead stages and assignment", "Won and lost leads by stage", "Follow-up reminders"], crop: "leadStages" },
      { id: "reports", label: "Reports", title: "Live reports, no spreadsheets", text: "Profit and loss, cash flow, aging and stock, always current.", points: ["Customisable dashboards", "Period and year comparisons", "Export to Excel and PDF"], crop: "profitLoss" },
    ] as { id: string; label: string; title: string; text: string; points: string[]; crop: CropId }[],
  },

  /** Growth slider: one stage per business size (same order as the sizes list). */
  growth: {
    sizeLabel: "Business size",
    team: "Team",
    users: "Typical users",
    branches: "Branches",
    /** Link text per stage (same order as the sizes list). */
    links: ["ERP for startups", "ERP for SMEs", "ERP for medium businesses", "ERP for large businesses"],
    stages: [
      { team: "1–10 people", users: "3", branches: "1", setup: ["Sales", "Purchase", "Inventory", "Accounting"], extra: "Quick setup, with VAT ready from day one." },
      { team: "10–50 people", users: "12", branches: "2", setup: ["Sales", "Purchase", "Inventory", "Accounting", "Projects", "Leads"], extra: "Approval workflows and migration from spreadsheets or Tally." },
      { team: "50–250 people", users: "45", branches: "5", setup: ["Sales", "Purchase", "Inventory", "Accounting", "Projects", "Leads", "HRM", "Manufacturing"], extra: "Multiple branches, roles and custom forms." },
      { team: "250+ people", users: "150+", branches: "Several companies", setup: ["Every module", "Custom dashboards", "Form Rules", "Audit logs", "Axle app builder"], extra: "Multi-company control with audit trails." },
    ],
  },

  /** Bilingual invoice demo: the toggle's own labels (the invoice itself is shown in both languages). */
  invoice: { label: "Invoice language" },

  /** Illustrations. */
  art: {
    trailAria: "A quotation becomes a sales order, a delivery note, a tax invoice and then a payment, in one continuous line",
    docs: ["Quotation", "Sales order", "Delivery note", "Tax invoice"],
    payment: "Payment",
    paid: "PAID",
    isoAria: "A shop, a warehouse, an office and a delivery van connected by one line",
    iso: { shop: "Shop", warehouse: "Warehouse", office: "Office", delivery: "Delivery" },
  },
};

export type HomeContent = typeof homeContent;
