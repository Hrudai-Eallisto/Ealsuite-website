// Features page content, condensed from src/app/(legacy)/features/page.tsx.
// The old page grouped features as Sales & CRM, Purchasing & Inventory, Accounting,
// Project Management and Human Resources & Payroll. Here they are split into finer modules;
// Integrations comes from the old page's FAQ. `featuresSeo` is verbatim.
import type { Faq, FeatureModule, Seo } from "./types";

export const featuresSeo: Seo = {
  "title": "Cloud ERP Features and Modules for UAE Businesses | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "EalSuite cloud ERP features for UAE businesses: sales and CRM, purchase, inventory, accounting, UAE VAT, projects, HR and payroll, reports and integrations."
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
      "content": "article"
    },
    {
      "property": "og:title",
      "content": "Cloud ERP Features and Modules for UAE Businesses | EalSuite"
    },
    {
      "property": "og:description",
      "content": "EalSuite cloud ERP features for UAE businesses: sales and CRM, purchase, inventory, accounting, UAE VAT, projects, HR and payroll, reports and integrations."
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/features/"
    },
    {
      "property": "og:site_name",
      "content": "EalSuite"
    },
    {
      "property": "og:updated_time",
      "content": "2026-11-03T12:51:02+00:00"
    },
    {
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "800"
    },
    {
      "property": "og:image:alt",
      "content": "Cloud ERP Features and Modules for UAE Businesses"
    },
    {
      "property": "article:published_time",
      "content": "2025-02-23T03:42:42+00:00"
    },
    {
      "property": "article:modified_time",
      "content": "2026-11-03T12:51:02+00:00"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    },
    {
      "name": "twitter:title",
      "content": "Cloud ERP Features and Modules for UAE Businesses | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "EalSuite cloud ERP features for UAE businesses: sales and CRM, purchase, inventory, accounting, UAE VAT, projects, HR and payroll, reports and integrations."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg"
    },
    {
      "name": "twitter:label1",
      "content": "Time to read"
    },
    {
      "name": "twitter:data1",
      "content": "3 minutes"
    }
  ],
  "canonical": "https://ealsuite.com/features/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"ImageObject\",\"@id\":\"/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg\",\"url\":\"/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg\",\"width\":\"1200\",\"height\":\"800\",\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/features/#webpage\",\"url\":\"https://ealsuite.com/features/\",\"name\":\"Cloud ERP Features and Modules for UAE Businesses | EalSuite\",\"datePublished\":\"2025-02-23T03:42:42+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"primaryImageOfPage\":{\"@id\":\"/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg\"},\"inLanguage\":\"en-US\",\"description\":\"EalSuite cloud ERP features for UAE businesses: sales and CRM, purchase, inventory, accounting, UAE VAT, projects, HR and payroll, reports and integrations.\"},{\"@type\":\"Article\",\"headline\":\"Cloud ERP Features and Modules for UAE Businesses | EalSuite\",\"datePublished\":\"2025-02-23T03:42:42+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"author\":{\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\"},\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"description\":\"EalSuite cloud ERP features for UAE businesses: sales and CRM, purchase, inventory, accounting, UAE VAT, projects, HR and payroll, reports and integrations.\",\"name\":\"Cloud ERP Features and Modules for UAE Businesses | EalSuite\",\"@id\":\"https://ealsuite.com/features/#richSnippet\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/features/#webpage\"},\"image\":{\"@id\":\"/images/og/portrait-business-partners-greeting-one-another-by-handshaking-way.jpg\"},\"inLanguage\":\"en-US\",\"mainEntityOfPage\":{\"@id\":\"https://ealsuite.com/features/#webpage\"}}]}"
};

export const featuresHero = {
  eyebrow: "Features",
  title: "Cloud ERP features for UAE businesses",
  lead: "Sales and CRM, purchasing, inventory, accounting, UAE VAT, projects, HR and payroll on one cloud platform.",
};

