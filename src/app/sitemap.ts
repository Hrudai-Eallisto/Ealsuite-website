import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Same pages as the old Rank Math page sitemap. Update `lastModified` when a page changes.
const pages = [
  "/",
  "/about/",
  "/features/",
  "/contact/",
  "/support/",
  "/privacy-policy/",
  "/terms-of-service/",
  "/confirmation/",
  "/real-estate/",
  "/erp-software-for-startups-in-uae/",
  "/erp-software-for-smes-in-uae/",
  "/erp-software-for-medium-businesses-in-uae/",
  "/erp-software-for-large-businesses-in-uae/",
  "/trading-and-wholesale-distribution-erp-uae/",
  "/manufacturing-erp-uae/",
  "/professional-services-erp-uae/",
  "/construction-projects-erp-uae/",
  "/erp-for-financial-services-uae/",
  "/erp-for-retail-uae/",
  "/saas-subscription-erp-uae/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `https://ealsuite.com${path}`, lastModified: "2026-11-03T12:51:02+00:00" }));
}
