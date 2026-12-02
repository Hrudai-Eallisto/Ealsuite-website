import type { CSSProperties } from "react";
import { raleway } from "./raleway";
import s from "./brand.module.css";

const WORD = "EalSuite";

/**
 * The EalSuite logo built from parts: the 3D mark (rendered in Blender) and the Raleway wordmark.
 * Same structure and proportions as the home page intro lockup. `m` is the height of the mark.
 */
export default function BrandLockup({ m }: { m: string }) {
  return (
    <span className={s.lockup} style={{ "--m": m } as CSSProperties} lang="en" dir="ltr">
      <span className={s.mark} data-brand-mark>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/intro-logo-end-192.webp" alt="" width={192} height={192} />
      </span>
      <span className={s.text}>
        {/* Letters as separate inline blocks, exactly like the intro, so spacing matches. */}
        <span className={`${s.word} ${raleway.className}`}>{[...WORD].map((c, i) => <span key={i}>{c}</span>)}</span>
        <span className={s.spacer} />
      </span>
    </span>
  );
}
