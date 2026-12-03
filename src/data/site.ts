// Content shared by the redesigned pages: navigation, footer, customers, offices.
// Edit text and links here; the components render from these lists.

export const DOCS_URL = "https://docs.ealsuite.com/docs/intro/";
export const RELEASE_NOTES_URL = "https://docs.ealsuite.com/docs/release-notes/";
export const WHATSAPP_URL = "https://wa.me/917994331664";
/** Phone for sales and enquiries: shown on Contact, in the footer and in the structured data. */
export const PHONE = { display: "+91 79943 31664", tel: "+917994331664" };
/** Developer documentation for the EalSuite API (v1). */
export const API_DOCS_URL = "https://docs.ealsuite.com/docs/developer/api/overview/";
/** Read-only demo company visitors can open. A "Launch demo" button appears beside "Book a demo" once filled in. */
export const DEMO_URL = "";

/**
 * Trust row under the home page hero. Only fill in figures you can stand behind:
 * each item appears once its value is set.
 */
export const trust = {
  customers: "", // e.g. "500+ businesses"
  rating: "", // e.g. "4.8 on G2"
};

/**
 * Official compliance credentials shown in the UAE section, e.g. "FTA-accredited e-invoicing provider",
 * "PINT-AE / Peppol ready", "Corporate Tax ready". Leave empty until each one is confirmed.
 */
export const credentials: string[] = [];

/** "Where do you want to start?" cards on the home page. */
export const startPoints: { title: string; text: string; href: string }[] = [
  { title: "Migrate from Tally or spreadsheets", text: "Bring your data across and keep Tally-style shortcuts.", href: "/erp-software-for-smes-in-uae/" },
  { title: "Prepare for e-invoicing", text: "What UAE e-invoicing requires and when it applies.", href: "/blog/uae-e-invoicing-guide/" },
  { title: "Manage stock across branches", text: "Warehouses, transfers, batch and serial tracking.", href: "/trading-and-wholesale-distribution-erp-uae/" },
  { title: "Bill projects and control costs", text: "For contractors and project-based service firms.", href: "/professional-services-erp-uae/" },
];

export type Link = { label: string; href: string; note?: string; external?: boolean };

export const sizes: Link[] = [
  { label: "Startups", href: "/erp-software-for-startups-in-uae/", note: "Structured operations from day one" },
  { label: "SMEs", href: "/erp-software-for-smes-in-uae/", note: "Replace spreadsheets and Tally" },
  { label: "Medium businesses", href: "/erp-software-for-medium-businesses-in-uae/", note: "Branches, approvals and HR" },
  { label: "Large businesses", href: "/erp-software-for-large-businesses-in-uae/", note: "Branches, approvals and audit logs" },
];

export const industries: (Link & { flow: string[] })[] = [
  { label: "Trading & wholesale", href: "/trading-and-wholesale-distribution-erp-uae/", note: "Stock, van sales and dispatch", flow: ["Order", "Van load", "Delivery", "Invoice"] },
  { label: "Manufacturing", href: "/manufacturing-erp-uae/", note: "Bills of materials and production", flow: ["Raw material", "BOM", "Production", "Finished goods"] },
  { label: "Professional services", href: "/professional-services-erp-uae/", note: "Projects, milestones and billing", flow: ["Proposal", "Project", "Milestones", "Invoice"] },
  { label: "Construction", href: "/construction-projects-erp-uae/", note: "Project costing and progress", flow: ["Estimate", "Project", "Site stock", "Invoice"] },
  { label: "Financial services", href: "/erp-for-financial-services-uae/", note: "Audit trails and approvals", flow: ["Request", "Approval", "Posting", "Audit log"] },
  { label: "Retail", href: "/erp-for-retail-uae/", note: "Counter sales, stock and VAT", flow: ["Purchase", "Stock", "Retail invoice", "VAT return"] },
  { label: "SaaS & subscription", href: "/saas-subscription-erp-uae/", note: "Recurring billing", flow: ["Plan", "Subscription", "Invoice", "Renewal"] },
  { label: "Real estate", href: "/real-estate/", note: "Projects, accounts and VAT", flow: ["Project", "Costs", "Invoice", "VAT return"] },
];

/** Modules, linking to their sections on the Features page. */
export const products: Link[] = [
  { label: "Sales", href: "/features/sales/", note: "Quotes, orders and tax invoices" },
  { label: "Purchase", href: "/features/purchase/", note: "Orders, receipts and bills" },
  { label: "Inventory", href: "/features/inventory/", note: "Warehouses, batches and serials" },
  { label: "Manufacturing", href: "/features/manufacturing/", note: "Bills of materials and manufacturing orders" },
  { label: "Accounting", href: "/features/accounting/", note: "Ledgers, banking and cheques" },
  { label: "Projects", href: "/features/projects/", note: "Budgets, tasks and progress" },
  { label: "HR & payroll", href: "/features/#hr", note: "Employee records, leave and payroll" },
  { label: "Leads", href: "/features/sales/", note: "Pipeline and follow-ups" },
  { label: "Reports", href: "/features/reports/", note: "Live dashboards and reports" },
  { label: "API & integrations", href: "/features/integrations/", note: "Connect your other software" },
];

