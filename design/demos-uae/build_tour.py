"""Writes the UAE product tour video project (demos-uae/tour) from the real screenshots.
Run from demos-uae:  python -I build_tour.py
Each module: title, the real screen, a slow zoom toward one detail, one callout, a wipe to the next.
Callout points are in the screenshot's own 1800x900 pixels (same as src/data/productShots.ts).
"""
import json, os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arrows as A

RAW = '../erp-capture/shots/uae/raw'
D = 'tour'
FPS = 30
INTRO, PER, END = 3.0, 5.6, 4.0
FX, FY, FW, FH = 160, 200, 1600, 800          # screen frame on the 1920x1080 canvas
K = FW / 1800                                  # screenshot px -> canvas px

MODULES = [  # (shot, eyebrow, title, callout, point x, point y)
    ('D1', 'Dashboard', 'Your business at a glance', 'Cash in and out vs the last period', 425, 250),
    ('M04', 'Sales', 'Quotes convert in one step', 'To sales order, delivery note or invoice', 1318, 222),
    ('M03', 'Sales', 'VAT-ready tax invoices', '5% VAT on every line', 1545, 640),
    ('M06', 'Accounting', 'Post-dated cheques, tracked', 'Clear or bounce in one click', 1682, 291),
    ('M07', 'Tax', 'VAT 201 return, built for you', 'Supplies by emirate', 540, 366),
    ('M08', 'Accounting', 'Receivables by age', 'Overdue beyond 90 days', 1682, 321),
    ('M10', 'Purchase', 'Purchase orders to suppliers', 'Supplier payment terms', 1651, 390),
    ('M12', 'Inventory', 'Stock across every warehouse', 'Items below their alert level', 700, 640),
    ('M15', 'Projects', 'Budget against actual spend', 'Spent against budget', 1557, 380),
    ('M17', 'Leads', 'Your sales pipeline', 'Pipeline by stage', 620, 560),
    ('M20', 'HR & payroll', 'Monthly payroll by category', 'Earnings, deductions and net salary', 1421, 323),
    ('M21', 'Banking', 'Bank reconciliation status', 'Reconciliation by bank account', 620, 790),
    ('N09', 'Reports', 'Every report in one place', 'Accounts, tax, stock and projects', 330, 370),
]

def q(x):
    return round(round(x * FPS) / FPS, 4)

FONTS = """
    @font-face { font-family: 'Raleway'; src: url('assets/fonts/raleway-700.woff2') format('woff2'); font-weight: 700; }
    @font-face { font-family: 'Plex'; src: url('assets/fonts/plex-sans.woff2') format('woff2'); font-weight: 400 700; }"""
GROUND = "linear-gradient(135deg, #FFEFE4 0%, #FFF8F2 45%, #FFFFFF 100%)"

for sub in ('compositions', 'assets/img', 'assets/fonts'):
    os.makedirs(f'{D}/{sub}', exist_ok=True)
for f in ('raleway-700.woff2', 'plex-sans.woff2'):
    shutil.copy(f'assets/fonts/{f}', f'{D}/assets/fonts/{f}')
shutil.copy('assets/img/ealsuite-logo.webp', f'{D}/assets/img/ealsuite-logo.webp')
for f in ('hyperframes.json', 'package.json'):
    shutil.copy(f, f'{D}/{f}')
json.dump({'id': 'ealsuite-uae-tour', 'name': 'EalSuite UAE product tour'}, open(f'{D}/meta.json', 'w'))

# screenshots: the 3600x1800 captures, re-encoded as high-quality WebP to keep the project light
from PIL import Image
for m in MODULES:
    out = f'{D}/assets/img/{m[0]}.webp'
    if not os.path.exists(out):
        Image.open(f'{RAW}/{m[0]}.png').convert('RGB').save(out, 'WEBP', quality=92, method=6)

n = len(MODULES)
total = q(INTRO + n * PER)
imgs, heads, calls, tw = [], [], [], []
for i, (shot, eb, title, call, px, py) in enumerate(MODULES):
    s = q(INTRO + i * PER) if i else 0.0          # first screen is already on at frame 0
    d = q(INTRO + (i + 1) * PER - s)
    cx, cy = FX + px * K, FY + py * K
    imgs.append(f'      <img id="t-i{i}" class="clip shot" src="assets/img/{shot}.webp" alt="" data-start="{s}" data-duration="{q(d + (0.5 if i < n - 1 else 0))}" data-track-index="{2 + i % 2}" style="z-index:{i + 1}; transform-origin: {px / 18:.2f}% {py / 9:.2f}%" />')
    hs = q(INTRO + i * PER)
    heads.append(f'    <div id="t-h{i}" class="clip head" data-start="{hs}" data-duration="{q(PER)}" data-track-index="5"><span class="eb">{eb}</span><span class="tt">{title}</span></div>')
    st, du = q(hs + 1.1), q(PER - 1.4)
    calls.append(A.html(f't-c{i}', cx, cy, call, st, du))
    tw.extend(A.tweens(f't-c{i}', st, du))
    # image wipe in (not for the first), slow zoom toward the callout point
    if i:
        tw.append(f'    tl.fromTo("#t-i{i}", {{clipPath: "inset(0 0 0 100%)"}}, {{clipPath: "inset(0 0 0 0%)", duration: 0.5, ease: "power3.inOut"}}, {s});')
    tw.append(f'    tl.fromTo("#t-i{i}", {{scale: 1}}, {{scale: 1.08, duration: {q(PER - 0.3)}, ease: "sine.inOut"}}, {q(hs + 0.3)});')
    tw.append(f'    tl.fromTo("#t-h{i} .eb", {{opacity: 0, x: -14}}, {{opacity: 1, x: 0, duration: 0.35, ease: "power2.out"}}, {hs});')
    tw.append(f'    tl.fromTo("#t-h{i} .tt", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.out"}}, {q(hs + 0.1)});')

