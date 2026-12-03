"use client";

// A fallback to the booking calendar for visitors who would rather not pick a time. The site is static (no server to
// receive a form), so the message is handed to the visitor's own email app or to WhatsApp, already filled in.
import { useId, type FormEvent } from "react";
import { WHATSAPP_URL } from "@/data/site";
import s from "./ui.module.css";

export type EnquiryLabels = {
  title: string; lead: string; name: string; company: string; reach: string; message: string;
  email: string; whatsapp: string; note: string; subject: string;
};

export default function EnquiryForm({ labels: l, to = "info@ealsuite.com" }: { labels: EnquiryLabels; to?: string }) {
  const id = useId();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) ?? "").trim();
    const name = get("name"), company = get("company"), reach = get("reach"), message = get("message");
    const text = [message, "", `${l.name}: ${name}`, ...(company ? [`${l.company}: ${company}`] : []), `${l.reach}: ${reach}`].join("\n");
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "whatsapp") window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else window.location.href = `mailto:${to}?subject=${encodeURIComponent(`${l.subject}${company ? ` – ${company}` : name ? ` – ${name}` : ""}`)}&body=${encodeURIComponent(text)}`;
  };
  return (
    <section className={s.enquiry} aria-labelledby={`${id}-title`}>
      <div className={s.enquiryHead}>
        <h2 id={`${id}-title`} className={s.enquiryTitle}>{l.title}</h2>
        <p>{l.lead}</p>
      </div>
      <form className={s.enquiryForm} onSubmit={onSubmit}>
        <label>{l.name}<input name="name" autoComplete="name" required /></label>
        <label>{l.company}<input name="company" autoComplete="organization" /></label>
        <label className={s.enquiryWide}>{l.reach}<input name="reach" autoComplete="email" required dir="ltr" /></label>
        <label className={s.enquiryWide}>{l.message}<textarea name="message" rows={4} required /></label>
        <div className={`${s.enquiryWide} ${s.enquiryActions}`}>
          <button type="submit" value="email" className={s.btnPrimary}>{l.email}</button>
          <button type="submit" value="whatsapp" className={s.btnSecondary}>{l.whatsapp}</button>
          <small>{l.note}</small>
        </div>
      </form>
    </section>
  );
}
