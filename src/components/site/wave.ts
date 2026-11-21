// "Bold wave" page background: the shared shape, used by both
//  - PageBackground (server): a static SVG of the first frame, in the HTML, so the wave is there on
//    the very first paint with no JavaScript, and
//  - CanvasBackground (client): the live animation, which starts from exactly the same frame.

/** Drawn back to front. Each layer fills the area above its line, so later layers cover more of the
 *  top-right corner: teal sits at the back as a thin band, orange and peach take most of the sweep. */
export const WAVE_LAYERS = [
  { c0: [14, 160, 158], c1: [90, 200, 196], a: 0.75, off: 0.2, amp: 0.045, f: 3.1, sp: 0.2 },
  { c0: [194, 95, 5], c1: [228, 116, 10], a: 0.9, off: 0.14, amp: 0.05, f: 2.6, sp: 0.3 },
  { c0: [228, 116, 10], c1: [255, 150, 70], a: 0.85, off: 0.06, amp: 0.06, f: 2.1, sp: 0.24 },
  { c0: [255, 170, 100], c1: [255, 205, 160], a: 0.85, off: -0.02, amp: 0.05, f: 1.6, sp: 0.18 },
  { c0: [255, 214, 180], c1: [255, 239, 228], a: 0.9, off: -0.1, amp: 0.04, f: 1.3, sp: 0.15 },
] as const;
export type WaveLayer = (typeof WAVE_LAYERS)[number];

/** The animation clock starts here, so the static frame and the first live frame are identical. */
export const WAVE_T0 = 4;
/** Fades the wave a little behind the central content column so text stays readable. */
export const WAVE_EDGE_MASK = "linear-gradient(to right, #000 0%, rgba(0,0,0,.42) 26%, rgba(0,0,0,.42) 74%, #000 100%)";
export const WAVE_OPACITY = 0.9;

export const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

/** The wavy edge of one layer at x (screen px), for a W x H screen.
 *  t = seconds, sc = page scroll in screen heights, mx/my = smoothed cursor (-0.5..0.5). */
export function waveY(L: WaveLayer, x: number, W: number, H: number, t: number, sc: number, mx: number, my: number) {
  const u = x / W;
  const base = (0.62 - u * 0.5 + L.off + Math.sin(sc * 0.8) * 0.04) * H;
  return base + Math.sin(u * L.f * Math.PI + t * L.sp + mx * 0.6) * L.amp * H + Math.sin(u * 7 + t * 0.4) * 0.008 * H + my * 18;
}
