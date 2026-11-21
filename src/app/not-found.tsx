import Seo from "@/components/Seo";
import SiteShell from "@/components/site/SiteShell";
import s from "@/components/site/ui.module.css";

const seo = {
  title: "Page Not Found - EalSuite",
  meta: [
    { name: "robots", content: "follow, noindex" },
    { property: "og:locale", content: "en_US" },
    { property: "og:type", content: "article" },
    { property: "og:title", content: "Page Not Found - EalSuite" },
    { property: "og:site_name", content: "EalSuite" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Page Not Found - EalSuite" },
  ],
  canonical: null,
  schema: null,
} as const;

const popular = [
  { label: "Features", href: "/features/" },
  { label: "ERP for SMEs", href: "/erp-software-for-smes-in-uae/" },
  { label: "Trading & wholesale", href: "/trading-and-wholesale-distribution-erp-uae/" },
  { label: "Help centre", href: "/support/" },
];

export default function NotFound() {
  return (
    <SiteShell>
      <Seo {...seo} />
      <main id="main">
        <section className={s.hero} style={{ minHeight: "60vh" }}>
          <div className={`${s.wrap} ${s.heroCenter}`}>
            <div className={s.heroCopy}>
              <h1 className={s.h1}>Page not found</h1>
              <p className={s.heroLead}>The page may have moved or no longer exists. These links may help.</p>
              <ul className={s.siblings} style={{ width: "100%", marginTop: 12 }}>
                {popular.map((l) => <li key={l.href}><a href={l.href}>{l.label}<span aria-hidden="true">→</span></a></li>)}
              </ul>
              <div className={s.buttons} style={{ marginTop: 12 }}>
                <a className={s.btnPrimary} href="/">Return to home</a>
                <a className={s.btnSecondary} href="/contact/">Contact us</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
