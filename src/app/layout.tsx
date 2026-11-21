import type { ReactNode } from "react";
import type { Viewport } from "next";
import { introBoot } from "@/components/intro/boot";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

// Root document only. Route groups bring the header, footer and styles:
//   (site) – English pages at the root;  (ar) – Arabic pages under /ar/.
// The boot script switches <html> to lang="ar" dir="rtl" on Arabic pages before first paint.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the boot script sets data-intro (and lang/dir on Arabic pages) before React hydrates.
    // data-bg: the Bold wave page background is on (sections above it go translucent).
    <html lang="en-US" prefix="og: https://ogp.me/ns#" data-bg="wave" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBoot }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* Ahrefs Web Analytics */}
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="BwGEUxn8VXnwXxtpPRQ4MQ" async></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
