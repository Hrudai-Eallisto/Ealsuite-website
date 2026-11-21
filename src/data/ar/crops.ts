// Arabic screenshot descriptions (alt text) (src/data/crops.ts). Same shape as the English file; only the words differ.
// Keep every key, id, slug, href, crop and number exactly as it is.
import type { CropId } from "../pages/types";

export const cropAlts: Record<CropId, string> = {
  "dashboard": "لوحة معلومات EalSuite",
  "cashCards": "بطاقات النقد الوارد والصادر مع التغير مقارنة بالفترة السابقة",
  "cheques": "جدول الشيكات القائمة مع البنك والمستفيد والمبلغ",
  "sidebar": "قائمة وحدات EalSuite",
  "cashFlow": "مخطط التدفق النقدي اليومي للنقد الوارد والصادر والصافي",
  "profitLoss": "الأرباح والخسائر شهريًا لثلاث سنوات",
  "receivables": "الذمم المدينة حسب العمر",
  "payables": "الذمم الدائنة حسب العمر",
  "leadStages": "العملاء المحتملون حسب المرحلة",
  "lostLeads": "العملاء المحتملون الخاسرون حسب المرحلة",
  "salesPurchases": "الفواتير اليومية مقارنة بالمشتريات",
  "leadKpis": "بطاقات العملاء المحتملين المفتوحين والرابحين والخاسرين",
  "balances": "أرصدة الحسابات بالدرهم",
  "topItems": "الأصناف الأكثر مبيعًا",
  "topCustomers": "أكبر العملاء حسب المبيعات",
  "topSuppliers": "أكبر الموردين حسب الإنفاق",
  "latestCashIn": "أحدث المقبوضات النقدية برمز الدرهم",
  "latestCashOut": "أحدث المدفوعات برمز الدرهم"
};
