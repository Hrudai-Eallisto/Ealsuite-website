"""Contact sheet of cursor rests: one tile per stop with the spot marked. python -I stopsheet.py c2 [extra_t ...]"""
import sys, json, subprocess, os
import numpy as np, cv2
c = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'video-walk')
d = json.load(open(f'{D}/{c}.stops.json'))
items = [(s['t0'] + 0.3, s['x'], s['y'], f"{i}: {s['t0']}-{s['t1']}") for i, s in enumerate(d['stops'])]
items += [(float(t), None, None, f't={t}') for t in sys.argv[2:]]
tiles = []
for t, x, y, lab in items:
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', f'{D}/{c}.mp4', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'])
    f = np.frombuffer(raw, np.uint8).reshape(900, 1800, 3).copy()
    if x is not None: cv2.circle(f, (x, y), 22, (0, 0, 255), 4)
    f = cv2.resize(f, (900, 450))
    cv2.rectangle(f, (0, 0), (330, 34), (0, 0, 0), -1); cv2.putText(f, lab, (6, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 255, 255), 2)
    tiles.append(f)
while len(tiles) % 3: tiles.append(np.zeros_like(tiles[0]))
rows = [np.hstack(tiles[i:i + 3]) for i in range(0, len(tiles), 3)]
cv2.imwrite(f'{D}/stops-{c}.png', np.vstack(rows))
print(f'{D}/stops-{c}.png', len(items))
