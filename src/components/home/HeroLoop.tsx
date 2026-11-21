"use client";
import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

// The 3D logo mark floating in a seamless loop. Rendered in Blender with a transparent background
// (design/blender/ealsuite-logo.blend, scene Logo_HeroLoop), so it sits straight on the page.
// The transparent video is VP9 WebM (Chrome, Edge, Firefox). Safari can't show VP9 transparency,
// so it gets the transparent still instead, as do phones and visitors who turn off motion.
const BASE = "/media/hero-logo";

function canPlayAlphaWebm() {
  const ua = navigator.userAgent;
  const apple = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox/.test(ua);
  return !apple && !safari && document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== "";
}

export default function HeroLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const alphaOk = canPlayAlphaWebm();
    const update = () => setPlay(alphaOk && wide.matches && !still.matches);
    update();
    wide.addEventListener("change", update);
    still.addEventListener("change", update);
    return () => { wide.removeEventListener("change", update); still.removeEventListener("change", update); };
  }, []);

  // Pause while the hero is off screen.
  useEffect(() => {
    const v = ref.current;
    if (!play || !v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, [play]);

  return (
    <div className={s.heroLoop} aria-hidden="true">
      {play ? (
        <video ref={ref} src={`${BASE}.webm`} muted loop playsInline autoPlay preload="auto" poster={`${BASE}.webp`} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`${BASE}.webp`} alt="" width={1200} height={900} loading="lazy" />
      )}
    </div>
  );
}
