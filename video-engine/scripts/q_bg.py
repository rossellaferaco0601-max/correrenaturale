#!/usr/bin/env python3
"""Sfondi del reel «quaderno» (14/12): 82 immagini 1080x1920 in public/quaderno/bg/NN.jpg da foto e fotogrammi VERI di Correre Naturale
(workshop di Vicenza dal Drive, ritratti di Daniele dai master). I ritratti vengono ritagliati in modo che il volto stia SOPRA il quaderno
(centro a ~250 px, mai tagliato dal bordo del quaderno). Uso: ../.claude/skills/effects/.venv/bin/python scripts/q_bg.py"""
import os, sys, glob
from PIL import Image, ImageOps
import numpy as np
W, H = 1080, 1920
SRC = "work/ref14"; OUT = "public/quaderno/bg"
os.makedirs(OUT, exist_ok=True)

def cover(im, cx=0.5, cy=0.5):
    w, h = im.size; r = max(W / w, H / h); im = im.resize((round(w * r), round(h * r)), Image.LANCZOS); w, h = im.size
    x0 = min(max(0, round(cx * w - W / 2)), w - W); y0 = min(max(0, round(cy * h - H / 2)), h - H)
    return im.crop((x0, y0, x0 + W, y0 + H))

def face(im):
    import cv2
    model = os.path.join(os.path.dirname(__file__), "..", "..", ".claude", "skills", "effects", "models", "yunet.onnx")
    a = cv2.cvtColor(np.asarray(im.convert("RGB")), cv2.COLOR_RGB2BGR); h, w = a.shape[:2]; k = 960 / max(w, h)
    sm = cv2.resize(a, (round(w * k), round(h * k)))
    det = cv2.FaceDetectorYN.create(model, "", (sm.shape[1], sm.shape[0]), 0.6)
    _, faces = det.detect(sm)
    if faces is None or not len(faces): return None
    f = max(faces, key=lambda r: r[3])                 # il volto più grande
    return ((f[0] + f[2] / 2) / k, (f[1] + f[3] * 0.42) / k, f[3] / k * 1.5)   # centro e altezza della testa (riquadro del volto allargato ai capelli)

def portrait(im, tcy=250, maxh=430):
    f = face(im)
    if not f: print("  (nessun volto: ritaglio al centro)"); return cover(im)
    cx, cy, fh = f; w, h = im.size
    best = None
    for ch in range(h, 400, -8):                       # ritaglio più largo possibile con il volto intero sopra il quaderno
        cw = ch * W / H
        if cw > w: continue
        y0 = cy - tcy * ch / H
        if y0 < 0 or y0 + ch > h: continue
        if fh * H / ch > maxh: break
        best = (ch, cw, y0); break
    if not best:
        # il volto è troppo grande per stare sopra il quaderno: la foto si rimpicciolisce su una copia sfocata di se stessa
        from PIL import ImageFilter, ImageEnhance
        k = maxh / fh; sm = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
        bg = ImageEnhance.Brightness(cover(im).filter(ImageFilter.GaussianBlur(40))).enhance(0.8)
        x0 = round(W / 2 - cx * k); x0 = min(0, max(W - sm.size[0], x0)) if sm.size[0] >= W else round((W - sm.size[0]) / 2)
        y0 = round(tcy - cy * k); y0 = min(40, y0)
        if sm.size[0] < W:                             # foto piccola: cornice bianca da stampa fotografica e ombra
            from PIL import ImageDraw
            B = 16; fr = Image.new("RGB", (sm.size[0] + 2 * B, sm.size[1] + 2 * B), (250, 248, 242)); fr.paste(sm, (B, B))
            sh = Image.new("L", bg.size, 0); ImageDraw.Draw(sh).rectangle((x0 - B + 10, y0 - B + 18, x0 + sm.size[0] + B + 10, y0 + sm.size[1] + B + 18), fill=150)
            bg = Image.composite(Image.new("RGB", bg.size, (0, 0, 0)), bg, sh.filter(ImageFilter.GaussianBlur(22)))
            sm = fr; x0 -= B; y0 -= B
        bg.paste(sm, (x0, y0)); print("  volto rimpicciolito: centro y %.0f px, altezza %.0f px" % (cy * k + y0, fh * k))
        return bg
    ch, cw, y0 = best; x0 = min(max(0, cx - cw / 2), w - cw)
    print("  volto: centro y %.0f px, altezza %.0f px" % ((cy - y0) * H / ch, fh * H / ch))
    return im.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch))).resize((W, H), Image.LANCZOS)

# ordine pensato per alternare interni/esterni e soggetti; "P:" = ritratto (volto sopra il quaderno)
SEQ = """ev/0623_2 ev/0606_2 P:por_M1-collegati ev/0615_1 ev/0600_1 ev/0625_4 p_05 ev/0599_3 ev/0613_3 ev/0649_1
ev/0624_4 p_09 ev/0622_1 ev/0604_1 P:ev/e1ac_1 ev/0621_4 ev/0601_1 ev/6a79_1 p_11 ev/0646_3
ev/0626_2 P:por_G1-brivido ev/0611_1 ev/0629_4 ev/0599_2 ev/1462_3 p_04 ev/0647_1 ev/0612_3 ev/0609_2
ev/0623_4 p_03:P ev/0615_3 ev/0644_1 ev/0625_5 ev/0605_2 ev/0614_1 P:por_M2-pugno ev/0648_2 ev/0624_3
p_10 ev/0602_2 ev/0627_1 ev/0622_2 ev/0646_4 ev/22a3_2 p_07 ev/0606_1 ev/0621_2 ev/0649_2
P:por_G2-strati ev/0613_4 ev/0601_3 ev/0626_3 ev/0598_1 ev/0629_5 p_01 ev/0615_5 ev/0647_4 ev/6a79_3
P:ev/e1ac_3 ev/0623_1 ev/0611_4 ev/0614_3 p_08 ev/0644_2 ev/0624_5 ev/0604_4 P:por_M4-errori ev/1462_4
ev/0648_5 ev/0626_5 p_06 ev/0612_4 ev/0627_4 ev/0649_4 P:por_G10-naso ev/22a3_4 ev/0647_3 ev/0611_3
ev/0613_1 ev/0625_4""".split()
assert len(SEQ) == 82, len(SEQ)
for i, s in enumerate(SEQ):
    por = "P" in s.split(":"); name = [x for x in s.split(":") if x != "P"][0]
    im = ImageOps.exif_transpose(Image.open(f"{SRC}/{name}.jpg")).convert("RGB")
    print(i, name, im.size, "ritratto" if por else "")
    out = portrait(im) if por else cover(im)
    out.save(f"{OUT}/{i:02d}.jpg", quality=88)
print("fatto:", len(SEQ))
