"use client";

// "Follow one order": one sale for AED 18,375 followed from quote to VAT return.
// A compact list of steps beside the document; it advances on its own until a step is clicked.
import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/data/home";
import s from "./home.module.css";

type T = HomeContent["story"];

const LINES = [
  { qty: 25, rate: 490, stock: "140 → 115" },
  { qty: 50, rate: 105, stock: "320 → 270" },
];
const SUB = LINES.reduce((a, l) => a + l.qty * l.rate, 0); // 17,500
const VAT = SUB * 0.05; // 875
const TOTAL = SUB + VAT; // 18,375
const aed = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function DocBody({ step, t }: { step: string; t: T }) {
  const c = t.cols;
  if (step === "ledger") {
    const amounts = [[TOTAL, 0], [0, SUB], [0, VAT], [TOTAL, 0], [0, TOTAL]];
    const rows = t.ledger.map((a, i) => [a, amounts[i][0], amounts[i][1]] as const);
    return (
      <table className={s.docTable}>
        <thead><tr><th>{c.account}</th><th>{c.debit}</th><th>{c.credit}</th></tr></thead>
        <tbody>{rows.map(([a, d, c], i) => <tr key={i}><td>{a}</td><td>{d ? aed(d) : ""}</td><td>{c ? aed(c) : ""}</td></tr>)}</tbody>
        <tfoot><tr><td>{t.total}</td><td>{aed(TOTAL * 2)}</td><td>{aed(TOTAL * 2)}</td></tr></tfoot>
      </table>
    );
  }
  if (step === "vat") {
    return (
      <table className={s.docTable}>
        <thead><tr><th>{c.box}</th><th>{c.amount}</th><th>{c.vat}</th></tr></thead>
        <tbody>
          <tr><td>{t.vatRows[0]}</td><td>{aed(SUB)}</td><td>{aed(VAT)}</td></tr>
          <tr><td>{t.vatRows[1]}</td><td>{aed(SUB)}</td><td>{aed(VAT)}</td></tr>
        </tbody>
      </table>
    );
  }
  return (
    <>
      <table className={s.docTable}>
        <thead><tr><th>{c.item}</th><th>{c.qty}</th><th>{c.amount}</th></tr></thead>
        <tbody>
          {LINES.map((l, i) => (
            <tr key={i}>
              <td>{t.items[i]}{step === "delivery" && <span className={s.docNote}>{t.stock} <bdi dir="ltr">{l.stock}</bdi></span>}</td>
              <td>{l.qty}</td><td>{aed(l.qty * l.rate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className={s.docTotals}>
        <div><dt>{t.subtotal}</dt><dd>{aed(SUB)}</dd></div>
        <div><dt>{t.vat5}</dt><dd>{aed(VAT)}</dd></div>
        <div className={s.docGrand}><dt>{t.totalAed}</dt><dd>{aed(TOTAL)}</dd></div>
        {step === "payment" && <div className={s.docPaid}><dt>{t.received}</dt><dd>−{aed(TOTAL)}</dd></div>}
      </dl>
      {step === "invoice" && (
        <div className={s.docQr} aria-label={t.qrLabel}>
          <svg viewBox="0 0 21 21" width="54" height="54" aria-hidden="true">
            {/* Decorative QR: three finder squares plus a fixed pseudo-random module pattern. */}
            {[[0, 0], [14, 0], [0, 14]].map(([fx, fy]) => (
              <g key={`${fx}-${fy}`}>
                <rect x={fx + 0.5} y={fy + 0.5} width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
                <rect x={fx + 2} y={fy + 2} width="3" height="3" />
              </g>
            ))}
            {Array.from({ length: 21 * 21 }, (_, k) => {
              const x = k % 21, y = (k / 21) | 0;
              if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return null;
              return (x * 7 + y * 13 + x * y) % 5 < 2 ? <rect key={k} x={x} y={y} width="1" height="1" /> : null;
            })}
          </svg>
          <span><bdi dir="ltr">TRN 100XXXXXXXXX003</bdi><br />{t.qrNote}</span>
        </div>
      )}
    </>
  );
}

export default function OrderStory({ t }: { t: T }) {
  const STEPS = t.steps;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false); // steps change only when a visitor picks one
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Step through the order on its own while visible, until the visitor picks a step.
  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), 3800);
    return () => clearTimeout(t);
  }, [auto, inView, active]);

  const pick = (i: number) => { setAuto(false); setActive(i); };
  const step = STEPS[active];
  return (
    <div className={s.story} ref={ref}>
      <ol className={s.storySteps}>
        {STEPS.map((st, i) => (
          <li key={st.key}>
            <button type="button" className={`${s.storyStep} ${i === active ? s.storyOn : ""}`} aria-pressed={i === active} onClick={() => pick(i)}>
              <span className={s.storyNo}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.storyText}>
                <b>{st.title}</b>
                <span>{st.body}</span>
              </span>
              {i === active && auto && inView && <i key={active} className={s.storyTimer} />}
            </button>
          </li>
        ))}
      </ol>
      <div className={s.doc} aria-live="polite">
        <div className={s.docHead}>
          <div>
            <span className={s.docType}>{step.label}</span>
            <span className={s.docNo}>{step.no}</span>
          </div>
          <span className={`${s.docStatus} ${active >= 4 ? s.docStatusDone : ""}`}>{step.status}</span>
        </div>
        <div className={s.docMeta}>
          <span>{t.customer}</span>
          <span>{t.seller}</span>
        </div>
        <div key={step.key} className={s.docBody}><DocBody step={step.key} t={t} /></div>
      </div>
    </div>
  );
}
