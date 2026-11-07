import type { ReactNode } from "react";
import type { Viewport } from "next";
import { preload } from "react-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  // Body and heading fonts are needed on every page: start downloading them immediately.
  preload("/fonts/open-sans-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/raleway-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang="en-US" prefix="og: https://ogp.me/ns#">
      <head>
        {/* Ahrefs Web Analytics */}
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="BwGEUxn8VXnwXxtpPRQ4MQ" async></script>
      </head>
      <body>
        <a className="skip-link screen-reader-text" id="wp-skip-link" href="#wp--skip-link--target">
          Skip to content
        </a>
        <div className="wp-site-blocks">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
