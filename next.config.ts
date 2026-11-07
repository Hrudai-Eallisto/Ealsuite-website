import type { NextConfig } from "next";

// Fully static site: `next build` writes plain HTML/CSS/JS to ./out,
// which the GitHub Action uploads to cPanel's public_html.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // keep the original WordPress URLs: /about/ -> /about/index.html
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
