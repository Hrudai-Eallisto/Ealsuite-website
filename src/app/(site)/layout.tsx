import type { ReactNode } from "react";
import SiteShell from "@/components/site/SiteShell";

// Redesigned pages: new header, footer and design system.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
