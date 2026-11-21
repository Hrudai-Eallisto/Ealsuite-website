"use client";

// "Bold wave": layered colour waves sweeping diagonally behind every page (live animation).
// Canvas 2D, no libraries. Starts from the same frame as the static SVG that PageBackground puts in
// the HTML, then hides that SVG. Pauses in background tabs; one still frame for reduced motion.
import { useEffect, useRef, type CSSProperties } from "react";
import { WAVE_LAYERS, WAVE_T0, rgba, waveY } from "./wave";

type Mouse = { x: number; y: number; tx: number; ty: number };

function paint(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, sc: number, m: Mouse) {
  ctx.clearRect(0, 0, W, H);
  for (const L of WAVE_LAYERS) {
    const g = ctx.createLinearGradient(0, H, W, 0);
    g.addColorStop(0, rgba(L.c0, L.a));
    g.addColorStop(1, rgba(L.c1, L.a));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(W + 10, -10);
    for (let x = W + 10; x >= -10; x -= 12) ctx.lineTo(x, waveY(L, x, W, H, t, sc, m.x, m.y));
    ctx.lineTo(-10, -10);
    ctx.closePath();
    ctx.fill();
  }
}

export default function CanvasBackground({ style }: { style: CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    // The wave is soft colour: 1.25x resolution is plenty and keeps it light on high-DPI screens.
    const scale = Math.min(1.25, window.devicePixelRatio || 1);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, running = false;
    const mouse: Mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const t0 = performance.now();
    let scroll = window.scrollY, scrollS = scroll;
    const size = () => {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.max(1, Math.round(W * scale)); cv.height = Math.max(1, Math.round(H * scale));
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const frame = (time: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      scrollS += (scroll - scrollS) * 0.08;
      paint(ctx, W, H, (time - t0) / 1000 + WAVE_T0, scrollS / Math.max(1, H), mouse);
    };
    const loop = (time: number) => { frame(time); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !document.hidden && !reduce) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    size();
    frame(t0);
    // The canvas now shows the same frame as the static SVG: swap them.
    cv.parentElement?.setAttribute("data-live", "");
    const onResize = () => { size(); if (!running) frame(performance.now()); };
    const onVis = () => (document.hidden ? stop() : start());
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / window.innerWidth - 0.5; mouse.ty = e.clientY / window.innerHeight - 0.5; };
    const onScroll = () => { scroll = window.scrollY; if (!running) frame(performance.now()); };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    start();
    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={style} />;
}
