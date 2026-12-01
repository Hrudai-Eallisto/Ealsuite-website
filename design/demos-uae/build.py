"""Writes the three demo films (root files + scene files) from the raw recordings.
Run from this folder:  python -I build.py
Each recording step plays fast (typing, waiting) and its last 3 s (the saved result) at normal speed.
"""
import json, subprocess

FPS = 30
HOLD = 3.0          # seconds of each step's end played at 1x (the saved result)
END = 3.5           # end card length
TITLE = 2.4         # opening title length

def dur(f):
    out = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'assets/media/{f}'])
    return float(out)

def q(x):  # snap to the frame grid
    return round(round(x * FPS) / FPS, 4)

FILMS = {
    'q2c': {'root': 'quote-to-cash', 'title': 'Quote to cash in EalSuite', 'claim': 'Quote to cheque, one connected record',
            'steps': [('seg1.mp4', 'Create the quote'), ('seg2.mp4', 'Accept it, convert to a sales order'),
                      ('seg3.mp4', 'Deliver the goods'), ('seg4.mp4', 'Invoice the delivery'),
                      ('seg5.mp4', 'Take a post-dated cheque')]},
    'p2p': {'root': 'purchase-to-pay', 'title': 'Purchase to pay in EalSuite', 'claim': 'Order to payment, every step linked',
            'steps': [('seg6.mp4', 'Raise the purchase order'), ('seg7.mp4', 'Receive the goods'),
                      ('seg8.mp4', 'Book the supplier bill'), ('seg9.mp4', 'Pay by bank transfer')]},
    'l2c': {'root': 'lead-to-customer', 'title': 'Lead to customer in EalSuite', 'claim': 'From first meeting to customer',
            'steps': [('seg10.mp4', 'Capture the lead'), ('seg11.mp4', 'Book a site visit'),
                      ('seg12.mp4', 'Send the quote'), ('seg13.mp4', 'Win it, convert to a customer')]},
}

FONTS = """
    @font-face { font-family: 'Raleway'; src: url('assets/fonts/raleway-700.woff2') format('woff2'); font-weight: 700; }
    @font-face { font-family: 'Plex'; src: url('assets/fonts/plex-sans.woff2') format('woff2'); font-weight: 400 700; }"""

def scene(fid, film):
    t = 0.0; vids = []; steps = []; holds = []
    n = len(film['steps'])
    for i, (f, label) in enumerate(film['steps'], 1):
        d = dur(f); rate = 5 if d > 45 else 4
        fast = q((d - HOLD) / rate)
        vids.append(f'      <video id="{fid}-v{i}a" class="clip" src="assets/media/{f}" muted data-start="{q(t)}" data-duration="{fast}" data-media-start="0" data-playback-rate="{rate}" data-track-index="2"></video>')
        vids.append(f'      <video id="{fid}-v{i}b" class="clip" src="assets/media/{f}" muted data-start="{q(t + fast)}" data-duration="{HOLD}" data-media-start="{q(d - HOLD)}" data-playback-rate="1" data-track-index="3"></video>')
        s_start = TITLE if i == 1 else q(t)
        s_end = q(t + fast + HOLD)
        steps.append((i, label, s_start, q(s_end - s_start)))
        holds.append((q(t + fast), q(t + fast + HOLD)))
        t = s_end
    total = q(t)
    step_html = '\n'.join(
        f'      <div id="{fid}-s{i}" class="clip step" data-start="{s}" data-duration="{d}" data-track-index="5">'
        f'<span class="num">{i:02d}</span><span class="txt">{label}</span><span class="of">Step {i} of {n}</span></div>'
        for i, label, s, d in steps)
    tweens = []
    for i, label, s, d in steps:
        tweens.append(f'    tl.fromTo("#{fid}-s{i} .num", {{scale: 0.6, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)"}}, {s});')
        tweens.append(f'    tl.fromTo("#{fid}-s{i} .txt", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power3.out"}}, {q(s + 0.08)});')
        tweens.append(f'    tl.fromTo("#{fid}-s{i} .of", {{opacity: 0}}, {{opacity: 1, duration: 0.3}}, {q(s + 0.3)});')
    for a, b in holds:  # gentle push-in while the saved result plays at normal speed
        tweens.append(f'    tl.fromTo("#{fid}-frame", {{scale: 1}}, {{scale: 1.035, duration: {q(b - a)}, ease: "sine.inOut"}}, {a});')
        tweens.append(f'    tl.set("#{fid}-frame", {{scale: 1}}, {b});')
    html = f"""<template>
  <style>{FONTS}
    #root {{ position: absolute; inset: 0; background: linear-gradient(135deg, #FFEFE4 0%, #FFF8F2 45%, #FFFFFF 100%); overflow: hidden; }}
    .frame {{ position: absolute; left: 160px; top: 200px; width: 1600px; height: 800px; border-radius: 18px; overflow: hidden;
      background: #fff; box-shadow: 0 30px 80px rgba(49,49,49,.16), 0 2px 6px rgba(49,49,49,.08); border: 1px solid #EADFD6; transform-origin: 50% 50%; }}
    .frame video {{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }}
    .step {{ position: absolute; left: 160px; top: 70px; height: 96px; display: flex; align-items: center; gap: 26px; }}
    .step .num {{ width: 76px; height: 76px; border-radius: 50%; background: #E4740A; color: #fff; display: flex; align-items: center; justify-content: center;
      font: 700 32px 'Raleway', sans-serif; }}
    .step .txt {{ font: 700 56px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.01em; white-space: nowrap; }}
    .step .of {{ font: 400 30px 'Plex', sans-serif; color: #6A625C; margin-left: 10px; align-self: flex-end; padding-bottom: 14px; }}
    .title {{ position: absolute; left: 160px; top: 64px; font: 700 76px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.015em; white-space: nowrap; }}
    .title b {{ color: #E4740A; }}
  </style>
  <div id="root" data-composition-id="{fid}" data-width="1920" data-height="1080" data-start="0" data-duration="{total}">
    <div id="{fid}-frame" class="frame">
{chr(10).join(vids)}
    </div>
    <div id="{fid}-title" class="clip title" data-start="0" data-duration="{TITLE}" data-track-index="4"><span class="w">{film['title'].replace(' in EalSuite', '')}</span> <b>in EalSuite</b></div>
{step_html}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#{fid}-title b", {{color: "#0B0B0C"}}, {{color: "#E4740A", duration: 0.5, ease: "power2.out"}}, 0.5);
{chr(10).join(tweens)}
    window.__timelines["{fid}"] = tl;
  </script>
</template>
"""
    open(f"{film['root']}/compositions/{fid}.html", 'w', encoding='utf-8').write(html)
    return total

