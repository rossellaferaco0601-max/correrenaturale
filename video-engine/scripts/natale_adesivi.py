#!/usr/bin/env python3
"""Oggetti di Natale come ADESIVI del brand kit di novembre (bordo bianco, come le persone ritagliate): per il reel della casella 25
(src/avvento/Reel25.tsx, correzione di Ross del 26/12: «mancano riferimenti ai regali e al Natale»).
Le immagini di partenza sono fotografiche, generate QUI gratis con SD-Turbo su fondo bianco (work/natale/gen/NOME_SEME.png: pacchi
regalo, albero, panettone, cappello…; descrizioni nella nota del 26/12 di REGOLE-MONTAGGIO.md). Questo script toglie il fondo (ISNet,
work/models/ai/isnet), tiene l'oggetto più grande, aggiunge il bordo bianco e salva public/avvento/natale/NOME.png.
Uso: ../.claude/skills/effects/.venv/bin/python scripts/natale_adesivi.py NOME=FOTO [NOME=FOTO …]   (es. paccoverde=paccoverde_1 stella=stella_1)
     oppure   foglio  (tutte le prove in un foglio, out/chk/natale_adesivi.jpg: da GUARDARE per scegliere; «FUORI» = l'oggetto esce dalla foto)"""
import os, sys
import numpy as np, cv2
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GEN, PUB = os.path.join(ROOT, "work", "natale", "gen"), os.path.join(ROOT, "public", "avvento", "natale")

MODEL = os.path.join(ROOT, "work", "models", "ai", "isnet", "isnet-general-use.onnx")
_sess = None
def matte(im):
    """oggetto in primo piano (ISNet «general use», gratis: github.com/danielgatis/rembg, rilascio v0.0.0) → alfa 0-1"""
    global _sess
    import onnxruntime as ort
    if _sess is None: _sess = ort.InferenceSession(MODEL, providers=["CPUExecutionProvider"])
    x = cv2.resize(cv2.cvtColor(im, cv2.COLOR_BGR2RGB), (1024, 1024), interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255.0 - 0.5
    o = _sess.run(None, {_sess.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0, 0]
    o = (o - o.min()) / max(1e-6, o.max() - o.min())
    return cv2.resize(o, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_LINEAR)

def cut(path, border=12):
    im = cv2.imread(path); im = cv2.resize(im, (768, 768), interpolation=cv2.INTER_CUBIC)
    al = matte(im); fg = (al > 0.5).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
    if n < 2: return None
    k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); fg = (lab == k).astype(np.uint8)          # solo il pezzo più grande
    inv = (1 - fg).astype(np.uint8); m, lb, sv, _ = cv2.connectedComponentsWithStats(inv)       # buchi piccoli dentro l'oggetto = errori dello scontorno: si chiudono
    for j in range(1, m):
        x0, y0, w0, h0, ar = sv[j]
        if ar < 2500 and x0 > 0 and y0 > 0 and x0 + w0 < fg.shape[1] and y0 + h0 < fg.shape[0]: fg[lb == j] = 1; al[lb == j] = 1.0
    al = al * cv2.dilate(fg, np.ones((5, 5), np.uint8)); al = np.clip((al - 0.25) / 0.6, 0, 1)
    touch = bool(fg[0].any() or fg[-1].any() or fg[:, 0].any() or fg[:, -1].any())               # l'oggetto esce dalla foto: da scartare
    pad = border + 8; al = np.pad(al, pad); fgp = np.pad(fg, pad); col = np.pad(im, ((pad, pad), (pad, pad), (0, 0)), mode="edge")
    edge = cv2.GaussianBlur(cv2.dilate(fgp, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * border + 1, 2 * border + 1))).astype(np.float32), (0, 0), 1.2)
    rgb = cv2.cvtColor(col, cv2.COLOR_BGR2RGB).astype(np.float32) * al[..., None] + 255.0 * (1 - al[..., None])
    rgba = np.dstack([rgb, np.maximum(al, edge) * 255]).astype(np.uint8)
    ys, xs = np.where(rgba[..., 3] > 8); return rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1], touch

if sys.argv[1] == "foglio":
    names = sorted(f[:-4] for f in os.listdir(GEN) if f.endswith(".png")); cells = []
    for nm in names:
        r = cut(os.path.join(GEN, nm + ".png")); cell = np.full((300, 300, 3), (46, 118, 73), np.uint8)[..., ::-1].copy()
        if r:
            st, touch = r; sc = 270 / max(st.shape[:2]); st = cv2.resize(st, (max(1, int(st.shape[1] * sc)), max(1, int(st.shape[0] * sc))), interpolation=cv2.INTER_AREA)
            y, x = (300 - st.shape[0]) // 2, (300 - st.shape[1]) // 2; a = st[..., 3:4] / 255.0
            cell[y:y + st.shape[0], x:x + st.shape[1]] = (st[..., :3] * a + cell[y:y + st.shape[0], x:x + st.shape[1]] * (1 - a)).astype(np.uint8)
        cv2.putText(cell, nm + (" FUORI" if r and r[1] else ""), (6, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 0), 1); cells.append(cell)
    cols = 6; rows = [np.hstack(cells[i:i + cols] + [np.zeros((300, 300, 3), np.uint8)] * (cols - len(cells[i:i + cols]))) for i in range(0, len(cells), cols)]
    out = os.path.join(ROOT, "out", "chk", "natale_adesivi.jpg"); os.makedirs(os.path.dirname(out), exist_ok=True)
    cv2.imwrite(out, cv2.cvtColor(np.vstack(rows), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 85]); print(out, len(cells))
else:
    import json
    os.makedirs(PUB, exist_ok=True); jp = os.path.join(ROOT, "src", "avvento", "natale.json")
    ratio = json.load(open(jp)) if os.path.exists(jp) else {}
    for a in sys.argv[1:]:
        nm, src = a.split("="); st, touch = cut(os.path.join(GEN, src + ".png"))
        cv2.imwrite(os.path.join(PUB, f"{nm}.png"), cv2.cvtColor(st, cv2.COLOR_RGBA2BGRA), [cv2.IMWRITE_PNG_COMPRESSION, 7])
        ratio[nm] = round(st.shape[0] / st.shape[1], 4); print(nm, src, st.shape[1], "x", st.shape[0], "ESCE DALLA FOTO" if touch else "")
    json.dump(dict(sorted(ratio.items())), open(jp, "w"), indent=0)     # altezza / larghezza di ogni adesivo, letto da Reel25.tsx
