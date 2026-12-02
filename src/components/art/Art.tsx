"use client";

// The site's art direction, "Paper & Ink": charcoal line work, paper and print details,
// a Gulf lattice and a few drawn illustrations. Orange is the one accent. The only motion
// is a line that draws itself once when it scrolls into view.
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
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

/* ---------- Isometric line-art map of a business ---------- */
const C = Math.cos(Math.PI / 6) * 22, S = Math.sin(Math.PI / 6) * 22, H = 22;
const iso = (x: number, y: number, z = 0) => [(x - y) * C, (x + y) * S - z * H] as const;
const pts = (...p: [number, number, number][]) => p.map(([x, y, z]) => iso(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");
const onL = (yd: number, x0: number, x1: number, z0: number, z1: number) => pts([x0, yd, z0], [x1, yd, z0], [x1, yd, z1], [x0, yd, z1]);
const onR = (xw: number, y0: number, y1: number, z0: number, z1: number) => pts([xw, y0, z0], [xw, y1, z0], [xw, y1, z1], [xw, y0, z1]);
function Box({ x, y, w, d, h, tone, delay = 0, children }: { x: number; y: number; w: number; d: number; h: number; tone?: "orange" | "green" | "brand"; delay?: number; children?: ReactNode }) {
  return (
    <g className={`${s.iso} ${tone ? s[tone] : ""}`} style={tone ? ({ "--hum-delay": `${delay}s` } as CSSProperties) : undefined}>
      <polygon className={s.faceL} points={pts([x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h])} />
      <polygon className={s.faceR} points={pts([x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h])} />
      <polygon className={s.faceT} points={pts([x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h])} />
      {children}
    </g>
  );
}
export function IsoMap({ labels = ["Warehouse", "Office", "Shop", "Delivery"], aria = "Line drawing of a warehouse, an office, a shop and a delivery van joined by one orange thread of shared data" }: { labels?: [string, string, string, string] | string[]; aria?: string }) {
  const id = useId().replace(/:/g, "");
  const ground: string[] = [];
  for (let i = -2; i <= 22; i += 2) { ground.push(`M${iso(i, -2).join(",")} L${iso(i, 20).join(",")}`); ground.push(`M${iso(-2, i).join(",")} L${iso(22, i).join(",")}`); }
  const line = (ps: [number, number][]) => ps.map(([x, y], i) => { const p = iso(x, y); return `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`; }).join(" ");
  const thread = line([[6, 15], [8, 15], [8, 10], [15, 10], [15, 4]]);
  const branches = line([[8, 10], [4, 10], [4, 6]]) + " " + line([[8, 15], [10, 15]]);
  const spots: [number, number, number][] = [[4, 3, 5.6], [15, 2, 9], [3.5, 15, 3.6], [12.5, 15, 2.6]];
  // Data from each orange site travels to the office; one dot leaves every 2 s.
  const toOffice: [number, number][] = [[8, 10], [15, 10], [15, 4]];
  const routes = [line([[4, 6], [4, 10], ...toOffice]), line([[6, 15], [8, 15], ...toOffice]), line([[10, 15], [8, 15], ...toOffice])];
  const [lx, ly] = iso(15, 2, 8);   // centre of the office roof terrace: the logo stands here
  return (
    <div className={s.isoWrap}>
      <svg viewBox="-470 -80 940 570" role="img" aria-label={aria}>
        <path className={s.grid} d={ground.join(" ")} />
        <path id={`t${id}`} className={s.isoThread} d={thread} />
        <path className={s.isoThread} d={branches} />
        <Box x={0} y={0} w={8} d={6} h={3} tone="orange">
          <polygon className={s.faceT} points={pts([0, 0, 3], [8, 0, 3], [8, 3, 4.4], [0, 3, 4.4])} />
          <polygon className={s.faceL} points={pts([0, 3, 4.4], [8, 3, 4.4], [8, 6, 3], [0, 6, 3])} />
          <polygon className={s.faceR} points={pts([8, 0, 3], [8, 6, 3], [8, 3, 4.4])} />
          {[1, 3.5, 6].map((x0) => <polygon key={x0} className={s.detail} points={onL(6, x0, x0 + 1.6, 0, 2.1)} />)}
          {[1, 3.5, 6].map((x0) => [0.5, 1, 1.5].map((z) => <path key={`${x0}${z}`} className={s.detail} d={`M${iso(x0, 6, z).join(",")} L${iso(x0 + 1.6, 6, z).join(",")}`} />))}
        </Box>
        <Box x={13} y={0} w={4} d={4} h={8} tone="brand" delay={-1.6}>
          {/* Windows in the four logo colours. */}
          {[1, 2.6, 4.2, 5.8].map((z, zi) => [0.6, 2.2].map((a, ai) => <polygon key={`${z}${a}`} className={`${s.detail} ${s[`w${(zi + ai) % 4}`]}`} points={onL(4, 13 + a, 13 + a + 1.2, z, z + 0.9)} />))}
          {[1, 2.6, 4.2, 5.8].map((z, zi) => [0.6, 2.2].map((a, ai) => <polygon key={`r${z}${a}`} className={`${s.detail} ${s[`w${(zi + ai + 2) % 4}`]}`} points={onR(17, a, a + 1.2, z, z + 0.9)} />))}
        </Box>
        <Box x={1} y={13} w={5} d={4} h={2.6} tone="orange" delay={-3.2}>
          <polygon className={s.awning} points={pts([1.4, 17, 2.1], [5.6, 17, 2.1], [5.6, 18.1, 1.5], [1.4, 18.1, 1.5])} />
          <polygon className={s.detail} points={onL(17, 1.8, 3.6, 0.3, 1.3)} />
          <polygon className={s.detail} points={onL(17, 4.1, 5.2, 0, 1.4)} />
        </Box>
        <Box x={10} y={14} w={4} d={2} h={1.6} tone="orange" delay={-4.8} />
        <Box x={14} y={14.2} w={1.3} d={1.6} h={1.1} tone="orange" delay={-4.8}>
          <polygon className={s.detail} points={onR(15.3, 14.5, 15.5, 0.6, 1)} />
        </Box>
        {[[11, 16], [14.4, 16]].map(([x, y]) => { const [a, b] = iso(x, y, 0); return <ellipse key={x} className={s.wheel} cx={a} cy={b} rx="7" ry="5" />; })}
        {routes.map((d, i) => (
          <g key={i}>
            <path id={`r${id}${i}`} d={d} fill="none" />
            <circle r="4.5" className={s.isoDot} opacity="0">
              <animateMotion dur="6s" begin={`${2 * i}s`} repeatCount="indefinite"><mpath href={`#r${id}${i}`} /></animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.9;1" dur="6s" begin={`${2 * i}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        {spots.map(([x, y, z], i) => { const [a, b] = iso(x, y, z); return <text key={i} className={s.isoLabel} x={a} y={i === 1 ? ly - 45 : b - 10} textAnchor="middle">{labels[i]}</text>; })}
      </svg>
      {/* The EalSuite mark standing on the office roof, gently rising and settling. It sits over the drawing as its own
          GPU layer (placed in the drawing's viewBox units) so the motion is sub-pixel smooth, not snapped to whole pixels. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.logoFloat} src="/media/intro-logo-end-192.webp" alt="" aria-hidden="true" width={60} height={60}
        style={{ left: `${((lx - 30 + 470) / 940) * 100}%`, top: `${((ly - 38 + 80) / 570) * 100}%`, width: `${(60 / 940) * 100}%` }} />
    </div>
  );
}

/* ---------- Mashrabiya lattice ---------- */
/** A faint khatam (eight-point star) lattice. Place inside a positioned container. */
export function Lattice({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const a = 17.86, b = 46.14;
  return (
    <svg className={`${s.latticeArt} ${className}`} aria-hidden="true">
      <defs>
        <pattern id={`k${id}`} width="64" height="64" patternUnits="userSpaceOnUse">
          <g className={s.latticeLine}>
            <polygon points="32,12 52,32 32,52 12,32" />
            <polygon points={`${a},${a} ${b},${a} ${b},${b} ${a},${b}`} />
            <path d={`M32 12V0M52 32H64M32 52V64M12 32H0M${a} ${a}L0 0M${b} ${a}L64 0M${b} ${b}L64 64M${a} ${b}L0 64`} />
            <circle cx="32" cy="32" r="4" />
          </g>
        </pattern>
        <radialGradient id={`l${id}`} cx="82%" cy="15%" r="45%">
          <stop offset="0" stopColor="#fff" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#k${id})`} />
      <rect width="100%" height="100%" fill={`url(#l${id})`} />
    </svg>
  );
}

/* ---------- Paper and print ---------- */
/** An orange rubber stamp, slightly worn. */
export function Stamp({ label = "PAID", date, className = "" }: { label?: string; date?: string; className?: string }) {
  return <div className={`${s.stamp} ${className}`} aria-hidden="true"><span>{label}</span>{date && <small>{date}</small>}</div>;
}
/** Class names for paper grain plus a perforated bottom edge, and the wrapper that carries its shadow. */
export const paper = { sheet: s.paper, wrap: s.paperWrap, grain: s.grain };

/* ---------- Technical-drawing marks ---------- */
/** Crop marks and dimension lines around a screenshot, like an engineering drawing. */
export function Drafted({ label, side, children }: { label: string; side?: string; children: ReactNode }) {
  return (
    <div className={s.bp}>
      <div className={s.dimTop}><span>{label}</span></div>
      {side && <div className={s.dimSide}><span>{side}</span></div>}
      {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`${s.crop} ${s[c]}`} aria-hidden="true" />)}
      <div className={s.bpShot}>{children}</div>
    </div>
  );
}

/* ---------- Duotone photography ---------- */
/** A photo toned in charcoal and peach so it sits inside the palette. */
export function Duotone({ src, alt = "", className = "", srcSet, sizes }: { src: string; alt?: string; className?: string; srcSet?: string; sizes?: string }) {
  return (
    <figure className={`${s.duo} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}
