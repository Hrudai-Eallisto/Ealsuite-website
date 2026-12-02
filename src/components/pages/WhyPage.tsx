// "Why EalSuite?" page, in English (/why-ealsuite/) or Arabic (/ar/why-ealsuite/).
// Tells the reader why to choose EalSuite on its own merits. Words come from src/data/why.ts and src/data/ar/why.ts.
import Seo from "@/components/Seo";
import { CtaBand, Faq, PageHero, QuoteOriginal } from "@/components/site/ui";
import { RELEASE_NOTES_URL } from "@/data/site";
import type { ReasonIcon } from "@/data/why";
import releases from "@/data/releases.json";
import { content } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "./why.module.css";

const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);

/** Simple line icons, drawn on a 24px grid in the brand orange. */
const ICONS: Record<ReasonIcon, string> = {
  tax: "M7 3h10v18l-2.5-1.6L12 21l-2.5-1.6L7 21z M9.5 8h5 M9.5 11.5h5 M9.5 15h3",
  language: "M4 5h9 M8.5 3v2 M6 5c0 4 3 7 6 8 M11 5c0 3-3 7-7 9 M13 21l4-10 4 10 M14.5 17.5h5",
  layers: "M12 3l9 5-9 5-9-5z M3 12.5l9 5 9-5 M3 16.5l9 5 9-5",
  keyboard: "M3 7h18v11H3z M6.5 10.5h1 M10 10.5h1 M13.5 10.5h1 M17 10.5h.5 M8 14.5h8",
  team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5 M16 4.5a3.3 3.3 0 0 1 0 6.3 M18 14.8c1.8.7 3 2.5 3.5 5.2",
  sliders: "M4 7h9 M17 7h3 M4 17h3 M11 17h9 M15 4.5v5 M9 14.5v5",
  plug: "M9 3v5 M15 3v5 M6.5 8h11v3a5.5 5.5 0 0 1-11 0z M12 16.5V21",
};

function Icon({ name }: { name: ReasonIcon }) {
  return (
    <svg className={s.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WhyPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { t, L, why, site } = content(locale);
  const c = why.c;
  const dateLocale = locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB";
  const since = new Date(`${releases.first}T00:00:00Z`).toLocaleDateString(dateLocale, { month: "long", year: "numeric", timeZone: "UTC" });
  const last = c.reasons.length - 1;
  return (
    <>
      <Seo {...why.seo} />
      <main id="main">
        <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} crumbs={[{ label: t.home, href: L("/") }, { label: c.hero.eyebrow }]} />

        {/* Key figures, as published on the home page. */}
        <section className={s.numbers} aria-label={c.numbersLabel}>
          <ul className={s.wrap}>
            {site.metrics.map((m) => (
              <li key={m.label}><b dir="ltr">{m.value}</b><span>{m.label}</span></li>
            ))}
          </ul>
        </section>

        <section className={`${s.section} ${s.alt}`}>
          <div className={s.wrap}>
            <header className={s.head}>
              <h2 className={s.h2}>{c.reasonsTitle}</h2>
              <p className={s.lead}>{c.reasonsLead}</p>
            </header>
            <ol className={s.reasons}>
              {c.reasons.map((r, i) => (
                <li key={r.title} className={`${s.reason} ${i === 0 || i === last ? s.wide : ""}`}>
                  <div className={s.reasonTop}>
                    <Icon name={r.icon} />
                    <span className={s.no} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  {r.link && (
                    r.link.href.startsWith("http")
                      ? <a className={s.link} href={r.link.href} target="_blank" rel="noopener">{r.link.label} <span aria-hidden="true">↗</span></a>
                      : <a className={s.link} href={L(r.link.href)}>{r.link.label} <span aria-hidden="true" className="flip-rtl">→</span></a>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.releases}`}>
            <div>
              <h2 className={s.h2}>{c.releases.title}</h2>
              <p className={s.lead}>{c.releases.text}</p>
              <a className={s.link} href={RELEASE_NOTES_URL} target="_blank" rel="noopener">{c.releases.link} <span aria-hidden="true">↗</span></a>
            </div>
            <dl className={s.stats}>
              <div><dt>{fill(c.releases.countLabel, { since })}</dt><dd dir="ltr">{releases.count}</dd></div>
              <div><dt>{c.releases.cadenceLabel}</dt><dd>{c.releases.cadence}</dd></div>
            </dl>
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`}>
          <div className={s.wrap}>
            <header className={s.head}>
              <h2 className={s.h2}>{c.stepsTitle}</h2>
              <p className={s.lead}>{c.stepsLead}</p>
            </header>
            <ol className={s.steps}>
              {c.steps.map((st, i) => (
                <li key={st.title}>
                  <span className={s.stepNo} aria-hidden="true">{i + 1}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <header className={s.head}>
              <h2 className={s.h2}>{c.customersTitle}</h2>
            </header>
            {/* Customer quotes are verbatim English; Arabic pages show a translation with the original beneath. */}
            <div className={s.quotes}>
              {site.testimonials.map((q) => (
                <figure key={q.company} className={s.quote}>
                  {q.metric && <p className={s.metric}><b>{q.metric.value}</b> {q.metric.label}</p>}
                  <blockquote>“{q.quote}”</blockquote>
                  {q.original && <QuoteOriginal label={t.quoteOriginal} text={q.original} />}
                  <figcaption><span>{q.name ? <><b>{q.name}</b>{q.role ? `${locale === "ar" ? "،" : ","} ${q.role}` : ""}</> : q.role}</span><span><bdi>{q.company}</bdi></span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`} id="faq">
          <div className={`${s.wrap} ${s.faq}`}>
            <h2 className={s.h2}>{c.faqTitle}</h2>
            <Faq items={c.faqs} />
          </div>
        </section>

        <CtaBand title={c.cta.title} text={c.cta.text} />
      </main>
    </>
  );
}
