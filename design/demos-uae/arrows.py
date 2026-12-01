"""Arrow callouts shared by the demos and the tour: a curved orange arrow that draws toward a point,
with a short bold label at its tail (no box, no circle). Coordinates are canvas pixels (1920x1080)."""
import math

ORANGE = '#E4740A'

def layout(X, Y, label, frame=(160, 200, 1760, 1000)):
    """Place the label away from the target, inside the screen frame, and return the arrow geometry."""
    fx0, fy0, fx1, fy1 = frame
    right = X < 1100                      # label to the right of the target when there is room
    below = Y < 600                       # label below the target in the top part of the screen
    w = 15.5 * len(label) + 20            # rough label width at 30px Raleway bold
    lx = X + 200 if right else X - 200    # arrow tail x
    ly = Y + 120 if below else Y - 120    # arrow tail y (label's vertical centre)
    if right and lx + 14 + w > fx1 - 20:  # no room on the right: flip
        right = False; lx = X - 200
    if not right and lx - 14 - w < fx0 + 20:
        right = True; lx = X + 200
    ly = min(max(ly, fy0 + 40), fy1 - 40)
    # arrow from tail to just short of the target, curving gently
    dx, dy = X - lx, Y - ly
    dist = math.hypot(dx, dy) or 1
    ex, ey = X - dx / dist * 16, Y - dy / dist * 16
    nx, ny = -dy / dist, dx / dist
    bend = 0.22 * dist * (1 if right == below else -1)
    cx, cy = (lx + ex) / 2 + nx * bend, (ly + ey) / 2 + ny * bend
    # tangent at the end for the arrowhead
    tx, ty = ex - cx, ey - cy
    ang = math.degrees(math.atan2(ty, tx))
    # approximate length of the quadratic curve
    L, px, py = 0.0, lx, ly
    for i in range(1, 41):
        t = i / 40
        qx = (1 - t) ** 2 * lx + 2 * (1 - t) * t * cx + t * t * ex
        qy = (1 - t) ** 2 * ly + 2 * (1 - t) * t * cy + t * t * ey
        L += math.hypot(qx - px, qy - py); px, py = qx, qy
    return {
        'd': f'M{lx:.1f},{ly:.1f} Q{cx:.1f},{cy:.1f} {ex:.1f},{ey:.1f}',
        'len': math.ceil(L) + 2, 'head': (ex, ey, ang),
        'label_x': lx + 14 if right else lx - 14, 'label_y': ly, 'right': right,
    }

CSS = f"""
    .arrow {{ position: absolute; inset: 0; pointer-events: none; z-index: 60; }}
    .arrow svg {{ position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }}
    .arrow .halo {{ fill: none; stroke: rgba(255,255,255,.9); stroke-width: 12; stroke-linecap: round; }}
    .arrow .line {{ fill: none; stroke: {ORANGE}; stroke-width: 5; stroke-linecap: round; }}
    .arrow .head {{ fill: {ORANGE}; stroke: rgba(255,255,255,.9); stroke-width: 3; paint-order: stroke; }}
    .arrow .lbl {{ position: absolute; transform: translateY(-50%); white-space: nowrap; font: 700 30px 'Raleway', sans-serif; color: #0B0B0C;
      text-shadow: 0 0 2px #fff, 2px 0 3px #fff, -2px 0 3px #fff, 0 2px 3px #fff, 0 -2px 3px #fff, 0 0 10px #fff, 0 0 14px rgba(255,255,255,.95); }}
"""

def html(aid, X, Y, label, start, dur, track=7):
    g = layout(X, Y, label)
    hx, hy, ang = g['head']
    side = f"left:{g['label_x']:.0f}px" if g['right'] else f"right:{1920 - g['label_x']:.0f}px"
    return (f'    <div id="{aid}" class="clip arrow" data-layout-allow-occlusion data-start="{start}" data-duration="{dur}" data-track-index="{track}">'
            f'<svg viewBox="0 0 1920 1080"><path class="halo" d="{g["d"]}" stroke-dasharray="{g["len"]}" stroke-dashoffset="{g["len"]}"/>'
            f'<path class="line" d="{g["d"]}" stroke-dasharray="{g["len"]}" stroke-dashoffset="{g["len"]}"/>'
            f'<g transform="translate({hx:.1f},{hy:.1f}) rotate({ang:.1f})"><polygon class="head" points="6,0 -16,-10 -11,0 -16,10"/></g></svg>'
            f'<span class="lbl" style="{side}; top:{g["label_y"]:.0f}px">{label}</span></div>')

def tweens(aid, start, dur):
    s = round(start, 4)
    return [
        f'    tl.fromTo("#{aid} .lbl", {{opacity: 0, x: 0}}, {{opacity: 1, duration: 0.3, ease: "power2.out"}}, {s});',
        f'    tl.fromTo("#{aid} path", {{strokeDashoffset: (i, el) => el.getAttribute("stroke-dasharray")}}, {{strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut"}}, {round(s + 0.1, 4)});',
        f'    tl.fromTo("#{aid} polygon", {{scale: 0, transformOrigin: "50% 50%"}}, {{scale: 1, duration: 0.25, ease: "back.out(2.5)"}}, {round(s + 0.5, 4)});',
        f'    tl.fromTo("#{aid} svg", {{opacity: 1}}, {{opacity: 0, duration: 0.2, immediateRender: false}}, {round(s + dur - 0.22, 4)});',
        f'    tl.fromTo("#{aid} .lbl", {{opacity: 1}}, {{opacity: 0, duration: 0.2, immediateRender: false}}, {round(s + dur - 0.22, 4)});',
    ]
