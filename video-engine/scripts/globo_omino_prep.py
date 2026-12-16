#!/usr/bin/env python3
"""Prepara l'omino del logo (pittogramma) come figura in rilievo per la palla di neve: dal PNG ufficiale ricava una mappa di altezze
(bordo bianco attorno, come un adesivo; verde in rilievo sopra) e i colori, salvati in work/globo/omino.npz per scripts/b3d/globo_omino.py.
Il logo non viene deformato: solo spessore. Uso (da video-engine): python3 scripts/globo_omino_prep.py"""
import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = os.path.join(os.path.dirname(ROOT), "video-editing", "brand", "logo", "pittogramma-verde.png")
PAD = 48; FIG_H = 0.046                                    # altezza dell'omino dentro la sfera (metri)
A0 = np.asarray(Image.open(src).convert("RGBA"), np.float32)[..., 3] / 255
A = np.pad(A0, PAD); H, W = A.shape; px = FIG_H / A0.shape[0]

def gauss(x, s):
    r = int(s * 3) + 1; k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * s * s)); k /= k.sum()
    x = np.apply_along_axis(lambda v: np.convolve(v, k, mode="same"), 0, x)
    return np.apply_along_axis(lambda v: np.convolve(v, k, mode="same"), 1, x)

O = (gauss(A, 12.0) > 0.07).astype(np.float32)            # sagoma allargata: il bordo bianco
Os = gauss(O, 4.0); mask = Os > 0.5
plate = 0.0013 * np.sqrt(np.clip(2 * Os - 1, 0, 1))        # bordo bianco arrotondato
green = 0.0009 * np.sqrt(np.clip(2 * gauss(A, 3.0) - 1, 0, 1))   # verde in rilievo
hgt = (plate + green) * mask
def lin(c): c = np.array(c, np.float32) / 255; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
top, bot, white = lin([78, 128, 44]), lin([40, 80, 24]), lin([244, 242, 232])     # verde del marchio (#49762E) con una lieve sfumatura
t = (np.arange(H, dtype=np.float32) / (H - 1))[:, None, None]
g = top * (1 - t) + bot * t; a = np.clip((gauss(A, 1.2) - 0.35) / 0.3, 0, 1)[..., None]
col = white * (1 - a) + g * a
# testa = l'alluce (l'ovale grande in alto a destra): centro, assi e inclinazione, per posare il cappello
ys, xs = np.nonzero(A0[:118, 250:] > 0.5); xs = xs + 250
c = np.array([xs.mean(), ys.mean()]); cov = np.cov(np.stack([xs - c[0], ys - c[1]])); ev, evec = np.linalg.eigh(cov)
major = evec[:, 1] * (1 if evec[1, 1] < 0 else -1)         # asse lungo, verso l'alto
head = dict(cx=float(c[0] + PAD), cy=float(c[1] + PAD), a=float(2 * np.sqrt(ev[0])), b=float(2 * np.sqrt(ev[1])), ax=float(major[0]), ay=float(-major[1]))
ys, xs = np.nonzero(A > 0.5); foot = (float(xs[ys == ys.max()].mean()), float(ys.max()))
np.savez(os.path.join(ROOT, "work", "globo", "omino.npz"), hgt=hgt.astype(np.float32), col=col.astype(np.float32), mask=mask, px=px, head=np.array(list(head.values())), foot=np.array(foot), bbox=np.array([xs.min(), xs.max(), ys.min(), ys.max()]))
print("griglia", W, H, "px", px, "testa", head, "piede", foot, "sagoma", xs.min(), xs.max(), ys.min(), ys.max())