END_SCENE = f"""<template>
  <style>{FONTS}
    #root {{ position: absolute; inset: 0; background: linear-gradient(135deg, #FFEFE4 0%, #FFF8F2 45%, #FFFFFF 100%); overflow: hidden; }}
    #end-claim {{ position: absolute; left: 0; right: 0; top: 380px; text-align: center; font: 700 80px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.015em; }}
    #end-logo {{ position: absolute; left: 50%; top: 560px; width: 340px; margin-left: -170px; }}
    #end-url {{ position: absolute; left: 0; right: 0; top: 710px; text-align: center; font: 400 30px 'Plex', sans-serif; color: #313131; }}
    #end-bar {{ position: absolute; left: 50%; top: 520px; width: 120px; height: 6px; margin-left: -60px; background: #E4740A; border-radius: 3px; }}
  </style>
  <div id="root" data-composition-id="end" data-width="1920" data-height="1080" data-start="0" data-duration="{END}">
    <div id="end-claim" data-var-text="claim">Claim</div>
    <div id="end-bar"></div>
    <img id="end-logo" src="assets/img/ealsuite-logo.webp" alt="EalSuite" />
    <div id="end-url">ealsuite.com</div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#end-claim", {{clipPath: "inset(0 50% 0 50%)"}}, {{clipPath: "inset(0 0% 0 0%)", duration: 0.7, ease: "power3.out"}}, 0.1);
    tl.fromTo("#end-bar", {{scaleX: 0}}, {{scaleX: 1, duration: 0.45, ease: "power3.out"}}, 0.6);
    tl.fromTo("#end-logo", {{scale: 0.9, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)"}}, 0.85);
    tl.fromTo("#end-url", {{opacity: 0}}, {{opacity: 1, duration: 0.4}}, 1.25);
    window.__timelines["end"] = tl;
  </script>
</template>
"""

def root(fid, film, total):
    tot = q(total + END)
    return f"""<!doctype html>
<html lang="en" data-composition-variables='[{{"id":"claim","type":"string","label":"Closing line","default":"{film['claim']}"}}]'>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #FFF8F2; }}
      #root {{ position: relative; width: 100%; height: 100%; overflow: hidden; }}
    </style>
  </head>
  <body>
    <!-- {film['title']}: recorded live in the UAE demo workspace (fictional company Waha Crest). Silent: plays muted on the site. -->
    <div id="root" data-composition-id="main" data-start="0" data-duration="{tot}" data-width="1920" data-height="1080">
      <div id="{fid}" data-composition-id="{fid}" data-composition-src="compositions/{fid}.html"
        data-start="0" data-duration="{total}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>
      <div id="end" data-composition-id="end" data-composition-src="compositions/end.html"
        data-start="{total}" data-duration="{END}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"
        data-variable-values='{json.dumps({"claim": film["claim"]})}'></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""

import os, shutil
for fid, film in FILMS.items():
    d = film['root']
    for sub in ('compositions', 'assets/media', 'assets/fonts', 'assets/img'):
        os.makedirs(f'{d}/{sub}', exist_ok=True)
    for f, _ in film['steps']:
        shutil.copy(f'assets/media/{f}', f'{d}/assets/media/{f}')
    for f in ('raleway-700.woff2', 'plex-sans.woff2'):
        shutil.copy(f'assets/fonts/{f}', f'{d}/assets/fonts/{f}')
    shutil.copy('assets/img/ealsuite-logo.webp', f'{d}/assets/img/ealsuite-logo.webp')
    for f in ('hyperframes.json', 'package.json'):
        shutil.copy(f, f'{d}/{f}')
    json.dump({'id': 'ealsuite-uae-' + d, 'name': film['title']}, open(f'{d}/meta.json', 'w'))
    open(f'{d}/compositions/end.html', 'w', encoding='utf-8').write(END_SCENE)
    total = scene(fid, film)
    open(f'{d}/index.html', 'w', encoding='utf-8').write(root(fid, film, total))
    print(fid, film['root'], 'scene', total, 'film', q(total + END))
