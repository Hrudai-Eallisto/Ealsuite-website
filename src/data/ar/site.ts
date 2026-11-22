// Arabic navigation, footer and shared lists (src/data/site.ts). Same shape as the English file; only the words differ.
// Keep every key, id, slug, href, crop and number exactly as it is.
import type { Link } from "../site";

export const startPoints: { title: string; text: string; href: string }[] = [
  {
    "title": "الانتقال من Tally أو جداول البيانات",
    "text": "استورد بياناتك الحالية واحتفظ باختصارات مشابهة لـ Tally.",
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
    "text": "للمقاولين وشركات الخدمات التي تعمل بنظام المشاريع.",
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
      "BOM",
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
      "سجل الدوام",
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
    "note": "مبيعات نقاط البيع والمخزون والضريبة",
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
    "note": "الوحدات وعقود الإيجار والإيجارات",
    "flow": [
      "الوحدة",
      "عقد الإيجار",
      "سجل الإيجارات",
      "التحصيل"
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
    "note": "أوامر الشراء والاستلام والفواتير"
  },
  {
    "label": "المخزون",
    "href": "/features/#inventory",
    "note": "المستودعات والدفعات والأرقام التسلسلية"
  },
  {
    "label": "المحاسبة",
    "href": "/features/#accounting",
    "note": "دفاتر الأستاذ والبنوك والشيكات"
  },
  {
    "label": "العملاء المحتملون",
    "href": "/features/#sales",
    "note": "مسار المبيعات وتتبع المتابعات"
  },
  {
    "label": "التقارير",
    "href": "/features/#reports",
    "note": "لوحات معلومات وتقارير لحظية"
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
    "href": "https://docs.ealsuite.com/docs/intro",
    "note": "أدلة الوحدات والمراجع",
    "external": true
  },
  {
    "label": "ملاحظات الإصدار",
    "href": "https://docs.ealsuite.com/docs/release-notes",
    "note": "أحدث تحديثات المنتج",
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

/** Addresses stay in English (postal addresses). Translate city, country and name. */
export const offices: { city: string; country: string; name: string; address: string }[] = [
  {
    "city": "دبي",
    "country": "الإمارات العربية المتحدة",
    "name": "Eallisto General Trading L.L.C",
    "address": "YZ Building, Office B-307, Al Goze Third, Dubai"
  },
  {
    "city": "كوجيكود",
    "country": "الهند",
    "name": "المكتب الرئيسي",
    "address": "Door No. 2610, 6th Floor, Tower 2, HiLITE Business Park, HiLITE City, NH 66 Bypass, Thondayad, Kozhikode, Kerala 673014"
  },
  {
    "city": "بنغالورو",
    "country": "الهند",
    "name": "المبيعات والعمليات",
    "address": "WeWork Latitude, 9th Floor, RMZ Latitude Commercial, Bellary Road, Hebbal, Bengaluru, Karnataka 560024"
  },
  {
    "city": "بنغالورو",
    "country": "الهند",
    "name": "مكتب كارناتاكا",
    "address": "No. 15B, Ground Floor, Mamdev Mansion, 18th Cross, Amruthahalli Main Road, Bengaluru, Karnataka 560092"
  }
];

export const metrics: { value: string; label: string }[] = [
  {
    "value": "1.5M+",
    "label": "فاتورة إلكترونية معالَجة"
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
