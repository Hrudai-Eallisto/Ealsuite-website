// Privacy policy and terms of service, in English or Arabic. The Arabic pages show a translation
// with a note that the English text prevails if the two differ.
import Seo from "@/components/Seo";
import { PrivacyBody, privacySeo } from "@/components/legal/Privacy";
import { TermsBody, termsSeo } from "@/components/legal/Terms";
import { PrivacyBodyAr } from "@/components/legal/PrivacyAr";
import { TermsBodyAr } from "@/components/legal/TermsAr";
import { content } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { localizeSeo } from "@/i18n/seo";
import { setLocale } from "@/i18n/server";
import legal from "@/components/site/legal.module.css";

const AR = {
  privacy: { title: "سياسة الخصوصية: كيف نحمي بياناتك | EalSuite", description: "اطّلع على سياسة الخصوصية في EalSuite لمعرفة كيف نتعامل مع المعلومات التي تشاركها معنا ونحميها، والتزامنا بعدم بيع بياناتك أو منحها لأي طرف." },
  terms: { title: "شروط الخدمة لاستخدام EalSuite | EalSuite", description: "اطّلع على شروط الخدمة التي تحكم استخدام موقع EalSuite ونظام ERP السحابي، بما في ذلك الحسابات والاستخدام المقبول والملكية الفكرية وحدود المسؤولية." },
};

export default function LegalPage({ locale, kind }: { locale: Locale; kind: "privacy" | "terms" }) {
  setLocale(locale);
  const { t } = content(locale);
  const seo = localizeSeo(kind === "privacy" ? privacySeo : termsSeo, locale, locale === "ar" ? AR[kind] : undefined);
  const Body = locale === "ar" ? (kind === "privacy" ? PrivacyBodyAr : TermsBodyAr) : kind === "privacy" ? PrivacyBody : TermsBody;
  return (
    <>
      <Seo {...seo} />
      <main id="main" className={legal.doc}>
        {locale === "ar" && <p className={legal.note}>{t.legalNote}</p>}
        <div><Body /></div>
      </main>
    </>
  );
}
