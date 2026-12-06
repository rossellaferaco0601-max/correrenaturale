#!/usr/bin/env python3
"""Sfondo SENZA la persona («clean plate») per le scene in cui lo sfondo vero si rompe o si sposta (vetro di J14).
Uso: plate.py master.mp4 T scontorno.mov T_NEL_MOV out.jpg
Prende il fotogramma del master al secondo T, la sagoma dallo scontorno (canale alfa del .mov di scripts/ai/cutout.py al secondo T_NEL_MOV),
allarga la sagoma e riempie il buco riga per riga con quello che c'è ai lati (sfondo a fasce orizzontali) + sfocatura: si vede solo per pochi
fotogrammi, dentro schegge in movimento. Gratis, pochi secondi."""
import subprocess, sys
import cv2, numpy as np

master, t, mov, tm, out = sys.argv[1], float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), sys.argv[5]
W, H = 1080, 1920
def grab(args, ch):
    raw = subprocess.run(["ffmpeg", "-v", "error", *args, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "bgr24" if ch == 3 else "gray", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(H, W, ch) if ch == 3 else np.frombuffer(raw, np.uint8).reshape(H, W)
img = grab(["-ss", f"{t}", "-i", master, "-vf", f"scale={W}:{H}"], 3)
alpha = grab(["-ss", f"{tm}", "-i", mov, "-vf", f"alphaextract,scale={W}:{H}"], 1)
mask = cv2.dilate((alpha > 12).astype(np.uint8) * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (91, 91)))
# riempimento a FASCE: lo sfondo all'aperto è fatto di fasce orizzontali (cielo, case, muro, prato); riga per riga si collega quello che resta
# a sinistra e a destra della sagoma; dove la sagoma occupa tutta la riga (busto in basso) continua la riga piena più vicina sopra.
# (cv2.inpaint qui lasciava strisciate scure di capelli e maglietta.)
fill = img.astype(np.float32).copy(); xs = np.arange(W); prev = None
for yy in range(H):
    ok = mask[yy] == 0
    if ok.sum() >= 40:
        for ch in range(3): fill[yy, :, ch] = np.interp(xs, xs[ok], fill[yy, ok, ch])
        prev = fill[yy].copy()
    elif prev is not None: fill[yy] = prev
fill = cv2.GaussianBlur(fill, (0, 0), 16).astype(np.float32)
soft = cv2.GaussianBlur(mask, (0, 0), 12).astype(np.float32)[..., None] / 255
res = (img * (1 - soft) + fill * soft).astype(np.uint8)
cv2.imwrite(out, res, [cv2.IMWRITE_JPEG_QUALITY, 93])
print(out, f"sagoma {100 * (mask > 0).mean():.0f}% del fotogramma")
