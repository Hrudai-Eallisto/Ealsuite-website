// Content types for the redesigned pages. Page copy lives in src/data/pages/*.ts;
// the components only render it.

export type Seo = {
  title: string;
  meta: readonly { name?: string; property?: string; content: string }[];
  canonical: string | null;
  schema: string | null;
};

export type Item = { title: string; text: string };
export type Faq = { q: string; a: string };

/** Which real product screenshot crop illustrates a block. See src/data/crops.ts. */
export type CropId =
  | "cashCards" | "cheques" | "cashFlow" | "profitLoss" | "receivables" | "payables"
  | "leadStages" | "lostLeads" | "salesPurchases" | "leadKpis" | "balances" | "topItems"
  | "topCustomers" | "topSuppliers" | "latestCashIn" | "latestCashOut" | "sidebar" | "dashboard"
  | "quoteConvert" | "taxInvoice" | "pdcCheques" | "vat201" | "purchaseOrder" | "inventoryWarehouse"
  | "stockAlert" | "warehouseStock" | "projectTiles" | "projectList" | "payroll" | "reconciliation"
  | "balanceSheet" | "retailInvoice";

export type SolutionPage = {
  slug: string; // URL path, e.g. "/manufacturing-erp-uae/"
  kind: "size" | "industry";
  seo: Seo;
  hero: { eyebrow: string; title: string; lead: string };
  /** Problems this audience has today. 3–6 items. */
  challenges: Item[];
  /** What EalSuite gives them. 4–8 items, each paired with a screenshot crop where one fits. */
  capabilities: (Item & { crop?: CropId })[];
  /** Industry pages: the document flow, 4–5 short steps. */
  flow?: string[];
  /** How the work runs day to day, step by step, from documented features only (docs.ealsuite.com). */
  workflow?: { nav: string; title: string; lead: string; steps: Item[] };
  /** Modules this audience typically uses, by name. */
  modules: string[];
  /** Outcomes, 3 items. `value` only when the old page states a real figure. */
  benefits: (Item & { value?: string })[];
  faqs: Faq[];
  /** Verbatim customer quotes from the old page, if any. */
  testimonials?: { quote: string; name: string; role?: string; company: string; /** Verbatim English, when `quote` is a translation. */ original?: string }[];
};

export type FeatureModule = {
  id: string; // anchor, e.g. "sales"
  name: string;
  summary: string;
  features: Item[];
  crop?: CropId;
  docs?: string; // docs.ealsuite.com path
};

/** Arabic pages keep only the words of a page's <head>; URLs, images and schema are derived from the English page. */
export type SeoText = { title: string; description: string };

/** Arabic copy of a solution page. Slug, kind and customer quotes (verbatim, English) come from the English page. */
export type ArSolutionPage = Omit<SolutionPage, "seo" | "kind" | "testimonials"> & { seo: SeoText };
