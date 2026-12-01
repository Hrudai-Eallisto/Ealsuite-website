"""Product tour v2: an introduction to EalSuite (see TOUR-PLAN.md).
Problem -> answer -> four outcome chapters on real screens (zoom + one synced arrow each) -> and more
-> built for the UAE -> call to action.   Run from demos-uae:  python -I build_tour2.py
"""
import json, os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arrows as A
from PIL import Image

RAW = '../erp-capture/shots/uae/raw'
D = 'tour2'
FPS = 30
FX, FY, FW, FH = 160, 200, 1600, 800
K = FW / 1800
SCREEN = 4.4          # seconds per screen
CARD = 1.3            # chapter card

def q(x):
    return round(round(x * FPS) / FPS, 4)

# (shot, line, target x, y, focal x, y, zoom)   screenshot px (1800x900)
CHAPTERS = [
    ('Sell and get paid', [
        ('M04', 'Quote to invoice in one click', 'Convert to invoice or sales order', 1318, 222, 1450, 380, 1.1),
        ('M06', 'Post-dated cheques, tracked', 'Cheque dates ahead', 459, 291, 880, 430, 1.18),
    ]),
    ('Stay VAT-ready', [
        ('M03', 'VAT on every invoice line', '5% VAT per line', 1545, 640, 1450, 560, 1.1),
        ('M07', 'VAT 201, built from your invoices', 'Supplies by emirate', 540, 366, 900, 450, 1.15),
    ]),
    ('Control stock and buying', [
        ('M12', 'Know what to reorder', 'Items below their alert level', 700, 640, 900, 560, 1.2),
        ('M10', 'Purchase orders in a few clicks', 'Supplier terms and VAT', 1651, 390, 1450, 420, 1.1),
        ('M14', 'Every warehouse in one view', 'Al Quoz, DIP and Sharjah', 1135, 370, 900, 480, 1.12),
    ]),
    ('See the whole business', [
        ('D1', 'Cash in and out, live', 'This quarter vs last', 425, 250, 620, 330, 1.35),
        ('D3', 'Profit, three years side by side', '2024, 2025 and 2026', 1010, 152, 900, 420, 1.12),
        ('M21', 'Every bank account reconciled', 'Reconciliation by account', 620, 790, 900, 620, 1.18),
    ]),
]
MORE = [('M15', 'Projects'), ('M17', 'CRM'), ('M20', 'Payroll'), ('N09', '60+ reports')]
CHIPS = ['AED and the dirham symbol', 'VAT 201 returns', 'Post-dated cheques', 'E-invoicing on request']

for sub in ('compositions', 'assets/img', 'assets/fonts'):
    os.makedirs(f'{D}/{sub}', exist_ok=True)
for f in ('raleway-700.woff2', 'plex-sans.woff2'):
    shutil.copy(f'assets/fonts/{f}', f'{D}/assets/fonts/{f}')
shutil.copy('assets/img/ealsuite-logo.webp', f'{D}/assets/img/ealsuite-logo.webp')
for f in ('hyperframes.json', 'package.json'):
    shutil.copy(f, f'{D}/{f}')
json.dump({'id': 'ealsuite-uae-intro', 'name': 'EalSuite UAE intro tour'}, open(f'{D}/meta.json', 'w'))
shots = {s[0] for _, ss in CHAPTERS for s in ss} | {m[0] for m in MORE}
for s in shots:
    out = f'{D}/assets/img/{s}.webp'
    if not os.path.exists(out):
        Image.open(f'{RAW}/{s}.png').convert('RGB').save(out, 'WEBP', quality=92, method=6)

el, tw = [], []
z = 10

def add(h): el.append(h)

# ---------- 1. the problem (0-6 s)
LINES = [('Quotes in one app.', 'grid'), ('Cheques in a drawer.', 'cheque'), ('VAT in a spreadsheet.', 'form')]
ICON = {
    'grid': '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="44" rx="4"/><path d="M6 24h52M6 38h52M24 10v44M42 10v44"/></svg>',
    'cheque': '<svg viewBox="0 0 64 64"><rect x="4" y="16" width="56" height="32" rx="4"/><path d="M12 28h22M12 38h14M40 40c4-6 8 4 12-4"/></svg>',
    'form': '<svg viewBox="0 0 64 64"><path d="M14 6h26l10 10v42H14z"/><path d="M40 6v10h10M22 28h20M22 36h20M22 44h12"/></svg>',
}
for i, (txt, ic) in enumerate(LINES):
    st = q(0.0 if i == 0 else 0.3 + i * 1.6)
    add(f'    <div id="p-l{i}" class="clip pline" data-start="{st}" data-duration="{q(5.6 - st)}" data-track-index="2" style="top:{300 + i * 150}px">'
        f'<span class="ic">{ICON[ic]}</span><span class="tx">{txt}</span></div>')
    if i:
        tw.append(f'    tl.fromTo("#p-l{i} .ic", {{scale: 0.5, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)"}}, {st});')
        tw.append(f'    tl.fromTo("#p-l{i} .tx", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power3.out"}}, {q(st + 0.15)});')
    tw.append(f'    tl.fromTo("#p-l{i}", {{opacity: 1}}, {{opacity: 0.35, duration: 0.3, immediateRender: false}}, {q(st + 1.6)});' if i < 2 else '')
