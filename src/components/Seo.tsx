// Per-page <head> tags (title, description, Open Graph, Twitter, canonical, JSON-LD).
// React hoists them into <head>. Every page exists in English and Arabic, so the canonical URL
// also gives the hreflang alternates and the other language's og:locale.
import { SITE_URL, localeOf, localePath, stripLocale } from "@/i18n/locales";

type Meta = { name?: string; property?: string; content: string };
type Node = Record<string, unknown>;

/** Blog posts are articles; every other page is a website page. */
const isBlogPost = (path: string | null) => !!path && /^(\/ar)?\/blog\/[^/]+\/$/.test(path);

/**
 * Several page tag sets were carried over from the WordPress SEO plugin. Tidy them on output:
 * - non-article pages lose `article:*` tags and the "Time to read" Twitter labels, and get og:type "website";
 * - JSON-LD loses its `Article` nodes outside the blog (product and landing pages are not articles), and
 *   relative `@id` / `url` values become absolute, as schema.org consumers require.
 */
function cleanMeta(meta: readonly Meta[], post: boolean): Meta[] {
  if (post) return [...meta];
  return meta
    .filter((m) => !m.property?.startsWith("article:") && !/^twitter:(label|data)\d$/.test(m.name ?? ""))
    .map((m) => (m.property === "og:type" && m.content === "article" ? { ...m, content: "website" } : m));
}

function cleanSchema(schema: string | null, post: boolean): string | null {
  if (!schema) return null;
  let data: { "@graph"?: Node[] };
  try { data = JSON.parse(schema); } catch { return schema; }
  const abs = (v: unknown) => (typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? SITE_URL + v : v);
  const fix = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(fix);
    if (!v || typeof v !== "object") return v;
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "@id" || k === "url" ? abs(x) : fix(x)]));
  };
  if (Array.isArray(data["@graph"])) data["@graph"] = data["@graph"].filter((n) => post || n["@type"] !== "Article");
  return JSON.stringify(fix(data));
}

export default function Seo({ title, meta, canonical, schema }: { title: string; meta: readonly Meta[]; canonical: string | null; schema: string | null }) {
  const path = canonical?.startsWith(SITE_URL) ? canonical.slice(SITE_URL.length) || "/" : null;
  const en = path ? stripLocale(path) : null;
  const locale = path ? localeOf(path) : "en";
  const post = isBlogPost(path);
  const json = cleanSchema(schema, post);
  return (
    <>
      <title>{title}</title>
      {cleanMeta(meta, post).map((m, i) => (m.property ? <meta key={i} property={m.property} content={m.content} /> : <meta key={i} name={m.name} content={m.content} />))}
      {en && <meta property="og:locale:alternate" content={locale === "ar" ? "en_US" : "ar_AE"} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {en && (
        <>
          <link rel="alternate" hrefLang="en" href={SITE_URL + en} />
          <link rel="alternate" hrefLang="ar" href={SITE_URL + localePath("ar", en)} />
          <link rel="alternate" hrefLang="x-default" href={SITE_URL + en} />
        </>
      )}
      {json && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />}
    </>
  );
}
