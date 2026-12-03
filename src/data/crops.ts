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

/** `box`: the crop on large screens. `m`: a tighter crop for phones (≤ 560px), so text stays readable. `caption`: one line on what it shows. */
export type Crop = Source & { box: [number, number, number, number]; alt: string; caption: string; m?: [number, number, number, number] };

export const crops: Record<CropId, Crop> = {
  dashboard: { ...S.dashboard, box: [0, 0, 1800, 900], alt: "EalSuite dashboard", caption: "Cash in, cash out and cheques due, on one screen", m: [236, 150, 770, 192] },
  cashCards: { ...S.dashboard, box: [236, 150, 770, 192], alt: "Cash in and cash out cards with change against last period", caption: "Cash in and out this quarter, against last period" },
  cheques: { ...S.dashboard, box: [236, 352, 1548, 390], alt: "Outstanding cheques table with cheque date, account, payer and amount", caption: "Post-dated cheques due, with payer and amount", m: [1060, 420, 700, 230] },
  sidebar: { ...S.dashboard, box: [0, 56, 224, 790], alt: "EalSuite module menu", caption: "Every module in one menu" },
  cashFlow: { ...S.cashFlow, box: [236, 76, 1548, 790], alt: "Daily cash flow chart with cash in, cash out and net", caption: "Daily cash in and out, and the net position" },
  profitLoss: { ...S.pnl, box: [236, 76, 1548, 790], alt: "Profit and loss by month for three years", caption: "Profit by month, compared across three years" },
  receivables: { ...S.aging, box: [236, 76, 768, 388], alt: "Receivables by age", caption: "What customers owe, by how overdue it is" },
  payables: { ...S.aging, box: [1016, 76, 768, 388], alt: "Payables by age", caption: "What you owe suppliers, by how overdue it is" },
  leadStages: { ...S.leads, box: [236, 352, 768, 388], alt: "Leads by stage", caption: "Open leads at each stage of the pipeline" },
  lostLeads: { ...S.leads, box: [1016, 352, 768, 388], alt: "Lost leads by stage", caption: "Where leads are lost, stage by stage" },
  salesPurchases: { ...S.sales, box: [236, 76, 1548, 790], alt: "Daily invoices against purchases", caption: "Daily sales invoices against purchases" },
  leadKpis: { ...S.leads, box: [236, 150, 1160, 192], alt: "Open, won and lost lead cards", caption: "Open, won and lost leads at a glance", m: [236, 150, 770, 192] },
  balances: { ...S.balances, box: [236, 76, 768, 388], alt: "Account balances in AED", caption: "Bank and cash balances in AED", m: [236, 140, 760, 180] },
  topItems: { ...S.balances, box: [1016, 76, 768, 388], alt: "Top selling items", caption: "Best-selling items in the last 30 days" },
  topCustomers: { ...S.balances, box: [236, 476, 768, 388], alt: "Top customers by sales", caption: "Top customers by sales in the last 30 days" },
  topSuppliers: { ...S.balances, box: [1016, 476, 768, 388], alt: "Top suppliers by spend", caption: "Top suppliers by spend in the last 30 days" },
  latestCashIn: { ...S.dirham, box: [236, 467, 768, 388], alt: "Latest cash received, with the dirham symbol", caption: "Latest payments received, in dirhams" },
  latestCashOut: { ...S.dirham, box: [1016, 467, 768, 388], alt: "Latest payments, with the dirham symbol", caption: "Latest payments made, in dirhams" },
  quoteConvert: { ...S.quote, box: [600, 118, 1184, 500], alt: "Accepted quote with the Convert menu: to invoice, sales order or delivery note", caption: "Turn an accepted quote into an order, delivery or invoice", m: [1080, 130, 440, 170] },
  taxInvoice: { ...S.invoice, box: [236, 118, 1548, 740], alt: "Tax invoice with company TRN, place of supply and 5% VAT per line", caption: "A tax invoice with your TRN, place of supply and 5% VAT", m: [1180, 200, 604, 420] },
  pdcCheques: { ...S.pdc, box: [250, 80, 1520, 600], alt: "Outstanding post-dated cheques with cheque date, bank account and payer", caption: "Every post-dated cheque, its due date and payer", m: [1060, 280, 540, 340] },
  vat201: { ...S.vat, box: [236, 222, 1548, 646], alt: "VAT 201 return with standard-rated supplies by emirate and reverse charge", caption: "VAT 201 figures by emirate, from your transactions", m: [250, 240, 640, 350] },
  purchaseOrder: { ...S.po, box: [236, 118, 1548, 740], alt: "Purchase order to a supplier with VAT and payment terms", caption: "A purchase order with VAT and payment terms", m: [1180, 200, 604, 380] },
  inventoryWarehouse: { ...S.inventory, box: [236, 76, 768, 388], alt: "Stock value by warehouse", caption: "Stock value held in each warehouse" },
  stockAlert: { ...S.inventory, box: [236, 476, 1548, 388], alt: "Items below their stock alert level, with the shortage gap", caption: "Items below their reorder level, and the shortfall", m: [430, 550, 720, 190] },
  warehouseStock: { ...S.warehouse, box: [236, 330, 1564, 560], alt: "Stock by item and warehouse with quantity and average cost", caption: "Stock and average cost per item and warehouse", m: [430, 350, 770, 300] },
  projectTiles: { ...S.project, box: [236, 80, 1548, 360], alt: "Project estimate, budget, amount received and amount used", caption: "Project estimate, budget, amount received and spent", m: [236, 80, 760, 330] },
  projectList: { ...S.projects, box: [236, 140, 1548, 440], alt: "Projects with customer, manager, due date and status", caption: "Every project with its customer, due date and status", m: [270, 260, 760, 220] },
  payroll: { ...S.payroll, box: [236, 140, 1548, 560], alt: "Monthly payroll cycles by employee category with approval status", caption: "Monthly payroll runs and their approval status", m: [280, 270, 700, 290] },
  reconciliation: { ...S.accounting, box: [236, 676, 1548, 224], alt: "Bank reconciliation status by account, tax payable and unreconciled items", caption: "How much of each bank account is reconciled", m: [236, 676, 760, 224] },
  balanceSheet: { ...S.balanceSheet, box: [236, 180, 1548, 640], alt: "Balance sheet with assets, PDCs received, closing stock and liabilities", caption: "Balance sheet, including PDCs received and stock" },
  retailInvoice: { ...S.retail, box: [236, 118, 1548, 740], alt: "Paid retail invoice for a walk-in customer", caption: "A paid retail invoice for a walk-in customer", m: [1180, 200, 604, 420] },
};
