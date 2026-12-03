// A zoomed-in region of a real EalSuite screenshot, shown as a card.
// Usable from server and client components; pass `alt` for a non-English page.
import type { CSSProperties } from "react";
import { crops } from "@/data/crops";
import type { CropId } from "@/data/pages/types";
import s from "./ui.module.css";

/** Screens never show wider than their real pixels, so they are only ever scaled down and text stays sharp. */
const SHARP_DENSITY = 1;

/** `fit`: the widest the card can be in its layout on a large screen (px), so the browser can pick the smaller file there too. */
export default function CropImage({ id, alt, eager, className = "", fit = 1200 }: { id: CropId; alt?: string; eager?: boolean; className?: string; fit?: number }) {
  const c = crops[id];
  const [, , w, h] = c.box;
  // Geometry goes in custom properties so a phone-sized crop (`m`) can take over below 560px (ui.module.css .shot).
  const vars = (p: string, [bx, by, bw, bh]: number[]) => ({
    [`--ar${p}`]: `${bw} / ${bh}`, [`--w${p}`]: `${Math.round(bw / SHARP_DENSITY)}px`,
    [`--iw${p}`]: `${(c.w / bw) * 100}%`, [`--il${p}`]: `${(-bx / bw) * 100}%`, [`--it${p}`]: `${(-by / bh) * 100}%`,
  });
  const style = { ...vars("", c.box), ...(c.m ? vars("-m", c.m) : {}) } as CSSProperties;
  // The whole screenshot is drawn at (source width / crop width) x the card's width, and the card is at most `w`px,
  // at most its layout column (`fit`) and at most the screen. Telling the browser that width lets it pick the 960px file whenever that is sharp enough
  // for the screen's pixel density (phones, small cards), and the full file otherwise, so zoomed crops never blur.
  const wide = `calc(min(${w}px, ${fit}px, 100vw) * ${(c.w / w).toFixed(3)})`;
  const sizes = c.m ? `(max-width: 560px) calc(min(${c.m[2]}px, 100vw) * ${(c.w / c.m[2]).toFixed(3)}), ${wide}` : wide;
  return (
    // Screenshots are left-to-right UI; keep the crop's position maths LTR on Arabic pages.
    <figure className={`${s.shot} ${className}`} style={style} data-m={c.m ? "" : undefined} dir="ltr">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${c.src}.webp`}
        srcSet={`${c.src}-960.webp 960w, ${c.src}.webp ${c.w}w`}
        sizes={sizes}
        alt={alt ?? c.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </figure>
  );
}
