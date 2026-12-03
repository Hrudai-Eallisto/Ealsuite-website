// Shared building blocks for the redesigned pages. Layout patterns follow leading ERP sites:
// split hero with product UI on the right (SAP, Business Central), alternating feature rows
// with real screenshots (Zoho, Katana), card grids, FAQ, and a closing call-to-action band.
import type { ReactNode } from "react";
import CropImage from "./CropImage";
import { crops } from "@/data/crops";
import { content } from "@/i18n/content";
import { getLocale } from "@/i18n/server";
import type { CropId, Faq as FaqItem, Item } from "@/data/pages/types";
import { Drafted, Lattice } from "@/components/art/Art";
import s from "./ui.module.css";

export function Section({ children, tone = "white", id, tight }: { children: ReactNode; tone?: "white" | "alt" | "peach"; id?: string; tight?: boolean }) {
  return (
    <section id={id} className={`${s.section} ${s[tone]} ${tight ? s.tight : ""}`}>
      <div className={s.wrap}>{children}</div>
    </section>
  );
}

export function Head({ eyebrow, title, lead, center, as = "h2" }: { eyebrow?: string; title: string; lead?: string; center?: boolean; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className={`${s.head} ${center ? s.center : ""}`}>
      {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
      <H className={as === "h1" ? s.h1 : s.h2}>{title}</H>
      {lead && <p className={s.lead}>{lead}</p>}
    </div>
  );
}

export function Buttons({ primary, secondary }: { primary?: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  const { t, L } = content(getLocale());
  primary ??= { label: t.bookDemo, href: L("/contact/") };
  return (
    <div className={s.buttons}>
      <a className={s.btnPrimary} href={primary.href}>{primary.label}</a>
      {secondary && <a className={s.btnSecondary} href={secondary.href}>{secondary.label}</a>}
    </div>
  );
}

/** A zoomed-in region of a real EalSuite screenshot, with alt text in the page's language. */
export function Shot({ id, eager, className, fit }: { id: CropId; eager?: boolean; className?: string; fit?: number }) {
  return <CropImage id={id} alt={content(getLocale()).cropAlt(id)} eager={eager} className={className} fit={fit} />;
}

export type Crumb = { label: string; href?: string };

/** Split hero: copy and buttons on the left, a product crop on the right. */
export function PageHero({ eyebrow, title, lead, crop, crumbs, secondary }: {
  eyebrow?: string; title: string; lead: string; crop?: CropId; crumbs?: Crumb[]; secondary?: { label: string; href: string };
}) {
  const { t, L, cropCaption } = content(getLocale());
  return (
    <section className={s.hero}>
      <div className={`${s.wrap} ${crop ? s.heroSplit : s.heroCenter}`}>
        <div className={s.heroCopy}>
          {crumbs && (
            <nav className={s.crumbs} aria-label={t.breadcrumb}>
              {crumbs.map((c, i) => (
                <span key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : c.label}{i < crumbs.length - 1 && <i aria-hidden="true">/</i>}</span>
              ))}
            </nav>
          )}
          {eyebrow && eyebrow !== crumbs?.[crumbs.length - 1]?.label && <span className={s.eyebrow}>{eyebrow}</span>}
          <h1 className={s.h1}>{title}</h1>
          <p className={s.heroLead}>{lead}</p>
          <Buttons secondary={secondary ?? { label: t.exploreFeatures, href: L("/features/") }} />
        </div>
        {crop && <div className={s.heroVisual}><Drafted label={cropCaption(crop)}><Shot id={crop} eager fit={620} /></Drafted></div>}
      </div>
    </section>
  );
}

/** Feature rows that alternate text and screenshot, left and right. */
export function FeatureRows({ items }: { items: (Item & { crop?: CropId; bullets?: string[]; link?: { label: string; href: string } })[] }) {
  return (
    <div className={s.rows}>
      {items.map((it, i) => (
        // Full-width screens (over 1000px) get their own line under the text so they show large enough to read.
        <div key={it.title} className={`${s.row} ${i % 2 ? s.rowFlip : ""} ${it.crop ? "" : s.rowText} ${it.crop && crops[it.crop].box[2] > 1000 ? s.rowWide : ""}`}>
          <div className={s.rowCopy}>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            {it.bullets && <ul className={s.ticks}>{it.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            {it.link && <a className={s.textLink} href={it.link.href} {...(it.link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{it.link.label} <span aria-hidden="true">→</span></a>}
          </div>
          {it.crop && <Shot id={it.crop} fit={crops[it.crop].box[2] > 1000 ? 1200 : 700} />}
        </div>
      ))}
    </div>
  );
}

export function Cards({ items, columns = 3, numbered, tone }: { items: (Item & { value?: string })[]; columns?: 2 | 3 | 4; numbered?: boolean; tone?: "plain" | "soft" }) {
  return (
    <ul className={`${s.cards} ${s[`cols${columns}`]} ${tone === "soft" ? s.cardsSoft : ""}`}>
      {items.map((it, i) => (
        <li key={it.title} className={s.card}>
          {it.value ? <span className={s.cardValue}>{it.value}</span> : numbered ? <span className={s.cardNo}>{String(i + 1).padStart(2, "0")}</span> : null}
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items }: { items: string[] }) {
  return <ul className={s.chips}>{items.map((m) => <li key={m}>{m}</li>)}</ul>;
}

export function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className={s.flow}>
      {steps.map((st, i) => <li key={st}><span>{String(i + 1).padStart(2, "0")}</span>{st}</li>)}
    </ol>
  );
}

/** FAQ accordion, with FAQPage structured data for search engines. */
export function Faq({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className={s.faq}>
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}

export function Quote({ quote, name, role, company, original }: { quote: string; name: string; role?: string; company: string; original?: string }) {
  const { t } = content(getLocale());
  return (
    <figure className={s.quote}>
      <blockquote>“{quote}”</blockquote>
      {original && <QuoteOriginal label={t.quoteOriginal} text={original} />}
      <figcaption>{name ? <b>{name}</b> : role} · <bdi>{company}</bdi></figcaption>
    </figure>
  );
}

/** The verbatim English of a translated customer quote. */
export function QuoteOriginal({ label, text }: { label: string; text: string }) {
  return (
    <details className={s.quoteOriginal}>
      <summary>{label}</summary>
      <p lang="en" dir="ltr">“{text}”</p>
    </details>
  );
}

/** Closing call-to-action band, used at the bottom of every page. */
export function CtaBand({ title, text }: { title?: string; text?: string }) {
  const { t, L } = content(getLocale());
  title ??= t.cta.title;
  text ??= t.cta.text;
  return (
    <section className={s.cta}>
      <Lattice />
      <div className={`${s.wrap} ${s.ctaInner}`}>
        <div>
          <h2 className={s.h2}>{title}</h2>
          <p className={s.lead}>{text}</p>
        </div>
        <Buttons secondary={{ label: t.contactSales, href: L("/contact/") }} />
      </div>
    </section>
  );
}
