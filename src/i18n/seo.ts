// Arabic <head> tags, derived from the English page's tags plus the Arabic title and description.
// URLs move under /ar/, og:locale becomes ar_AE, and the structured data is rebuilt in Arabic.
import type { Seo, SeoText } from "@/data/pages/types";
import { SITE_URL, localePath, type Locale } from "./locales";

const arUrl = (url: string) => (url.startsWith(SITE_URL) ? SITE_URL + localePath("ar", url.slice(SITE_URL.length) || "/") : url);
const short = (title: string) => title.replace(/\s*\|\s*EalSuite$/, "");

type Node = Record<string, unknown>;

function arSchema(en: string | null, url: string, text: SeoText): string | null {
  if (!en) return null;
  let graph: Node[];
  try {
    const parsed = JSON.parse(en) as { "@graph"?: Node[] };
    graph = parsed["@graph"] ?? [];
  } catch {
    return null;
  }
  const out: Node[] = [];
  for (const n of graph) {
    const type = n["@type"];
    if (type === "Organization") out.push(n);
    else if (type === "WebSite") out.push({ ...n, inLanguage: ["en-US", "ar"] });
    else if (type === "SoftwareApplication") out.push({ ...n, description: text.description, inLanguage: "ar" });
    else if (type === "VideoObject") out.push(n); // the videos are in English on both pages
    else if (type === "ImageObject") {
      const { inLanguage: _lang, ...image } = n; // the share image has no text, so no language
      out.push(image);
    }
  }
  out.push({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: text.title,
    description: text.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: "ar",
  });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": out });
}

/** The page's <head> tags in `locale`. English tags are returned as they are. */
export function localizeSeo(en: Seo, locale: Locale, text?: SeoText): Seo {
  if (locale === "en" || !text) return en;
  const canonical = en.canonical ? arUrl(en.canonical) : null;
  const url = canonical ?? SITE_URL + "/ar/";
  const meta = en.meta.map((m) => {
    const key = m.name ?? m.property;
    switch (key) {
      case "description":
      case "og:description":
      case "twitter:description":
        return { ...m, content: text.description };
      case "og:title":
      case "twitter:title":
        return { ...m, content: text.title };
      case "og:image:alt":
      case "twitter:image:alt":
        return { ...m, content: short(text.title) };
      case "og:locale":
        return { ...m, content: "ar_AE" };
      case "og:url":
        return { ...m, content: arUrl(m.content) };
      default:
        return m;
    }
  });
  return { title: text.title, meta, canonical, schema: arSchema(en.schema, url, text) };
}