add('    <div id="p-q" class="clip pq" data-start="4.9" data-duration="0.9" data-track-index="3">Sound familiar?</div>')
tw.append('    tl.fromTo("#p-q", {opacity: 0, x: -10}, {opacity: 1, x: 0, duration: 0.3}, 4.9);')

# ---------- 2. the answer (6-11 s)
add('    <img id="a-logo" class="clip alogo" src="assets/img/ealsuite-logo.webp" alt="EalSuite" data-start="6" data-duration="2.6" data-track-index="2" />')
add('    <div id="a-line" class="clip aline" data-start="6.5" data-duration="2.1" data-track-index="3">One cloud ERP for <b>UAE businesses</b></div>')
tw.append('    tl.fromTo("#a-logo", {scale: 0.85, opacity: 0}, {scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.6)"}, 6.0);')
tw.append('    tl.fromTo("#a-line", {clipPath: "inset(0 50% 0 50%)"}, {clipPath: "inset(0 0% 0 0%)", duration: 0.6, ease: "power3.out"}, 6.5);')
tw.append('    tl.fromTo("#a-logo, #a-line", {opacity: 1}, {opacity: 0, duration: 0.3, immediateRender: false}, 8.3);')
# dashboard rises into the frame and stays as the home stage until chapter 1
add('    <div id="a-head" class="clip head" data-start="8.6" data-duration="2.4" data-track-index="3"><span class="eb">EalSuite</span><span class="tt">Your whole business, one place</span></div>')
tw.append('    tl.fromTo("#a-head .tt", {clipPath: "inset(0 100% 0 0)"}, {clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.out"}, 8.8);')
tw.append('    tl.fromTo("#a-head .eb", {opacity: 0}, {opacity: 1, duration: 0.3}, 8.7);')

t = 11.0
screens = []   # (start, dur, shot, ...) inside the frame
screens.append((8.5, q(t - 8.5), 'D1', None))
tw.append('    tl.fromTo("#fr-0", {y: 640}, {y: 0, duration: 0.8, ease: "power3.out"}, 8.5);')

# ---------- 3. chapters
for ci, (ctitle, items) in enumerate(CHAPTERS, 1):
    cs = q(t)
    add(f'    <div id="c-{ci}" class="clip card" data-start="{cs}" data-duration="{CARD}" data-track-index="6"><span class="cn">{ci:02d}</span><span class="ct">{ctitle}</span></div>')
    tw.append(f'    tl.fromTo("#c-{ci}", {{clipPath: "inset(0 0 0 0%)"}}, {{clipPath: "inset(0 0 0 0%)", duration: 0.01}}, {cs});')
    tw.append(f'    tl.fromTo("#c-{ci} .cn", {{scale: 0.6, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)"}}, {q(cs + 0.05)});')
    tw.append(f'    tl.fromTo("#c-{ci} .ct", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.out"}}, {q(cs + 0.15)});')
    tw.append(f'    tl.fromTo("#c-{ci}", {{clipPath: "inset(0 0% 0 0)"}}, {{clipPath: "inset(0 0% 0 100%)", duration: 0.45, ease: "power3.inOut", immediateRender: false}}, {q(cs + CARD - 0.45)});')
    t += CARD - 0.45
    for si, (shot, line, call, tx, ty, fx, fy, zm) in enumerate(items):
        s0 = q(t)
        screens.append((s0, SCREEN, shot, (tx, ty, fx, fy, zm, si > 0)))
        hid = f'h-{ci}-{si}'
        add(f'    <div id="{hid}" class="clip head" data-start="{s0}" data-duration="{SCREEN}" data-track-index="3"><span class="eb">{ci:02d} · {ctitle}</span><span class="tt">{line}</span></div>')
        tw.append(f'    tl.fromTo("#{hid} .tt", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.out"}}, {q(s0 + 0.15)});')
        tw.append(f'    tl.fromTo("#{hid} .eb", {{opacity: 0}}, {{opacity: 1, duration: 0.3}}, {s0});')
        # arrow on the zoomed screen: target moves as T' = F + (T - F) * z
        Fx, Fy = FX + fx * K, FY + fy * K
        Tx, Ty = FX + tx * K, FY + ty * K
        ax, ay = Fx + (Tx - Fx) * zm, Fy + (Ty - Fy) * zm
        ax, ay = min(max(ax, FX + 30), FX + FW - 30), min(max(ay, FY + 30), FY + FH - 30)
        aid = f'ar-{ci}-{si}'
        st, du = q(s0 + 1.5), q(SCREEN - 1.8)
        add(A.html(aid, ax, ay, call, st, du))
        tw.extend(A.tweens(aid, st, du))
        t += SCREEN
    t += 0.0

