"""Workflow demos, v2: arrows synced to the recording, slower where an arrow explains something,
wipes between steps. Run from demos-uae:  python -I build2.py
Writes <dir>/compositions/<id>.html for each film in annotations.FILMS (index.html and end.html from build.py stay).
"""
import subprocess, json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arrows as A
from annotations import FILMS

FPS = 30
HOLD = 4.5       # saved result, normal speed
TITLE = 3.0      # opening title
WIPE = 0.6       # overlap between steps
MIN_READ = 2.4   # an arrow stays at least this long on screen
FX, FY, K = 160, 200, 1600 / 1800

def q(x):
    return round(round(x * FPS) / FPS, 4)

def dur(path):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]))

FONTS = """
    @font-face { font-family: 'Raleway'; src: url('assets/fonts/raleway-700.woff2') format('woff2'); font-weight: 700; }
    @font-face { font-family: 'Plex'; src: url('assets/fonts/plex-sans.woff2') format('woff2'); font-weight: 400 700; }"""

def build(fid, film):
    d = film['dir']
    vids, steps, arrs, tw = [], [], [], []
    t = 0.0; z = 1; n = len(film['steps'])
    for si, (f, title, notes, final) in enumerate(film['steps'], 1):
        D = dur(f'{d}/assets/media/{f}')
        fast = 2.5   # between arrows: brisk but easy to follow
        # pieces: (src0, src1, rate, note or None)
        pieces, cur = [], 0.0
        hold0 = D - HOLD
        for note in notes:
            a, b, x, y, label = note[:5]
            if len(note) > 5 and note[5] == 'view':  # pointing at something on screen: exactly this window
                pass
            elif len(note) > 5:  # typing: from the cursor's arrival through most of the typing
                a, b = a - 0.8, min(b, a + 3.2)
            else:              # a click: the cursor moving in, the click, a beat after
                a, b = a - 1.4, min(b, a + 1.0)
            a, b = max(a, cur), min(b, hold0)
            if b - a < 0.2: continue
            if a - cur > 0.05: pieces.append((cur, a, fast, None))
            rate = 1.0 if (b - a) <= MIN_READ * 1.6 else min(1.4, (b - a) / MIN_READ)
            pieces.append((a, b, rate, (x, y, label)))
            cur = b
        if hold0 - cur > 0.05: pieces.append((cur, hold0, fast, None))
        pieces.append((hold0, D, 1.0, ('final',) + final))
        seg_start = t
        for pi, (a, b, rate, note) in enumerate(pieces):
            od = q((b - a) / rate)
            vid = f'{fid}-v{si}-{pi}'
            vids.append(f'      <video id="{vid}" class="clip" src="assets/media/{f}" muted data-start="{q(t)}" data-duration="{od}" '
                        f'data-media-start="{q(a)}" data-playback-rate="{round(rate, 3)}" data-track-index="{2 + (si % 2)}" style="z-index:{z}"></video>')
            if pi == 0 and si > 1:   # wipe the new step in over the end of the last one
                tw.append(f'    tl.fromTo("#{vid}", {{clipPath: "inset(0 0 0 100%)"}}, {{clipPath: "inset(0 0 0 0%)", duration: {WIPE}, ease: "power3.inOut"}}, {q(t)});')
            if note:
                if note[0] == 'final':
                    _, x, y, label = note
                    st, du = q(t + max(0.25, od - 2.6)), q(min(od - 0.35, 2.5))
                else:
                    x, y, label = note
                    st, du = q(t + 0.05), q(max(od - 0.1, 0.8))
                aid = f'{fid}-a{si}-{pi}'
                arrs.append(A.html(aid, FX + x * K, FY + y * K, label, st, du))
                tw.extend(A.tweens(aid, st, du))
            t += od
        seg_end = t
        s0 = TITLE if si == 1 else q(seg_start)
        steps.append((si, title, s0, q(seg_end - s0)))
        z += 1
        if si < n: t = seg_end - WIPE   # next step starts under the end of this one
    total = q(t)
    steps = [(i, lab, s0, q((steps[k + 1][2] if k + 1 < len(steps) else s0 + du) - s0)) for k, (i, lab, s0, du) in enumerate(steps)]
    step_html = '\n'.join(
        f'    <div id="{fid}-s{i}" class="clip step" data-start="{s}" data-duration="{du}" data-track-index="5">'
        f'<span class="num">{i:02d}</span><span class="txt">{lab}</span><span class="of">Step {i} of {n}</span></div>'
        for i, lab, s, du in steps)
    for i, lab, s, du in steps:
        tw.append(f'    tl.fromTo("#{fid}-s{i} .num", {{scale: 0.6, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)"}}, {s});')
        tw.append(f'    tl.fromTo("#{fid}-s{i} .txt", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power3.out"}}, {q(s + 0.08)});')
        tw.append(f'    tl.fromTo("#{fid}-s{i} .of", {{opacity: 0}}, {{opacity: 1, duration: 0.3}}, {q(s + 0.3)});')
    html = f"""<template>
  <style>{FONTS}
    #root {{ position: absolute; inset: 0; background: linear-gradient(135deg, #FFEFE4 0%, #FFF8F2 45%, #FFFFFF 100%); overflow: hidden; }}
    .frame {{ position: absolute; left: 160px; top: 200px; width: 1600px; height: 800px; border-radius: 18px; overflow: hidden;
      background: #fff; box-shadow: 0 30px 80px rgba(49,49,49,.16), 0 2px 6px rgba(49,49,49,.08); border: 1px solid #EADFD6; }}
    .frame video {{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }}
    .step {{ position: absolute; left: 160px; top: 70px; height: 96px; display: flex; align-items: center; gap: 26px; }}
    .step .num {{ width: 76px; height: 76px; border-radius: 50%; background: #E4740A; color: #fff; display: flex; align-items: center; justify-content: center;
      font: 700 32px 'Raleway', sans-serif; }}
    .step .txt {{ font: 700 56px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.01em; white-space: nowrap; }}
    .step .of {{ font: 400 30px 'Plex', sans-serif; color: #6A625C; margin-left: 10px; align-self: flex-end; padding-bottom: 14px; }}
    .title {{ position: absolute; left: 160px; top: 64px; font: 700 76px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.015em; white-space: nowrap; }}
    .title b {{ color: #E4740A; }}{A.CSS}
  </style>
  <div id="root" data-composition-id="{fid}" data-width="1920" data-height="1080" data-start="0" data-duration="{total}">
    <div id="{fid}-frame" class="frame">
{chr(10).join(vids)}
    </div>
    <div id="{fid}-title" class="clip title" data-start="0" data-duration="{TITLE}" data-track-index="4">{film['title']} <b>in EalSuite</b></div>
{step_html}
{chr(10).join(arrs)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#{fid}-title b", {{color: "#0B0B0C"}}, {{color: "#E4740A", duration: 0.5, ease: "power2.out"}}, 0.5);
{chr(10).join(tw)}
    window.__timelines["{fid}"] = tl;
  </script>
</template>
"""
    open(f'{d}/compositions/{fid}.html', 'w', encoding='utf-8').write(html)
    # retime the root and the end card
    END = 3.5
    root = open(f'{d}/index.html', encoding='utf-8').read()
    root = re.sub(r'(id="root" data-composition-id="main" data-start="0" data-duration=")[\d.]+', lambda m: m.group(1) + str(q(total + END)), root)
    root = re.sub(r'(data-composition-src="compositions/' + fid + r'.html"\s+data-start="0" data-duration=")[\d.]+', lambda m: m.group(1) + str(total), root)
    root = re.sub(r'(data-composition-src="compositions/end.html"\s+data-start=")[\d.]+', lambda m: m.group(1) + str(total), root)
    open(f'{d}/index.html', 'w', encoding='utf-8').write(root)
    print(fid, 'scene', total, 'film', q(total + END), 'arrows', len(arrs))

if __name__ == '__main__':
    for fid, film in FILMS.items():
        build(fid, film)
