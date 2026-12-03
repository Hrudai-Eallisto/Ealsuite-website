import type { ReactNode } from "react";
import { Readex_Pro } from "next/font/google";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { content } from "@/i18n/content";
import { dir, htmlLang, localePath, type Locale } from "@/i18n/locales";
import type { Panels } from "@/components/site/Header";
import "@/app/(site)/site.css";

// Readex Pro: one geometric typeface designed for both Latin and Arabic, so English and Arabic pages
// share a type system that sits well beside the Raleway logo. Variable font: one file covers every weight.
// Figures and document numbers use the same face with tabular digits (see site.css).
// One instance: the generated CSS covers Latin and Arabic by unicode-range, and only the Latin file is preloaded.
// (A second Readex_Pro call for Arabic redeclared the Latin file under the same name, so every page downloaded it twice.)
const body = Readex_Pro({ subsets: ["latin"], variable: "--font-body", display: "swap" });

/** Fonts, header and footer for every redesigned page (and the 404 page). */
export default function SiteShell({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const { t, site } = content(locale);
  const n = t.nav;
  const panels: Panels = {
    products: [
      { title: n.groups.modules, links: site.products },
      { title: n.groups.platform, links: [
        { label: n.platform.features.label, href: localePath(locale, "/features/"), note: n.platform.features.note },
        { label: n.platform.tour.label, href: localePath(locale, "/product-tour/"), note: n.platform.tour.note },
      ] },
    ],
    solutions: [
      { title: n.groups.bySize, links: site.sizes.map(({ label, href, note }) => ({ label, href, note })) },
      { title: n.groups.byIndustry, links: site.industries.map(({ label, href, note }) => ({ label, href, note })) },
    ],
    resources: [
      { title: n.groups.learn, links: site.resources },
      { title: n.groups.forCustomers, links: site.forCustomers },
    ],
    company: [{ title: n.groups.company, links: site.company }],
  };
  return (
    <div className={`site ${body.variable}`} lang={htmlLang(locale)} dir={dir(locale)}>
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header locale={locale} panels={panels} t={n} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
