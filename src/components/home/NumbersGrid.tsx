"use client";

// "EalSuite in numbers": the published key figures as labelled cards, each with an icon.
// The numbers count up once when the section first scrolls into view. The server renders the
// final figures (search engines and no-JS visitors see them); visitors who prefer reduced motion,
// or who land with the section already on screen, see them without the animation.
import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

type Metric = { value: string; label: string };

/** One icon per figure, in the same order as the metrics list (src/data/site.ts). */
const ICONS = [
  "M7 3h10v18l-2.5-1.6L12 21l-2.5-1.6L7 21z M9.5 8h5 M9.5 11.5h5 M9.5 15h3", // e-invoices
  "M3 7h7l2 2h9v10H3z M3 7V5h7l2 2", // projects
  "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5 M16 4.5a3.3 3.3 0 0 1 0 6.3 M18 14.8c1.8.7 3 2.5 3.5 5.2", // employees
  "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4.5 21c1-4 4-6 7.5-6s6.5 2 7.5 6", // users
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3.5 12h17 M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9 M12 3c-2.5 2.5-3.5 5.5-3.5 9s1 6.5 3.5 9", // currencies
  "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3", // data
];

/** "1.5M+" -> { n: 1.5, decimals: 1, before: "", after: "M+" }; "2,860+" keeps its comma grouping. */
function parse(value: string) {
  const m = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  if (!m) return null;
  const digits = m[2].replace(/,/g, "");
  return { before: m[1], n: Number(digits), decimals: (digits.split(".")[1] ?? "").length, grouped: m[2].includes(","), after: m[3] };
}
function format(p: NonNullable<ReturnType<typeof parse>>, x: number) {
  const num = x.toLocaleString("en-US", { minimumFractionDigits: p.decimals, maximumFractionDigits: p.decimals, useGrouping: p.grouped });
  return `${p.before}${num}${p.after}`;
}

export default function NumbersGrid({ metrics, title }: { metrics: Metric[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // 1 = final figures. Below 1, the count-up is in progress.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return; // already on screen: no reset, no flash
    setProgress(0);
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        setProgress(1 - Math.pow(1 - t, 3)); // ease out
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={ref} className={s.figures}>
      <h2 className={s.figuresTitle}>{title}</h2>
      <ul className={s.figureGrid}>
        {metrics.map((m, i) => {
          const p = parse(m.value);
          const shown = p && progress < 1 ? format(p, p.n * progress) : m.value;
          return (
            <li key={m.label} className={`${s.figure} ${i === 0 ? s.figureLead : ""}`}>
              <svg className={s.figureIcon} viewBox="0 0 24 24" aria-hidden="true">
                <path d={ICONS[i] ?? ICONS[0]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {/* The final figure is what assistive technology reads; the counting copy is hidden from it. */}
              <b dir="ltr"><span aria-hidden="true">{shown}</span><span className={s.srOnly}>{m.value}</span></b>
              <span className={s.figureLabel}>{m.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
