// All page content in one language. English lives in src/data, Arabic in src/data/ar (same shapes).
// Internal links are returned already pointing at the right language (/about/ or /ar/about/).
import * as enSite from "@/data/site";
import * as arSite from "@/data/ar/site";
import { quoteLabels, quoteTranslations } from "@/data/ar/site";
import { homeContent as enHome } from "@/data/home";
import { homeContent as arHome, homeSeoText } from "@/data/ar/home";
import { homeSeo } from "@/data/homeSeo";
import { solutionPages as enSolutions } from "@/data/pages/solutions";
import { solutionPages as arSolutions } from "@/data/ar/solutions";
import * as enCompany from "@/data/pages/company";
import * as arCompany from "@/data/ar/company";
import * as enFeatures from "@/data/pages/features";
import * as arFeatures from "@/data/ar/features";
import * as enShots from "@/data/productShots";
import * as arShots from "@/data/ar/productShots";
import * as enVideos from "@/data/tourVideos";
import * as arVideos from "@/data/ar/tourVideos";
import { crops } from "@/data/crops";
import { cropAlts, cropCaptions } from "@/data/ar/crops";
import { posts as enPosts } from "@/data/blog";
import { posts as arPosts } from "@/data/ar/blog";
import { whyContent as enWhy, whySeo } from "@/data/why";
import { whyContent as arWhy, whySeoText } from "@/data/ar/why";
import type { CropId, SolutionPage } from "@/data/pages/types";
import type { Link } from "@/data/site";
import { localePath, type Locale } from "./locales";
import { localizeSeo } from "./seo";
import { ui } from "./ui";

/** Arabic translation of a verbatim English customer quote (matched by its opening words). */
function translateQuote<T extends { quote: string }>(q: T): T & { original?: string } {
  const tr = quoteTranslations.find((x) => q.quote.startsWith(x.match));
  return tr ? { ...q, quote: tr.quote, original: q.quote } : q;
}

/** The tour page's structured data, with a VideoObject for each video on it. */
function withVideos(seo: typeof enShots.tourSeo): typeof enShots.tourSeo {
  if (!seo.schema || !seo.canonical) return seo;
  const data = JSON.parse(seo.schema) as { "@graph": unknown[] };
  data["@graph"].push(...enVideos.videoSchema(seo.canonical));
  return { ...seo, schema: JSON.stringify(data) };
}

const linkIn = (locale: Locale) => <T extends { href: string }>(l: T): T => ({ ...l, href: localePath(locale, l.href) });

function buildSite(locale: Locale) {
  const src = locale === "ar" ? arSite : enSite;
  const t = ui(locale);
  const L = linkIn(locale);
  const sizes = src.sizes.map(L);
  const industries = src.industries.map(L);
  const company = src.company.map(L);
  const forCustomers = src.forCustomers.map(L);
  const footerColumns: { title: string; links: Link[] }[] = [
    { title: t.footer.cols.platform, links: [{ label: t.footer.features, href: localePath(locale, "/features/") }, ...sizes.map(({ label, href }) => ({ label, href }))] },
    { title: t.footer.cols.industries, links: industries.map(({ label, href }) => ({ label, href })) },
    {
      title: t.footer.cols.company,
      links: [
        ...company.map(({ label, href }) => ({ label, href })),
        { label: t.footer.blog, href: localePath(locale, "/blog/") },
        { label: t.footer.privacy, href: localePath(locale, "/privacy-policy/") },
        { label: t.footer.terms, href: localePath(locale, "/terms-of-service/") },
      ],
    },
    { title: t.footer.cols.forCustomers, links: forCustomers.map(({ label, href, external }) => ({ label, href, external })) },
  ];
  return {
    startPoints: src.startPoints.map(L),
    sizes,
    industries,
    products: src.products.map(L),
    resources: src.resources.map(L),
    forCustomers,
    company,
    offices: src.offices,
    metrics: src.metrics,
    footerColumns,
    // Customer quotes are verbatim English; Arabic pages show a translation with the original beneath.
    testimonials: locale === "ar"
      ? enSite.testimonials.map((q) => ({
          ...translateQuote(q),
          role: quoteLabels.role[q.role] ?? q.role,
          name: quoteLabels.role[q.name] ?? q.name,
          metric: q.metric && { ...q.metric, label: quoteLabels.metric[q.metric.label] ?? q.metric.label },
        }))
      : enSite.testimonials,
    customerLogos: enSite.customerLogos,
    trust: enSite.trust,
    credentials: enSite.credentials,
  };
}

