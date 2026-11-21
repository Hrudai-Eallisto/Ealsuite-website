// Key figures from the original site, shown as plain numbers.
import s from "./home.module.css";

type Metric = { value: string; label: string };
export default function MetricsBand({ metrics, label, skipFirst }: { metrics: Metric[]; label: string; skipFirst?: boolean }) {
  return (
    <ul className={`${s.metrics} ${skipFirst ? s.metricsSide : ""}`} aria-label={label}>
      {(skipFirst ? metrics.slice(1) : metrics).map((m) => (
        <li key={m.label}>
          <b dir="ltr">{m.value}</b>
          <span>{m.label}</span>
        </li>
      ))}
    </ul>
  );
}
