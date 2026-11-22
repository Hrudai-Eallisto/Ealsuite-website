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
  lead: "EalSuite is a cloud ERP with sales and CRM, purchasing, inventory, accounting, UAE VAT, projects, HR and payroll on one platform, for UAE businesses from startups to large enterprises.",
};

export const featureModules: FeatureModule[] = [
  {
    id: "sales",
    name: "Sales & CRM",
    summary: "Capture enquiries, schedule meetings and issue quotations from a single workspace.",
    features: [
      { title: "Leads management", text: "Record and follow up every prospective client enquiry." },
      { title: "Appointments", text: "Schedule, track and follow up client meetings." },
      { title: "Quotations", text: "Prepare and manage pricing proposals in one place." },
    ],
    crop: "leadStages",
    docs: "sales/overview",
  },
  {
    id: "purchase",
    name: "Purchase",
    summary: "Control purchase requests and orders, and manage supplier relationships.",
    features: [
      { title: "Purchase management", text: "Automate the flow of purchase requests and orders." },
      { title: "Vendor management", text: "Maintain vendor records and supplier relationships." },
    ],
    crop: "topSuppliers",
    docs: "purchase/overview",
  },
  {
    id: "inventory",
    name: "Inventory",
    summary: "Track stock by location and replenish before shortages occur.",
    features: [
      { title: "Inventory tracking", text: "Monitor stock levels across warehouses at all times." },
      { title: "Reorder levels", text: "Trigger replenishment automatically to maintain optimal stock levels." },
    ],
    crop: "topItems",
    docs: "inventory/overview",
  },
  {
    id: "accounting",
    name: "Accounting & Finance",
    summary: "Record every transaction, payment and invoice in a single ledger.",
    features: [
      { title: "General ledger", text: "A central record of all financial transactions." },
      { title: "Accounts payable and receivable", text: "Track incoming and outgoing payments in one view." },
      { title: "Invoicing", text: "Issue clear, professional invoices that meet regulatory requirements." },
    ],
    crop: "balances",
    docs: "accounting/overview",
  },
  {
    id: "tax",
    name: "Tax & Compliance",
    summary: "Configure taxes in line with local regulations, including UAE VAT.",
    features: [
      { title: "Taxation", text: "Define taxes that follow local regulations such as VAT." },
      { title: "UAE VAT compliance", text: "Maintain accurate records across the general ledger, AP/AR and invoicing for UAE VAT compliance." },
    ],
  },
  {
    id: "projects",
    name: "Projects",
    summary: "Plan work, assign resources and keep budgets and deadlines on track.",
    features: [
      { title: "Task allocation", text: "Assign tasks and monitor progress through to completion." },
      { title: "Resource management", text: "Allocate workforce, materials and funds efficiently." },
      { title: "Budgeting", text: "Set project budgets and keep expenditure under control." },
      { title: "Progress tracking", text: "Monitor milestones and deadlines to keep projects on schedule." },
    ],
    docs: "project-management",
  },
  {
    id: "hr",
    name: "HR & Payroll",
    summary: "Manage employee records, leave, payroll and visa status in one place.",
    features: [
      { title: "Employee data management", text: "Store and retrieve employee records from a central location." },
      { title: "Leave management (Beta)", text: "Submit, approve and track leave requests." },
      { title: "Payroll processing (Beta)", text: "Automate salary processing with accurate tax and allowance calculations." },
      { title: "Visa and work permit tracking", text: "Monitor visa and work permit status to support compliance." },
    ],
  },
  {
    id: "reports",
    name: "Reports & Analytics",
    summary: "Measure sales and financial performance.",
    features: [
      { title: "Sales analytics", text: "Analyse sales performance in detail." },
      { title: "Financial reporting", text: "Report on key figures such as profit and cash flow." },
    ],
    crop: "profitLoss",
    docs: "reports/overview",
  },
  {
    id: "integrations",
    name: "API & Integrations",
    summary: "Connect EalSuite to your other software through the EalSuite API and built-in messaging.",
    features: [
      { title: "EalSuite API (Beta)", text: "Connect other business applications to EalSuite. Developer documentation for the API is being prepared and will be published on docs.ealsuite.com." },
      { title: "SMS and WhatsApp", text: "Reach customers through built-in SMS and WhatsApp messaging." },
      { title: "Custom integrations", text: "Integrate EalSuite with the systems you already run." },
    ],
  },
];

export const featuresFaqs: Faq[] = [
  {
    q: "Which industries can use EalSuite?",
    a: "EalSuite serves a wide range of industries, including trading and wholesale distribution, manufacturing and professional services, from startups to large enterprises.",
  },
  {
    q: "What makes EalSuite different from other ERP systems in the UAE?",
    a: "EalSuite is an integrated, scalable system designed for local requirements such as VAT compliance and visa tracking.",
  },
  {
    q: "Does EalSuite support UAE tax compliance?",
    a: "Yes. The Accounting module includes taxation features for UAE VAT, alongside the general ledger, AP/AR and invoicing.",
  },
  {
    q: "Can I integrate EalSuite with other applications?",
    a: "Yes. EalSuite supports API integration (Beta), SMS and WhatsApp messaging, and custom integrations with your existing tools.",
  },
  {
    q: "Can EalSuite manage employee data and payroll?",
    a: "Yes. The HR & Payroll module covers employee records, leave requests, payroll processing (Beta) and visa and work permit tracking.",
  },
];
