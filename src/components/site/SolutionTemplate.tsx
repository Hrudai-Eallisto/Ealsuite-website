// Layout shared by the 4 size pages and 8 industry pages, in English or Arabic.
import Seo from "@/components/Seo";
import InPageNav from "@/components/site/InPageNav";
import { Cards, Chips, CtaBand, Faq, FeatureRows, Flow, Head, PageHero, Quote, Section } from "@/components/site/ui";
import { content } from "@/i18n/content";
import { SITE_URL, type Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import s from "./ui.module.css";

export default function SolutionTemplate({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  setLocale(locale);
  const { t, L, site, solutionPages } = content(locale);
  const page = solutionPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown solution page ${slug}`);
  const isIndustry = page.kind === "industry";
  const list = isIndustry ? site.industries : site.sizes;
  const here = L(page.slug);
  const siblings = list.filter((l) => l.href !== here);
  // Short name from the menu, e.g. "SMEs" or "Trading & wholesale".
  const name = list.find((l) => l.href === here)?.label ?? page.hero.eyebrow;
  const audience = locale === "ar"
    ? (isIndustry ? `شركات ${name}` : name)
    : isIndustry ? `${name.toLowerCase()} businesses` : name === "SMEs" ? "SMEs" : name.toLowerCase();
  const heroCrop = page.capabilities.find((c) => c.crop)?.crop ?? "dashboard";
  const sec = t.solution.sections;
  const links = [
    { id: "challenges", label: sec.challenges },
    { id: "features", label: sec.features },
    ...(page.workflow ? [{ id: "workflow", label: page.workflow.nav }] : []),
    ...(page.flow?.length ? [{ id: "flow", label: sec.flow }] : []),
    { id: "modules", label: sec.modules },
    ...(page.faqs.length ? [{ id: "faq", label: sec.faq }] : []),
  ];
  // Breadcrumb structured data matching the visible trail (the middle level has no page of its own, so it is left out).
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: SITE_URL + L("/") },
      { "@type": "ListItem", position: 2, name: page.hero.title, item: SITE_URL + here },
    ],
  };
  return (
    <>
      <Seo {...page.seo} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <main id="main">
        <PageHero
          crumbs={[{ label: t.home, href: L("/") }, { label: isIndustry ? t.solution.industries : t.solution.businessSize }, { label: name }]}
          title={page.hero.title}
          lead={page.hero.lead}
          crop={heroCrop}
        />
        <div className={s.sideLayout}>
          <InPageNav links={links} title={t.onThisPage} />
          <div className={s.sideMain}>

        <Section tone="alt" id="challenges">
          <Head title={t.solution.challengesTitle} />
          <Cards items={page.challenges} columns={page.challenges.length % 3 === 0 ? 3 : 2} numbered />
        </Section>

        <Section id="features">
          <Head title={t.solution.helps(audience)} />
          <FeatureRows items={page.capabilities} />
        </Section>

        {page.workflow ? (
          <Section tone="alt" id="workflow">
            <Head title={page.workflow.title} lead={page.workflow.lead} />
            <Cards items={page.workflow.steps} columns={page.workflow.steps.length % 3 === 0 ? 3 : 2} numbered />
          </Section>
        ) : null}

        {page.flow?.length ? (
          <Section tone={page.workflow ? "white" : "alt"} id="flow">
            <Head title={t.solution.flowTitle} lead={t.solution.flowLead} />
            <Flow steps={page.flow} />
          </Section>
        ) : null}

        <Section id="modules" tone={page.flow?.length ? (page.workflow ? "alt" : "white") : page.workflow ? "white" : "alt"}>
          <div className={s.split2}>
            <Head title={t.solution.modulesTitle} />
            <Chips items={page.modules} />
          </div>
          <div style={{ marginTop: 40 }}>
            <Cards items={page.benefits} columns={3} tone="soft" />
          </div>
        </Section>

        {page.testimonials?.length ? (
          <Section tone="alt">
            {/* Customer quotes are verbatim English; Arabic pages show a translation with the original beneath. */}
            <div className={page.testimonials.length > 1 ? s.quotes2 : ""}>
              {page.testimonials.map((q) => <Quote key={q.quote} {...q} />)}
            </div>
          </Section>
        ) : null}

        {page.faqs.length ? (
          <Section id="faq">
            <Head title={t.faqTitle} />
            <Faq items={page.faqs} />
          </Section>
        ) : null}

        <Section tone="alt" tight>
          <Head title={isIndustry ? t.solution.otherIndustries : t.solution.otherSizes} />
          <ul className={s.siblings}>
            {siblings.map((l) => <li key={l.href}><a href={l.href}>{l.label}<span aria-hidden="true" className="flip-rtl">→</span></a></li>)}
          </ul>
        </Section>

          </div>
        </div>
        <CtaBand />
      </main>
    </>
  );
}
