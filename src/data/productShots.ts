// Real EalSuite screenshots (UAE demo workspace, fictional company "Waha Crest") shown on the home
// page and the product tour, each with a few short notes. Raw captures: design/erp-capture/shots/uae/raw/.
// `at` is the point the arrow lands on, in the image's own pixels [x, y].
// `side` is the margin the note sits in. Keep notes short: about 3–7 words.
import type { Seo } from "./pages/types";

export type Note = { text: string; at: [number, number]; side: "left" | "right" };
export type Shot = { id: string; label: string; src: string; width: number; height: number; alt: string; summary: string; notes: Note[] };

export const productShots: Shot[] = [
  {
    id: "dashboard", label: "Dashboard", src: "/images/product/dashboard", width: 1800, height: 900,
    alt: "EalSuite dashboard with cash in and cash out cards, outstanding post-dated cheques and the module menu",
    summary: "Cash in and out against the last period, cheques waiting to clear, and every module one click away.",
    notes: [
      { text: "E-invoicing, available on request", at: [110, 189], side: "left" },
      { text: "Cash in and out vs the last period", at: [425, 250], side: "left" },
      { text: "All modules in one menu", at: [110, 560], side: "left" },
      { text: "Post-dated cheques tracked to clearance", at: [1500, 520], side: "right" },
    ],
  },
  {
    id: "cash-flow", label: "Cash flow", src: "/images/product/cash-flow", width: 1800, height: 900,
    alt: "EalSuite cash flow chart for the last 30 days with cash in and cash out bars and a net cash flow line",
    summary: "Daily cash in and cash out with a net cash flow line, for any date range you choose.",
    notes: [
      { text: "Daily inflows, outflows and net position", at: [600, 480], side: "left" },
      { text: "Any date range", at: [1680, 109], side: "right" },
    ],
  },
  {
    id: "profit-and-loss", label: "Profit & loss", src: "/images/product/profit-and-loss", width: 1800, height: 900,
    alt: "EalSuite profit and loss chart comparing 2024, 2025 and 2026 month by month",
    summary: "Monthly profit, with this year read against the previous two.",
    notes: [
      { text: "Profit for every month", at: [600, 480], side: "left" },
      { text: "Three years side by side", at: [1010, 152], side: "right" },
    ],
  },
  {
    id: "quote-to-invoice", label: "Quote to invoice", src: "/images/product/quote-convert", width: 1800, height: 900,
    alt: "Accepted EalSuite quote with the Convert menu open: convert to invoice, sales order or delivery note",
    summary: "An accepted quote becomes a sales order, a delivery note or an invoice in one step, with every line, price and VAT carried over.",
    notes: [
      { text: "Status at a glance", at: [400, 312], side: "left" },
      { text: "Carried over from the lead", at: [320, 571], side: "left" },
      { text: "Convert in one step", at: [1318, 222], side: "right" },
      { text: "Totals with VAT", at: [1400, 454], side: "right" },
    ],
  },
  {
    id: "tax-invoice", label: "Tax invoice", src: "/images/product/tax-invoice", width: 1800, height: 900,
    alt: "EalSuite tax invoice with the company TRN, place of supply, payment terms and 5% VAT per line",
    summary: "Tax invoices carry your TRN, the customer's TRN and the place of supply, with VAT worked out on every line.",
    notes: [
      { text: "Payment status", at: [400, 312], side: "left" },
      { text: "Place of supply and payment terms", at: [1650, 450], side: "right" },
      { text: "5% VAT on every line", at: [1545, 640], side: "right" },
    ],
  },
  {
    id: "cheques", label: "Post-dated cheques", src: "/images/product/pdc-cheques", width: 1800, height: 900,
    alt: "EalSuite outstanding post-dated cheques with cheque date, bank account, payer and amount",
    summary: "Every post-dated cheque you hold or issue, with its date, bank and invoice. Mark it cleared or bounced when the bank confirms.",
    notes: [
      { text: "Cheques still to clear", at: [353, 114], side: "left" },
      { text: "Cheque dates ahead", at: [459, 291], side: "left" },
      { text: "Payer and invoice for each cheque", at: [1503, 291], side: "right" },
      { text: "Clear or bounce in one click", at: [1682, 291], side: "right" },
    ],
  },
  {
    id: "vat-return", label: "VAT 201 return", src: "/images/product/vat-201", width: 1800, height: 900,
    alt: "EalSuite VAT Returns 201 report for Q3 2026 with standard-rated supplies by emirate and reverse charge",
    summary: "Your VAT 201 return, built from your invoices and bills: supplies by emirate, reverse charge, zero-rated and exempt.",
    notes: [
      { text: "Any return period", at: [447, 160], side: "left" },
      { text: "Supplies by emirate", at: [540, 366], side: "left" },
      { text: "Reverse charge", at: [586, 625], side: "left" },
      { text: "Export the return", at: [1710, 160], side: "right" },
      { text: "Output VAT totals", at: [1700, 810], side: "right" },
    ],
  },
  {
    id: "receivables", label: "Receivables", src: "/images/product/receivables-aging", width: 1800, height: 900,
    alt: "EalSuite receivable aging report by customer with current, 1-30, 31-60, 61-90 and 91+ day buckets",
    summary: "What each customer owes, by age.",
    notes: [
      { text: "Every customer by age", at: [600, 560], side: "left" },
      { text: "Export the report", at: [1718, 260], side: "right" },
      { text: "Overdue beyond 90 days", at: [1682, 321], side: "right" },
    ],
  },
  {
    id: "purchasing", label: "Purchasing", src: "/images/product/purchase-order", width: 1800, height: 900,
    alt: "EalSuite purchase order to a supplier with items, VAT and payment terms",
    summary: "Orders to suppliers on their own terms, converted to a goods receipt and a bill when the stock arrives.",
    notes: [
      { text: "Order status", at: [400, 312], side: "left" },
      { text: "Items at cost price", at: [700, 770], side: "left" },
      { text: "Supplier payment terms", at: [1651, 390], side: "right" },
      { text: "Totals with 5% VAT", at: [1400, 424], side: "right" },
    ],
  },
  {
    id: "inventory", label: "Inventory", src: "/images/product/inventory-dashboard", width: 1800, height: 900,
    alt: "EalSuite inventory dashboard with stock value by warehouse and items below their stock alert level",
    summary: "Stock value by warehouse, and the items to reorder before they run out.",
    notes: [
      { text: "Stock value by warehouse", at: [620, 270], side: "left" },
      { text: "Items below their alert level", at: [700, 640], side: "left" },
      { text: "Shortage to reorder", at: [1553, 565], side: "right" },
    ],
  },
  {
    id: "projects", label: "Projects", src: "/images/product/project-dashboard", width: 1800, height: 900,
    alt: "EalSuite project dashboard with estimate, budget, amount received and amount used",
    summary: "Estimate and budget against what the client has paid and what has been spent, with milestones, purchases, sales and stock in one place.",
    notes: [
      { text: "Estimate and budget", at: [462, 345], side: "left" },
      { text: "Milestones, purchases, sales and stock", at: [1385, 215], side: "right" },
      { text: "Received from the client", at: [1192, 350], side: "right" },
      { text: "Spent against budget", at: [1557, 380], side: "right" },
    ],
  },
  {
    id: "crm", label: "Leads & CRM", src: "/images/product/leads-dashboard", width: 1800, height: 900,
    alt: "EalSuite leads dashboard with open, won and lost lead cards, leads by stage and lost leads by stage",
    summary: "Open, won and lost leads, the pipeline by stage, and where deals slip away.",
    notes: [
      { text: "Open, won and lost leads", at: [420, 250], side: "left" },
      { text: "Pipeline by stage", at: [620, 560], side: "left" },
      { text: "Where leads are lost", at: [1400, 560], side: "right" },
    ],
  },
  {
    id: "payroll", label: "HR & payroll", src: "/images/product/payroll-cycles", width: 1800, height: 900,
    alt: "EalSuite payroll cycles by month and employee category with approval status and payroll actions",
    summary: "Monthly payroll by employee category, from earnings and deductions to the WPS salary file.",
    notes: [
      { text: "Approved monthly cycles", at: [895, 325], side: "left" },
      { text: "Payroll by employee category", at: [1111, 283], side: "left" },
      { text: "Earnings, deductions and net salary", at: [1421, 323], side: "right" },
      { text: "WPS salary file", at: [1735, 323], side: "right" },
    ],
  },
  {
    id: "banking", label: "Banking", src: "/images/product/bank-reconciliation", width: 1800, height: 900,
    alt: "EalSuite accounting dashboard with operating expenses by category and bank reconciliation status by account",
    summary: "Expenses by category, reconciliation for every bank account, and the VAT you owe.",
    notes: [
      { text: "Reconciliation by bank account", at: [620, 790], side: "left" },
      { text: "Expenses by category", at: [1000, 330], side: "right" },
      { text: "VAT payable", at: [1205, 770], side: "right" },
      { text: "Items still to reconcile", at: [1595, 770], side: "right" },
    ],
  },
];

