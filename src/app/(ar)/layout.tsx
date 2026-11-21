import type { ReactNode } from "react";
import SiteShell from "@/components/site/SiteShell";

// Arabic pages (/ar/...): same pages and design as English, right-to-left.
export default function ArabicLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}