export const featureModules: FeatureModule[] = [
  {
    id: "sales",
    name: "Sales & CRM",
    summary: "Capture enquiries, book meetings and issue quotations from one workspace.",
    features: [
      { title: "Leads", text: "Record and follow up every enquiry." },
      { title: "Appointments", text: "Schedule, track and follow up client meetings." },
      { title: "Quotations", text: "Prepare and manage price proposals." },
    ],
    crop: "quoteConvert",
    docs: "sales/overview",
  },
  {
    id: "purchase",
    name: "Purchase",
    summary: "Control purchase requests, orders and supplier relationships.",
    features: [
      { title: "Purchase management", text: "Purchase orders, goods received notes, receipts and bills in one place." },
      { title: "Vendor management", text: "Keep supplier records and relationships in one place." },
    ],
    crop: "purchaseOrder",
    docs: "purchase/overview",
  },
  {
    id: "inventory",
    name: "Inventory",
    summary: "Track stock by location and reorder before you run short.",
    features: [
      { title: "Stock tracking", text: "See stock levels across every warehouse." },
      { title: "Reorder levels", text: "Set a stock alert level per item and see what has fallen below it." },
    ],
    crop: "stockAlert",
    docs: "inventory/overview",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary: "Turn raw materials into finished goods with bills of materials and manufacturing orders.",
    features: [
      { title: "Bills of materials", text: "Set the raw materials, quantities and expenses for each finished product, with a cost ratio for dividing manufacturing cost." },
      { title: "Manufacturing orders", text: "Start an order from a bill of materials; raw material quantities follow its ratios, and each order is In-Process, Completed or Cancelled." },
      { title: "Scrap", text: "Record scrap materials and their value against manufacturing orders." },
      { title: "Shared expenses", text: "Spread one expense, such as an electricity bill, across several manufacturing orders at once." },
    ],
    docs: "manufacturing",
  },
  {
    id: "accounting",
    name: "Accounting & Finance",
    summary: "Every transaction, payment and invoice in one ledger.",
    features: [
      { title: "General ledger", text: "One record of every financial transaction." },
      { title: "Payables and receivables", text: "Track what you owe and what you are owed." },
      { title: "Invoicing", text: "Issue clear invoices that meet regulatory requirements." },
    ],
    crop: "balances",
    docs: "accounting/overview",
  },
  {
    id: "tax",
    name: "Tax & Compliance",
    summary: "Set up taxes to local rules, including UAE VAT.",
    features: [
      { title: "Taxation", text: "Define taxes to local rules, such as VAT." },
      { title: "UAE VAT compliance", text: "Accurate VAT records across the ledger, payables, receivables and invoices." },
      { title: "VAT 201 return", text: "Build VAT 201 from invoices and bills, by emirate and with reverse charge." },
      { title: "E-invoicing on request", text: "UAE e-invoicing is available on request. Our team enables it for you." },
    ],
    crop: "vat201",
  },
  {
    id: "projects",
    name: "Projects",
    summary: "Plan work, assign resources and keep budgets and deadlines on track.",
    features: [
      { title: "Task allocation", text: "Assign tasks and follow them to completion." },
      { title: "Resource management", text: "Allocate people, materials and funds." },
      { title: "Budgeting", text: "Set project budgets and control spending." },
      { title: "Progress tracking", text: "Track milestones and deadlines." },
    ],
    crop: "projectTiles",
    docs: "project-management",
  },
  {
    id: "hr",
    name: "HR & Payroll",
    summary: "Employee records, leave, payroll and visa status in one place.",
    features: [
      { title: "Employee records", text: "Keep every employee record in one place." },
      { title: "Leave (Beta)", text: "Submit, approve and track leave requests." },
      { title: "Payroll (Beta)", text: "Automate salaries, including tax and allowance calculations." },
      { title: "Visas and work permits", text: "Track visa and work permit status for compliance." },
    ],
    crop: "payroll",
  },
  {
    id: "reports",
    name: "Reports & Analytics",
    summary: "Measure sales and financial performance.",
    features: [
      { title: "Sales analytics", text: "Analyse sales performance in detail." },
      { title: "Financial reporting", text: "Report on profit, cash flow and other key figures." },
    ],
    crop: "profitLoss",
    docs: "reports/overview",
  },
  {
    id: "integrations",
    name: "API & Integrations",
    summary: "Connect EalSuite to your systems through the API, built-in messaging and everyday tools.",
    features: [
      { title: "EalSuite API", text: "Create and update sales and purchase documents, payments and journals from your systems, within user permissions." },
      { title: "Your everyday tools", text: "Works with GitHub, Zoom and Slack." },
      { title: "SMS and WhatsApp", text: "Message customers by SMS and WhatsApp from EalSuite." },
      { title: "Custom integrations", text: "Connect EalSuite to the systems you already run." },
    ],
    docs: "developer/api/overview",
  },
];

export const featuresFaqs: Faq[] = [
  {
    q: "Which industries can use EalSuite?",
    a: "Trading, wholesale distribution, manufacturing and professional services, from startups to large enterprises.",
  },
  {
    q: "What makes EalSuite different from other ERP systems in the UAE?",
    a: "It is one scalable system built for local requirements such as VAT compliance and visa tracking.",
  },
  {
    q: "Does EalSuite support UAE tax compliance?",
    a: "Yes. UAE VAT is handled across the general ledger, AP/AR and invoicing.",
  },
  {
    q: "Can I integrate EalSuite with other applications?",
    a: "Yes. The EalSuite API is documented on docs.ealsuite.com. EalSuite also works with GitHub, Zoom and Slack, and includes SMS and WhatsApp messaging.",
  },
  {
    q: "Can EalSuite manage employee data and payroll?",
    a: "Yes. HR & Payroll covers employee records, leave, payroll (Beta) and visa and work permit tracking.",
  },
];
