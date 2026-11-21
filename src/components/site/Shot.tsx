// A zoomed-in region of a real EalSuite screenshot, shown as a card.
// Usable from server and client components; pass `alt` for a non-English page.
import type { CSSProperties } from "react";
import { crops } from "@/data/crops";
import type { CropId } from "@/data/pages/types";
import s from "./ui.module.css";

/** Screens never show wider than half their real pixels, so text stays sharp on Retina and 4K displays. */
const SHARP_DENSITY = 2;

export default function Shot({ id, alt, eager, className = "" }: { id: CropId; alt?: string; eager?: boolean; className?: string }) {
  const c = crops[id];
  const [x, y, w, h] = c.box;
  const style: CSSProperties = { aspectRatio: `${w} / ${h}`, width: `${Math.round(w / SHARP_DENSITY)}px`, maxWidth: "100%" };
  const img: CSSProperties = { width: `${(c.w / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` };
  return (
    // Screenshots are left-to-right UI; keep the crop's position maths LTR on Arabic pages.
    <figure className={`${s.shot} ${className}`} style={style} dir="ltr">
      {/* Always the full-resolution file: crops are zoomed in, so a smaller file would blur. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${c.src}.webp`} alt={alt ?? c.alt} style={img} loading={eager ? "eager" : "lazy"} decoding="async" />
    </figure>
  );
}
