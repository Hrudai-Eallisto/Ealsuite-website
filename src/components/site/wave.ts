// The page background's ribbon (folded paper, four logo colours): shape and colours, shared by
//  - PageBackground (server): a static SVG of the first frame in the page HTML, so the ribbon is there
//    on the very first paint, before any JavaScript, and
//  - RibbonCanvas (client): the live WebGL animation, which starts from exactly the same frame.

/** Drawn back to front. Each layer fills the area above its line, so later layers cover more of the
 *  top-right corner. The bands follow the four logo colours (teal, gold, red, orange), with peach on top. */
export const WAVE_LAYERS = [
  // Solid logo colours at full strength, moving together (same wave), so every band keeps its width and none disappears.
  { c0: [72, 160, 158], c1: [72, 160, 158], a: 1, off: 0.24, amp: 0.045, f: 2.4, sp: 0.24 },    // logo teal   #48A09E
  { c0: [174, 151, 50], c1: [174, 151, 50], a: 1, off: 0.18, amp: 0.045, f: 2.4, sp: 0.24 },   // logo gold   #AE9732
  { c0: [210, 74, 79], c1: [210, 74, 79], a: 1, off: 0.115, amp: 0.045, f: 2.4, sp: 0.24 },    // logo red    #D24A4F
  { c0: [215, 122, 41], c1: [215, 122, 41], a: 1, off: 0.05, amp: 0.045, f: 2.4, sp: 0.24 },   // logo orange #D77A29
  { c0: [255, 214, 180], c1: [255, 239, 228], a: 0.9, off: -0.1, amp: 0.04, f: 1.3, sp: 0.15 },
] as const;
export type WaveLayer = (typeof WAVE_LAYERS)[number];

/** The animation clock starts here, so the static frame and the first live frame are identical. */
export const WAVE_T0 = 4;
/** Lighter behind the central text column (60%), full strength towards both edges. */
export const WAVE_EDGE_MASK = "linear-gradient(to right, #000 0%, rgba(0,0,0,.6) 26%, rgba(0,0,0,.6) 74%, #000 100%)";

/** Paper colour behind everything, and how strongly each surface covers it. */
export const PAPER = [251, 249, 246] as const;
export const BAND_MIX = 0.92;       // the four logo bands
export const PEACH_MIX = 0.75;      // the peach above and below the ribbon
export const PEACH_LIGHTEN = 0.35;  // peach is the top layer's colour, lightened this much towards white

export const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

/** The wavy edge of one layer at x (screen px), for a W x H screen.
 *  t = seconds, sc = page scroll in screen heights, mx/my = smoothed cursor (-0.5..0.5). */
export function waveY(L: WaveLayer, x: number, W: number, H: number, t: number, sc: number, mx: number, my: number) {
  const u = x / W;
  const base = (0.62 - u * 0.5 + L.off + Math.sin(sc * 0.8) * 0.04) * H;
  return base + Math.sin(u * L.f * Math.PI + t * L.sp + mx * 0.6) * L.amp * H + Math.sin(u * 7 + t * 0.4) * 0.008 * H + my * 18;
}
