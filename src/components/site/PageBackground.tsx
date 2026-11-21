import CanvasBackground from "./CanvasBackground";
import { WAVE_EDGE_MASK, WAVE_LAYERS, WAVE_OPACITY, WAVE_T0, rgba, waveY } from "./wave";

// The site background: the "Bold wave", a fixed layer behind every section so it shows the whole
// way down the page. <html data-bg="wave"> (root layout) makes the sections above it translucent.
//
// The first frame is rendered here, on the server, as an SVG in the page HTML, so the wave appears
// with the very first paint (no waiting for JavaScript). The live canvas animation then starts from
// exactly the same frame and hides the SVG, so the hand-over is invisible.
// The shape only depends on x/W and y/H, so one SVG stretched to the screen matches the canvas.
const S = 1000;   // SVG drawing size; stretched to the viewport with preserveAspectRatio="none"
const paths = WAVE_LAYERS.map((L) => {
  let d = `M ${S + 10} -10`;
  for (let x = S + 10; x >= -10; x -= 4) d += ` L ${x} ${waveY(L, x, S, S, WAVE_T0, 0, 0, 0).toFixed(1)}`;
  return `${d} L -10 -10 Z`;
});

const layerStyle = { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: WAVE_OPACITY, WebkitMaskImage: WAVE_EDGE_MASK, maskImage: WAVE_EDGE_MASK } as const;

export default function PageBackground() {
  return (
    <div className="page-bg" aria-hidden="true">
      <svg className="page-bg-still" viewBox={`0 0 ${S} ${S}`} preserveAspectRatio="none" style={layerStyle} focusable="false">
        <defs>
          {WAVE_LAYERS.map((L, i) => (
            <linearGradient key={i} id={`wave-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={S} x2={S} y2="0">
              <stop offset="0" stopColor={rgba(L.c0, L.a)} />
              <stop offset="1" stopColor={rgba(L.c1, L.a)} />
            </linearGradient>
          ))}
        </defs>
        {paths.map((d, i) => <path key={i} d={d} fill={`url(#wave-${i})`} />)}
      </svg>
      <CanvasBackground style={layerStyle} />
    </div>
  );
}
