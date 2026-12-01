import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// A staging build (SITE_STAGING=1, see DEPLOYMENT.md) tells search engines to stay out,
// so the test copy never competes with ealsuite.com in search results.
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_STAGING === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://ealsuite.com/sitemap.xml",
  };
}
