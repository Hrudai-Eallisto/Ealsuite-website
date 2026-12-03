// About, Contact, Support, Confirmation and Product tour pages, in English or Arabic.
import { preload } from "react-dom";
import Seo from "@/components/Seo";
import CalEmbed from "@/components/CalEmbed";
import EnquiryForm from "@/components/site/EnquiryForm";
import { Cards, CtaBand, Head, PageHero, Section } from "@/components/site/ui";
import { Duotone, IsoMap } from "@/components/art/Art";
import { DOCS_URL, RELEASE_NOTES_URL } from "@/data/site";
import { content } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "@/components/site/ui.module.css";
import tour from "@/components/site/tour.module.css";
import vid from "@/components/site/video.module.css";
import ChapterVideo from "@/components/site/ChapterVideo";

function Offices({ locale }: { locale: Locale }) {
  const { site } = content(locale);
  return (
    <ul className={s.offices}>
      {site.offices.map((o) => (
        // Addresses are written in the page's language (src/data/site.ts, src/data/ar/site.ts).
        <li key={o.address}><b><bdi>{o.name}</bdi></b><span>{o.city}{locale === "ar" ? "، " : ", "}{o.country}</span><p>{o.address}</p></li>
      ))}
    </ul>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { t, L, about, labels, home } = content(locale);
  const c = about.c;
  const iso = home.art.iso;
  return (
    <>
      <Seo {...about.seo} />
      <main id="main">
        <PageHero title={c.hero.title} lead={c.hero.lead} secondary={{ label: labels.about.contactUs, href: L("/contact/") }} />

        <Section tone="alt">
          <div className={s.split2} style={{ alignItems: "start" }}>
            <div>
              <Head title={labels.about.purpose} />
              <div className={s.aboutMap}><IsoMap labels={[iso.warehouse, iso.office, iso.shop, iso.delivery]} aria={home.art.isoAria} /></div>
            </div>
            <div className={s.prose}>{c.story.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </Section>

        <Section>
          <Head title={labels.about.principles} />
          <Cards items={c.principles} columns={4} numbered />
        </Section>

        <Section tone="alt">
          <Head title={labels.about.team} />
          <ul className={s.team}>
            {c.team.map((m) => (
              <li key={m.name}>
                {m.image && <Duotone src={m.image} srcSet={`${m.image.replace(/\.webp$/, "-560.webp")} 560w, ${m.image} 670w`} sizes="(max-width: 560px) calc(100vw - 40px), 280px" alt={m.name} className={s.teamPhoto} />}
                <b>{m.name}</b>
                <span className={s.teamRole}>{m.role}</span>
                <p>{m.bio}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section>
          <Head title={labels.about.offices} />
          <Offices locale={locale} />
        </Section>

        <CtaBand title={c.cta.title} text={c.cta.text} />
      </main>
    </>
  );
}

// Booking-first contact page: the calendar is the main element (pricing is discussed here too).
export function ContactPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { contact, labels } = content(locale);
  const c = contact.c;
  return (
    <>
      <Seo {...contact.seo} />
      <main id="main">
        <section className={s.hero}>
          <div className={`${s.wrap} ${s.contact}`}>
            <div className={s.heroCopy}>
              <h1 className={s.h1}>{c.hero.title}</h1>
              <p className={s.heroLead}>{c.hero.lead}</p>
              <ul className={s.contactPaths}>
                <li><b>{labels.contact.demoTitle}</b><span>{labels.contact.demoText}</span></li>
                {c.emails.map((e) => (
                  <li key={e.email}><b>{e.label}</b><a href={`mailto:${e.email}`} dir="ltr">{e.email}</a></li>
                ))}
                {c.phones.map((p) => (
                  <li key={p.phone}><b>{p.label}</b><a href={`tel:${p.phone.replace(/\s/g, "")}`} dir="ltr">{p.phone}</a></li>
                ))}
              </ul>
            </div>
            <div className={s.calCard}><CalEmbed /></div>
            <EnquiryForm labels={labels.contact.form} />
          </div>
        </section>

        <Section tone="alt">
          <Head title={labels.contact.offices} />
          <Offices locale={locale} />
        </Section>
      </main>
    </>
  );
}

export function SupportPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { support, labels, L } = content(locale);
  const c = support.c;
  const l = labels.support;
  return (
    <>
      <Seo {...support.seo} />
      <main id="main">
        <section className={s.hero}>
          <div className={`${s.wrap} ${s.heroCenter}`}>
            <div className={s.heroCopy}>
              <h1 className={s.h1}>{c.hero.title}</h1>
              <p className={s.heroLead}>{c.hero.lead}</p>
              <div className={s.buttons} style={{ justifyContent: "center" }}>
                <a className={s.btnPrimary} href={DOCS_URL} target="_blank" rel="noopener">{l.docs} ↗</a>
                <a className={s.btnSecondary} href={RELEASE_NOTES_URL} target="_blank" rel="noopener">{l.releases} ↗</a>
              </div>
            </div>
          </div>
        </section>

        <Section tone="alt" tight>
          <ul className={s.supportContacts}>
            {c.contacts.map((x) => <li key={x.email}><span>{x.label}</span><a href={`mailto:${x.email}`} dir="ltr">{x.email}</a></li>)}
            <li><span>{l.responseTimes}</span><p>{c.responseTimes}</p></li>
          </ul>
        </Section>

        <Section>
          <div className={s.supportLayout}>
            <nav className={s.supportToc} aria-label={l.topicsLabel}>
              <b>{l.topics}</b>
              {c.topics.map((x) => <a key={x.id} href={`#${x.id}`}>{x.title}</a>)}
            </nav>
            <div className={s.supportTopics}>
              <Head title={l.issues} />
              {c.topics.map((x) => (
                <article key={x.id} id={x.id} className={s.topic}>
                  <h2>{x.title}</h2>
                  <p>{x.intro}</p>
                  <ol>{x.steps.map((st) => <li key={st}>{st}</li>)}</ol>
                  {x.note && <p className={s.topicNote}>{x.note}</p>}
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="alt">
          <div className={s.split2} style={{ alignItems: "start" }}>
            <div>
              <Head title={c.includeTitle} />
              <ul className={s.ticks}>{c.include.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className={s.notice}>
              <b>{l.security}</b>
              <p>{c.doNotSend}</p>
              <p>{c.securityReminder}</p>
              <p className={s.noticeLinks}>{c.legal.map((x) => <a key={x.href} href={L(x.href)}>{x.label}</a>)}</p>
            </div>
          </div>
        </Section>
      </main>
    </>
  );
}

export function ConfirmationPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { confirmation, labels, L } = content(locale);
  const c = confirmation.c;
  return (
    <>
      <Seo {...confirmation.seo} />
      <main id="main">
        <section className={s.hero} style={{ minHeight: "70vh" }}>
          <div className={`${s.wrap} ${s.heroCenter}`}>
            <div className={s.confirm}>
              <span className={s.confirmCheck} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h1 className={s.h1}>{c.heading}</h1>
              <p className={s.heroLead}>{c.lead} {c.body}</p>
              <div className={s.confirmSteps}>
                <b>{c.nextStepsTitle}</b>
                <ol>{c.nextSteps.map((n) => <li key={n}>{n}</li>)}</ol>
              </div>
              <div className={s.buttons} style={{ justifyContent: "center" }}>
                <a className={s.btnPrimary} href={L("/")}>{labels.confirmation.home}</a>
                <a className={s.btnSecondary} href={L("/features/")}>{labels.confirmation.features}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function TourVideo({ video }: { video: { id: string; title: string } }) {
  const src = `/media/demos/${video.id}`;
  return (
    <video className={vid.video} controls playsInline muted preload="metadata" poster={`${src}-poster.webp`} aria-label={video.title} width={1920} height={1080} dir="ltr">
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}

// The product tour: an overview video, a chaptered walkthrough, three workflow videos, then every key screen.
export function TourPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { shots, tour: tt, t, L } = content(locale);
  const x = tt.text;
  const { videoText: vt, videos } = tt;
  const { overview, walkthrough, workflows } = videos;
  // The overview video's poster is the largest thing on screen when the page opens: fetch it first.
  preload(`/media/demos/${overview.id}-poster.webp`, { as: "image", fetchPriority: "high" });
  return (
    <>
      <Seo {...tt.seo} />
      <main id="main">
        <PageHero eyebrow={x.eyebrow} title={x.title} lead={x.lead} crumbs={[{ label: t.home, href: L("/") }, { label: x.eyebrow }]} />

        <Section id="overview" tone="white">
          <div className={vid.overview}>
            <TourVideo video={overview} />
            <div>
              <span className={vid.length} dir="ltr">{overview.length}</span>
              <h2>{overview.title}</h2>
              <p>{overview.text}</p>
              {vt.langNote && <p className={vid.note}>{vt.langNote}</p>}
            </div>
          </div>
        </Section>

        <Section id="walkthrough" tone="alt">
          <Head eyebrow={vt.walkthrough.eyebrow} title={vt.walkthrough.title} lead={walkthrough.text} />
          <ChapterVideo id={walkthrough.id} title={walkthrough.title} chapters={walkthrough.chapters ?? []} label={vt.chapters} />
        </Section>

        <Section id="workflows" tone="white">
          <Head eyebrow={vt.workflows.eyebrow} title={vt.workflows.title} />
          <div className={vid.grid}>
            {workflows.map((w) => (
              <article key={w.id} className={vid.card}>
                <TourVideo video={w} />
                <div className={vid.cardTop}><h3>{w.title}</h3><span className={vid.length} dir="ltr">{w.length}</span></div>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="screens" tone="alt">
          <Head eyebrow={vt.screens.eyebrow} title={vt.screens.title} />
          <nav className={tour.jump} aria-label={x.jumpLabel} style={{ marginTop: 24, paddingInline: 0 }}>
            {shots.map((sh) => (
              <a key={sh.id} href={`#${sh.id}`}>{sh.label}</a>
            ))}
          </nav>
        </Section>

        {shots.map((sh, i) => (
          <Section key={sh.id} id={sh.id} tone={i % 2 ? "alt" : "white"}>
            <article className={tour.screen}>
              <header className={tour.copy}>
                <span className={tour.num}>{String(i + 1).padStart(2, "0")}</span>
                <h2 className={tour.title}>{sh.label}</h2>
                <p className={tour.summary}>{sh.summary}</p>
                <ul className={tour.points}>
                  {sh.notes.map((n) => <li key={n.text}>{n.text}</li>)}
                </ul>
              </header>
              <figure className={tour.frame} dir="ltr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${sh.src}.webp`}
                  srcSet={`${sh.src}-960.webp 960w, ${sh.src}.webp ${sh.width}w`}
                  sizes="(max-width: 1000px) 100vw, 1000px"
                  width={sh.width} height={sh.height} alt={sh.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async"
                />
              </figure>
            </article>
          </Section>
        ))}

        <CtaBand title={x.ctaTitle} />
      </main>
    </>
  );
}
