"use client";

// The quotation-to-payment line drawing on the home page: the only animated piece of the art set, so the only
// part that runs in the browser (it draws itself once when it scrolls into view). The rest of the art is in Art.tsx.
import { useEffect, useRef, useState } from "react";
import s from "./art.module.css";

/** True once the element has scrolled into view, so drawings play one time only. */
function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

/* ---------- Ink drawing of the document trail ---------- */
const DOCS = [
  { x: 40, label: "Quotation", no: "QT-0412" },
  { x: 290, label: "Sales order", no: "SO-0388" },
  { x: 540, label: "Delivery note", no: "DN-0371" },
  { x: 790, label: "Tax invoice", no: "INV-1206" },
];
/** A document outline. Its number is drawn separately so it is never mirrored. */
function Paper({ x }: { x: number }) {
  const y = 40, w = 130, h = 168, f = 22;
  return (
    <g>
      <path className={s.ink} pathLength={1} d={`M${x} ${y} H${x + w - f} L${x + w} ${y + f} V${y + h} H${x} Z M${x + w - f} ${y} V${y + f} H${x + w}`} />
      <path className={`${s.ink} ${s.inkThin}`} pathLength={1} d={[0, 1, 2, 3, 4, 5].map((i) => `M${x + 16} ${y + 46 + i * 16} H${x + (i % 3 === 2 ? 70 : 112)}`).join(" ")} />
    </g>
  );
}
type TrailText = { aria: string; docs: string[]; payment: string; paid: string };
const TRAIL_EN: TrailText = {
  aria: "A quotation becomes a sales order, a delivery note, a tax invoice and then a payment, in one continuous line",
  docs: DOCS.map((d) => d.label), payment: "Payment", paid: "PAID",
};
const VIEW_W = 1120, STAMP_X = 1052;
/**
 * Quotation → payment, drawn as one line. Runs left to right in English and right to left in
 * Arabic (`rtl`), so it follows the reading order. The drawing is mirrored; text never is.
 */
export function InkTrail({ t = TRAIL_EN, rtl = false }: { t?: TrailText; rtl?: boolean }) {
  // Start drawing as soon as a small part of it is on screen.
  const [ref, on] = useInView<HTMLDivElement>(0.05);
  const thread = "M170 130 C 210 130, 220 90, 255 100 S 280 130, 290 130 M420 130 C 460 130, 470 170, 505 160 S 530 130, 540 130 M670 130 C 710 130, 720 90, 755 100 S 780 130, 790 130 M920 130 C 960 130, 975 128, 1000 126";
  const mx = (x: number) => (rtl ? VIEW_W - x : x);
  const stamp = mx(STAMP_X);
  return (
    <div ref={ref} className={`${s.trail} ${on ? s.on : ""}`} dir="ltr">
      <svg viewBox={`0 0 ${VIEW_W} 270`} role="img" aria-label={t.aria}>
        <g transform={rtl ? `matrix(-1 0 0 1 ${VIEW_W} 0)` : undefined}>
          {DOCS.map((d) => <Paper key={d.no} x={d.x} />)}
          <path className={`${s.ink} ${s.thread}`} pathLength={1} d={thread} />
        </g>
        {DOCS.map((d) => (
          <text key={d.no} className={s.docNo} x={rtl ? mx(d.x) - 16 : d.x + 16} y={68} textAnchor={rtl ? "end" : "start"}>{d.no}</text>
        ))}
        <g className={s.paid} style={{ transformOrigin: `${stamp}px 126px` }}>
          <circle cx={stamp} cy="126" r="46" />
          <circle cx={stamp} cy="126" r="39" />
          <text x={stamp} y="132" textAnchor="middle">{t.paid}</text>
        </g>
        {DOCS.map((d, i) => (
          <text key={d.no} className={s.docLabel} x={rtl ? mx(d.x) : d.x} y={244} textAnchor={rtl ? "end" : "start"}>{t.docs[i]}</text>
        ))}
        <text className={s.docLabel} x={stamp} y={244} textAnchor="middle">{t.payment}</text>
      </svg>
    </div>
  );
}
