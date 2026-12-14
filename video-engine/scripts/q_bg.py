#!/usr/bin/env python3
"""Sfondi del reel «quaderno», v2 (Ross 14/12: «più foto di Daniele, con magliette e loghi di Correre Naturale»): 82 immagini 1080x1920 in
public/quaderno/bg/NN.jpg. Ogni sfondo è un MUCCHIO DI STAMPE con il bordo bianco (come il mucchio di adesivi della reference), diverso a ogni
immagine: quattro stampe «in primo piano» di Daniele con la maglia Correre Naturale (volto e logo interi, messe dove il quaderno non le copre:
due sopra, due sotto), sotto un tappeto di altre stampe (Daniele, workshop) e due o tre adesivi con i loghi del brand.
Materiale: work/ref14/d (fotogrammi scelti da scripts/q_frames.py: occhi aperti, sorriso), work/ref14/ev e p_* (workshop di Vicenza).
Uso: python3 scripts/q_bg.py [quante=82]"""
import os, sys, json, random, glob
from PIL import Image, ImageOps, ImageFilter, ImageEnhance, ImageDraw
W, H = 1080, 1920
SRC = "work/ref14"; OUT = "public/quaderno/bg"; LOGO = "../video-editing/brand/logo"
N = int(sys.argv[1]) if len(sys.argv) > 1 else 82
os.makedirs(OUT, exist_ok=True)
GREEN, CREAM, INK, LIME = (73, 118, 46), (244, 241, 229), (11, 15, 10), (149, 255, 0)

# --- materiale -----------------------------------------------------------------------------------------------------------------
dan = []                                                    # fotogrammi di Daniele con il riquadro del volto
for j in sorted(glob.glob(f"{SRC}/d/*.json")):
    for m in json.load(open(j)):
        if m["score"] >= 0: dan.append((f"{SRC}/d/{m['name']}.jpg", m["face"]))   # sotto zero: occhi chiusi o smorfia
assert len(dan) >= 40, "prima scripts/q_frames.py"
# workshop: solo le immagini già guardate una per una per la v1 (niente bambini, niente volti di sconosciuti in primo piano)
EV = """ev/0623_2 ev/0606_2 ev/0615_1 ev/0600_1 ev/0625_4 p_05 ev/0599_3 ev/0613_3 ev/0649_1 ev/0624_4 p_09 ev/0622_1 ev/0604_1 ev/0621_4 ev/0601_1
ev/6a79_1 p_11 ev/0646_3 ev/0626_2 ev/0611_1 ev/0629_4 ev/0599_2 ev/1462_3 p_04 ev/0647_1 ev/0612_3 ev/0609_2 ev/0623_4 ev/0615_3 ev/0644_1
ev/0625_5 ev/0605_2 ev/0614_1 ev/0648_2 ev/0624_3 p_10 ev/0602_2 ev/0627_1 ev/0622_2 ev/0646_4 ev/22a3_2 p_07 ev/0606_1 ev/0621_2 ev/0649_2
ev/0613_4 ev/0601_3 ev/0626_3 ev/0598_1 ev/0629_5 p_01 ev/0615_5 ev/0647_4 ev/6a79_3 ev/0623_1 ev/0611_4 ev/0614_3 p_08 ev/0644_2 ev/0624_5
ev/0604_4 ev/1462_4 ev/0648_5 ev/0626_5 p_06 ev/0612_4 ev/0627_4 ev/0649_4 ev/22a3_4 ev/0647_3 ev/0611_3 ev/0613_1 ev/e1ac_1 ev/e1ac_3""".split()
cache = {}
def load(path):
    if path not in cache: cache[path] = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    return cache[path]

def bust(path, face, pw, ph, zoom=3.0):
    """Daniele dal ciuffo al logo sulla maglia: ritaglio largo `zoom` volte il volto, nel formato pw x ph."""
    im = load(path); x0, y0, x1, y1 = face; fs = max(x1 - x0, y1 - y0); cx = (x0 + x1) / 2
    cw = zoom * fs; ch = cw * ph / pw; top = max(0, y0 - 0.62 * fs)
    if top + ch > im.size[1]: ch = im.size[1] - top; cw = ch * pw / ph      # primo piano stretto: il ritaglio si ferma al bordo del fotogramma
    left = min(max(0, cx - cw / 2), im.size[0] - cw)
    return im.crop((round(left), round(top), round(left + cw), round(top + ch))).resize((pw, ph), Image.LANCZOS)

def center(path, pw, ph):
    return ImageOps.fit(load(path), (pw, ph), Image.LANCZOS, centering=(0.5, 0.42))

def sprite(photo, rot, border=13):
    """stampa fotografica: bordo bianco, ombra morbida, ruotata."""
    w, h = photo.size; M = 34
    card = Image.new("RGBA", (w + 2 * border + 2 * M, h + 2 * border + 2 * M), (0, 0, 0, 0))
    sh = Image.new("L", card.size, 0); ImageDraw.Draw(sh).rectangle((M + 5, M + 9, M + w + 2 * border + 5, M + h + 2 * border + 9), fill=150)
    card.putalpha(sh.filter(ImageFilter.GaussianBlur(9)))
    ImageDraw.Draw(card).rectangle((M, M, M + w + 2 * border - 1, M + h + 2 * border - 1), fill=(250, 249, 244, 255))
    card.paste(photo, (M + border, M + border))
    return card.rotate(rot, Image.BICUBIC, expand=True)

