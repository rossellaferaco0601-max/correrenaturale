"""Calendario dell'Avvento: dai render della casetta (scripts/b3d/avvento_casa.py) ai file che usa Remotion (src/avvento/Casetta.tsx).
1) `base`: pulisce il rumore SOLO fuori dalla casetta (sfondo e tavolo sono già fuori fuoco) e salva le immagini madri in
   public/avvento/casa/ (JPEG, nel repo: il render dura 45 minuti e non va rifatto):  casa_storia.jpg 5400x9600, casa_post.jpg, numeri.png
2) `tagli`: da quelle ritaglia per ogni sportello il riquadro ad alta definizione (l'avvicinamento), lo sportello (che ruota) e il numero
   (che si accende), più la veduta intera; scrive src/avvento/casa.json con le misure in pixel della storia 1080x1920.
Uso: python3 scripts/avvento_assets.py base|tagli"""
import json, os, sys
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WK, PUB = os.path.join(ROOT, "work", "avvento"), os.path.join(ROOT, "public", "avvento", "casa")
os.makedirs(PUB, exist_ok=True)
W, H, TILE = 1080, 1920, 2.5      # la storia; il riquadro ad alta definizione copre 1/2,5 del fotogramma

def clean(name, blur):
    """fuori dalla sagoma della casetta l'immagine è sfocata di suo: una sfocatura leggera toglie la grana del render senza toccare la casetta"""
    im = Image.open(os.path.join(WK, f"{name}.png")).convert("RGB")
    mt = Image.open(os.path.join(WK, f"{name}_matte.png")).convert("RGBA").split()[3].resize(im.size, Image.BILINEAR)
    mt = mt.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4))
    soft = im.filter(ImageFilter.GaussianBlur(blur))
    return Image.composite(im, soft, mt)

if sys.argv[1] == "pilota":
    # pilota di UNA casella senza il render completo: veduta a 2160 px + il solo riquadro dello sportello ad alta definizione
    # (render con --bordo): python3 scripts/avvento_assets.py pilota 1
    n = sys.argv[2]; info = json.load(open(os.path.join(WK, "p_veduta.json")))
    def cl(name, blur):
        im = Image.open(os.path.join(WK, f"{name}.png")).convert("RGB"); mt = Image.open(os.path.join(WK, f"{name}_matte.png")).convert("RGBA").split()[3].resize(im.size, Image.BILINEAR)
        return Image.composite(im, im.filter(ImageFilter.GaussianBlur(blur)), mt.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4)))
    cl("p_veduta", 5).save(os.path.join(PUB, "veduta.jpg"), quality=90, subsampling=0)
    riq = cl("p_riq", 13); msk = Image.open(os.path.join(WK, "p_riq_mask.png")).convert("RGBA"); S = riq.size[0] / (W / TILE)
    riq.save(os.path.join(PUB, f"riquadro_{int(n):02d}.jpg"), quality=90, subsampling=0)
    cfg = json.load(open(os.path.join(ROOT, "src", "avvento", "casa.json"))); d = info["doors"][n]
    x0, y0, x1, y1 = d["x0"] * W, d["y0"] * H, d["x1"] * W, d["y1"] * H
    tx, ty = min(max((x0 + x1) / 2 - W / TILE / 2, 0), W - W / TILE), min(max((y0 + y1) / 2 - H / TILE / 2, 0), H - H / TILE)
    box = (round((x0 - tx) * S), round((y0 - ty) * S), round((x1 - tx) * S), round((y1 - ty) * S))
    riq.crop(box).save(os.path.join(PUB, f"sportello_{int(n):02d}.jpg"), quality=93, subsampling=0); msk.crop(box).save(os.path.join(PUB, f"numero_{int(n):02d}.png"), optimize=True)
    cfg["doors"][n] = {"x": round(tx + box[0] / S, 2), "y": round(ty + box[1] / S, 2), "w": round((box[2] - box[0]) / S, 2), "h": round((box[3] - box[1]) / S, 2), "tx": round(tx, 2), "ty": round(ty, 2)}
    json.dump(cfg, open(os.path.join(ROOT, "src", "avvento", "casa.json"), "w"), indent=0)
    if os.path.exists(os.path.join(WK, "p_sfondo.png")):
        Image.open(os.path.join(WK, "p_sfondo.png")).convert("RGB").resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)).save(os.path.join(PUB, "sfondo.jpg"), quality=90)
    print("pilota fatto:", n, riq.size, box)
