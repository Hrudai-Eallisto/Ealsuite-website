// "Why EalSuite?" page (English). The Arabic version, src/data/ar/why.ts, has the same shape.
//
// The page explains why to choose EalSuite on its own merits; it doesn't compare other vendors.
// Every claim must be backed by the release notes, the docs or a confirmed company fact.
import type { Faq, Seo } from "./pages/types";

/** Which line icon a reason card shows (drawn in WhyPage.tsx). */
export type ReasonIcon = "tax" | "language" | "layers" | "keyboard" | "team" | "sliders" | "plug";
export type Reason = { icon: ReasonIcon; title: string; text: string; link?: { label: string; href: string } };

export const whyContent = {
  hero: {
    eyebrow: "Why EalSuite",
    title: "Why UAE businesses choose EalSuite",
    lead: "Cloud ERP built around UAE and GCC tax, set up by our own team and updated every two weeks.",
  },

  numbersLabel: "EalSuite in numbers",

  reasonsTitle: "Seven reasons to choose EalSuite",
  reasonsLead: "Built for how UAE and GCC businesses work.",
  reasons: [
    {
      icon: "tax",
      title: "UAE and GCC tax built in",
      text: "VAT 201, the Bahrain VAT return, GCC place-of-supply defaults and TRN checks are part of the product.",
    },
    {
      icon: "language",
      title: "Arabic and bilingual invoices",
      text: "Tax invoices in Arabic, English or both, with the correct dirham symbol on screen, in print and in email.",
    },
    {
      icon: "layers",
      title: "One system for the whole business",
      text: "Every module shares one database, so each transaction is entered once and reports stay current.",
      link: { label: "See every module", href: "/features/" },
    },
    {
      icon: "keyboard",
      title: "Familiar for teams moving from Tally",
      text: "Tally-style keyboard shortcuts (beta) and migration tools for opening balances.",
    },
    {
      icon: "team",
      title: "Set up by the people who build it",
      text: "Our own team handles setup, data migration and training. No separate implementation partner needed.",
    },
    {
      icon: "sliders",
      title: "Tailor it without code",
      text: "Build apps and registers with Axle, control form fields with Form Rules (beta) and design your dashboard (beta).",
    },
    {
      icon: "plug",
      title: "Connect your other software",
      text: "Create and read invoices, bills and payments through the EalSuite API, and connect tools such as GitHub, Zoom and Slack.",
      link: { label: "Read the API documentation", href: "https://docs.ealsuite.com/docs/developer/api/overview/" },
    },
  ] as Reason[],

  releases: {
    title: "Improved every two weeks",
    text: "Every release is documented publicly and applied automatically, with nothing to install.",
    /** {since} is filled in from the release notes at build time. */
    countLabel: "releases since {since}",
    cadenceLabel: "typical time between releases",
    cadence: "2 weeks",
    link: "Read the release notes",
  },

  stepsTitle: "From first demo to go-live",
  stepsLead: "Our team works with you at every step.",
  steps: [
    { title: "See it with your processes", text: "A demo tailored to your business, with pricing for your team." },
    { title: "Set up and migrate", text: "We set up your company and migrate your data, including opening balances." },
    { title: "Train your team", text: "Staff learn EalSuite on their everyday tasks." },
    { title: "Keep improving", text: "Ongoing support from our team, with new releases about every two weeks." },
  ],

  customersTitle: "What our customers say",

  faqTitle: "Frequently asked questions",
  faqs: [
    { q: "How does EalSuite handle UAE VAT?", a: "EalSuite produces the VAT 201 report from your transactions and issues tax invoices with your TRN. It also supports GCC place-of-supply rules and the Bahrain VAT return." },
    { q: "Is EalSuite an alternative to Tally?", a: "Yes, for businesses that want accounting, sales, purchase, inventory, projects and HR in one browser-based system. It includes Tally-style shortcuts (beta) and opening-balance migration." },
    { q: "Who sets up EalSuite?", a: "EalSuite's own team can set up your company, migrate your data and train your staff." },
    { q: "Does EalSuite have an API?", a: "Yes. API v1 covers sales and purchase documents, payments, journals, attachments and lookups, secured by personal access tokens and user permissions. Documentation is at docs.ealsuite.com." },
    { q: "How is EalSuite priced?", a: "Pricing depends on your users and modules. We quote after a short call about your requirements." },
  ] as Faq[],
  cta: { title: "See how EalSuite fits your business", text: "Book a demo built around your processes and get pricing for your team." },
};

export type WhyContent = typeof whyContent;

const TITLE = "Why Choose EalSuite: Cloud ERP for UAE Businesses | EalSuite";
const DESCRIPTION = "Why UAE businesses choose EalSuite: UAE and GCC VAT built in, Arabic invoices, one system for every team, setup by our own team and updates every two weeks.";
const IMAGE = "https://ealsuite.com/images/og/ealsuite-default.jpg";

export const whySeo: Seo = {
  title: TITLE,
  meta: [
    { name: "description", content: DESCRIPTION },
    { name: "robots", content: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large" },
    { property: "og:locale", content: "en_US" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: "https://ealsuite.com/why-ealsuite/" },
    { property: "og:site_name", content: "EalSuite" },
    { property: "og:image", content: IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Why EalSuite" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: TITLE },
    { name: "twitter:description", content: DESCRIPTION },
    { name: "twitter:image", content: IMAGE },
  ],
  canonical: "https://ealsuite.com/why-ealsuite/",
  schema: JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": "https://ealsuite.com/#organization", name: "EalSuite", url: "https://ealsuite.com",
        logo: { "@type": "ImageObject", "@id": "https://ealsuite.com/#logo", url: "https://ealsuite.com/images/Ealsuit-Logo.webp", caption: "EalSuite" },
        sameAs: ["https://www.linkedin.com/company/ealsuite", "https://www.instagram.com/ealsuite", "https://www.youtube.com/@ealsuite", "https://twitter.com/ealsuite"],
      },
      { "@type": "WebSite", "@id": "https://ealsuite.com/#website", url: "https://ealsuite.com", name: "EalSuite", publisher: { "@id": "https://ealsuite.com/#organization" }, inLanguage: "en-US" },
      {
        "@type": "WebPage", "@id": "https://ealsuite.com/why-ealsuite/#webpage", url: "https://ealsuite.com/why-ealsuite/",
        name: TITLE, description: DESCRIPTION, isPartOf: { "@id": "https://ealsuite.com/#website" }, inLanguage: "en-US",
      },
    ],
  }),
};