# ---------- 4. and more
ms = q(t)
add(f'    <div id="m-head" class="clip head" data-start="{ms}" data-duration="5" data-track-index="3"><span class="eb">And more</span><span class="tt">Projects · CRM · Payroll · 60+ reports</span></div>')
tw.append(f'    tl.fromTo("#m-head .tt", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "power3.out"}}, {q(ms + 0.1)});')
for i, (shot, lab) in enumerate(MORE):
    screens.append((q(ms + i * 1.25), 1.25 if i < 3 else 1.25, shot, ('more', lab)))
t = ms + 5.0

# ---------- 5. built for the UAE
us = q(t)
add(f'    <div id="u-line" class="clip uline" data-start="{us}" data-duration="5.6" data-track-index="2">Built for the <b>UAE</b></div>')
tw.append(f'    tl.fromTo("#u-line", {{clipPath: "inset(0 100% 0 0)"}}, {{clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "power3.out"}}, {q(us + 0.1)});')
for i, c in enumerate(CHIPS):
    cid = f'u-c{i}'
    add(f'    <div id="{cid}" class="clip chip" data-start="{q(us + 0.7 + i * 0.35)}" data-duration="{q(5.6 - 0.7 - i * 0.35)}" data-track-index="{3 + i}" style="left:{160 + (i % 2) * 820}px; top:{500 + (i // 2) * 130}px">{c}</div>')
    tw.append(f'    tl.fromTo("#{cid}", {{opacity: 0, y: 16}}, {{opacity: 1, y: 0, duration: 0.4, ease: "power2.out"}}, {q(us + 0.7 + i * 0.35)});')
t = us + 5.6
total = q(t)

# frame visibility: the screen frame shows from 8.5 s through the end of "and more"
frame_end = q(ms + 5.0)
imgs = []
for i, (s0, du, shot, meta) in enumerate(screens):
    iid = f'fr-{i}'
    origin = ''
    if meta and meta[0] != 'more':
        tx, ty, fx, fy, zm, wipe = meta
        origin = f'transform-origin:{fx / 18:.2f}% {fy / 9:.2f}%;'
        tw.append(f'    tl.fromTo("#{iid}", {{scale: 1}}, {{scale: {zm}, duration: 1.3, ease: "power2.inOut"}}, {q(s0 + 0.2)});')
        if wipe:
            tw.append(f'    tl.fromTo("#{iid}", {{clipPath: "inset(0 0 0 100%)"}}, {{clipPath: "inset(0 0 0 0%)", duration: 0.45, ease: "power3.inOut"}}, {s0});')
    if meta and meta[0] == 'more':
        tw.append(f'    tl.fromTo("#{iid}", {{clipPath: "inset(0 0 0 100%)"}}, {{clipPath: "inset(0 0 0 0%)", duration: 0.35, ease: "power3.inOut"}}, {s0});')
    imgs.append(f'      <img id="{iid}" class="clip shot" src="assets/img/{shot}.webp" alt="" data-start="{s0}" data-duration="{q(du + (0.3 if i < len(screens) - 1 else 0))}" data-track-index="{2 + i % 2}" style="z-index:{i + 1};{origin}" />')
    if meta and meta[0] == 'more':
        lid = f'ml-{i}'
        add(f'    <div id="{lid}" class="clip mlabel" data-start="{s0}" data-duration="{du}" data-track-index="7">{meta[1]}</div>')
        tw.append(f'    tl.fromTo("#{lid}", {{opacity: 0, y: 10}}, {{opacity: 1, y: 0, duration: 0.25}}, {s0});')

