// Home page, in English (/) or Arabic (/ar/). Words come from src/data/home.ts and src/data/ar/home.ts.
import Seo from "@/components/Seo";
import CalEmbed from "@/components/CalEmbed";
import OrderStory from "@/components/home/OrderStory";
import HeroLoop from "@/components/home/HeroLoop";
import IntroOverlay from "@/components/intro/IntroOverlay";
import { BilingualInvoice, GrowthDial } from "@/components/home/Interactive";
import ModuleTabs from "@/components/home/ModuleTabs";
import MetricsBand from "@/components/home/MetricsBand";
import LogoStrip from "@/components/site/LogoStrip";
import { Faq } from "@/components/site/ui";
import { DEMO_URL, RELEASE_NOTES_URL } from "@/data/site";
import releases from "@/data/releases.json";
import { DataDune, Duotone, InkTrail, IsoMap, Lattice } from "@/components/art/Art";
import { content } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "@/components/home/home.module.css";

export default function HomePage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { t, L, site, home: h, homeSeo, shots, cropAlt } = content(locale);
  const dashboardShot = shots[0];
  const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(h.dateLocale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const latest = releases.latest.slice(0, 3);
  // Shown only once real figures are filled in (src/data/site.ts → trust).
  const trustItems = [site.trust.customers, site.trust.rating].filter(Boolean);
  const { metrics } = site;
  const a = h.art;
  return (
    <>
      <Seo {...homeSeo} />
      <IntroOverlay />
      <main id="main">
        <section className={s.hero}>
          <HeroLoop />
          <div className={s.wrap}>
            <div className={s.heroCopy}>
              <h1 className={s.heroTitle}>{h.hero.title}</h1>
              <p className={s.heroLead}>{h.hero.lead}</p>
              <div className={s.heroCtas}>
                <a className={s.btnPrimary} href={L("/contact/")}>{h.hero.bookDemo}</a>
                {DEMO_URL
                  ? <a className={s.btnSecondary} href={DEMO_URL} target="_blank" rel="noopener">{h.hero.launchDemo}</a>
                  : <a className={s.btnSecondary} href={L("/features/")}>{h.hero.explore}</a>}
              </div>
              {trustItems.length > 0 && <ul className={s.trust}>{trustItems.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          </div>
          <div className={s.heroShowcase}>
            <figure className={s.heroScreen}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${dashboardShot.src}.webp`}
                srcSet={`${dashboardShot.src}-960.webp 960w, ${dashboardShot.src}.webp ${dashboardShot.width}w`}
                sizes="(max-width: 1240px) 100vw, 1200px"
                width={dashboardShot.width} height={dashboardShot.height} alt={dashboardShot.alt} fetchPriority="high"
              />
            </figure>
            <p className={s.tourLink}><a href={L("/product-tour/")}>{h.hero.tour} <span aria-hidden="true" className="flip-rtl">→</span></a></p>
          </div>
        </section>

        <LogoStrip count={13} label={t.customers.label} text={t.customers.trusted} />

        <section className={`${s.metricsSection} ${s.alt}`} aria-label={h.numbersLabel}>
          <div className={s.wrap}>
            <div className={s.numbers}>
              <DataDune>
                <p className={s.duneKey}><b dir="ltr">{metrics[0].value}</b><span>{metrics[0].label}</span></p>
              </DataDune>
              <MetricsBand metrics={metrics} label={h.numbersLabel} skipFirst />
            </div>
          </div>
        </section>

        <section className={`${s.startSection} ${s.alt}`}>
          <div className={s.wrap}>
            <h2 className={s.h3}>{h.startTitle}</h2>
            <ul className={s.starts}>
              {site.startPoints.map((p) => (
                <li key={p.href}>
                  <a className={s.start} href={p.href}>
                    <b>{p.title}</b>
                    <span>{p.text}</span>
                    <i aria-hidden="true" className="flip-rtl">→</i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.flowTitle}</h2>
            </div>
            <div className={s.trailBox}><InkTrail t={{ aria: a.trailAria, docs: a.docs, payment: a.payment, paid: a.paid }} rtl={locale === "ar"} /></div>
            <OrderStory t={h.story} />
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.modulesTitle}</h2>
            </div>
            <ModuleTabs t={h.tabs} base={L("/features/")} alts={h.tabs.items.map((x) => cropAlt(x.crop))} />
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.split}`}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.uaeTitle}</h2>
              {site.credentials.length > 0 && <ul className={s.creds}>{site.credentials.map((c) => <li key={c}>{c}</li>)}</ul>}
              <ul className={s.points}>
                {h.uaePoints.map((p) => <li key={p.title}><b>{p.title}</b><span>{p.text}</span></li>)}
              </ul>
            </div>
            <BilingualInvoice label={h.invoice.label} start={locale} />
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`}>
          <div className={`${s.wrap} ${s.split}`}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.growTitle}</h2>
              <Duotone className={s.growPhoto} src="/images/medium-shot-smiley-man-warehouse-scaled.webp" />
            </div>
            <GrowthDial t={h.growth} sizes={site.sizes.map(({ label, href }) => ({ label, href }))} />
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.industriesTitle}</h2>
            </div>
            <ul className={s.industries}>
              {site.industries.map((ind) => (
                <li key={ind.href}>
                  <a className={s.industry} href={ind.href}>
                    <span className={s.industryName}>{ind.label}</span>
                    <span className={s.industryNote}>{ind.note}</span>
                    <span className={s.flow}>{ind.flow.map((f) => <span key={f}>{f}</span>)}</span>
                  </a>
                </li>
              ))}
            </ul>
            {/* Below the list and captioned, so it reads as "your locations, connected", not as the list of industries. */}
            <figure className={s.isoFigure}>
              <figcaption className={s.isoCaption}>
                <b>{h.iso.title}</b>
                <span>{h.iso.text}</span>
              </figcaption>
              <div className={s.isoBox}><IsoMap labels={[a.iso.warehouse, a.iso.office, a.iso.shop, a.iso.delivery]} aria={a.isoAria} /></div>
            </figure>
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`}>
          <div className={`${s.wrap} ${s.split} ${s.splitTop}`}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.releases.title}</h2>
              <p className={s.lead}>{h.releases.lead}</p>
              <a className={s.textLink} href={RELEASE_NOTES_URL} target="_blank" rel="noopener">{h.releases.all} <span aria-hidden="true">↗</span></a>
            </div>
            {/* Release notes are published in English only. */}
            <ol className={s.releases}>
              {latest.map((r) => (
                <li key={r.date}>
                  <time dateTime={r.date}>{fmtDate(r.date)}</time>
                  <div lang="en" dir="ltr">
                    {(r.features.length ? r.features : r.enhancements).slice(0, 2).map((f) => (
                      <div key={f.title} className={s.release}><b>{f.title}</b>{f.text && <span>{f.text}</span>}</div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.customersTitle}</h2>
            </div>
            {/* Customer quotes are verbatim, in the language they were given. */}
            <div className={s.quotes} lang="en" dir="ltr">
              {site.testimonials.map((q) => (
                <figure key={q.company} className={s.quote}>
                  {q.metric && <p className={s.metric}><b>{q.metric.value}</b> {q.metric.label}</p>}
                  <blockquote>“{q.quote}”</blockquote>
                  <figcaption>
                    {q.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={q.logo} alt="" width={48} height={48} loading="lazy" />
                    ) : (
                      <span className={s.initials} aria-hidden="true">{q.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    )}
                    <span><b>{q.name}</b>{q.role ? `, ${q.role}` : ""}<br />{q.company}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.split} ${s.splitTop}`}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.faqTitle}</h2>
            </div>
            <Faq items={h.faq} />
          </div>
        </section>

        <section className={`${s.section} ${s.bookSection}`} id="book">
          <Lattice className={s.bookLattice} />
          <div className={`${s.wrap} ${s.book}`}>
            <div className={s.head}>
              <h2 className={s.h2}>{h.book.title}</h2>
              <p className={s.lead}>{h.book.lead}</p>
            </div>
            <div className={s.calBox}><CalEmbed /></div>
          </div>
        </section>
      </main>
    </>
  );
}
