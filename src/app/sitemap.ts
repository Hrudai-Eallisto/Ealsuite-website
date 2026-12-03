import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { solutionPages } from "@/data/pages/solutions";
import { modulePages } from "@/data/pages/modules";
import { SITE_URL, localePath } from "@/i18n/locales";

export const dynamic = "force-static";

// Every indexable page, in English and Arabic, each listing the other language as an alternate.
// The confirmation page (noindex) is left out. Update SITE_UPDATED when the site's pages change.
const SITE_UPDATED = "2026-11-21";
const MODULES_UPDATED = "2026-12-03";

const pages: { path: string; updated: string }[] = [
  ...["/", "/why-ealsuite/", "/features/", "/product-tour/", "/about/", "/contact/", "/support/", "/blog/", "/privacy-policy/", "/terms-of-service/"].map((path) => ({ path, updated: SITE_UPDATED })),
  ...solutionPages.map((p) => ({ path: p.slug, updated: SITE_UPDATED })),
  ...modulePages.map((p) => ({ path: `/features/${p.id}/`, updated: MODULES_UPDATED })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, updated: p.updated ?? p.date })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, updated }) => {
    const languages = { en: SITE_URL + path, ar: SITE_URL + localePath("ar", path), "x-default": SITE_URL + path };
    return (["en", "ar"] as const).map((l) => ({ url: SITE_URL + localePath(l, path), lastModified: updated, alternates: { languages } }));
  });
}
