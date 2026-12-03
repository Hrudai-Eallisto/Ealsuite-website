// Module pages (/features/<id>/ and /ar/features/<id>/): what one EalSuite module does, how its documents flow,
// real screens and FAQs. Structure (screens, docs, related modules) comes from the English data; Arabic pages take
// their words from src/data/ar/modules.ts item by item.
import Seo from "@/components/Seo";
import { Cards, CtaBand, Faq, FeatureRows, Flow, Head, PageHero, Section } from "@/components/site/ui";
import { modulePages as enPages, moduleUi as enUi, type ModulePage } from "@/data/pages/modules";
import { modulePages as arPages, moduleUi as arUi } from "@/data/ar/modules";
import type { Seo as SeoT } from "@/data/pages/types";
import { content } from "@/i18n/content";
import { SITE_URL, htmlLang, localePath, ogLocale, type Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "./ui.module.css";

const DOCS = "https://docs.ealsuite.com/docs/";
const OG_IMAGE = `${SITE_URL}/images/og/ealsuite-default.jpg`;

export const moduleIds = () => enPages.map((p) => ({ module: p.id }));

/** The module page in `locale`: Arabic words over the English structure. */
export function modulePage(id: string, locale: Locale): ModulePage | undefined {
  const en = enPages.find((p) => p.id === id);
  if (!en || locale === "en") return en;
  const ar = arPages.find((p) => p.id === id);
  if (!ar) throw new Error(`Missing Arabic module page ${id}`);
  if (ar.capabilities.length !== en.capabilities.length || ar.rows.length !== en.rows.length || ar.faqs.length !== en.faqs.length || (ar.flow?.length ?? 0) !== (en.flow?.length ?? 0)) {
    throw new Error(`Arabic module page ${id} doesn't match the English item counts`);
  }
  return { ...en, name: ar.name, seo: ar.seo, hero: ar.hero, capabilities: ar.capabilities, flow: ar.flow, faqs: ar.faqs, rows: en.rows.map((r, i) => ({ ...r, ...ar.rows[i] })) };
}

function moduleSeo(page: ModulePage, locale: Locale): SeoT {
  const { t } = content(locale);
  const u = locale === "ar" ? arUi : enUi;
  const url = SITE_URL + localePath(locale, `/features/${page.id}/`);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "EalSuite", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/Ealsuit-Logo.webp` } },
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.seo.title, description: page.seo.description, inLanguage: htmlLang(locale), isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#software` } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: SITE_URL + localePath(locale, "/") },
          { "@type": "ListItem", position: 2, name: u.features, item: SITE_URL + localePath(locale, "/features/") },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
    ],
  };
  return {
    title: page.seo.title,
    meta: [
      { name: "description", content: page.seo.description },
      { name: "robots", content: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large" },
      { property: "og:locale", content: ogLocale(locale) },
      { property: "og:type", content: "website" },
      { property: "og:title", content: page.seo.title },
      { property: "og:description", content: page.seo.description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "EalSuite" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: page.hero.title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.seo.title },
      { name: "twitter:description", content: page.seo.description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    canonical: url,
    schema: JSON.stringify(schema),
  };
}

export default function ModuleTemplate({ id, locale = "en" }: { id: string; locale?: Locale }) {
  setLocale(locale);
  const page = modulePage(id, locale);
  if (!page) throw new Error(`Unknown module page ${id}`);
  const { t, L } = content(locale);
  const u = locale === "ar" ? arUi : enUi;
  const related = page.related.map((r) => modulePage(r, locale)).filter((p): p is ModulePage => !!p);
  return (
    <>
      <Seo {...moduleSeo(page, locale)} />
      <main id="main">
        <PageHero
          crumbs={[{ label: t.home, href: L("/") }, { label: u.features, href: L("/features/") }, { label: page.name }]}
          title={page.hero.title}
          lead={page.hero.lead}
          crop={page.crop}
        />

        <Section tone="alt" id="capabilities">
          <Head title={u.capabilitiesTitle(page.name)} />
          <Cards items={page.capabilities} columns={page.capabilities.length % 3 === 0 ? 3 : 2} />
          <p style={{ marginTop: 24 }}>
            <a className={s.textLink} href={`${DOCS}${page.docs}/`} target="_blank" rel="noopener">{u.docsLink(page.name)} <span aria-hidden="true">↗</span></a>
          </p>
        </Section>

        {page.flow?.length ? (
          <Section id="flow">
            <Head title={u.flowTitle} lead={u.flowLead} />
            <Flow steps={page.flow} />
          </Section>
        ) : null}

        {page.rows.length ? (
          <Section tone={page.flow?.length ? "alt" : "white"} id="screens">
            <Head title={u.screensTitle} />
            <FeatureRows items={page.rows} />
          </Section>
        ) : null}

        {page.faqs.length ? (
          <Section id="faq">
            <Head title={t.faqTitle} />
            <Faq items={page.faqs} />
          </Section>
        ) : null}

        <Section tone="alt" tight>
          <Head title={u.relatedTitle} />
          <ul className={s.siblings}>
            {related.map((r) => <li key={r.id}><a href={L(`/features/${r.id}/`)}>{r.name}<span aria-hidden="true" className="flip-rtl">→</span></a></li>)}
          </ul>
        </Section>
        <CtaBand />
      </main>
    </>
  );
}
