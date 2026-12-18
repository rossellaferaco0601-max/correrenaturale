#!/usr/bin/env python3
"""Slide «PRIMA | DOPO» del webinar come IMMAGINE PULITA (W64-W65, 18/12): la slide è ferma ma sopra passa il puntatore del mouse,
quindi si prendono più fotogrammi tra T0 e T1 e per ogni pixel si tiene la mediana (il puntatore sparisce); i fotogrammi che non sono la
slide (cambio di finestra) si scartano. Poi si ritagliano le due foto (stessa altezza) e si mettono una accanto all'altra con una
fessura scura di 16 px. Il reel usa l'immagine come pannello (`web.still`), con le coordinate dell'immagine.
Uso: python3 scripts/w_slide.py SORGENTE OUT.png T0 T1 PASSO "x0-x1,x0-x1" y0-y1
es.: python3 scripts/w_slide.py public/web17/web17_src.mp4 public/web17/ra/enzo.png 3751 3786 1.5 "369-952,970-1553" 197-905"""
import os, subprocess, sys, tempfile
import numpy as np
from PIL import Image

src, out, t0, t1, step, xs, ys = sys.argv[1:8]
t0, t1, step = float(t0), float(t1), float(step)
boxes = [tuple(int(v) for v in b.split("-")) for b in xs.split(",")]
y0, y1 = (int(v) for v in ys.split("-"))
tmp = tempfile.mkdtemp()
frames, t = [], t0
while t <= t1 + 1e-6:
    p = f"{tmp}/{len(frames):03d}.png"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t:.3f}", "-i", src, "-frames:v", "1", p], check=True)
    frames.append(np.asarray(Image.open(p).convert("RGB"))); os.remove(p); t += step
os.rmdir(tmp)
a = np.stack(frames); m = np.median(a, axis=0)
d = np.array([np.abs(x.astype(int) - m).mean() for x in a])
keep = a[d < 8]
print(f"fotogrammi {len(a)}, tenuti {len(keep)}")
med = np.median(keep, axis=0).astype("uint8")
GAP = 16
parts = [med[y0:y1, x0:x1] for x0, x1 in boxes]
w = sum(p.shape[1] for p in parts) + GAP * (len(parts) - 1)
canvas = np.full((y1 - y0, w, 3), 17, dtype="uint8"); x = 0
for p in parts: canvas[:, x:x + p.shape[1]] = p; x += p.shape[1] + GAP
os.makedirs(os.path.dirname(out), exist_ok=True)
Image.fromarray(canvas).save(out)
print(out, canvas.shape[1], "x", canvas.shape[0])
