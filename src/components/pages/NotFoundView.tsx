// "Page not found" content, in English (/404.html) or Arabic (/ar/page-not-found/, which the server
// shows for missing addresses under /ar/: see public/ar/.htaccess).
import Seo from "@/components/Seo";
import { content } from "@/i18n/content";
import { ogLocale, type Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "@/components/site/ui.module.css";

const TEXT = {
  en: {
    title: "Page not found",
    lead: "The page may have moved or no longer exists. These links may help.",
    home: "Return to home",
    contact: "Contact us",
    help: "Help centre",
  },
  ar: {
    title: "الصفحة غير موجودة",
    lead: "ربما نُقلت هذه الصفحة أو لم تعد موجودة. قد تساعدك الروابط التالية.",
    home: "العودة إلى الصفحة الرئيسية",
    contact: "تواصل معنا",
    help: "مركز المساعدة",
  },
};

export default function NotFoundView({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { L, site, t } = content(locale);
  const x = TEXT[locale];
  const title = `${x.title} | EalSuite`;
  const popular = [
    { label: t.footer.features, href: L("/features/") },
    site.sizes[1],
    site.industries[0],
    { label: x.help, href: L("/support/") },
  ];
  return (
    <>
      <Seo
        title={title}
        meta={[
          { name: "robots", content: "follow, noindex" },
          { property: "og:locale", content: ogLocale(locale) },
          { property: "og:title", content: title },
          { property: "og:site_name", content: "EalSuite" },
        ]}
        canonical={null}
        schema={null}
      />
      <main id="main">
        <section className={s.hero} style={{ minHeight: "60vh" }}>
          <div className={`${s.wrap} ${s.heroCenter}`}>
            <div className={s.heroCopy}>
              <h1 className={s.h1}>{x.title}</h1>
              <p className={s.heroLead}>{x.lead}</p>
              <ul className={s.siblings} style={{ width: "100%", marginTop: 12 }}>
                {popular.map((l) => <li key={l.href}><a href={l.href}>{l.label}<span aria-hidden="true" className="flip-rtl">→</span></a></li>)}
              </ul>
              <div className={s.buttons} style={{ marginTop: 12 }}>
                <a className={s.btnPrimary} href={L("/")}>{x.home}</a>
                <a className={s.btnSecondary} href={L("/contact/")}>{x.contact}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
