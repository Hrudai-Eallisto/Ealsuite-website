// Real EalSuite screenshots (demo tenant) shown on the home page and the product tour,
// each with a few short notes. Originals live in design/reference/.
// `at` is the point the arrow lands on, in the image's own pixels [x, y].
// `side` is the margin the note sits in. Keep notes short: about 3–7 words.
import type { Seo } from "./pages/types";

export type Note = { text: string; at: [number, number]; side: "left" | "right" };
export type Shot = { id: string; label: string; src: string; width: number; height: number; alt: string; summary: string; notes: Note[] };

export const productShots: Shot[] = [
  {
    id: "dashboard", label: "Dashboard", src: "/images/product/dashboard", width: 1800, height: 874,
    alt: "EalSuite dashboard with cash in and cash out cards, outstanding cheques and a cash flow chart",
    summary: "The landing view after sign-in: cash in and cash out for the month against the prior month, cheques pending clearance and a daily cash flow chart.",
    notes: [
      { text: "Cash in and out vs last month", at: [300, 190], side: "left" },
      { text: "All modules in one menu", at: [120, 470], side: "left" },
      { text: "Switch branches without signing out", at: [1330, 28], side: "right" },
      { text: "Post-dated cheques tracked to clearance", at: [1560, 450], side: "right" },
    ],
  },
  {
    id: "cash-flow", label: "Cash flow", src: "/images/product/cash-flow", width: 1785, height: 881,
    alt: "EalSuite cash flow chart for the last 30 days with cash in and cash out bars and a net cash flow line",
    summary: "Daily cash in and cash out with a net cash flow line, for any date range you select. Export the report in one click for sharing.",
    notes: [
      { text: "Daily inflows, outflows and net position", at: [450, 515], side: "left" },
      { text: "Any date range, one-click export", at: [1660, 131], side: "right" },
      { text: "Large outflows visible at a glance", at: [1410, 720], side: "right" },
    ],
  },
  {
    id: "profit-and-loss", label: "Profit & loss", src: "/images/product/profit-and-loss", width: 1810, height: 869,
    alt: "EalSuite profit and loss chart comparing 2024, 2025 and 2026 month by month",
    summary: "Monthly profit with three years side by side, for a direct comparison of the current year against the previous two.",
    notes: [
      { text: "Three years side by side", at: [770, 198], side: "left" },
      { text: "Strongest month of the year", at: [425, 340], side: "left" },
      { text: "Months where last year led", at: [1442, 590], side: "right" },
    ],
  },
  {
    id: "aging-and-leads", label: "Receivables & leads", src: "/images/product/aging-and-leads", width: 1808, height: 870,
    alt: "EalSuite receivables and payables aging charts with lead stage and lost lead charts",
    summary: "Receivables and payables by age, alongside the current state of your sales pipeline, including the stages where leads are lost.",
    notes: [
      { text: "Receivables by age", at: [200, 330], side: "left" },
      { text: "Current pipeline by stage", at: [200, 700], side: "left" },
      { text: "Payables to suppliers", at: [1670, 250], side: "right" },
      { text: "Lost leads by stage", at: [1330, 632], side: "right" },
    ],
  },
  {
    id: "sales-vs-purchases", label: "Sales vs purchases", src: "/images/product/sales-vs-purchases", width: 1785, height: 881,
    alt: "EalSuite chart of daily purchases against invoices, with open, won and lost lead cards",
    summary: "Daily sales against purchases, with open, won and lost leads compared with the previous period.",
    notes: [
      { text: "Daily sales against purchases", at: [300, 560], side: "left" },
      { text: "Open leads in real time", at: [90, 755], side: "left" },
      { text: "Purchases peaked on 1 October", at: [1089, 255], side: "right" },
      { text: "Won and lost vs prior period", at: [1450, 790], side: "right" },
    ],
  },
  {
    id: "balances-top-lists", label: "Balances & top lists", src: "/images/product/balances-top-lists", width: 1797, height: 875,
    alt: "EalSuite account balances table with top items, top customers and top suppliers charts",
    summary: "All account balances in AED, together with top customers, best-selling items and top suppliers by spend.",
    notes: [
      { text: "All account balances in AED", at: [260, 245], side: "left" },
      { text: "Top customers", at: [330, 600], side: "left" },
      { text: "Best-selling items", at: [1560, 200], side: "right" },
      { text: "Spend by supplier", at: [1460, 595], side: "right" },
    ],
  },
  {
    id: "dirham-symbol", label: "Dirham symbol", src: "/images/product/dirham-symbol", width: 1797, height: 875,
    alt: "EalSuite latest cash in and cash out tables showing amounts with the UAE dirham symbol",
    summary: "Amounts display the new UAE dirham symbol. The latest cash in and cash out tables list each payment as it posts, and users can switch between companies.",
    notes: [
      { text: "New UAE dirham symbol", at: [770, 645], side: "left" },
      { text: "Multi-company switching", at: [1250, 34], side: "right" },
      { text: "Payments listed as they post", at: [1640, 728], side: "right" },
    ],
  },
];

/** Product tour page copy. */
export const tourText = {
  eyebrow: "Product tour",
  title: "Inside the EalSuite cloud ERP",
  lead: "A walkthrough of the core screens in EalSuite, a cloud ERP for UAE businesses, and the key information each one provides. All figures shown are sample data.",
  jumpLabel: "Screens on this page",
  ctaTitle: "See these screens with your company data",
};

export const tourSeo: Seo = {
  "title": "Product Tour: Cloud ERP Screens Explained | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "Take a tour of EalSuite, the cloud ERP for UAE businesses: dashboard, cash flow, profit and loss, receivables and account balances, explained with sample data."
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
      "content": "Product Tour: Cloud ERP Screens Explained | EalSuite"
    },
    {
      "property": "og:description",
      "content": "Take a tour of EalSuite, the cloud ERP for UAE businesses: dashboard, cash flow, profit and loss, receivables and account balances, explained with sample data."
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
      "content": "Product Tour: Cloud ERP Screens Explained"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    },
    {
      "name": "twitter:title",
      "content": "Product Tour: Cloud ERP Screens Explained | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "Take a tour of EalSuite, the cloud ERP for UAE businesses: dashboard, cash flow, profit and loss, receivables and account balances, explained with sample data."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    }
  ],
  "canonical": "https://ealsuite.com/product-tour/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/product-tour/#webpage\",\"url\":\"https://ealsuite.com/product-tour/\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"primaryImageOfPage\":{\"@id\":\"https://ealsuite.com/images/og/ealsuite-default.jpg\"},\"inLanguage\":\"en-US\",\"name\":\"Product Tour: Cloud ERP Screens Explained | EalSuite\",\"description\":\"Take a tour of EalSuite, the cloud ERP for UAE businesses: dashboard, cash flow, profit and loss, receivables and account balances, explained with sample data.\"},{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/images/og/ealsuite-default.jpg\",\"url\":\"https://ealsuite.com/images/og/ealsuite-default.jpg\",\"width\":\"1200\",\"height\":\"630\",\"inLanguage\":\"en-US\"}]}"
};
