"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { raleway } from "@/components/brand/raleway";
import s from "./intro.module.css";

const WORD = "EalSuite";
// Rendered in Blender: design/blender/ealsuite-logo.blend, scene Logo_Intro.
const MEDIA = "/media/intro-logo";
// The video's final frame on a transparent background. Swapped in before the glide (so no white box
// shows over the page) and used as the still if the video can't play. The header logo uses it too.
const END_STILL = "/media/intro-logo-end.webp";
const SWIRL_MS = 1130;            // video: pop + one swirl, lands flat at frame 34 of 54 (30 fps)
const HOLD_MS = SWIRL_MS + 600;   // hold just long enough for the wordmark to finish rising (whole intro ~2.5 s)
const GLIDE_MS = 750;             // straight glide into the header logo
const STEPS = 48;                 // keyframes along the glide

/** Ease-in-out (cubic): gentle start, gentle landing. */
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Phase = "wait" | "go" | "glide" | "gone";

export default function IntroPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("wait");
  const [still, setStill] = useState(false);
  const [alive, setAlive] = useState(false);   // script is running: switch off the CSS safety timer
  const [skipLabel, setSkipLabel] = useState("Skip intro");
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "on") { setPhase("gone"); return; }
    setAlive(true);
    if (root.lang === "ar") setSkipLabel("تخطي المقدمة");
    const v = video.current;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    let started = false, finished = false, cancelled = false;

    // Removing the intro and showing the header logo happen in the same frame. The gliding lockup
    // has the same structure and proportions as the header logo and lands exactly on it, so
    // nothing visibly changes at the handoff.
    const done = () => { root.dataset.intro = "done"; setPhase("gone"); };

    const finish = () => {
      if (finished || cancelled) return;
      finished = true;
      const lockup = lockupRef.current, mark = markRef.current;
      const H = document.querySelector<HTMLElement>("[data-brand-mark]")?.getBoundingClientRect();
      if (!lockup || !mark || !H || !H.width) {
        lockup?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
        later(done, 420);
        return;
      }
      // Map the intro's mark box onto the header's mark box (both 2.016 x their mark height, with
      // identical layouts around them), moving in a straight line.
      const L = lockup.getBoundingClientRect(), V = mark.getBoundingClientRect();
      const scale = H.height / V.height, dx = H.left - V.left, dy = H.top - V.top;
      lockup.style.transformOrigin = `${V.left - L.left}px ${V.top - L.top}px`;
      // The easing is baked into the keyframes: position eases along the straight line, and the size
      // changes on a log scale so the shrink looks even from start to finish.
      const frames: Keyframe[] = [];
      for (let i = 0; i <= STEPS; i++) {
        const e = ease(i / STEPS);
        frames.push({ transform: `translate(${dx * e}px, ${dy * e}px) scale(${Math.exp(Math.log(scale) * e)})` });
      }
      lockup.animate(frames, { duration: GLIDE_MS, easing: "linear", fill: "forwards" });
      setPhase("glide");
      later(done, GLIDE_MS + 20);
    };
    const go = () => {
      if (started || cancelled) return;
      started = true;
      setPhase("go");
      later(finish, HOLD_MS);
    };
    // If the video can't start quickly, show the finished mark as a still instead of making people wait.
    const fallBack = () => { if (started || cancelled) return; setStill(true); v?.pause(); go(); };

    if (v) {
      v.src = v.canPlayType('video/webm; codecs="vp9"') ? `${MEDIA}.webm` : `${MEDIA}.mp4`;
      v.addEventListener("playing", go, { once: true });
      // AbortError just means a newer load replaced this one; only a real refusal falls back.
      v.play().catch((e: DOMException) => { if (e?.name !== "AbortError") fallBack(); });
    }
    later(fallBack, 900);
    finishRef.current = finish;

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      v?.removeEventListener("playing", go);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    // A click or tap anywhere, Escape, or the Skip button ends the intro straight away.
    <div className={`${s.intro} ${phase === "wait" ? "" : s.go} ${phase === "glide" ? s.glide : ""} ${still ? s.still : ""} ${alive ? s.alive : ""}`} onClick={() => finishRef.current()}>
      <div className={s.lockup} ref={lockupRef} role="img" aria-label="EalSuite">
        <div className={s.mark} ref={markRef}>
          <video ref={video} muted playsInline preload="auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={END_STILL} alt="" />
        </div>
        <div className={s.text}>
          <div className={`${s.word} ${raleway.className}`}>
            {[...WORD].map((c, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{c}</span>)}
          </div>
          {/* Invisible spacer, same height as the header logo's, so the word sits at the same height. */}
          <div className={s.spacer} />
        </div>
      </div>
      {alive && phase !== "glide" && <button type="button" className={s.skip} onClick={(e) => { e.stopPropagation(); finishRef.current(); }}>{skipLabel}</button>}
    </div>
  );
}
