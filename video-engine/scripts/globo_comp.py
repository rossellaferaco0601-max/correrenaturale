#!/usr/bin/env python3
"""Compone la palla di neve: lastre 3D (scripts/b3d/globo.py --pass B/P0/P1) + sequenza dei fiocchi (--pass fiocchi) + Daniele
scontornato (PNG con trasparenza, cartella di PNG o .mov ProRes 4444). Il video di Daniele viene piegato dal vetro come nel render
vero: la lastra P1 dice, per ogni punto dello schermo, quale punto del suo video si vede lì dietro. Niente render 3D per fotogramma.
Uso (da video-engine):
  python3 scripts/globo_comp.py work/globo/p720 out/globo/fiocchi out/globo/prova.mp4 --daniele work/globo/assets/daniele_cut.png
  [--fps 30] [--zoom 1.0,1.07] [--gain 1.0] [--still 45 out.png] [--from 0 --to 150]"""
import os, subprocess, sys
import numpy as np
from PIL import Image

a = sys.argv[1:]
def opt(k, d=None, f=str):
    return f(a[a.index(k) + 1]) if k in a else d
PL, FL, OUT = a[0], a[1], a[2]
SRC = opt("--daniele"); FPS = opt("--fps", 30, int); GAIN = opt("--gain", 1.0, float)
Z0, Z1 = [float(x) for x in opt("--zoom", "1,1").split(",")]
BORDER = (0.07, 0.385, 0.93, 0.805)            # come in scripts/b3d/globo.py
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lx, ly = np.load(os.path.join(ROOT, "work", "globo", "filmic_lut.npy"))

def tone(x):                                   # lineare → schermo, con la curva Filmic di Blender
    return np.interp(np.clip(x, 0, 16), lx, ly)
def untone(d):                                 # schermo → lineare (per il video di Daniele: dopo la curva torna com'era)
    return np.interp(d, ly, lx)

B = np.load(os.path.join(PL, "B.npy")).astype(np.float32); P0 = np.load(os.path.join(PL, "P0.npy")).astype(np.float32); P1 = np.load(os.path.join(PL, "P1.npy")).astype(np.float32)
H, W = B.shape[:2]; h, w = P0.shape[:2]
x0 = int(BORDER[0] * W); y0 = H - int(BORDER[3] * H)              # angolo alto-sinistro della zona della sfera
assert B[y0:y0 + h, x0:x0 + w].shape[:2] == (h, w), "zona della sfera fuori dal fotogramma"
Bc = B[y0:y0 + h, x0:x0 + w]
T = np.clip(P1[..., 0] - P0[..., 0], 0, None); Tmax = float(np.percentile(T, 99.5)); ok = T > 0.02
U = np.where(ok, (P1[..., 1] - P0[..., 1]) / np.maximum(T, 1e-4), 0); V = np.where(ok, (P1[..., 2] - P0[..., 2]) / np.maximum(T, 1e-4), 0)
cov = np.clip(T / Tmax, 0, 1)[..., None]; edge = np.clip(T / 0.06, 0, 1)
CF = np.array([0.80, 0.84, 0.90], np.float32) * opt("--flake", 0.9, float)      # colore dei fiocchi in luce lineare

def sample(img, u, v):
    """Campiona l'immagine RGBA (float) nei punti u,v (0-1, v dal basso), con interpolazione bilineare."""
    ih, iw = img.shape[:2]; fx = np.clip(u, 0, 1) * (iw - 1); fy = (1 - np.clip(v, 0, 1)) * (ih - 1)
    xa = np.floor(fx).astype(np.int32); ya = np.floor(fy).astype(np.int32); xb = np.minimum(xa + 1, iw - 1); yb = np.minimum(ya + 1, ih - 1)
    wx = (fx - xa)[..., None]; wy = (fy - ya)[..., None]
    return (img[ya, xa] * (1 - wx) + img[ya, xb] * wx) * (1 - wy) + (img[yb, xa] * (1 - wx) + img[yb, xb] * wx) * wy

def daniele_frames():
    if SRC is None:
        while True: yield None
    if SRC.lower().endswith(".png"):
        im = np.asarray(Image.open(SRC).convert("RGBA"), np.float32) / 255
        while True: yield im
    if os.path.isdir(SRC):
        for f in sorted(os.listdir(SRC)):
            if f.lower().endswith(".png"): yield np.asarray(Image.open(os.path.join(SRC, f)).convert("RGBA"), np.float32) / 255
        return
    pr = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", SRC], capture_output=True, text=True).stdout.strip().split(",")
    iw, ih = int(pr[0]), int(pr[1])
    rd = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", SRC, "-vf", f"fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgba", "-"], stdout=subprocess.PIPE)
    while True:
        buf = rd.stdout.read(iw * ih * 4)
        if len(buf) < iw * ih * 4: return
        yield np.frombuffer(buf, np.uint8).reshape(ih, iw, 4).astype(np.float32) / 255

def compose(fl, dn):
    Fb = fl[..., 0:1]; Ff = fl[..., 1:2]
    back = Bc * (1 - Fb) + Fb * CF
    if dn is not None:
        s = sample(dn, U, V); al = (s[..., 3] * edge)[..., None]
        col = untone(s[..., :3]) * (GAIN / Tmax)
        p0 = P0 * (1 - Fb * (1 - cov)) + Fb * (1 - cov) * CF
        back = al * (p0 + T[..., None] * col) + (1 - al) * back
    out = B.copy(); out[y0:y0 + h, x0:x0 + w] = back * (1 - Ff) + Ff * CF
    return out

files = sorted(f for f in os.listdir(FL) if f.endswith(".png")); f0 = opt("--from", 0, int); f1 = opt("--to", len(files), int)
if "--still" in a: f0 = int(a[a.index("--still") + 1]); f1 = f0 + 1
wr = None; gen = daniele_frames(); n = f1 - f0
for _ in range(f0): next(gen, None)
for i, f in enumerate(files[f0:f1]):
    fl = np.asarray(Image.open(os.path.join(FL, f)).convert("RGB"), np.float32) / 255
    if fl.shape[:2] != (h, w): fl = np.asarray(Image.fromarray((fl * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS), np.float32) / 255
    dn = next(gen, None)
    img = Image.fromarray((np.clip(tone(compose(fl, dn)), 0, 1) * 255 + 0.5).astype(np.uint8))
    z = Z0 + (Z1 - Z0) * (i / max(1, n - 1))
    if z != 1:                                                     # avvicinamento lento, centrato sulla sfera
        cx, cy = W / 2, y0 + h * 0.52; cw, ch = W / z, H / z; l = min(max(cx - cw / 2, 0), W - cw); t = min(max(cy - ch * (cy / H), 0), H - ch)
        img = img.resize((W, H), Image.LANCZOS, box=(l, t, l + cw, t + ch))
    if "--still" in a:
        img.save(a[a.index("--still") + 2]); print("fotogramma", a[a.index("--still") + 2]); sys.exit()
    if wr is None:
        os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
        wr = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-crf", "15", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
    wr.stdin.write(img.tobytes())
if wr: wr.stdin.close(); wr.wait(); print(OUT, n, "fotogrammi")
