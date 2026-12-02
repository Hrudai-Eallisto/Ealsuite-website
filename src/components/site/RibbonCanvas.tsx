"use client";
// The live site background: the four-colour ribbon (the layers in wave.ts) as folded paper. Each band
// casts a soft shadow on the band below, with a fine paper grain; the area above and below the ribbon
// is soft peach. One WebGL pass. It moves slowly with time, page scroll and the cursor, pauses in
// background tabs, and keeps a still frame for reduced motion.
// PageBackground renders the same first frame as an SVG in the page HTML; once this canvas has drawn,
// it marks the wrapper [data-live] and the SVG is hidden, so the hand-over is invisible.
import { useEffect, useRef } from "react";
import { PAPER, PEACH_MIX, BAND_MIX, PEACH_LIGHTEN, WAVE_LAYERS, WAVE_T0 } from "./wave";

const VERT = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uScroll; uniform vec2 uMouse; uniform float uDpr;
uniform float uOff[5]; uniform float uAmp[5]; uniform float uF[5]; uniform float uSp[5]; uniform vec3 uCol[5];
uniform vec3 uPaper; uniform float uBand; uniform float uPeachMix; uniform float uPeachLighten;
const float PI = 3.14159265;

// Same curve as waveY() in wave.ts, in device pixels (y down).
float waveY(float off, float amp, float f, float sp, float u) {
  float H = uRes.y;
  float base = (0.62 - u * 0.5 + off + sin(uScroll * 0.8) * 0.04) * H;
  return base + sin(u * f * PI + uTime * sp + uMouse.x * 0.6) * amp * H + sin(u * 7.0 + uTime * 0.4) * 0.008 * H + uMouse.y * 18.0 * uDpr;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  float x = gl_FragCoord.x, y = uRes.y - gl_FragCoord.y;
  float u = x / uRes.x;
  // Lighter behind the central text column, full strength towards the edges.
  float fade = mix(1.0, 0.6, smoothstep(0.0, 0.26, u) * smoothstep(1.0, 0.74, u));

  // The band on top here is the last layer whose area (above its line) holds this pixel.
  float lines[5];
  lines[0] = waveY(uOff[0], uAmp[0], uF[0], uSp[0], u);
  lines[1] = waveY(uOff[1], uAmp[1], uF[1], uSp[1], u);
  lines[2] = waveY(uOff[2], uAmp[2], uF[2], uSp[2], u);
  lines[3] = waveY(uOff[3], uAmp[3], uF[3], uSp[3], u);
  lines[4] = waveY(uOff[4], uAmp[4], uF[4], uSp[4], u);
  int band = -1; float lineY = 0.0; float upperY = -1e5; vec3 c = uCol[0];
  for (int i = 0; i < 5; i++) if (y < lines[i]) { band = i; lineY = lines[i]; c = uCol[i]; }
  for (int i = 0; i < 4; i++) if (i == band) upperY = lines[i + 1];

  vec3 peachBase = mix(uCol[4], vec3(1.0), uPeachLighten);
  vec3 col;
  if (band < 0) {
    // Below the ribbon: soft peach, with the bottom band's shadow falling onto it.
    float sh = exp(-max(y - lines[0], 0.0) / (14.0 * uDpr)) * 0.22;
    col = mix(uPaper, peachBase * (1.0 - sh), uPeachMix * fade);
  } else {
    bool peach = band == 4;
    float sh = peach ? 0.0 : exp(-max(y - upperY, 0.0) / (14.0 * uDpr)) * 0.22;   // shadow of the band above
    float hl = smoothstep(3.0 * uDpr, 0.0, lineY - y) * 0.12;                        // light fold at the lower edge
    vec3 base = peach ? peachBase : c;
    col = mix(uPaper, base * (1.0 - sh) + hl, (peach ? uPeachMix : uBand) * fade);
  }
  col += (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.035;   // paper grain
  gl_FragColor = vec4(col, 1.0);
}`;

export default function RibbonCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    // Phones, tablets and low-end machines keep the server-rendered still frame: the shader loop costs 0.6-1.6 s of
    // main-thread time on a mid-range phone (Lighthouse, Dec 2026), which delays the first tap.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (matchMedia("(pointer: coarse)").matches || (nav.hardwareConcurrency || 8) <= 4 || nav.connection?.saveData) return;
    let stop = () => {};
    // Start once the page has settled, so the ribbon never competes with hydration and first input.
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    const idle = ric(() => { stop = start(); }, { timeout: 2500 });
    return () => { cic(idle); stop(); };
  }, []);

  const start = (): (() => void) => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!cv || !gl) return () => {};   // no WebGL: the server-rendered still frame stays
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("RibbonCanvas:", gl.getProgramInfoLog(prog), gl.getShaderInfoLog(gl.getAttachedShaders(prog)![1])); return () => {}; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    gl.uniform1fv(u("uOff"), WAVE_LAYERS.map((l) => l.off));
    gl.uniform1fv(u("uAmp"), WAVE_LAYERS.map((l) => l.amp));
    gl.uniform1fv(u("uF"), WAVE_LAYERS.map((l) => l.f));
    gl.uniform1fv(u("uSp"), WAVE_LAYERS.map((l) => l.sp));
    gl.uniform3fv(u("uCol"), WAVE_LAYERS.flatMap((l) => l.c0.map((v, i) => (v + l.c1[i]) / 2 / 255)));
    gl.uniform3fv(u("uPaper"), PAPER.map((v) => v / 255));
    gl.uniform1f(u("uBand"), BAND_MIX);
    gl.uniform1f(u("uPeachMix"), PEACH_MIX);
    gl.uniform1f(u("uPeachLighten"), PEACH_LIGHTEN);
    const uRes = u("uRes"), uTime = u("uTime"), uScroll = u("uScroll"), uMouse = u("uMouse"), uDpr = u("uDpr");

    // Soft colour needs little resolution: capped at 1.5x keeps it light on high-DPI phones and laptops.
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const m = { x: 0, y: 0, tx: 0, ty: 0 };
    let sc = window.scrollY / innerHeight;
    const size = () => {
      cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uDpr, dpr);
    };
    size();
    const onMove = (e: PointerEvent) => { m.tx = e.clientX / innerWidth - 0.5; m.ty = e.clientY / innerHeight - 0.5; };
    addEventListener("resize", size);
    addEventListener("pointermove", onMove, { passive: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0, first = true, last = 0;
    // About 30 frames a second: the ribbon moves slowly, so this halves the GPU and main-thread work without visible change.
    const draw = (now = performance.now()) => {
      if (!first && now - last < 32) { raf = requestAnimationFrame(draw); return; }
      last = now;
      m.x += (m.tx - m.x) * 0.08; m.y += (m.ty - m.y) * 0.08;
      sc += (window.scrollY / innerHeight - sc) * 0.16;
      gl.uniform1f(uTime, reduce ? WAVE_T0 : WAVE_T0 + (performance.now() - t0) / 1000);
      gl.uniform1f(uScroll, sc);
      gl.uniform2f(uMouse, m.x, m.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (first) { first = false; cv.parentElement?.setAttribute("data-live", ""); }   // hide the still frame
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(draw); };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  };
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}
