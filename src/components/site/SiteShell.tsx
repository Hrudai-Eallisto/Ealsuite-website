import type { ReactNode } from "react";
import { IBM_Plex_Mono, Readex_Pro } from "next/font/google";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import PageBackground from "@/components/site/PageBackground";
import { content } from "@/i18n/content";
import { dir, htmlLang, localePath, type Locale } from "@/i18n/locales";
import type { Panels } from "@/components/site/Header";
import "@/app/(site)/site.css";

// Readex Pro: one geometric typeface designed for both Latin and Arabic, so English and Arabic pages
// share a type system that sits well beside the Raleway logo. Variable font: one file covers every weight.
// IBM Plex Mono stays for figures and document numbers (tabular digits).
const body = Readex_Pro({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
// The Arabic glyphs are only needed on Arabic text, so they are not preloaded on every page.
const arabic = Readex_Pro({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", preload: false });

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
    <div className={`site ${body.variable} ${mono.variable} ${arabic.variable}`} lang={htmlLang(locale)} dir={dir(locale)}>
      <PageBackground />
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header locale={locale} panels={panels} t={n} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
