// Customer logos scrolling sideways in a continuous loop, used under page heroes.
// The list is rendered twice so the loop is seamless; the copy is hidden from screen readers.
// Pauses on hover; visitors who prefer reduced motion see a static, centred row instead.
import { customerLogos } from "@/data/site";
import s from "./ui.module.css";

export default function LogoStrip({ count, label = "Customers", text = "Trusted by businesses across the UAE and India" }: { count?: number; label?: string; text?: string }) {
  const logos = count ? customerLogos.slice(0, count) : customerLogos;
  const row = (copy: boolean) => (
    <ul className={s.logoRow} aria-hidden={copy || undefined}>
      {logos.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <li key={l.src}><img src={l.src} alt={copy ? "" : l.name} width={84} height={84} loading="lazy" /></li>
      ))}
    </ul>
  );
  return (
    <section className={s.logoStrip} aria-label={label}>
      <p>{text}</p>
      <div className={s.marquee}>
        <div className={s.track} style={{ ["--n" as string]: logos.length }}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
