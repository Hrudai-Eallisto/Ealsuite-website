"use client";

// Home page module explorer: tabs across the top, copy and checklist on the left,
// a real screenshot crop on the right (pattern from Business Central and Katana).
// Keyboard follows the WAI-ARIA tabs pattern: one tab stop for the list, arrow keys move between tabs
// (mirrored on right-to-left pages), Home/End jump to the first/last, and the panel is labelled by its tab.
import { useId, useRef, useState, type KeyboardEvent } from "react";
import CropImage from "@/components/site/CropImage";
import type { HomeContent } from "@/data/home";
import s from "./home.module.css";

/** `base` is the features page path in the current language. */
export default function ModuleTabs({ t: c, base = "/features/", alts }: { t: HomeContent["tabs"]; base?: string; alts: string[] }) {
  const TABS = c.items;
  const [i, setI] = useState(0);
  const t = TABS[i];
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabId = (k: number) => `${uid}-tab-${k}`;
  const panelId = `${uid}-panel`;

  const select = (k: number) => {
    const next = (k + TABS.length) % TABS.length;
    setI(next);
    tabRefs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === forward) select(i + 1);
    else if (e.key === back) select(i - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(TABS.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className={s.mt}>
      <div className={s.mtTabs} role="tablist" aria-label={c.label} onKeyDown={onKey}>
        {TABS.map((tab, k) => (
          <button
            key={tab.id}
            ref={(el) => { tabRefs.current[k] = el; }}
            id={tabId(k)}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-controls={panelId}
            tabIndex={k === i ? 0 : -1}
            className={k === i ? s.mtOn : ""}
            onClick={() => setI(k)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={s.mtPanel} role="tabpanel" id={panelId} aria-labelledby={tabId(i)} tabIndex={0} key={t.id}>
        <div className={s.mtCopy}>
          <h3>{t.title}</h3>
          <p>{t.text}</p>
          <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <a className={s.textLink} href={`${base}#${t.id === "crm" ? "sales" : t.id}`}>{c.more.replace("{name}", t.label.toLowerCase())} <span aria-hidden="true">→</span></a>
        </div>
        <CropImage id={t.crop} alt={alts[i]} fit={580} />
      </div>
    </div>
  );
}