elif sys.argv[1] == "natale":
    # casella 25 (Natale, 25/12): la casetta ha 24 sportelli, quindi si aprono TUTTI insieme a veduta intera. Servono il fronte di ogni sportello
    # (ritaglio PICCOLO della veduta: con l'immagine intera dentro ogni sportello un fotogramma del render usciva senza sportello) e i numeri che si
    # accendono, presi dalla veduta (il numero è l'unica cosa chiara dello sportello; il pomello lime ha il blu basso e resta fuori)
    import numpy as np
    v = np.asarray(Image.open(os.path.join(PUB, "veduta.jpg")).convert("RGB")).astype(np.int16); S = v.shape[1] / W
    for n, d in json.load(open(os.path.join(ROOT, "src", "avvento", "casa.json")))["doors"].items():
        x, y, w, h = round(d["x"] * S), round(d["y"] * S), round(d["w"] * S), round(d["h"] * S)
        Image.fromarray(v[y:y + h, x:x + w].astype(np.uint8)).save(os.path.join(PUB, f"nat_sportello_{int(n):02d}.jpg"), quality=93, subsampling=0)
        a = np.clip((v[y:y + h, x:x + w].min(2) - 105) * (255 / 60), 0, 255).astype(np.uint8)
        Image.merge("RGBA", [Image.new("L", (w, h), 255)] * 3 + [Image.fromarray(a).filter(ImageFilter.GaussianBlur(0.6))]).save(os.path.join(PUB, f"nat_numero_{int(n):02d}.png"), optimize=True)
    # la casetta SOLA (trasparente attorno): nel reel del 26/12 le teste di Daniele spuntano da DIETRO il tetto (src/avvento/Reel25.tsx)
    mp = os.path.join(WK, "p_veduta_matte.png")
    if os.path.exists(mp):
        mt = Image.open(mp).convert("RGBA").split()[3].resize((v.shape[1], v.shape[0]), Image.BILINEAR).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
        box = mt.point(lambda a: 255 if a > 8 else 0).getbbox(); rgb = Image.fromarray(v.astype(np.uint8)); rgb.putalpha(mt)
        rgb.crop(box).save(os.path.join(PUB, "nat_casa.png"), optimize=True)
        # la stessa casetta come ADESIVO del brand kit (bordo bianco di 14 px della veduta), per la v2 del reel
        m = int(14 * S); al = np.pad(np.asarray(mt)[box[1]:box[3], box[0]:box[2]], m)
        # bordo = sagoma allargata in tondo: sfocatura della sagoma piena e soglia bassa (1,67 sigma ≈ 13 px della veduta)
        edge = Image.fromarray(((al > 127) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(m * 0.56)).point(lambda a: 255 if a > 12 else 0).filter(ImageFilter.GaussianBlur(1.5))
        al = al.astype(np.float32) / 255; edge = np.asarray(edge).astype(np.float32) / 255
        col = np.pad(v[box[1]:box[3], box[0]:box[2]].astype(np.float32), ((m, m), (m, m), (0, 0)), constant_values=255)
        col = col * al[..., None] + 255.0 * (1 - al[..., None])
        Image.fromarray(np.dstack([col, np.maximum(al, edge) * 255]).astype(np.uint8), "RGBA").save(os.path.join(PUB, "nat_casa_adesivo.png"), optimize=True)
        json.dump({"x": box[0] / S, "y": box[1] / S, "w": (box[2] - box[0]) / S, "h": (box[3] - box[1]) / S}, open(os.path.join(ROOT, "src", "avvento", "casa_sola.json"), "w"))
    print("natale: 24 sportelli e 24 numeri")
elif sys.argv[1] == "post":   # solo l'immagine del post fisso (render 4:5 + sagoma)
    clean("casa_post", 6).save(os.path.join(PUB, "casa_post.jpg"), quality=94, subsampling=0); print("post fatto")
elif sys.argv[1] == "base":
    st = clean("casa_storia", 13); st.save(os.path.join(PUB, "casa_storia.jpg"), quality=91, subsampling=0)
    Image.open(os.path.join(WK, "casa_storia_mask.png")).convert("RGBA").save(os.path.join(PUB, "numeri.png"), optimize=True)
    json.dump(json.load(open(os.path.join(WK, "casa_storia.json"))), open(os.path.join(PUB, "casa_storia.json"), "w"))
    if os.path.exists(os.path.join(WK, "casa_post.png")):
        clean("casa_post", 8).save(os.path.join(PUB, "casa_post.jpg"), quality=93, subsampling=0)
    if os.path.exists(os.path.join(WK, "sfondo.png")):   # solo le luci, senza casetta: fondo della schermata del regalo
        Image.open(os.path.join(WK, "sfondo.png")).convert("RGB").resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)).save(os.path.join(PUB, "sfondo.jpg"), quality=90)
    print("base fatta")
else:
    big = Image.open(os.path.join(PUB, "casa_storia.jpg")); num = Image.open(os.path.join(PUB, "numeri.png"))
    info = json.load(open(os.path.join(PUB, "casa_storia.json"))); S = big.size[0] / W
    big.resize((W * 2, H * 2), Image.LANCZOS).save(os.path.join(PUB, "veduta.jpg"), quality=90, subsampling=0)
    out = {"W": W, "H": H, "tile": TILE, "doors": {}, "bulbs": [[round(x * W, 1), round(y * H, 1)] for x, y in info["bulbs"]],
           "house": {k: round(v * (W if k[0] == "x" else H), 1) for k, v in info["house"].items()}}
    tw, th = W / TILE, H / TILE
    for n, d in info["doors"].items():
        x0, y0, x1, y1 = d["x0"] * W, d["y0"] * H, d["x1"] * W, d["y1"] * H
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        tx, ty = min(max(cx - tw / 2, 0), W - tw), min(max(cy - th / 2, 0), H - th)
        big.crop((round(tx * S), round(ty * S), round((tx + tw) * S), round((ty + th) * S))).save(os.path.join(PUB, f"riquadro_{int(n):02d}.jpg"), quality=90, subsampling=0)
        box = (round(x0 * S), round(y0 * S), round(x1 * S), round(y1 * S))
        big.crop(box).save(os.path.join(PUB, f"sportello_{int(n):02d}.jpg"), quality=93, subsampling=0)
        num.crop(box).save(os.path.join(PUB, f"numero_{int(n):02d}.png"), optimize=True)
        out["doors"][n] = {"x": round(box[0] / S, 2), "y": round(box[1] / S, 2), "w": round((box[2] - box[0]) / S, 2), "h": round((box[3] - box[1]) / S, 2), "tx": round(tx, 2), "ty": round(ty, 2)}
    json.dump(out, open(os.path.join(ROOT, "src", "avvento", "casa.json"), "w"), indent=0)
    print("tagli fatti:", len(out["doors"]), "sportelli")
