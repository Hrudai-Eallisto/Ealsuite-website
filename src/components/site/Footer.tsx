import SocialLinks from "@/components/SocialLinks";
import { PHONE, WHATSAPP_URL } from "@/data/site";
import { content } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import s from "./Footer.module.css";

export default function Footer({ locale }: { locale: Locale }) {
  const { t, site } = content(locale);
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.top}>
          <div className={s.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/Ealsuit-Logo-248.webp" srcSet="/images/Ealsuit-Logo-248.webp 2x, /images/Ealsuit-Logo.webp 3x" alt="EalSuite" width={124} height={32} loading="lazy" />
            <p>{t.footer.tagline}</p>
            <p className={s.phone}>{t.footer.phone}: <a href={`tel:${PHONE.tel}`} dir="ltr">{PHONE.display}</a></p>
            <div className={s.social}><SocialLinks /></div>
          </div>
          <div className={s.cols}>
            {site.footerColumns.map((c) => (
              <div key={c.title}>
                <h2 className={s.colTitle}>{c.title}</h2>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})}>
                        {l.label}{l.external && <span aria-hidden="true"> ↗</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={s.bottom}>
          {/* Year of the build; the site rebuilds daily, so it rolls over on its own. */}
          <span>© <span dir="ltr">{new Date().getFullYear()}</span> EalSuite. {t.footer.rights}</span>
        </div>
      </div>

      <a className={s.whatsapp} href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label={t.footer.whatsapp}>
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.7-1.75A12.94 12.94 0 0 0 16.04 29C23.22 29 29.04 23.18 29.04 16S23.22 3 16.04 3zm0 23.6c-2.03 0-4.01-.55-5.74-1.58l-.41-.24-3.98 1.04 1.06-3.88-.27-.4A10.56 10.56 0 0 1 5.44 16c0-5.85 4.75-10.6 10.6-10.6S26.64 10.15 26.64 16s-4.75 10.6-10.6 10.6zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.57-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" /></svg>
      </a>
    </footer>
  );
}
