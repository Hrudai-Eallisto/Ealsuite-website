// Per-page <head> tags (title, description, Open Graph, Twitter, canonical, JSON-LD).
// React hoists them into <head>. Every page exists in English and Arabic, so the canonical URL
// also gives the hreflang alternates and the other language's og:locale.
import { SITE_URL, localeOf, localePath, stripLocale } from "@/i18n/locales";

type Meta = { name?: string; property?: string; content: string };

export default function Seo({ title, meta, canonical, schema }: { title: string; meta: readonly Meta[]; canonical: string | null; schema: string | null }) {
  const path = canonical?.startsWith(SITE_URL) ? canonical.slice(SITE_URL.length) || "/" : null;
  const en = path ? stripLocale(path) : null;
  const locale = path ? localeOf(path) : "en";
  return (
    <>
      <title>{title}</title>
      {meta.map((m, i) => (m.property ? <meta key={i} property={m.property} content={m.content} /> : <meta key={i} name={m.name} content={m.content} />))}
      {en && <meta property="og:locale:alternate" content={locale === "ar" ? "en_US" : "ar_AE"} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {en && (
        <>
          <link rel="alternate" hrefLang="en" href={SITE_URL + en} />
          <link rel="alternate" hrefLang="ar" href={SITE_URL + localePath("ar", en)} />
          <link rel="alternate" hrefLang="x-default" href={SITE_URL + en} />
        </>
      )}
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />}
    </>
  );
}
