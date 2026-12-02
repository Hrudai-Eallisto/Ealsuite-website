// Blog index (/blog/) and article pages (/blog/<slug>/), in English or Arabic.
import { Fragment, type ReactNode } from "react";
import Seo from "@/components/Seo";
import { CtaBand, Section } from "@/components/site/ui";
import { DOCS_URL, RELEASE_NOTES_URL } from "@/data/site";
import type { Block, BlogPost } from "@/data/blog";
import type { Seo as SeoT } from "@/data/pages/types";
import { content } from "@/i18n/content";
import { SITE_URL, htmlLang, localePath, ogLocale, type Locale } from "@/i18n/locales";
import { setLocale } from "@/i18n/server";
import ui from "@/components/site/ui.module.css";
import s from "./blog.module.css";

const OG_IMAGE = `${SITE_URL}/images/og/ealsuite-default.jpg`;
const dateLocale = (l: Locale) => (l === "ar" ? "ar-AE-u-nu-latn" : "en-GB");
const fmt = (iso: string, l: Locale) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(dateLocale(l), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "**bold**" -> <strong>bold</strong>. */
function inline(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}
const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p": return <p>{inline(b.text)}</p>;
    case "h2": return <h2>{plain(b.text)}</h2>;
    case "h3": return <h3>{plain(b.text)}</h3>;
    case "ul": return <ul>{b.items.map((x) => <li key={x}>{inline(x)}</li>)}</ul>;
    case "ol": return <ol>{b.items.map((x) => <li key={x}>{inline(x)}</li>)}</ol>;
    case "note": return <p className={s.note}>{inline(b.text)}</p>;
  }
}

function Meta({ post, locale }: { post: BlogPost; locale: Locale }) {
  const { t } = content(locale);
  return (
    <p className={s.meta}>
      <span>{t.published} <time dateTime={post.date}>{fmt(post.date, locale)}</time></span>
      {post.updated && <span>{t.updated} <time dateTime={post.updated}>{fmt(post.updated, locale)}</time></span>}
      <span>{t.minRead(post.readMinutes)}</span>
    </p>
  );
}

const byDate = (a: BlogPost, b: BlogPost) => b.date.localeCompare(a.date);

export function BlogIndexPage({ locale }: { locale: Locale }) {
  setLocale(locale);
  const { blog, labels, posts, L, t } = content(locale);
  const c = blog.c;
  const list = [...posts].sort(byDate);
  return (
    <>
      <Seo {...blog.seo} />
      <main id="main">
        <section className={ui.hero}>
          <div className={`${ui.wrap} ${ui.heroCenter}`}>
            <div className={ui.heroCopy}>
              <h1 className={ui.h1}>{c.hero.title}</h1>
              <p className={ui.heroLead}>{c.hero.lead}</p>
            </div>
          </div>
        </section>
        <Section tight>
          {list.length ? (
            <ul className={s.list}>
              {list.map((p) => (
                <li key={p.slug}>
                  <a className={s.card} href={L(`/blog/${p.slug}/`)}>
                    <span className={s.tags}>{p.tags.map((x) => <span key={x}>{x}</span>)}</span>
                    <h2>{p.title}</h2>
                    <p>{p.summary}</p>
                    <Meta post={p} locale={locale} />
                    <span className={s.more}>{t.readMore} <span aria-hidden="true" className="flip-rtl">→</span></span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className={ui.empty}>
              <b>{c.emptyMessage}</b>
              <p>{labels.blog.updatesNote}</p>
              <div className={ui.buttons} style={{ justifyContent: "center" }}>
                <a className={ui.btnSecondary} href={RELEASE_NOTES_URL} target="_blank" rel="noopener">{labels.blog.releases} ↗</a>
                <a className={ui.btnSecondary} href={DOCS_URL} target="_blank" rel="noopener">{labels.blog.docs} ↗</a>
              </div>
            </div>
          )}
        </Section>
        <CtaBand />
      </main>
    </>
  );
}

function postSeo(post: BlogPost, locale: Locale): SeoT {
  const url = SITE_URL + localePath(locale, `/blog/${post.slug}/`);
  // The brand suffix only when the whole title stays short enough to show in full in search results (long Arabic titles).
  const title = post.title.length + 11 <= 65 ? `${post.title} | EalSuite` : post.title;
  const modified = post.updated ?? post.date;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "EalSuite", url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/Ealsuit-Logo.webp` },
      },
      {
        "@type": "BlogPosting", "@id": `${url}#article`, mainEntityOfPage: url, url,
        headline: post.title, description: post.description, image: OG_IMAGE,
        datePublished: post.date, dateModified: modified, inLanguage: htmlLang(locale), keywords: post.tags.join(", "),
        author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` },
        ...(post.sources?.length ? { citation: post.sources.map((x) => x.url) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: content(locale).t.home, item: SITE_URL + localePath(locale, "/") },
          { "@type": "ListItem", position: 2, name: content(locale).t.footer.blog, item: SITE_URL + localePath(locale, "/blog/") },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return {
    title,
    meta: [
      { name: "description", content: post.description },
      { name: "robots", content: "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large" },
      { property: "og:locale", content: ogLocale(locale) },
      { property: "og:type", content: "article" },
      { property: "og:title", content: title },
      { property: "og:description", content: post.description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "EalSuite" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: post.title },
      { property: "article:published_time", content: `${post.date}T00:00:00+00:00` },
      { property: "article:modified_time", content: `${modified}T00:00:00+00:00` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: post.description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    canonical: url,
    schema: JSON.stringify(schema),
  };
}

export function BlogPostPage({ locale, slug }: { locale: Locale; slug: string }) {
  setLocale(locale);
  const { posts, t, L } = content(locale);
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post ${slug}`);
  return (
    <>
      <Seo {...postSeo(post, locale)} />
      <main id="main">
        <article className={s.article}>
          <header className={s.head}>
            <nav className={ui.crumbs} aria-label={t.breadcrumb}>
              <span><a href={L("/")}>{t.home}</a><i aria-hidden="true">/</i></span>
              <span><a href={L("/blog/")}>{t.footer.blog}</a></span>
            </nav>
            <span className={s.tags}>{post.tags.map((x) => <span key={x}>{x}</span>)}</span>
            <h1 className={s.title}>{post.title}</h1>
            <p className={s.lead}>{post.summary}</p>
            <Meta post={post} locale={locale} />
          </header>
          <div className={s.body}>
            {post.body.map((b, i) => <BlockView key={i} b={b} />)}
          </div>
          {post.sources?.length ? (
            <footer className={s.sources}>
              <h2>{t.sources}</h2>
              <ol>{post.sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener">{x.label}</a></li>)}</ol>
              <a className={s.back} href={L("/blog/")}>{t.allPosts}</a>
            </footer>
          ) : null}
        </article>
        <CtaBand />
      </main>
    </>
  );
}

export const blogSlugs = () => content("en").posts.map((p) => ({ slug: p.slug }));
