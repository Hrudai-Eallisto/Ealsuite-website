// Zoomed-in regions of the real EalSuite screenshots, used as product visuals next to
// feature copy. Boxes are [x, y, width, height] in the source image's own pixels.
import type { CropId } from "./pages/types";

type Source = { src: string; w: number; h: number };
const S = {
  dashboard: { src: "/images/product/dashboard", w: 1800, h: 874 },
  cashFlow: { src: "/images/product/cash-flow", w: 1785, h: 881 },
  pnl: { src: "/images/product/profit-and-loss", w: 1810, h: 869 },
  aging: { src: "/images/product/aging-and-leads", w: 1808, h: 870 },
  sales: { src: "/images/product/sales-vs-purchases", w: 1785, h: 881 },
  balances: { src: "/images/product/balances-top-lists", w: 1797, h: 875 },
  dirham: { src: "/images/product/dirham-symbol", w: 1797, h: 875 },
} satisfies Record<string, Source>;

export type Crop = Source & { box: [number, number, number, number]; alt: string };

export const crops: Record<CropId, Crop> = {
  dashboard: { ...S.dashboard, box: [0, 0, 1800, 874], alt: "EalSuite dashboard" },
  cashCards: { ...S.dashboard, box: [228, 124, 1010, 176], alt: "Cash in and cash out cards with change against last period" },
  cheques: { ...S.dashboard, box: [228, 300, 1560, 322], alt: "Outstanding cheques table with bank, payee and amount" },
  sidebar: { ...S.dashboard, box: [0, 56, 230, 818], alt: "EalSuite module menu" },
  cashFlow: { ...S.cashFlow, box: [250, 96, 1525, 785], alt: "Daily cash flow chart with cash in, cash out and net" },
  profitLoss: { ...S.pnl, box: [16, 86, 1780, 770], alt: "Profit and loss by month for three years" },
  receivables: { ...S.aging, box: [14, 80, 888, 408], alt: "Receivables by age" },
  payables: { ...S.aging, box: [908, 80, 890, 408], alt: "Payables by age" },
  leadStages: { ...S.aging, box: [14, 498, 888, 360], alt: "Leads by stage" },
  lostLeads: { ...S.aging, box: [908, 498, 890, 360], alt: "Lost leads by stage" },
  salesPurchases: { ...S.sales, box: [14, 74, 1760, 594], alt: "Daily invoices against purchases" },
  leadKpis: { ...S.sales, box: [14, 676, 1760, 196], alt: "Open, won and lost lead cards" },
  balances: { ...S.balances, box: [12, 74, 886, 372], alt: "Account balances in AED" },
  topItems: { ...S.balances, box: [900, 74, 888, 372], alt: "Top selling items" },
  topCustomers: { ...S.balances, box: [12, 452, 886, 300], alt: "Top customers by sales" },
  topSuppliers: { ...S.balances, box: [900, 452, 888, 300], alt: "Top suppliers by spend" },
  latestCashIn: { ...S.dirham, box: [52, 508, 846, 356], alt: "Latest cash received, with the dirham symbol" },
  latestCashOut: { ...S.dirham, box: [906, 508, 836, 356], alt: "Latest payments, with the dirham symbol" },
};