tour = f"""<template>
  <style>{FONTS}
    #root {{ position: absolute; inset: 0; background: {GROUND}; overflow: hidden; }}
    .frame {{ position: absolute; left: {FX}px; top: {FY}px; width: {FW}px; height: {FH}px; border-radius: 18px; overflow: hidden;
      background: #fff; box-shadow: 0 30px 80px rgba(49,49,49,.16), 0 2px 6px rgba(49,49,49,.08); border: 1px solid #EADFD6; }}
    .shot {{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }}
    .head {{ position: absolute; left: {FX}px; top: 58px; height: 120px; display: flex; flex-direction: column; justify-content: center; gap: 6px; }}
    .head .eb {{ font: 700 30px 'Plex', sans-serif; color: #C25F06; letter-spacing: .08em; text-transform: uppercase; }}
    .head .tt {{ font: 700 58px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.01em; white-space: nowrap; }}
    .intro {{ position: absolute; left: {FX}px; top: 58px; height: 120px; display: flex; flex-direction: column; justify-content: center; gap: 6px; }}
    .intro .eb {{ font: 700 30px 'Plex', sans-serif; color: #C25F06; letter-spacing: .08em; text-transform: uppercase; }}
    .intro .tt {{ font: 700 64px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.015em; }}
{A.CSS}
  </style>
  <div id="root" data-composition-id="tour" data-width="1920" data-height="1080" data-start="0" data-duration="{total}">
    <div class="frame">
{chr(10).join(imgs)}
    </div>
    <div id="t-intro" class="clip intro" data-start="0" data-duration="{INTRO}" data-track-index="5"><span class="eb">Cloud ERP for UAE businesses</span><span class="tt">A tour of EalSuite</span></div>
{chr(10).join(heads)}
{chr(10).join(calls)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(tw)}
    window.__timelines["tour"] = tl;
  </script>
</template>
"""
open(f'{D}/compositions/tour.html', 'w', encoding='utf-8').write(tour)

end = f"""<template>
  <style>{FONTS}
    #root {{ position: absolute; inset: 0; background: {GROUND}; overflow: hidden; }}
    #end-claim {{ position: absolute; left: 0; right: 0; top: 340px; text-align: center; font: 700 80px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.015em; }}
    #end-bar {{ position: absolute; left: 50%; top: 480px; width: 120px; height: 6px; margin-left: -60px; background: #E4740A; border-radius: 3px; }}
    #end-logo {{ position: absolute; left: 50%; top: 530px; width: 340px; margin-left: -170px; }}
    #end-cta {{ position: absolute; left: 50%; top: 690px; width: 420px; margin-left: -210px; height: 76px; border-radius: 38px; background: #E4740A; color: #fff;
      display: flex; align-items: center; justify-content: center; font: 700 30px 'Plex', sans-serif; }}
    #end-url {{ position: absolute; left: 0; right: 0; top: 790px; text-align: center; font: 400 30px 'Plex', sans-serif; color: #313131; }}
  </style>
  <div id="root" data-composition-id="end" data-width="1920" data-height="1080" data-start="0" data-duration="{END}">
    <div id="end-claim" data-var-text="claim">Run the whole business from one place</div>
    <div id="end-bar"></div>
    <img id="end-logo" src="assets/img/ealsuite-logo.webp" alt="EalSuite" />
    <div id="end-cta" data-var-text="cta">Book a free demo</div>
    <div id="end-url">ealsuite.com</div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#end-claim", {{clipPath: "inset(0 50% 0 50%)"}}, {{clipPath: "inset(0 0% 0 0%)", duration: 0.7, ease: "power3.out"}}, 0.1);
    tl.fromTo("#end-bar", {{scaleX: 0}}, {{scaleX: 1, duration: 0.45, ease: "power3.out"}}, 0.6);
    tl.fromTo("#end-logo", {{scale: 0.9, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)"}}, 0.85);
    tl.fromTo("#end-cta", {{scale: 0.85, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)"}}, 1.2);
    tl.fromTo("#end-url", {{opacity: 0}}, {{opacity: 1, duration: 0.4}}, 1.5);
    window.__timelines["end"] = tl;
  </script>
</template>
"""
open(f'{D}/compositions/end.html', 'w', encoding='utf-8').write(end)

tot = q(total + END)
root = f"""<!doctype html>
<html lang="en" data-composition-variables='[{{"id":"claim","type":"string","label":"Closing line","default":"Run the whole business from one place"}},{{"id":"cta","type":"string","label":"Button","default":"Book a free demo"}}]'>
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
    <!-- EalSuite UAE product tour: real screens from the UAE demo workspace (fictional company Waha Crest). Silent. -->
    <div id="root" data-composition-id="main" data-start="0" data-duration="{tot}" data-width="1920" data-height="1080">
      <div id="tour" data-composition-id="tour" data-composition-src="compositions/tour.html"
        data-start="0" data-duration="{total}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>
      <div id="end" data-composition-id="end" data-composition-src="compositions/end.html"
        data-start="{total}" data-duration="{END}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"
        data-variable-values='{{"claim":"Run the whole business from one place","cta":"Book a free demo"}}'></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
open(f'{D}/index.html', 'w', encoding='utf-8').write(root)
print('tour', total, 'film', tot)