logos = {k: Image.open(f"{LOGO}/{k}.png").convert("RGBA") for k in ["logo-circolare-bianco", "logo-circolare", "logo-verde-nero", "logo-bianco", "pittogramma-bianco", "pittogramma-verde"]}
def fit(im, w, h):
    k = min(w / im.size[0], h / im.size[1]); return im.resize((round(im.size[0] * k), round(im.size[1] * k)), Image.LANCZOS)
def sticker(kind, size, rot):
    """adesivo con il logo: tondo verde, tondo crema, etichetta crema o etichetta scura; bordo bianco come gli adesivi della reference."""
    S = 3; M = 30 * S
    if kind in ("tondo-verde", "tondo-crema", "tondo-lime"):
        D = size * S; c = Image.new("RGBA", (D + 2 * M, D + 2 * M), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
        sh = Image.new("L", c.size, 0); ImageDraw.Draw(sh).ellipse((M + 4 * S, M + 8 * S, M + D + 4 * S, M + D + 8 * S), fill=150); c.putalpha(sh.filter(ImageFilter.GaussianBlur(7 * S)))
        d = ImageDraw.Draw(c); d.ellipse((M, M, M + D, M + D), fill=(255, 255, 255, 255)); b = round(D * 0.045)
        fill = {"tondo-verde": GREEN, "tondo-crema": CREAM, "tondo-lime": LIME}[kind]
        d.ellipse((M + b, M + b, M + D - b, M + D - b), fill=fill + (255,))
        lg = fit(logos["logo-circolare-bianco" if kind == "tondo-verde" else "logo-circolare"], D * 0.8, D * 0.8)
        c.alpha_composite(lg, (M + (D - lg.size[0]) // 2, M + (D - lg.size[1]) // 2))
    else:
        w = size * S; h = round(w * (0.5 if kind.startswith("etichetta") else 1.45)); c = Image.new("RGBA", (w + 2 * M, h + 2 * M), (0, 0, 0, 0))
        sh = Image.new("L", c.size, 0); ImageDraw.Draw(sh).rounded_rectangle((M + 4 * S, M + 8 * S, M + w + 4 * S, M + h + 8 * S), 16 * S, fill=150); c.putalpha(sh.filter(ImageFilter.GaussianBlur(7 * S)))
        d = ImageDraw.Draw(c); d.rounded_rectangle((M, M, M + w, M + h), 16 * S, fill=(255, 255, 255, 255)); b = 6 * S
        fill, lg = {"etichetta-crema": (CREAM, "logo-verde-nero"), "etichetta-scura": (INK, "logo-bianco"), "etichetta-verde": (GREEN, "logo-bianco"),
                    "piede-scuro": (INK, "pittogramma-verde"), "piede-verde": (GREEN, "pittogramma-bianco")}[kind]
        d.rounded_rectangle((M + b, M + b, M + w - b, M + h - b), 12 * S, fill=fill + (255,))
        lg = fit(logos[lg], w * 0.8, h * 0.74); c.alpha_composite(lg, (M + (w - lg.size[0]) // 2, M + (h - lg.size[1]) // 2))
    c = c.resize((c.size[0] // S, c.size[1] // S), Image.LANCZOS)
    return c.rotate(rot, Image.BICUBIC, expand=True)

def put(bg, sp, cx, cy):
    bg.alpha_composite(sp, (round(cx - sp.size[0] / 2), round(cy - sp.size[1] / 2))) if 0 <= round(cx - sp.size[0] / 2) and 0 <= round(cy - sp.size[1] / 2) else paste_clip(bg, sp, cx, cy)
def paste_clip(bg, sp, cx, cy):
    x = round(cx - sp.size[0] / 2); y = round(cy - sp.size[1] / 2); l = max(0, -x); t = max(0, -y)
    sp = sp.crop((l, t, min(sp.size[0], W - x), min(sp.size[1], H - y)))
    if sp.size[0] > 0 and sp.size[1] > 0: bg.alpha_composite(sp, (x + l, y + t))

# quattro posti liberi dal quaderno (680x940 al centro, inclinato di 9 gradi): centro x, centro y, larghezza e altezza della foto
HERO = [(262, 262, 372, 452), (806, 236, 358, 420), (236, 1722, 318, 356), (806, 1694, 360, 420)]
STICK = ["tondo-verde", "tondo-crema", "etichetta-crema", "etichetta-scura", "piede-scuro", "piede-verde", "etichetta-verde", "tondo-lime"]
SPOT = [(540, 96), (64, 880), (1016, 1010), (70, 1250), (1010, 720), (540, 1826), (1000, 1290), (86, 640)]   # dove un adesivo si vede (bordi e spazio tra le stampe)

R = random.Random(1412)
order = []                                                  # Daniele a rotazione: mai lo stesso fotogramma due volte nello stesso sfondo
def next_dan(used):
    global order
    for _ in range(400):
        if not order: order = dan[:]; R.shuffle(order)
        c = order.pop()
        if c[0] not in used: used.add(c[0]); return c
    return c

import math
NBW, NBH, NBX, NBY, NBR = 680 + 24, 940 + 24, 540, 1000, math.radians(-9)      # il quaderno (con un margine per i suoi piccoli spostamenti)
def in_nb(x, y):
    dx, dy = x - NBX, y - NBY; u = dx * math.cos(-NBR) - dy * math.sin(-NBR); v = dx * math.sin(-NBR) + dy * math.cos(-NBR)
    return abs(u) <= NBW / 2 and abs(v) <= NBH / 2
def hidden(face, covers):
    """quanta parte di un volto finisce sotto il quaderno o sotto un'altra stampa: 0 = tutto in vista, 1 = tutto nascosto."""
    n = 0
    for a in range(6):
        for b in range(6):
            x = face[0] + (face[2] - face[0]) * a / 5; y = face[1] + (face[3] - face[1]) * b / 5
            if in_nb(x, y) or any(c[0] <= x <= c[2] and c[1] <= y <= c[3] for c in covers): n += 1
    return n / 36

for i in range(N):
    used = set(); base = next_dan(used); faces = []
    bg = ImageEnhance.Brightness(ImageOps.fit(load(base[0]), (W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(28))).enhance(0.55).convert("RGBA")
    # disposizione: tappeto di 3 colonne x 5 righe in ordine sparso, poi le quattro stampe in primo piano
    cells = [(c, r) for r in range(5) for c in range(3)]; R.shuffle(cells); lay = []
    for c, r in cells:
        pw = R.randint(330, 400); ph = round(pw * R.choice([1.0, 1.2, 1.25, 0.78]))
        lay.append((180 + c * 360 + R.randint(-46, 46), 192 + r * 384 + R.randint(-50, 50), pw, ph, R.uniform(-13, 13)))
    hs = HERO[:]; R.shuffle(hs); heroes = []
    for cx, cy, pw, ph in hs:
        k = R.uniform(0.94, 1.04); heroes.append((cx + R.randint(-14, 14), cy + R.randint(-10, 10), round(pw * k), round(ph * k), R.uniform(-7, 7)))
    box = lambda l, m=26: (l[0] - l[2] / 2 - m, l[1] - l[3] / 2 - m, l[0] + l[2] / 2 + m, l[1] + l[3] / 2 + m)   # ingombro di una stampa (bordo e rotazione compresi)
    # tappeto: Daniele solo dove il suo volto resta TUTTO in vista o tutto nascosto (mai un volto tagliato a metà dal quaderno o da un'altra stampa)
    for n, (px, py, pw, ph, rot) in enumerate(lay):
        covers = [box(l) for l in lay[n + 1:]] + [box(h) for h in heroes]; ph_ = None
        if R.random() < 0.8:
            z = R.uniform(2.9, 4.2); fs = pw / z; face = (px - fs * 0.75, py - ph / 2 + 0.3 * fs, px + fs * 0.75, py - ph / 2 + 1.95 * fs); hd = hidden(face, covers)
            if hd == 0 or hd == 1:
                p = next_dan(used); ph_ = bust(p[0], p[1], pw, ph, zoom=z)
                if hd == 0: faces.append(face)
        if ph_ is None: ph_ = center(f"{SRC}/{R.choice(EV)}.jpg", pw, ph)
        put(bg, sprite(ph_, rot), px, py)
    # adesivi con i loghi: solo dove non toccano un volto in vista
    spots = SPOT[:]; R.shuffle(spots); kinds = R.sample(STICK, 3); done = 0; hb = [box(h, 0) for h in heroes]
    for sx, sy in spots + [(R.randint(60, 1020), R.randint(60, 1860)) for _ in range(40)]:
        if done == 3: break
        k = kinds[done]; size = R.randint(150, 190) if k.startswith(("tondo", "etichetta")) else R.randint(104, 124)
        hw = size * 0.56; hh = hw * (1 if k.startswith("tondo") else 0.6 if k.startswith("etichetta") else 1.5)
        if any(sx + hw > f[0] and sx - hw < f[2] and sy + hh > f[1] and sy - hh < f[3] for f in faces): continue
        if in_nb(sx, sy) or any(b[0] < sx < b[2] and b[1] < sy < b[3] for b in hb): continue            # finirebbe nascosto
        put(bg, sticker(k, size, R.uniform(-14, 14)), sx, sy); faces.append((sx - hw, sy - hh, sx + hw, sy + hh)); done += 1
    # stampe in primo piano: Daniele dal ciuffo al logo, intero e fuori dal quaderno
    for cx, cy, pw, ph, rot in heroes:
        p = next_dan(used); put(bg, sprite(bust(p[0], p[1], pw, ph, zoom=R.uniform(2.75, 3.15)), rot), cx, cy)
    bg.convert("RGB").save(f"{OUT}/{i:02d}.jpg", quality=88)
print("fatto:", N, "sfondi da", len(dan), "fotogrammi di Daniele")