function solutionPages(locale: Locale): SolutionPage[] {
  if (locale === "en") return enSolutions;
  return enSolutions.map((en) => {
    const ar = arSolutions.find((p) => p.slug === en.slug);
    if (!ar) throw new Error(`Missing Arabic solution page ${en.slug}`);
    const { seo, ...rest } = ar;
    const testimonials = en.testimonials?.map((q) => ({ ...translateQuote(q), name: quoteLabels.role[q.name] ?? q.name, role: q.role && (quoteLabels.role[q.role] ?? q.role) }));
    return { ...en, ...rest, slug: en.slug, seo: localizeSeo(en.seo, "ar", seo), testimonials };
  });
}

function build(locale: Locale) {
  const ar = locale === "ar";
  const company = ar ? arCompany : enCompany;
  const seoText = ar ? arCompany.companySeoText : undefined;
  const seo = (en: typeof enCompany.aboutSeo, key: keyof typeof arCompany.companySeoText) => localizeSeo(en, locale, seoText?.[key]);
  return {
    locale,
    t: ui(locale),
    /** Internal path in this language: "/about/" -> "/ar/about/". */
    L: (path: string) => localePath(locale, path),
    site: buildSite(locale),
    home: ar ? arHome : enHome,
    homeSeo: localizeSeo(homeSeo, locale, ar ? homeSeoText : undefined),
    solutionPages: solutionPages(locale),
    about: { c: company.aboutContent, seo: seo(enCompany.aboutSeo, "about") },
    contact: { c: company.contactContent, seo: seo(enCompany.contactSeo, "contact") },
    support: { c: company.supportContent, seo: seo(enCompany.supportSeo, "support") },
    blog: { c: company.blogContent, seo: seo(enCompany.blogSeo, "blog") },
    confirmation: { c: company.confirmationContent, seo: seo(enCompany.confirmationSeo, "confirmation") },
    labels: company.companyLabels,
    features: {
      hero: ar ? arFeatures.featuresHero : enFeatures.featuresHero,
      modules: ar ? arFeatures.featureModules : enFeatures.featureModules,
      faqs: ar ? arFeatures.featuresFaqs : enFeatures.featuresFaqs,
      seo: localizeSeo(enFeatures.featuresSeo, locale, ar ? arFeatures.featuresSeoText : undefined),
    },
    shots: ar ? arShots.productShots : enShots.productShots,
    tour: {
      text: ar ? arShots.tourText : enShots.tourText,
      videoText: ar ? arVideos.videoText : enVideos.videoText,
      videos: ar ? arVideos.tourVideos : enVideos.tourVideos,
      seo: localizeSeo(withVideos(enShots.tourSeo), locale, ar ? arShots.tourSeoText : undefined),
    },
    cropAlt: (id: CropId) => (ar ? cropAlts[id] : crops[id].alt),
    cropCaption: (id: CropId) => (ar ? cropCaptions[id] : crops[id].caption),
    posts: ar ? arPosts : enPosts,
    why: { c: ar ? arWhy : enWhy, seo: localizeSeo(whySeo, locale, ar ? whySeoText : undefined) },
  };
}

export type Content = ReturnType<typeof build>;
const cacheByLocale: Partial<Record<Locale, Content>> = {};
export function content(locale: Locale): Content {
  return (cacheByLocale[locale] ??= build(locale));
}
