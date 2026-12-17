#!/usr/bin/env python3
"""Webinar: mappa di cosa c'è a schermo ogni 2 s (riquadro piccolo di Daniele in basso a destra, Daniele a tutto schermo, altro)
e dei cambi di slide. Uso: .venv/bin/python scripts/w_timeline.py work/web17/tl out.json   (fotogrammi fatti prima con ffmpeg: full/ e pip/)"""
import sys, os, json, cv2, numpy as np
d, out = sys.argv[1], sys.argv[2]
model = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".claude", "skills", "effects", "models", "yunet.onnx")
def face(img, sz):
    det = DET.setdefault(sz, cv2.FaceDetectorYN.create(model, "", sz, 0.6)); img = cv2.resize(img, sz)
    _, f = det.detect(img)
    if f is None: return None
    b = max(f, key=lambda x: x[2]); return [round(float(b[0]) / sz[0], 3), round(float(b[1]) / sz[1], 3), round(float(b[2]) / sz[0], 3), round(float(b[3]) / sz[1], 3)]
DET = {}
names = sorted(os.listdir(f"{d}/full")); rows = []; prev = None
for i, n in enumerate(names):
    t = i * 2.0
    full = cv2.imread(f"{d}/full/{n}"); pip = cv2.imread(f"{d}/pip/{n}")
    pf = face(pip, (520, 520)); ff = face(full, (480, 270))
    g = cv2.cvtColor(full, cv2.COLOR_BGR2GRAY).astype(np.float32); g[205:, 410:] = 0   # fuori il riquadro di Daniele
    diff = float(np.mean(np.abs(g - prev))) if prev is not None else 0.0; prev = g
    rows.append({"t": t, "pip": pf, "full": ff, "diff": round(diff, 2)})
json.dump(rows, open(out, "w"))
# riassunto a tratti
def kind(r):
    if r["full"] and r["full"][2] > 0.09: return "TUTTO"
    if r["pip"] and r["pip"][2] > 0.15: return "slide"
    return "altro"
cur = None; a = 0
for r in rows + [{"t": rows[-1]["t"] + 2, "pip": None, "full": None, "diff": 0}]:
    k = kind(r) if r is not rows[-1] or True else None
    if k != cur:
        if cur is not None: print(f"{a:7.0f}-{r['t']:7.0f}  {cur}")
        cur, a = k, r["t"]
print("cambi di slide:", " ".join(f"{r['t']:.0f}" for r in rows if r["diff"] > 6))
