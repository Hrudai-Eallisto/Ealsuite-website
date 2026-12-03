// Arabic navigation, footer and shared lists (src/data/site.ts). Same shape as the English file; only the words differ.
// Keep every key, id, slug, href, crop and number exactly as it is.
import type { Link } from "../site";

export const startPoints: { title: string; text: string; href: string }[] = [
  {
    "title": "الانتقال من Tally أو جداول البيانات",
    "text": "انقل بياناتك واحتفظ باختصارات مشابهة لـ Tally.",
    "href": "/erp-software-for-smes-in-uae/"
  },
  {
    "title": "الاستعداد للفوترة الإلكترونية",
    "text": "متطلبات الفوترة الإلكترونية في الإمارات وموعد تطبيقها.",
    "href": "/blog/uae-e-invoicing-guide/"
  },
  {
    "title": "إدارة المخزون عبر الفروع",
    "text": "المستودعات والتحويلات وتتبع الدفعات والأرقام التسلسلية.",
    "href": "/trading-and-wholesale-distribution-erp-uae/"
  },
  {
    "title": "فوترة المشاريع وضبط التكاليف",
    "text": "للمقاولين وشركات الخدمات القائمة على المشاريع.",
    "href": "/professional-services-erp-uae/"
  }
];

export const sizes: Link[] = [
  {
    "label": "الشركات الناشئة",
    "href": "/erp-software-for-startups-in-uae/",
    "note": "عمليات منظمة من اليوم الأول"
  },
  {
    "label": "الشركات الصغيرة والمتوسطة",
    "href": "/erp-software-for-smes-in-uae/",
    "note": "بديل لجداول البيانات وTally"
  },
  {
    "label": "الشركات المتوسطة",
    "href": "/erp-software-for-medium-businesses-in-uae/",
    "note": "الفروع والاعتمادات والموارد البشرية"
  },
  {
    "label": "الشركات الكبيرة",
    "href": "/erp-software-for-large-businesses-in-uae/",
    "note": "إدارة متعددة الشركات"
  }
];

export const industries: (Link & { flow: string[] })[] = [
  {
    "label": "التجارة والجملة",
    "href": "/trading-and-wholesale-distribution-erp-uae/",
    "note": "المخزون والبيع المتنقل والشحن",
    "flow": [
      "الطلب",
      "تحميل الشاحنة",
      "التسليم",
      "الفاتورة"
    ]
  },
  {
    "label": "التصنيع",
    "href": "/manufacturing-erp-uae/",
    "note": "قوائم المواد والإنتاج",
    "flow": [
      "المواد الخام",
      "قائمة المواد",
      "الإنتاج",
      "المنتجات التامة"
    ]
  },
  {
    "label": "الخدمات المهنية",
    "href": "/professional-services-erp-uae/",
    "note": "المشاريع والوقت القابل للفوترة",
    "flow": [
      "المقترح",
      "المشروع",
      "سجل ساعات العمل",
      "الفاتورة"
    ]
  },
  {
    "label": "المقاولات",
    "href": "/construction-projects-erp-uae/",
    "note": "تكاليف المشاريع ونسب الإنجاز",
    "flow": [
      "التقدير",
      "المشروع",
      "فاتورة مرحلية",
      "المحتجزات"
    ]
  },
  {
    "label": "الخدمات المالية",
    "href": "/erp-for-financial-services-uae/",
    "note": "سجلات التدقيق والاعتمادات",
    "flow": [
      "الطلب",
      "الاعتماد",
      "الترحيل",
      "سجل التدقيق"
    ]
  },
  {
    "label": "التجزئة",
    "href": "/erp-for-retail-uae/",
    "note": "مبيعات نقاط البيع والمخزون وضريبة القيمة المضافة",
    "flow": [
      "الشراء",
      "المخزون",
      "فاتورة تجزئة",
      "الإقرار الضريبي"
    ]
  },
  {
    "label": "البرمجيات والاشتراكات",
    "href": "/saas-subscription-erp-uae/",
    "note": "الفوترة الدورية",
    "flow": [
      "الخطة",
      "الاشتراك",
      "الفاتورة",
      "التجديد"
    ]
  },
  {
    "label": "العقارات",
    "href": "/real-estate/",
    "note": "المشاريع والحسابات وضريبة القيمة المضافة",
    "flow": [
      "المشروع",
      "التكاليف",
      "الفاتورة",
      "إقرار ضريبة القيمة المضافة"
    ]
  }
];

export const products: Link[] = [
  {
    "label": "المبيعات",
    "href": "/features/#sales",
    "note": "عروض الأسعار وأوامر البيع والفواتير الضريبية"
  },
  {
    "label": "المشتريات",
    "href": "/features/#purchase",
    "note": "أوامر الشراء والاستلام وفواتير الموردين"
  },
  {
    "label": "المخزون",
    "href": "/features/#inventory",
    "note": "المستودعات والدفعات والأرقام التسلسلية"
  },
  {
    "label": "التصنيع",
    "href": "/features/#manufacturing",
    "note": "قوائم المواد وأوامر التصنيع"
  },
  {
    "label": "المحاسبة",
    "href": "/features/#accounting",
    "note": "دفاتر الأستاذ والبنوك والشيكات"
  },
  {
    "label": "المشاريع",
    "href": "/features/#projects",
    "note": "الميزانيات والمهام والتقدم"
  },
  {
    "label": "الموارد البشرية والرواتب",
    "href": "/features/#hr",
    "note": "سجلات الموظفين والإجازات والرواتب"
  },
  {
    "label": "العملاء المحتملون",
    "href": "/features/#sales",
    "note": "مسار المبيعات والمتابعات"
  },
  {
    "label": "التقارير",
    "href": "/features/#reports",
    "note": "لوحات معلومات وتقارير مباشرة"
  },
  {
    "label": "واجهة API والتكاملات",
    "href": "/features/#integrations",
    "note": "اربط برامجك الأخرى"
  }
];

