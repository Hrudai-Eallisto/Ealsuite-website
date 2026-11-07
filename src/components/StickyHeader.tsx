"use client";

import { useEffect, useState, type ReactNode } from "react";

// Sticky header that gains a shadow once the page is scrolled (was the theme's footer script).
export default function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <header className={"site-header wp-block-template-part" + (scrolled ? " is-scrolled" : "")}>{children}</header>;
}