export const resources: Link[] = [
  { label: "Blog", href: "/blog/", note: "Guides and product news" },
  { label: "Help centre", href: "/support/", note: "Support and troubleshooting" },
];
export const forCustomers: Link[] = [
  { label: "Documentation", href: DOCS_URL, note: "Module guides and reference", external: true },
  { label: "Release notes", href: RELEASE_NOTES_URL, note: "Recent product updates", external: true },
  { label: "API documentation", href: "https://docs.ealsuite.com/docs/developer/api/overview/", note: "Connect your systems to EalSuite", external: true },
  { label: "Support", href: "/support/", note: "Contact our support team" },
];
export const company: Link[] = [
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

// Footer columns are built per language in src/i18n/content.ts.

/** Offices, shown on About and Contact. Dubai first. */
export const offices: { city: string; country: string; name: string; address: string }[] = [
  { city: "Dubai", country: "United Arab Emirates", name: "Eallisto General Trading L.L.C", address: "YZ Building, Office B-307, Al Goze Third, Dubai" },
  { city: "Kozhikode", country: "India", name: "Corporate office", address: "Door No. 2610, 6th Floor, Tower 2, HiLITE Business Park, HiLITE City, NH 66 Bypass, Thondayad, Kozhikode, Kerala 673014" },
  { city: "Bengaluru", country: "India", name: "Sales and operations", address: "WeWork Latitude, 9th Floor, RMZ Latitude Commercial, Bellary Road, Hebbal, Bengaluru, Karnataka 560024" },
  { city: "Bengaluru", country: "India", name: "Karnataka office", address: "No. 15B, Ground Floor, Mamdev Mansion, 18th Cross, Amruthahalli Main Road, Bengaluru, Karnataka 560092" },
];

export const customerLogos = [
  { src: "/images/1-1.webp", name: "DR.RX Medicals" },
  { src: "/images/2-1.webp", name: "Balark Solar" },
  { src: "/images/3-1.webp", name: "Ahsan Solutions" },
  { src: "/images/4-1.webp", name: "BedX Mattress" },
  { src: "/images/5-1.webp", name: "YMN" },
  { src: "/images/6-1.webp", name: "White Paper Documents Clearing Services" },
  { src: "/images/7.webp", name: "Technospark Trading & Contracting" },
  { src: "/images/8.webp", name: "Al Tanzeel Building Contracting" },
  { src: "/images/9.webp", name: "Sun Shade Curtains" },
  { src: "/images/10.webp", name: "Fokfuel" },
  { src: "/images/11.webp", name: "Soyuz Tec Trading" },
  { src: "/images/12.webp", name: "Let's Talk Group" },
  { src: "/images/13.webp", name: "Hastenway Shipping" },
];

export type Testimonial = { quote: string; name: string; role: string; company: string; logo?: string; metric?: { value: string; label: string }; /** Verbatim English, when `quote` is a translation. */ original?: string };
export const testimonials: Testimonial[] = [
  {
    quote: "It seems crazy to imagine the long list of jobs to complete we had before EalSuite. Thanks to the platform, we increased our efficiency by 70%. They became our partner for business expansion and quicker results.",
    name: "Nahas", role: "Managing Director", company: "Al Tanzeel Building Contracting", logo: "/images/8.webp",
    metric: { value: "70%", label: "higher efficiency" },
  },
  {
    // Quotes are verbatim from the customers; don't reword them.
    quote: "Thanks to EalSuite, who helps us to deliver and win customers without sending engineers on site. The Project Feature enables us to provide enterprise-level management, a huge differentiator to win more business.",
    // No person is named for this quote: show the role and company only.
    name: "", role: "Managing Director", company: "Let's Talk Corporate Service", logo: "/images/12.webp",
  },
  {
    quote: "I learned with EalSuite how to embrace success all the way. The product works flawlessly and the support is excellent. We’re getting a very good service from them.",
    name: "Nuhuman Muhammed", role: "Managing Director", company: "Al Amiri Contracting LLC & Aqua Pro",
  },
];

/** Key figures, as published on the original ealsuite.com home page. Update them here. */
export const metrics = [
  { value: "1.5M+", label: "Invoices issued" },
  { value: "2,860+", label: "Projects managed" },
  { value: "4.4K+", label: "Employees onboarded" },
  { value: "834", label: "Total users" },
  { value: "42", label: "Currencies supported" },
  { value: "1.3 TB", label: "Data managed" },
];
