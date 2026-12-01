"""Cursor tracker: finds the injected cursor sprite in each frame (10 fps) and lists where it rests.
python -I track.py clip.mp4 > clip.stops.json
Tip of the arrow = top-left of the sprite + (4*26/24, 2*26/24) px.
"""
import sys, json, subprocess, os
import numpy as np, cv2

HERE = os.path.dirname(os.path.abspath(__file__))
w = cv2.imread(os.path.join(HERE, 'tpl-w.png')).astype(np.float32)
k = cv2.imread(os.path.join(HERE, 'tpl-k.png')).astype(np.float32)
mask = (np.abs(w - k).sum(2) < 60).astype(np.float32)      # pixels that belong to the sprite (same on both grounds)
tpl = w * mask[..., None]
mask3 = np.repeat(mask[..., None], 3, 2)
TIPX, TIPY = 4 * 26 / 24, 2 * 26 / 24

src = sys.argv[1]; FPS = 10; W, H = 1800, 900
proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={FPS}', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
def frames():
    n = W * H * 3
    while True:
        b = proc.stdout.read(n)
        if len(b) < n: return
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
pts = []
prev = None
for i, f in enumerate(frames()):
    f = f.astype(np.float32)
    if prev is not None:   # search near the last position first
        x0, y0 = max(0, prev[0] - 260), max(0, prev[1] - 260)
        roi = f[y0:y0 + 546, x0:x0 + 546]
        r = cv2.matchTemplate(roi, tpl, cv2.TM_SQDIFF, mask=mask3)
        mn, _, loc, _ = cv2.minMaxLoc(r)
        if mn / mask.sum() < 6000: loc = (loc[0] + x0, loc[1] + y0)
        else: prev = None
    if prev is None:
        r = cv2.matchTemplate(f, tpl, cv2.TM_SQDIFF, mask=mask3)
        mn, _, loc, _ = cv2.minMaxLoc(r)
        if mn / mask.sum() > 9000: pts.append(None); continue
    prev = loc
    pts.append((loc[0] + TIPX, loc[1] + TIPY))

# rests: cursor within 4 px for at least 0.4 s
stops, i = [], 0
while i < len(pts):
    if pts[i] is None: i += 1; continue
    j = i
    while j + 1 < len(pts) and pts[j + 1] is not None and abs(pts[j + 1][0] - pts[i][0]) < 4 and abs(pts[j + 1][1] - pts[i][1]) < 4: j += 1
    if (j - i + 1) / FPS >= 0.4:
        stops.append({'t0': round(i / FPS, 1), 't1': round((j + 1) / FPS, 1), 'x': round(pts[i][0]), 'y': round(pts[i][1])})
    i = j + 1
found = sum(p is not None for p in pts)
print(json.dumps({'clip': os.path.basename(src), 'frames': len(pts), 'found': found, 'stops': stops}))
