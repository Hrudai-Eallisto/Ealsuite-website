"use client";

// Home page module explorer: tabs across the top, copy and checklist on the left,
// a real screenshot crop on the right (pattern from Business Central and Katana).
import { useState } from "react";
import Shot from "@/components/site/Shot";
import type { HomeContent } from "@/data/home";
import s from "./home.module.css";

/** `base` is the features page path in the current language. */
export default function ModuleTabs({ t: c, base = "/features/", alts }: { t: HomeContent["tabs"]; base?: string; alts: string[] }) {
  const TABS = c.items;
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <div className={s.mt}>
      <div className={s.mtTabs} role="tablist" aria-label={c.label}>
        {TABS.map((tab, k) => (
          <button key={tab.id} type="button" role="tab" aria-selected={k === i} className={k === i ? s.mtOn : ""} onClick={() => setI(k)}>{tab.label}</button>
        ))}
      </div>
      <div className={s.mtPanel} role="tabpanel" key={t.id}>
        <div className={s.mtCopy}>
          <h3>{t.title}</h3>
          <p>{t.text}</p>
          <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <a className={s.textLink} href={`${base}#${t.id === "crm" ? "sales" : t.id}`}>{c.more.replace("{name}", t.label.toLowerCase())} <span aria-hidden="true">→</span></a>
        </div>
        <Shot id={t.crop} alt={alts[i]} />
      </div>
    </div>
  );
}