/** Product tour page copy. */
export const tourText = {
  eyebrow: "Product tour",
  title: "EalSuite in action",
  lead: "One cloud ERP for UAE businesses: sales, purchasing, inventory, VAT, projects and finance, working as one.",
  jumpLabel: "Screens on this page",
  ctaTitle: "See EalSuite with your own data",
};

export const tourSeo: Seo = {
  "title": "Product Tour: EalSuite Cloud ERP in Action | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "See EalSuite, the cloud ERP for UAE businesses, in action: product videos and key screens, from quote to invoice and VAT 201 to inventory, projects and payroll."
    },
    {
      "name": "robots",
      "content": "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
    },
    {
      "property": "og:locale",
      "content": "en_US"
    },
    {
      "property": "og:type",
      "content": "website"
    },
    {
      "property": "og:title",
      "content": "Product Tour: EalSuite Cloud ERP in Action | EalSuite"
    },
    {
      "property": "og:description",
      "content": "See EalSuite, the cloud ERP for UAE businesses, in action: product videos and key screens, from quote to invoice and VAT 201 to inventory, projects and payroll."
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/product-tour/"
    },
    {
      "property": "og:site_name",
      "content": "EalSuite"
    },
    {
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "630"
    },
    {
      "property": "og:image:alt",
      "content": "Product Tour: EalSuite Cloud ERP in Action"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    },
    {
      "name": "twitter:title",
      "content": "Product Tour: EalSuite Cloud ERP in Action | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "See EalSuite, the cloud ERP for UAE businesses, in action: product videos and key screens, from quote to invoice and VAT 201 to inventory, projects and payroll."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    }
  ],
  "canonical": "https://ealsuite.com/product-tour/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/product-tour/#webpage\",\"url\":\"https://ealsuite.com/product-tour/\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"primaryImageOfPage\":{\"@id\":\"https://ealsuite.com/images/og/ealsuite-default.jpg\"},\"inLanguage\":\"en-US\",\"name\":\"Product Tour: EalSuite Cloud ERP in Action | EalSuite\",\"description\":\"See EalSuite, the cloud ERP for UAE businesses, in action: product videos and key screens, from quote to invoice and VAT 201 to inventory, projects and payroll.\"},{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/images/og/ealsuite-default.jpg\",\"url\":\"https://ealsuite.com/images/og/ealsuite-default.jpg\",\"width\":\"1200\",\"height\":\"630\",\"inLanguage\":\"en-US\"}]}"
};
