"use client";
// A video with a chapter list beside it: clicking a chapter jumps there and plays; the current chapter is highlighted.
import { useRef, useState } from "react";
import type { Chapter } from "@/data/tourVideos";
import v from "./video.module.css";

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function ChapterVideo({ id, title, chapters, label }: { id: string; title: string; chapters: Chapter[]; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(-1);
  const src = `/media/demos/${id}`;
  const onTime = () => {
    const t = ref.current?.currentTime ?? 0;
    let i = -1;
    chapters.forEach((c, k) => { if (t >= c.at - 0.2) i = k; });
    if (i !== current) setCurrent(i);
  };
  const jump = (at: number) => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = at;
    el.play().catch(() => {});
  };
  return (
    <div className={v.chaptered}>
      <video ref={ref} className={v.video} controls playsInline muted preload="metadata" poster={`${src}-poster.webp`} aria-label={title} width={1920} height={1080} dir="ltr" onTimeUpdate={onTime}>
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <nav className={v.chapters} aria-label={label}>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.at}>
              <button type="button" className={i === current ? v.on : undefined} aria-current={i === current ? "step" : undefined} onClick={() => jump(c.at)}>
                <span className={v.time} dir="ltr">{mmss(c.at)}</span>
                <span>{c.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
