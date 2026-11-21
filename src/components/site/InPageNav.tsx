"use client";

// "On this page" sidebar for long pages (Features, size and industry pages).
// Sticky on the left beside the content; highlights the section in view.
// On narrow screens it becomes a row of chips that sticks under the header.
import { useEffect, useState } from "react";
import s from "./ui.module.css";

export default function InPageNav({ links, title = "On this page", cta = "Book a demo", ctaHref = "/contact/" }: { links: { id: string; label: string }[]; title?: string; cta?: string; ctaHref?: string }) {
  const [active, setActive] = useState(links[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-25% 0px -65% 0px" });
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [links]);
  const index = Math.max(0, links.findIndex((l) => l.id === active));
  return (
    <aside className={s.sidebar}>
      <nav className={s.sideCard} aria-label={title}>
        <span className={s.sideTitle}>{title}</span>
        <ol className={s.sideList}>
          {links.map((l, i) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={l.id === active ? s.sideOn : ""} aria-current={l.id === active ? "true" : undefined}>
                <span className={s.sideNo}>{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <div className={s.sideProgress} aria-hidden="true"><i style={{ width: `${((index + 1) / links.length) * 100}%` }} /></div>
        <a className={s.sideCta} href={ctaHref}>{cta}</a>
      </nav>
    </aside>
  );
}
