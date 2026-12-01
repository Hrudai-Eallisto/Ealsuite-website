// Zoomed-in regions of the real EalSuite screenshots, used as product visuals next to
// feature copy. Boxes are [x, y, width, height] in the source image's own pixels.
// Screens: the UAE demo workspace (fictional company "Waha Crest"), captured by
// design/erp-capture/capture/ at 1800×900. Raw PNGs: design/erp-capture/shots/uae/raw/.
import type { CropId } from "./pages/types";

type Source = { src: string; w: number; h: number };
const img = (name: string): Source => ({ src: `/images/product/${name}`, w: 1800, h: 900 });
const S = {
  dashboard: img("dashboard"),
  cashFlow: img("cash-flow"),
  pnl: img("profit-and-loss"),
  aging: img("receivables-payables"),
  sales: img("sales-vs-purchases"),
  balances: img("balances-top-lists"),
  dirham: img("dirham-symbol"),
  quote: img("quote-convert"),
  invoice: img("tax-invoice"),
  pdc: img("pdc-cheques"),
  vat: img("vat-201"),
  po: img("purchase-order"),
  inventory: img("inventory-dashboard"),
  warehouse: img("warehouse-stock"),
  project: img("project-dashboard"),
  projects: img("project-list"),
  leads: img("leads-dashboard"),
  payroll: img("payroll-cycles"),
  accounting: img("bank-reconciliation"),
  balanceSheet: img("balance-sheet"),
  retail: img("retail-invoice"),
} satisfies Record<string, Source>;

export type Crop = Source & { box: [number, number, number, number]; alt: string };

export const crops: Record<CropId, Crop> = {
  dashboard: { ...S.dashboard, box: [0, 0, 1800, 900], alt: "EalSuite dashboard" },
  cashCards: { ...S.dashboard, box: [236, 150, 770, 192], alt: "Cash in and cash out cards with change against last period" },
  cheques: { ...S.dashboard, box: [236, 352, 1548, 390], alt: "Outstanding cheques table with cheque date, account, payer and amount" },
  sidebar: { ...S.dashboard, box: [0, 56, 224, 790], alt: "EalSuite module menu" },
  cashFlow: { ...S.cashFlow, box: [236, 76, 1548, 790], alt: "Daily cash flow chart with cash in, cash out and net" },
  profitLoss: { ...S.pnl, box: [236, 76, 1548, 790], alt: "Profit and loss by month for three years" },
  receivables: { ...S.aging, box: [236, 76, 768, 388], alt: "Receivables by age" },
  payables: { ...S.aging, box: [1016, 76, 768, 388], alt: "Payables by age" },
  leadStages: { ...S.leads, box: [236, 352, 768, 388], alt: "Leads by stage" },
  lostLeads: { ...S.leads, box: [1016, 352, 768, 388], alt: "Lost leads by stage" },
  salesPurchases: { ...S.sales, box: [236, 76, 1548, 790], alt: "Daily invoices against purchases" },
  leadKpis: { ...S.leads, box: [236, 150, 1160, 192], alt: "Open, won and lost lead cards" },
  balances: { ...S.balances, box: [236, 76, 768, 388], alt: "Account balances in AED" },
  topItems: { ...S.balances, box: [1016, 76, 768, 388], alt: "Top selling items" },
  topCustomers: { ...S.balances, box: [236, 476, 768, 388], alt: "Top customers by sales" },
  topSuppliers: { ...S.balances, box: [1016, 476, 768, 388], alt: "Top suppliers by spend" },
  latestCashIn: { ...S.dirham, box: [236, 467, 768, 388], alt: "Latest cash received, with the dirham symbol" },
  latestCashOut: { ...S.dirham, box: [1016, 467, 768, 388], alt: "Latest payments, with the dirham symbol" },
  quoteConvert: { ...S.quote, box: [600, 118, 1184, 500], alt: "Accepted quote with the Convert menu: to invoice, sales order or delivery note" },
  taxInvoice: { ...S.invoice, box: [236, 118, 1548, 740], alt: "Tax invoice with company TRN, place of supply and 5% VAT per line" },
  pdcCheques: { ...S.pdc, box: [250, 80, 1520, 600], alt: "Outstanding post-dated cheques with cheque date, bank account and payer" },
  vat201: { ...S.vat, box: [236, 222, 1548, 646], alt: "VAT 201 return with standard-rated supplies by emirate and reverse charge" },
  purchaseOrder: { ...S.po, box: [236, 118, 1548, 740], alt: "Purchase order to a supplier with VAT and payment terms" },
  inventoryWarehouse: { ...S.inventory, box: [236, 76, 768, 388], alt: "Stock value by warehouse" },
  stockAlert: { ...S.inventory, box: [236, 476, 1548, 388], alt: "Items below their stock alert level, with the shortage gap" },
  warehouseStock: { ...S.warehouse, box: [236, 330, 1564, 560], alt: "Stock by item and warehouse with quantity and average cost" },
  projectTiles: { ...S.project, box: [236, 80, 1548, 360], alt: "Project estimate, budget, amount received and amount used" },
  projectList: { ...S.projects, box: [236, 140, 1548, 440], alt: "Projects with customer, manager, due date and status" },
  payroll: { ...S.payroll, box: [236, 140, 1548, 560], alt: "Monthly payroll cycles by employee category with approval status" },
  reconciliation: { ...S.accounting, box: [236, 676, 1548, 224], alt: "Bank reconciliation status by account, tax payable and unreconciled items" },
  balanceSheet: { ...S.balanceSheet, box: [236, 180, 1548, 640], alt: "Balance sheet with assets, PDCs received, closing stock and liabilities" },
  retailInvoice: { ...S.retail, box: [236, 118, 1548, 740], alt: "Paid retail invoice for a walk-in customer" },
};
