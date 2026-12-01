import RibbonCanvas from "./RibbonCanvas";
import { BAND_MIX, PAPER, PEACH_LIGHTEN, PEACH_MIX, WAVE_EDGE_MASK, WAVE_LAYERS, WAVE_T0, waveY } from "./wave";

// The site background: the four-colour ribbon as folded paper, a fixed layer behind every section so
// it shows the whole way down the page. <html data-bg> (root layout) makes the sections above it translucent.
//
// Fast first paint: the first frame is drawn here, on the server, as a small SVG inside the page HTML,
// so the ribbon appears with the very first paint, before any JavaScript loads. RibbonCanvas (WebGL)
// then starts from exactly the same frame and hides the SVG, so the hand-over is invisible.
// The shape only depends on x/W and y/H, so one SVG stretched to the screen matches the canvas.
const S = 1000;   // SVG drawing size; stretched to the viewport with preserveAspectRatio="none"
const mix = (a: readonly number[], b: readonly number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const hex = (c: number[]) => `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
const mid = (L: (typeof WAVE_LAYERS)[number]) => L.c0.map((v, i) => (v + L.c1[i]) / 2);

// Each surface is pre-mixed with the paper colour, exactly as the shader does, so colours match.
const peachBase = mix(mid(WAVE_LAYERS[4]), [255, 255, 255], PEACH_LIGHTEN);
const peachFill = hex(mix(PAPER, peachBase, PEACH_MIX));
const bandFills = WAVE_LAYERS.map((L, i) => hex(mix(PAPER, i === 4 ? peachBase : mid(L), i === 4 ? PEACH_MIX : BAND_MIX)));

// A point every 10 units is smooth at any screen size and keeps the page HTML small.
const paths = WAVE_LAYERS.map((L) => {
  let d = `M${S + 10} -10`;
  for (let x = S + 10; x >= -10; x -= 10) d += `L${x} ${Math.round(waveY(L, x, S, S, WAVE_T0, 0, 0, 0))}`;
  return `${d}L-10 -10Z`;
});

const fill = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;

export default function PageBackground() {
  return (
    <div className="page-bg" aria-hidden="true" style={{ background: hex([...PAPER]) }}>
      <svg className="page-bg-still" viewBox={`0 0 ${S} ${S}`} preserveAspectRatio="none" focusable="false"
        style={{ ...fill, WebkitMaskImage: WAVE_EDGE_MASK, maskImage: WAVE_EDGE_MASK }}>
        <defs>
          {/* each band's soft shadow on the one below, as in the live version */}
          <filter id="rb-shadow" x="-5%" y="-5%" width="110%" height="120%">
            <feDropShadow dx="0" dy="5" stdDeviation="7" floodColor="#000" floodOpacity=".22" />
          </filter>
        </defs>
        <rect width={S} height={S} fill={peachFill} />
        {paths.map((d, i) => <path key={i} d={d} fill={bandFills[i]} filter="url(#rb-shadow)" />)}
      </svg>
      <RibbonCanvas />
    </div>
  );
}
