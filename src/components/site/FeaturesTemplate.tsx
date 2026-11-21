// Features page: one section per module, with an in-page sidebar (Business Central style)
// and a real screenshot crop beside each module's feature list. English or Arabic.
import Seo from "@/components/Seo";
import InPageNav from "@/components/site/InPageNav";
import LogoStrip from "@/components/site/LogoStrip";
import { CtaBand, Faq, Head, PageHero, Section, Shot } from "@/components/site/ui";
import { content } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "./ui.module.css";

const DOCS = "https://docs.ealsuite.com/docs/";

export default function FeaturesTemplate({ locale = "en" }: { locale?: Locale }) {
  setLocale(locale);
  const { t, L, features } = content(locale);
  const { seo, hero, modules, faqs } = features;
  return (
    <>
      <Seo {...seo} />
      <main id="main">
        <PageHero title={hero.title} lead={hero.lead} crop="dashboard" secondary={{ label: t.talkToSales, href: L("/contact/") }} />
        <LogoStrip label={t.customers.label} text={t.customers.trusted} />
        <div className={s.sideLayout}>
          <InPageNav links={modules.map((m) => ({ id: m.id, label: m.name }))} title={t.onThisPage} cta={t.bookDemo} ctaHref={L("/contact/")} />
          <div className={s.sideMain}>
        {modules.map((m, i) => (
          <section key={m.id} id={m.id} className={`${s.section} ${i % 2 ? s.alt : s.white}`}>
            <div className={s.wrap}>
              <div className={`${s.module} ${m.crop ? "" : s.moduleNoShot}`}>
                <div className={s.moduleCopy}>
                  <span className={s.eyebrow}>{String(i + 1).padStart(2, "0")} · {m.name}</span>
                  <h2 className={s.h2}>{m.summary}</h2>
                  <ul className={s.moduleList}>
                    {m.features.map((f) => (
                      <li key={f.title}><b>{f.title}</b><span>{f.text}</span></li>
                    ))}
                  </ul>
                  {m.docs && <a className={s.textLink} href={`${DOCS}${m.docs}`} target="_blank" rel="noopener">{locale === "ar" ? `${t.docsSuffix}: ${m.name}` : `${m.name} ${t.docsSuffix}`} <span aria-hidden="true">↗</span></a>}
                </div>
                {m.crop && <div className={s.moduleShot}><Shot id={m.crop} /></div>}
              </div>
            </div>
          </section>
        ))}
        {faqs.length > 0 && (
          <Section id="faq" tone={modules.length % 2 ? "alt" : "white"}>
            <Head title={t.faqTitle} />
            <Faq items={faqs} />
          </Section>
        )}
          </div>
        </div>
        <CtaBand />
      </main>
    </>
  );
}