export const resources: Link[] = [
  {
    "label": "المدونة",
    "href": "/blog/",
    "note": "أدلة وأخبار المنتج"
  },
  {
    "label": "مركز المساعدة",
    "href": "/support/",
    "note": "الدعم وحل المشكلات"
  }
];

export const forCustomers: Link[] = [
  {
    "label": "التوثيق",
    "href": "https://docs.ealsuite.com/docs/intro/",
    "note": "أدلة الوحدات والمراجع",
    "external": true
  },
  {
    "label": "ملاحظات الإصدار",
    "href": "https://docs.ealsuite.com/docs/release-notes/",
    "note": "أحدث تحديثات المنتج",
    "external": true
  },
  {
    "label": "توثيق API",
    "href": "https://docs.ealsuite.com/docs/developer/api/overview/",
    "note": "اربط أنظمتك بـ EalSuite",
    "external": true
  },
  {
    "label": "الدعم",
    "href": "/support/",
    "note": "تواصل مع فريق الدعم"
  }
];

export const company: Link[] = [
  {
    "label": "من نحن",
    "href": "/about/"
  },
  {
    "label": "اتصل بنا",
    "href": "/contact/"
  }
];

/** Office addresses in Arabic; building and company names stay in Latin script. */
export const offices: { city: string; country: string; name: string; address: string }[] = [
  {
    "city": "دبي",
    "country": "الإمارات العربية المتحدة",
    "name": "Eallisto General Trading L.L.C",
    "address": "مبنى YZ، مكتب B-307، القوز الثالثة، دبي"
  },
  {
    "city": "كوجيكود",
    "country": "الهند",
    "name": "المكتب الرئيسي",
    "address": "باب رقم 2610، الطابق السادس، البرج 2، مجمّع HiLITE للأعمال، مدينة HiLITE، الطريق الالتفافي NH 66، ثوندايد، كوجيكود، ولاية كيرالا 673014"
  },
  {
    "city": "بنغالورو",
    "country": "الهند",
    "name": "المبيعات والعمليات",
    "address": "WeWork Latitude، الطابق التاسع، RMZ Latitude Commercial، طريق بيلاري، هيبال، بنغالورو، ولاية كارناتاكا 560024"
  },
  {
    "city": "بنغالورو",
    "country": "الهند",
    "name": "مكتب كارناتاكا",
    "address": "رقم 15B، الطابق الأرضي، Mamdev Mansion، الشارع الفرعي 18، طريق أمروثاهالي الرئيسي، بنغالورو، ولاية كارناتاكا 560092"
  }
];

export const metrics: { value: string; label: string }[] = [
  {
    "value": "1.5M+",
    "label": "فاتورة صادرة"
  },
  {
    "value": "2,860+",
    "label": "مشروع مُدار"
  },
  {
    "value": "4.4K+",
    "label": "موظف مُسجَّل"
  },
  {
    "value": "834",
    "label": "إجمالي المستخدمين"
  },
  {
    "value": "42",
    "label": "عملة مدعومة"
  },
  {
    "value": "1.3 TB",
    "label": "بيانات مُدارة"
  }
];

/**
 * Arabic translations of the customer quotes, shown on Arabic pages with the verbatim English original
 * beneath. `match` is the opening of the English quote (the same quotes appear on several pages).
 */
export const quoteTranslations: { match: string; quote: string }[] = [
  {
    match: "It seems crazy to imagine",
    quote: "يبدو من الغريب اليوم أن نتذكر قائمة المهام الطويلة التي كانت أمامنا قبل EalSuite. بفضل المنصة رفعنا كفاءتنا بنسبة 70%. أصبحوا شريكنا في توسيع أعمالنا وتحقيق نتائج أسرع.",
  },
  {
    match: "Thanks to EalSuite, who helps us",
    quote: "شكرًا لـ EalSuite الذي يساعدنا على التنفيذ وكسب العملاء دون إرسال مهندسين إلى الموقع. تتيح لنا ميزة المشاريع تقديم إدارة بمستوى المؤسسات الكبيرة، وهذا ما يميّزنا ويساعدنا على كسب المزيد من الأعمال.",
  },
  {
    match: "I learned with EalSuite",
    quote: "تعلّمت مع EalSuite كيف أحتضن النجاح في كل خطوة. يعمل المنتج دون أي أخطاء، والدعم ممتاز. نحصل منهم على خدمة جيدة جدًا.",
  },
];

/** Labels around translated quotes. */
export const quoteLabels = { original: "النص الأصلي بالإنجليزية", role: { "Managing Director": "المدير العام" } as Record<string, string>, metric: { "higher efficiency": "زيادة في الكفاءة" } as Record<string, string> };
