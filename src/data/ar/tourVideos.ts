// Arabic copy for the videos on /ar/product-tour/ (same shape as src/data/tourVideos.ts).
import { tourVideos as en, type TourVideo } from "../tourVideos";

export const videoText: typeof import("../tourVideos").videoText = {
  overview: "نظرة عامة",
  walkthrough: { eyebrow: "جولة كاملة", title: "من أول عميل إلى إقرار ضريبة القيمة المضافة" },
  workflows: { eyebrow: "دورات العمل", title: "العمل اليومي من البداية إلى النهاية" },
  chapters: "الفصول",
  screens: { eyebrow: "الشاشات", title: "الشاشات التي ستستخدمها كل يوم" },
  langNote: "الفيديوهات باللغة الإنجليزية.",
};

const tr = (v: TourVideo, title: string, text: string, chapters?: string[]): TourVideo => ({
  ...v, title, text, chapters: chapters && v.chapters?.map((c, i) => ({ ...c, label: chapters[i] })),
});

export const tourVideos: typeof en = {
  overview: tr(en.overview, "EalSuite في لمحة",
    "المبيعات والمشتريات والمخزون وضريبة القيمة المضافة والمالية في نظام سحابي واحد، مصمم لطريقة عمل الشركات في الإمارات."),
  walkthrough: tr(en.walkthrough, "من أول عميل إلى إقرار ضريبة القيمة المضافة",
    "عميل ومنتج جديدان، وعرض سعر يتحول إلى فاتورة مسددة، وإعادة طلب، والتقارير التي تتغذى من كل ذلك.",
    ["لوحة المعلومات", "عميل جديد", "منتج جديد ورصيد افتتاحي", "من عرض السعر إلى الفاتورة الضريبية", "استلام الدفعة", "أمر شراء", "المخزون حسب المستودع", "إقرار ضريبة القيمة المضافة 201", "الأرباح والخسائر والميزانية العمومية"]),
  workflows: [
    tr(en.workflows[0], "من عرض السعر إلى التحصيل", "عرض سعر، فأمر بيع، فتسليم، ففاتورة ضريبية تُسدَّد بشيك مؤجل."),
    tr(en.workflows[1], "من الشراء إلى الدفع", "أمر شراء، فاستلام البضاعة، ففاتورة المورد تُسدَّد بتحويل بنكي."),
    tr(en.workflows[2], "من عميل محتمل إلى عميل", "عميل محتمل جديد، وزيارة موقع، وعرض سعر يتحول إلى عميل."),
  ],
};
