#!/usr/bin/env python3
"""Rimbalzo leggero dell'omino del logo dentro la palla di neve: prende il ciclo reso da scripts/b3d/globo_omino.py (omino fermo,
punta del cappello che oscilla) e scrive i fotogrammi della «tela» con l'omino che sale e scende e l'ombra sulla neve.
Solo spostamento in verticale: il logo non si ruota e non si deforma (manuale del marchio).
Uso: python3 scripts/globo_omino_frames.py out/globo/omino_ciclo out/globo/omino_frames [--n 300] [--hb 0.004] [--still]
Poi: python3 scripts/globo_comp.py work/globo/o1080 out/globo/fiocchi1080 out/globo/palla_omino.mp4 --daniele out/globo/omino_frames"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

a = sys.argv[1:]
def opt(k, d=None, f=str):
    return f(a[a.index(k) + 1]) if k in a else d
SRC, OUT = a[0], a[1]; N = opt("--n", 300, int); HB = opt("--hb", 0.004, float)
CW, CH = 0.050, 0.070; GROUND = 0.004 + 0.0012          # tela (metri) e linea della neve sopra il bordo basso: come in globo_omino.py
FOOT_X = CW / 2 + (292.5 - 274) * (0.046 / 750) - 0.0025  # punta del piede (da globo_omino_prep.py)
cyc = [Image.open(os.path.join(SRC, f)).convert("RGBA") for f in sorted(os.listdir(SRC)) if f.endswith(".png")]
P = len(cyc); Wc, Hc = cyc[0].size; s = Hc / CH; REST = 0.14                      # frazione del ciclo con il piede a terra
os.makedirs(OUT, exist_ok=True)

def height(f):
    t = (f % P) / P
    if t < REST: return 0.0
    u = (t - REST) / (1 - REST); return 4 * u * (1 - u)

def frame(f):
    h = height(f); dy = h * HB * s
    sh = Image.new("L", (Wc, Hc), 0); rx, ry = 0.0075 * s * (1 - 0.28 * h), 0.0011 * s * (1 - 0.28 * h); cx, cy = FOOT_X * s, Hc - GROUND * s
    ImageDraw.Draw(sh).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=int(255 * 0.46 * (1 - 0.5 * h)))
    sh = sh.filter(ImageFilter.GaussianBlur(9 + 6 * h))
    out = Image.merge("RGBA", (Image.new("L", (Wc, Hc), 0),) * 3 + (sh,))
    fig = cyc[f % P].transform((Wc, Hc), Image.AFFINE, (1, 0, 0, 0, 1, dy), resample=Image.BICUBIC)
    out.alpha_composite(fig); return out

if "--still" in a:
    sheet = Image.new("RGBA", (Wc * 2, Hc), (200, 205, 215, 255)); sheet.alpha_composite(frame(0), (0, 0)); sheet.alpha_composite(frame(int(P * (REST + (1 - REST) / 2))), (Wc, 0))
    sheet.convert("RGB").resize((Wc, Hc // 2)).save(os.path.join(OUT, "controllo.jpg"), quality=88); print("controllo", os.path.join(OUT, "controllo.jpg")); sys.exit()
for f in range(N):
    frame(f).save(os.path.join(OUT, f"t{f:04d}.png"), compress_level=1)
print(OUT, N, "fotogrammi, ciclo", P)
