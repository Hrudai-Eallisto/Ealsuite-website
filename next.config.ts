import type { NextConfig } from "next";

// Fully static site: `next build` writes plain HTML/CSS/JS to ./out,
// which the GitHub Action uploads to cPanel's public_html.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // keep the original WordPress URLs: /about/ -> /about/index.html
  images: { unoptimized: true },
  poweredByHeader: false,
  // Same code -> same build ID. The scheduled rebuilds (for new release notes) then change only the
  // pages that show them, so the FTP deploy uploads a handful of files instead of the whole site.
  // GITHUB_SHA is set in the deploy workflow; local builds keep Next's random ID.
  generateBuildId: async () => process.env.GITHUB_SHA ?? null,
  // Dev server only: let ngrok share links load the page scripts (Next blocks other hosts by default).
  allowedDevOrigins: ["*.ngrok-free.dev", "*.ngrok-free.app", "*.ngrok.app"],
};

export default nextConfig;
