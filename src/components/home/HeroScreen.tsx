"use client";

// The home page dashboard screenshot, tilting gently towards the cursor with a soft light that
// follows it. Eased every frame (no jumps), only while the hero is on screen, and only for mouse
// or trackpad users who haven't asked for reduced motion. Touch devices see the still screenshot.
import { useEffect, useRef, type ReactNode } from "react";
import s from "./home.module.css";

const MAX_X = 5;      // degrees of tilt up/down
const MAX_Y = 7;      // degrees of tilt left/right
const SHIFT = 10;     // px the screen drifts with the cursor
const EASE = 0.08;    // fraction of the remaining distance covered each frame

export default function HeroScreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    let visible = true;

    const apply = () => {
      el.style.setProperty("--rx", `${(-now.y * MAX_X).toFixed(3)}deg`);
      el.style.setProperty("--ry", `${(now.x * MAX_Y).toFixed(3)}deg`);
      el.style.setProperty("--tx", `${(now.x * SHIFT).toFixed(2)}px`);
      el.style.setProperty("--ty", `${(now.y * SHIFT * 0.6).toFixed(2)}px`);
      el.style.setProperty("--gx", `${(50 + now.x * 50).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(50 + now.y * 50).toFixed(1)}%`);
    };
    const tick = () => {
      now.x += (target.x - now.x) * EASE;
      now.y += (target.y - now.y) * EASE;
      apply();
      frame = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const onMove = (e: PointerEvent) => {
      if (!visible || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      // Position relative to the screenshot's centre, scaled so the edges of the window give about ±1.
      const nx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const ny = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 1.2);
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
      kick();
    };
    const reset = () => { target.x = 0; target.y = 0; kick(); };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (!visible) reset(); });
    io.observe(el);
    el.dataset.tilt = "";
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);

  return <figure ref={ref} className={s.heroScreen}>{children}</figure>;
}