html = f"""<template>
  <style>
    @font-face {{ font-family: 'Raleway'; src: url('assets/fonts/raleway-700.woff2') format('woff2'); font-weight: 700; }}
    @font-face {{ font-family: 'Plex'; src: url('assets/fonts/plex-sans.woff2') format('woff2'); font-weight: 400 700; }}
    #root {{ position: absolute; inset: 0; background: linear-gradient(135deg, #FFEFE4 0%, #FFF8F2 45%, #FFFFFF 100%); overflow: hidden; }}
    .frame {{ position: absolute; left: {FX}px; top: {FY}px; width: {FW}px; height: {FH}px; border-radius: 18px; overflow: hidden; background: #fff;
      box-shadow: 0 30px 80px rgba(49,49,49,.16), 0 2px 6px rgba(49,49,49,.08); border: 1px solid #EADFD6; }}
    .shot {{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }}
    .pline {{ position: absolute; left: 220px; display: flex; align-items: center; gap: 34px; }}
    .pline .ic svg {{ width: 84px; height: 84px; fill: none; stroke: #E4740A; stroke-width: 3.5; stroke-linejoin: round; stroke-linecap: round; }}
    .pline .tx {{ font: 700 84px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.02em; white-space: nowrap; }}
    .pq {{ position: absolute; left: 220px; top: 790px; font: 400 40px 'Plex', sans-serif; color: #6A625C; }}
    .alogo {{ position: absolute; left: 50%; top: 360px; width: 460px; margin-left: -230px; }}
    .aline {{ position: absolute; left: 0; right: 0; top: 560px; text-align: center; font: 700 72px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.015em; }}
    .aline b, .uline b {{ color: #C25F06; }}
    .head {{ position: absolute; left: {FX}px; top: 58px; height: 120px; display: flex; flex-direction: column; justify-content: center; gap: 6px; }}
    .head .eb {{ font: 700 30px 'Plex', sans-serif; color: #C25F06; letter-spacing: .08em; text-transform: uppercase; }}
    .head .tt {{ font: 700 58px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.01em; white-space: nowrap; }}
    .card {{ position: absolute; inset: 0; z-index: 80; background: linear-gradient(135deg, #FFEFE4 0%, #FFF8F2 45%, #FFFFFF 100%);
      display: flex; flex-direction: column; justify-content: center; padding-left: 220px; gap: 18px; }}
    .card .cn {{ font: 700 44px 'Raleway', sans-serif; color: #fff; background: #E4740A; width: 96px; height: 96px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center; }}
    .card .ct {{ font: 700 96px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.02em; white-space: nowrap; }}
    .mlabel {{ position: absolute; right: {1920 - FX - FW + 36}px; top: {FY + FH - 96}px; z-index: 70; font: 700 44px 'Raleway', sans-serif; color: #0B0B0C;
      text-shadow: 0 0 10px #fff, 0 0 18px #fff, 0 0 24px #fff; }}
    .uline {{ position: absolute; left: 160px; top: 300px; font: 700 110px 'Raleway', sans-serif; color: #0B0B0C; letter-spacing: -0.02em; }}
    .chip {{ position: absolute; height: 100px; width: 780px; display: flex; align-items: center; padding: 0 36px; border-radius: 50px;
      border: 3px solid #E4740A; background: rgba(255,255,255,.7); font: 700 40px 'Plex', sans-serif; color: #0B0B0C; }}{A.CSS}
  </style>
  <div id="root" data-composition-id="intro" data-width="1920" data-height="1080" data-start="0" data-duration="{total}">
    <div id="frame-wrap" class="clip" data-start="8.5" data-duration="{q(frame_end - 8.5)}" data-track-index="1" style="position:absolute; inset:0;">
      <div class="frame">
{chr(10).join(imgs)}
      </div>
    </div>
{chr(10).join(el)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(x for x in tw if x)}
    window.__timelines["intro"] = tl;
  </script>
</template>
"""
open(f'{D}/compositions/intro.html', 'w', encoding='utf-8').write(html)

END = 5.0
end = open('tour/compositions/end.html', encoding='utf-8').read()
end = end.replace('Run the whole business from one place', 'One system, from first quote to VAT return')
open(f'{D}/compositions/end.html', 'w', encoding='utf-8').write(end.replace('data-duration="4.0"', f'data-duration="{END}"'))
root = open('tour/index.html', encoding='utf-8').read()
root = root.replace('compositions/tour.html', 'compositions/intro.html').replace('id="tour" data-composition-id="tour"', 'id="intro" data-composition-id="intro"')
root = root.replace('Run the whole business from one place', 'One system, from first quote to VAT return')
import re
root = re.sub(r'(id="root" data-composition-id="main" data-start="0" data-duration=")[\d.]+', lambda m: m.group(1) + str(q(total + END)), root)
root = re.sub(r'(compositions/intro.html"\s+data-start="0" data-duration=")[\d.]+', lambda m: m.group(1) + str(total), root)
root = re.sub(r'(compositions/end.html"\s+data-start=")[\d.]+(" data-duration=")[\d.]+', lambda m: m.group(1) + str(total) + m.group(2) + str(END), root)
root = root.replace('EalSuite UAE product tour', 'EalSuite UAE intro tour')
open(f'{D}/index.html', 'w', encoding='utf-8').write(root)
print('intro', total, 'film', q(total + END), 'screens', len(screens))
