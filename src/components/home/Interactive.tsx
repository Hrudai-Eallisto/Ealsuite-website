"use client";

// Interactive block on the home page: the bilingual invoice.
import { useState } from "react";
import type { HomeContent } from "@/data/home";
import { Stamp, paper } from "@/components/art/Art";
import s from "./home.module.css";

/* ---------- bilingual invoice ---------- */
const L = {
  en: { title: "Tax Invoice", no: "Invoice no.", date: "Date", to: "Bill to", trn: "TRN", item: "Item", qty: "Qty", amount: "Amount (AED)", sub: "Subtotal", vat: "VAT 5%", total: "Total (AED)", items: ["Energy Meter 3 Phase", "PVC Cable 4 Sqmm"], cust: "Al Falah General Trading LLC" },
  ar: { title: "فاتورة ضريبية", no: "رقم الفاتورة", date: "التاريخ", to: "فاتورة إلى", trn: "الرقم الضريبي", item: "الصنف", qty: "الكمية", amount: "المبلغ (درهم)", sub: "المجموع الفرعي", vat: "ضريبة القيمة المضافة 5%", total: "الإجمالي (درهم)", items: ["عداد طاقة ثلاثي الطور", "كابل PVC مقاس 4 مم²"], cust: "الفلاح للتجارة العامة ذ.م.م" },
};

export function BilingualInvoice({ label = "Invoice language", start = "en" }: { label?: string; start?: "en" | "ar" }) {
  const [lang, setLang] = useState<"en" | "ar">(start);
  const t = L[lang];
  return (
    <div className={s.inv}>
      <div className={s.invToggle} role="group" aria-label={label}>
        <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">English</button>
        <button type="button" aria-pressed={lang === "ar"} onClick={() => setLang("ar")} lang="ar">عربي</button>
      </div>
      <div className={paper.wrap}>
      <div className={`${s.invPaper} ${paper.sheet}`} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} key={lang}>
        <div className={s.invHead}>
          <span className={s.invTitle}>{t.title}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/Ealsuit-Logo-248.webp" alt="" width={92} height={24} />
        </div>
        <dl className={s.invMeta}>
          <div><dt>{t.no}</dt><dd>INV-2026-04812</dd></div>
          <div><dt>{t.date}</dt><dd>12/10/2026</dd></div>
          <div><dt>{t.to}</dt><dd>{t.cust}</dd></div>
          <div><dt>{t.trn}</dt><dd>100XXXXXXXXX003</dd></div>
        </dl>
        <table className={s.invTable}>
          <thead><tr><th>{t.item}</th><th>{t.qty}</th><th>{t.amount}</th></tr></thead>
          <tbody>
            <tr><td>{t.items[0]}</td><td>25</td><td>12,250.00</td></tr>
            <tr><td>{t.items[1]}</td><td>50</td><td>5,250.00</td></tr>
          </tbody>
        </table>
        <dl className={s.invTotals}>
          <div><dt>{t.sub}</dt><dd>17,500.00</dd></div>
          <div><dt>{t.vat}</dt><dd>875.00</dd></div>
          <div className={s.invGrand}><dt>{t.total}</dt><dd>18,375.00</dd></div>
        </dl>
        <Stamp label={lang === "ar" ? "مدفوع" : "PAID"} date="14 OCT 2026" className={s.invStamp} />
      </div>
      </div>
    </div>
  );
}
