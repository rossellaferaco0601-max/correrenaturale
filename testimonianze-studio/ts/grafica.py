"""Motore grafico: una «Tela» descrive una slide con forme, testi e immagini.
La stessa tela viene scritta due volte: PNG (Pillow) e PPTX modificabile (python-pptx).
Tutte le misure sono in pixel della slide (1080 di larghezza)."""
from __future__ import annotations

import io
import re
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

RISORSE = Path(__file__).resolve().parent.parent / "assets"

VERDE = "#49762E"
AZZURRO = "#B8D7EA"
CREMA = "#F4F1E5"
NERO = "#000000"
BIANCO = "#FFFFFF"

PESI = {"Regular": "Blinker-Regular.ttf", "SemiBold": "Blinker-SemiBold.ttf", "Bold": "Blinker-Bold.ttf",
        "Black": "Blinker-Black.ttf",
        # nuova identità (restyling novembre 2026): Saira Condensed per i titoli, Rubik per i testi, scritta a mano
        "S-Regular": "SairaCondensed-Regular.ttf", "S-SemiBold": "SairaCondensed-SemiBold.ttf", "S-Bold": "SairaCondensed-Bold.ttf",
        "S-ExtraBold": "SairaCondensed-ExtraBold.ttf", "S-Black": "SairaCondensed-Black.ttf",
        "R-Regular": "Rubik-Regular.ttf", "R-Medium": "Rubik-Medium.ttf", "R-Bold": "Rubik-Bold.ttf",
        "Mano": "ReenieBeanie-Regular.ttf"}
# nome del font dentro il PPTX: (famiglia, grassetto)
PESI_PPTX = {"Regular": ("Blinker", False), "SemiBold": ("Blinker SemiBold", False), "Bold": ("Blinker", True),
             "Black": ("Blinker Black", False),
             "S-Regular": ("Saira Condensed", False), "S-SemiBold": ("Saira Condensed SemiBold", False), "S-Bold": ("Saira Condensed", True),
             "S-ExtraBold": ("Saira Condensed ExtraBold", False), "S-Black": ("Saira Condensed Black", False),
             "R-Regular": ("Rubik", False), "R-Medium": ("Rubik Medium", False), "R-Bold": ("Rubik", True),
             # nel PNG la scritta a mano è Reenie Beanie (libera); in Canva il brand usa Biro Script Plus
             "Mano": ("Biro Script Plus", False)}
SCALA = 2  # il PNG si disegna al doppio e si riduce: bordi puliti
_font_cache: dict = {}


def font(peso: str, dim: float) -> ImageFont.FreeTypeFont:
    k = (peso, round(dim * 2) / 2)
    if k not in _font_cache:
        _font_cache[k] = ImageFont.truetype(str(RISORSE / "fonts" / PESI[peso]), k[1])
    return _font_cache[k]


def mescola(c1: str, c2: str, q: float) -> str:
    """Colore pieno ottenuto mescolando c1 con c2 (q = quota di c2). Evita le trasparenze nel PPTX."""
    a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * q):02X}" for x, y in zip(a, b))


@lru_cache(maxsize=32)
def bicromia(percorso: str, w: int, h: int, scuro: str = "#060A05", chiaro: str = "#8DB86A", velo: float = .22,
             velo_alto: float = .34) -> Image.Image:
    """Foto a tutto sfondo in due colori del brand, scurita perché il testo sopra si legga sempre.
    velo = scurimento uniforme; velo_alto = scurimento in più nella parte alta, dove sta il titolo."""
    k = SCALA
    im = Image.open(percorso).convert("L")
    r = max(w * k / im.width, h * k / im.height)
    im = im.resize((round(im.width * r) + 1, round(im.height * r) + 1), Image.LANCZOS)
    sx, su = (im.width - w * k) // 2, (im.height - h * k) // 2
    im = ImageOps.autocontrast(im.crop((sx, su, sx + w * k, su + h * k)), cutoff=2)
    im = im.point(lambda v: int(255 * (v / 255) ** .72))   # schiarisce i mezzitoni: le foto scure restano leggibili
    col = ImageOps.colorize(im, black=scuro, white=chiaro).convert("RGB")
    ombra = Image.linear_gradient("L").resize((w * k, h * k))            # 0 in alto → 255 in basso
    maschera = ombra.point(lambda v: int(255 * min(1, velo + velo_alto * max(0, 1 - v / 150))))
    col.paste(Image.new("RGB", col.size, scuro), (0, 0), maschera)
    return col


def _pezzi(txt: str, colore: str, enfasi: str | None):
    """«una *parola* forte» → [(testo, colore, in_evidenza), ...]"""
    out = []
    for i, p in enumerate(re.split(r"\*(.+?)\*", txt)):
        if p:
            ev = bool(i % 2)
            out.append((p, enfasi if (ev and enfasi) else colore, ev))
    return out


class Tela:
    def __init__(self, w: int, h: int, sfondo: str = BIANCO):
        self.w, self.h, self.sfondo, self.el = w, h, sfondo, []

    def vuota(self) -> "Tela":
        return Tela(self.w, self.h, self.sfondo)

    # ── forme ────────────────────────────────────────────────────────────
    def foto_sfondo(self, immagine: Image.Image):
        """Immagine già preparata (vedi bicromia) che riempie tutta la slide."""
        self.el.append(dict(t="pil", x=0, y=0, w=self.w, h=self.h, im=immagine))

    def ruota(self, da: int, gradi: float, cx: float, cy: float):
        """Ruota in blocco (senso orario) tutti gli elementi aggiunti dall'indice `da` attorno al punto (cx, cy)."""
        import math
        a = math.radians(gradi)
        for e in self.el[da:]:
            if e["t"] == "pil":
                continue
            ex, ey = e["x"] + e["w"] / 2 - cx, e["y"] + e["h"] / 2 - cy
            e["x"] = cx + ex * math.cos(a) - ey * math.sin(a) - e["w"] / 2
            e["y"] = cy + ex * math.sin(a) + ey * math.cos(a) - e["h"] / 2
            e["rot"] = e.get("rot", 0) + gradi

    def rett(self, x, y, w, h, colore, raggio=0, bordo=None, spessore=0, ombra=0.0):
        """ombra: 0 = nessuna; .1–.4 = intensità dell'ombra morbida sotto la forma."""
        self.el.append(dict(t="rett", x=x, y=y, w=w, h=h, colore=colore, raggio=raggio, bordo=bordo, spessore=spessore, ombra=ombra))

    def cerchio(self, x, y, d, colore, bordo=None, spessore=0):
        self.el.append(dict(t="cerchio", x=x, y=y, w=d, h=d, colore=colore, bordo=bordo, spessore=spessore))

    def freccia(self, x, y, w, h, verso, colore):
        """verso: giu | su | dx"""
        self.el.append(dict(t="freccia", x=x, y=y, w=w, h=h, verso=verso, colore=colore))

    def triangolo(self, x, y, w, h, colore):
        """Triangolo con la punta a destra (il «play»)."""
        self.el.append(dict(t="tri", x=x, y=y, w=w, h=h, colore=colore))

    def immagine(self, percorso, x, y, w, h=None, raggio=0, copri=True, ancora="centro"):
        """copri=True: ritaglia per riempire il riquadro (foto). False: mantiene le proporzioni (loghi)."""
        if h is None:
            with Image.open(percorso) as im:
                h = round(w * im.height / im.width)
        self.el.append(dict(t="img", src=str(percorso), x=x, y=y, w=w, h=h, raggio=raggio, copri=copri, ancora=ancora))
        return h

    # ── testo ────────────────────────────────────────────────────────────
    def misura(self, w, txt, dim, peso="Regular", inter=1.16, traccia=0, maiuscolo=False, peso_enfasi=None):
        return self._righe(w, txt, dim, peso, "#000000", None, inter, traccia, maiuscolo, peso_enfasi)[1]

    def _righe(self, w, txt, dim, peso, colore, enfasi, inter, traccia, maiuscolo, peso_enfasi=None):
        f, fe = font(peso, dim), font(peso_enfasi or peso, dim)
        if maiuscolo:
            txt = txt.upper()
        righe = []
        for par in str(txt).split("\n"):
            parole = []  # [parola, colore, spazio dopo, in evidenza]
            for pezzo, col, ev in _pezzi(par, colore, enfasi):
                for wd in re.split(r"(\s+)", pezzo):
                    if wd and not wd.isspace():
                        parole.append([wd, col, False, ev])
                    elif wd and parole:
                        parole[-1][2] = True
            riga, larg, i = [], 0.0, 0
            while i < len(parole):
                gruppo = [parole[i]]  # i pezzi senza spazio in mezzo restano attaccati (es. *parola*,)
                while not gruppo[-1][2] and i + 1 < len(parole):
                    i += 1
                    gruppo.append(parole[i])
                i += 1
                lg = sum(self._lung(fe if g[3] else f, g[0], traccia) for g in gruppo)
                sp_ev = bool(riga) and riga[-1][2] and gruppo[0][3]
                sp = self._lung(fe if sp_ev else f, " ", traccia) if riga else 0
                if riga and larg + sp + lg > w:
                    righe.append(riga)
                    riga, larg, sp = [], 0.0, 0
                if sp:
                    riga.append((" ", riga[-1][1], sp_ev))
                riga += [(g[0], g[1], g[3]) for g in gruppo]
                larg += sp + lg
            righe.append(riga)
        return righe, round(len(righe) * dim * inter)

    @staticmethod
    def _lung(f, s, traccia):
        return f.getlength(s) + traccia * len(s)

    def testo(self, x, y, w, txt, dim, colore, peso="Regular", enfasi=None, allinea="sx", inter=1.16, traccia=0,
              maiuscolo=False, peso_enfasi=None, marca=None, rot=0) -> int:
        """Aggiunge un blocco di testo e restituisce la sua altezza.
        *parola* = in evidenza: colore `enfasi`, peso `peso_enfasi`, e con `marca` un evidenziatore di quel colore dietro."""
        txt = str(txt or "").strip()
        if not txt:
            return 0
        righe, h = self._righe(w, txt, dim, peso, colore, enfasi, inter, traccia, maiuscolo, peso_enfasi)
        self.el.append(dict(t="testo", x=x, y=y, w=w, h=h, txt=txt.upper() if maiuscolo else txt, righe=righe, dim=dim,
                            colore=colore, enfasi=enfasi, peso=peso, allinea=allinea, inter=inter, traccia=traccia,
                            peso_enfasi=peso_enfasi or peso, marca=marca, rot=rot))
        return h

    def pillola(self, x, y, txt, dim, sfondo, colore, peso="Bold", pad=(30, 14), traccia=2, maiuscolo=True, centro=False, ombra=0.0):
        """Etichetta arrotondata. Con centro=True x è il centro. Restituisce (larghezza, altezza)."""
        s = txt.upper() if maiuscolo else txt
        lw = self._lung(font(peso, dim), s, traccia)
        w, h = round(lw + pad[0] * 2), round(dim * 1.16 + pad[1] * 2)
        if centro:
            x = round(x - w / 2)
        self.rett(x, y, w, h, sfondo, raggio=h // 2, ombra=ombra)
        self.testo(x, y + pad[1], w, txt, dim, colore, peso=peso, allinea="centro", traccia=traccia, maiuscolo=maiuscolo)
        return w, h


def adatta(tela: Tela, disegna, alto: int, basso: int, centra=False, scale=None) -> int:
    """Esegue disegna(tela, s, y0) riducendo la scala s finché il contenuto sta fra `alto` e `basso`."""
    scale = scale or [1.3, 1.22, 1.15, 1.08, 1, .95, .9, .85, .8, .75, .7, .65, .6, .55, .5, .45]
    s, h = scale[-1], 0
    for s in scale:
        h = disegna(tela.vuota(), s, 0)
        if h <= basso - alto:
            break
    y0 = alto + (max(0, basso - alto - h) // 2 if centra else 0)
    return disegna(tela, s, y0)


def _corsa(e, k=1.0):
    """Posizione di ogni pezzo di testo: (x, alto della riga, altezza riga, testo, colore, in evidenza, font, larghezza)."""
    f, fe = font(e["peso"], e["dim"] * k), font(e["peso_enfasi"], e["dim"] * k)
    lh, tr, out = e["dim"] * e["inter"] * k, e["traccia"] * k, []
    for i, riga in enumerate(e["righe"]):
        lung = [(fe if ev else f).getlength(s) + tr * len(s) for s, _, ev in riga]
        tot = sum(lung) - (tr if riga else 0)
        cx = e["x"] * k + {"sx": 0, "centro": (e["w"] * k - tot) / 2, "dx": e["w"] * k - tot}[e["allinea"]]
        for (s, col, ev), lg in zip(riga, lung):
            out.append((cx, e["y"] * k + i * lh, lh, s, col, ev, fe if ev else f, lg))
            cx += lg
    return out


def _marche(e, k=1.0):
    """Rettangoli dell'evidenziatore: uno per ogni tratto in evidenza su una riga."""
    out, att = [], None
    px, py = e["dim"] * .05 * k, e["dim"] * .02 * k
    for x, y, lh, s, col, ev, f, lg in _corsa(e, k):
        if ev and att and att[1] == y and abs(att[0] + att[2] - x) < 1:
            att[2] += lg
        else:
            if att:
                out.append(att)
            att = [x, y, lg, lh] if ev else None
    if att:
        out.append(att)
    return [(x - px, y + lh * .06 - py, lg + px * 2, lh * .88 + py * 2) for x, y, lg, lh in out]


# ── PNG ──────────────────────────────────────────────────────────────────────
def _prepara_img(e, k=1):
    w, h = round(e["w"] * k), round(e["h"] * k)
    im = Image.open(e["src"]).convert("RGBA")
    if e["copri"]:
        r = max(w / im.width, h / im.height)
        im = im.resize((max(w, round(im.width * r)), max(h, round(im.height * r))), Image.LANCZOS)
        sx, su = (im.width - w) // 2, 0 if e.get("ancora") == "alto" else (im.height - h) // 2
        im = im.crop((sx, su, sx + w, su + h))
    else:
        im = im.resize((w, h), Image.LANCZOS)
    if e["raggio"]:
        m = Image.new("L", (w, h), 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), round(e["raggio"] * k), fill=255)
        im.putalpha(Image.composite(im.getchannel("A"), Image.new("L", (w, h), 0), m))
    return im


def _punti_freccia(e, k=1.0):
    x, y, w, h = (e[c] * k for c in "xywh")
    if e["verso"] == "giu":
        return [(x + w * .3, y), (x + w * .7, y), (x + w * .7, y + h * .5), (x + w, y + h * .5), (x + w / 2, y + h),
                (x, y + h * .5), (x + w * .3, y + h * .5)]
    if e["verso"] == "su":
        return [(x + w / 2, y), (x + w, y + h * .5), (x + w * .7, y + h * .5), (x + w * .7, y + h), (x + w * .3, y + h),
                (x + w * .3, y + h * .5), (x, y + h * .5)]
    return [(x, y + h * .3), (x + w * .5, y + h * .3), (x + w * .5, y), (x + w, y + h / 2), (x + w * .5, y + h),
            (x + w * .5, y + h * .7), (x, y + h * .7)]


def _ombra(im: Image.Image, e, k):
    """Ombra morbida sotto un rettangolo arrotondato."""
    sfoca, giu = 26 * k, 14 * k
    m = round(sfoca * 2.5)
    x, y, w, h = (round(e[c] * k) for c in "xywh")
    strato = Image.new("L", (w + m * 2, h + m * 2), 0)
    ImageDraw.Draw(strato).rounded_rectangle((m, m, m + w, m + h), round(min(e["raggio"], e["w"] / 2, e["h"] / 2) * k),
                                             fill=round(255 * e["ombra"]))
    strato = strato.filter(ImageFilter.GaussianBlur(sfoca / 2))
    im.paste(Image.new("RGB", strato.size, "#000000"), (x - m, y - m + giu), strato)


def _scrivi(d, e, k):
    if e["marca"]:
        for mx, my, mw, mh in _marche(e, k):
            d.rounded_rectangle((mx, my, mx + mw, my + mh), radius=mh * .16, fill=e["marca"])
    tr = e["traccia"] * k
    for cx, top, lh, s, col, ev, f, lg in _corsa(e, k):
        asc, desc = f.getmetrics()
        cy = top + (lh - asc - desc) / 2
        if tr:
            for ch in s:
                d.text((cx, cy), ch, font=f, fill=col)
                cx += f.getlength(ch) + tr
        else:
            d.text((cx, cy), s, font=f, fill=col)


def a_png(tela: Tela) -> Image.Image:
    k = SCALA
    im = Image.new("RGB", (tela.w * k, tela.h * k), tela.sfondo)
    d = ImageDraw.Draw(im)
    for e in tela.el:
        x, y, w, h = (round(e[c] * k) for c in "xywh")
        if e["t"] == "pil":
            im.paste(e["im"].resize((tela.w * k, tela.h * k)) if e["im"].size != im.size else e["im"], (0, 0))
        elif e["t"] == "rett" and e.get("rot"):
            strato = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            ImageDraw.Draw(strato).rounded_rectangle((0, 0, w - 1, h - 1), round(min(e["raggio"], e["w"] / 2, e["h"] / 2) * k),
                                                     fill=e["colore"], outline=e["bordo"], width=round(e["spessore"] * k))
            strato = strato.rotate(-e["rot"], resample=Image.BICUBIC, expand=True)
            px, py = round(x + w / 2 - strato.width / 2), round(y + h / 2 - strato.height / 2)
            if e.get("ombra"):
                m = round(26 * k * 2.5)
                om = Image.new("L", (strato.width + 2 * m, strato.height + 2 * m), 0)
                om.paste(strato.getchannel("A").point(lambda v: int(v * e["ombra"])), (m, m))
                om = om.filter(ImageFilter.GaussianBlur(13 * k))
                im.paste(Image.new("RGB", om.size, "#000000"), (px - m, py - m + 14 * k), om)
            im.paste(strato, (px, py), strato)
        elif e["t"] == "rett":
            if e.get("ombra"):
                _ombra(im, e, k)
            kw = dict(fill=e["colore"], outline=e["bordo"], width=round(e["spessore"] * k))
            if e["raggio"]:
                d.rounded_rectangle((x, y, x + w - 1, y + h - 1), round(min(e["raggio"], e["w"] / 2, e["h"] / 2) * k), **kw)
            else:
                d.rectangle((x, y, x + w - 1, y + h - 1), **kw)
        elif e["t"] == "cerchio":
            d.ellipse((x, y, x + w - 1, y + h - 1), fill=e["colore"], outline=e["bordo"], width=round(e["spessore"] * k))
        elif e["t"] == "freccia":
            d.polygon(_punti_freccia(e, k), fill=e["colore"])
        elif e["t"] == "tri":
            d.polygon([(x, y), (x, y + h), (x + w, y + h / 2)], fill=e["colore"])
        elif e["t"] == "img":
            pic = _prepara_img(e, k)
            if e.get("rot"):
                pic = pic.rotate(-e["rot"], resample=Image.BICUBIC, expand=True)
                im.paste(pic, (round(x + w / 2 - pic.width / 2), round(y + h / 2 - pic.height / 2)), pic)
            else:
                im.paste(pic, (x, y), pic)
        elif e["t"] == "testo":
            if e.get("rot"):   # testo ruotato (gradi in senso orario) attorno al centro del suo riquadro
                pad = round(e["dim"] * .4)
                loc = dict(e, x=pad, y=pad)          # disegnato su un foglio suo: niente si perde fuori dal bordo
                strato = Image.new("RGBA", (round((e["w"] + 2 * pad) * k), round((e["h"] + 2 * pad) * k)), (0, 0, 0, 0))
                _scrivi(ImageDraw.Draw(strato), loc, k)
                strato = strato.rotate(-e["rot"], resample=Image.BICUBIC, expand=True)
                cx, cy = (e["x"] + e["w"] / 2) * k, (e["y"] + e["h"] / 2) * k
                im.paste(strato, (round(cx - strato.width / 2), round(cy - strato.height / 2)), strato)
            else:
                _scrivi(d, e, k)
    return im.resize((tela.w, tela.h), Image.LANCZOS)


# ── PPTX ─────────────────────────────────────────────────────────────────────
def a_pptx(tele: list[Tela], percorso: Path) -> None:
    from lxml import etree
    from pptx import Presentation
    from pptx.dml.color import RGBColor
    from pptx.enum.shapes import MSO_SHAPE
    from pptx.enum.text import MSO_ANCHOR, MSO_AUTO_SIZE, PP_ALIGN
    from pptx.oxml.ns import qn
    from pptx.util import Emu, Pt

    E = 9525  # EMU per pixel
    rgb = lambda c: RGBColor.from_string(c.lstrip("#").upper())
    prs = Presentation()
    prs.slide_width, prs.slide_height = Emu(tele[0].w * E), Emu(tele[0].h * E)
    vuoto = prs.slide_layouts[6]

    def forma(sl, tipo, e, box=None):
        x, y, w, h = box or (e["x"], e["y"], e["w"], e["h"])
        sh = sl.shapes.add_shape(tipo, Emu(round(x * E)), Emu(round(y * E)), Emu(round(w * E)), Emu(round(h * E)))
        if e.get("ombra"):   # ombra morbida vera, modificabile
            sp = sh._element.spPr
            fx = etree.SubElement(sp, qn("a:effectLst"))
            o = etree.SubElement(fx, qn("a:outerShdw"), blurRad=str(26 * E), dist=str(14 * E), dir="5400000", algn="t", rotWithShape="0")
            c = etree.SubElement(o, qn("a:srgbClr"), val="000000")
            etree.SubElement(c, qn("a:alpha"), val=str(round(e["ombra"] * 100000)))
        else:
            sh.shadow.inherit = False
        if e.get("colore"):
            sh.fill.solid()
            sh.fill.fore_color.rgb = rgb(e["colore"])
        else:
            sh.fill.background()
        if e.get("bordo") and e.get("spessore"):
            sh.line.color.rgb = rgb(e["bordo"])
            sh.line.width = Pt(e["spessore"] * .75)
        else:
            sh.line.fill.background()
        return sh

    for tela in tele:
        sl = prs.slides.add_slide(vuoto)
        bg = sl.background.fill
        bg.solid()
        bg.fore_color.rgb = rgb(tela.sfondo)
        for e in tela.el:
            if e["t"] == "pil":
                buf = io.BytesIO()
                e["im"].resize((tela.w, tela.h), Image.LANCZOS).save(buf, "JPEG", quality=88)
                buf.seek(0)
                sl.shapes.add_picture(buf, 0, 0, Emu(tela.w * E), Emu(tela.h * E))
            elif e["t"] == "rett":
                if e["raggio"]:
                    sh = forma(sl, MSO_SHAPE.ROUNDED_RECTANGLE, e)
                    sh.adjustments[0] = min(.5, e["raggio"] / max(1, min(e["w"], e["h"])))
                else:
                    sh = forma(sl, MSO_SHAPE.RECTANGLE, e)
                if e.get("rot"):
                    sh.rotation = e["rot"]
            elif e["t"] == "cerchio":
                forma(sl, MSO_SHAPE.OVAL, e)
            elif e["t"] == "freccia":
                forma(sl, {"giu": MSO_SHAPE.DOWN_ARROW, "su": MSO_SHAPE.UP_ARROW}.get(e["verso"], MSO_SHAPE.RIGHT_ARROW), e)
            elif e["t"] == "tri":
                # triangolo isoscele ruotato di 90°: il riquadro va scambiato perché la rotazione lo riporta in posizione
                cx, cy = e["x"] + e["w"] / 2, e["y"] + e["h"] / 2
                sh = forma(sl, MSO_SHAPE.ISOSCELES_TRIANGLE, e, box=(cx - e["h"] / 2, cy - e["w"] / 2, e["h"], e["w"]))
                sh.rotation = 90
            elif e["t"] == "img":
                buf = io.BytesIO()
                _prepara_img(e, 2).save(buf, "PNG")
                buf.seek(0)
                pic = sl.shapes.add_picture(buf, Emu(round(e["x"] * E)), Emu(round(e["y"] * E)), Emu(round(e["w"] * E)), Emu(round(e["h"] * E)))
                if e.get("rot"):
                    pic.rotation = e["rot"]
            elif e["t"] == "testo":
                if e["marca"]:
                    for mx, my, mw, mh in _marche(e, 1):
                        sh = forma(sl, MSO_SHAPE.ROUNDED_RECTANGLE, dict(colore=e["marca"]), box=(mx, my, mw, mh))
                        sh.adjustments[0] = .16
                # qualche pixel in più di larghezza: PowerPoint e Canva vanno a capo un filo prima di Pillow
                agg = round(e["dim"] * .25)
                dx = {"sx": 0, "centro": -agg / 2, "dx": -agg}[e["allinea"]]
                tb = sl.shapes.add_textbox(Emu(round((e["x"] + dx) * E)), Emu(round(e["y"] * E)), Emu(round((e["w"] + agg) * E)), Emu(round(e["h"] * E)))
                if e.get("rot"):
                    tb.rotation = e["rot"]
                tf = tb.text_frame
                tf.word_wrap = True
                tf.auto_size = MSO_AUTO_SIZE.NONE
                tf.vertical_anchor = MSO_ANCHOR.TOP
                tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
                for i, par in enumerate(e["txt"].split("\n")):
                    p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
                    p.alignment = {"sx": PP_ALIGN.LEFT, "centro": PP_ALIGN.CENTER, "dx": PP_ALIGN.RIGHT}[e["allinea"]]
                    p.line_spacing = Pt(round(e["dim"] * e["inter"] * .75, 1))
                    for pezzo, col, ev in _pezzi(par, e["colore"], e["enfasi"]):
                        fam, grassetto = PESI_PPTX[e["peso_enfasi"] if ev else e["peso"]]
                        r = p.add_run()
                        r.text = pezzo
                        r.font.name, r.font.bold, r.font.size = fam, grassetto, Pt(round(e["dim"] * .75, 1))
                        r.font.color.rgb = rgb(col)
                        if e["traccia"]:
                            r._r.get_or_add_rPr().set("spc", str(round(e["traccia"] * 75)))
    percorso.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(percorso))


def salva(tele: list[Tela], cartella: Path, prefisso: str, pptx: str | None = None) -> list[Path]:
    cartella.mkdir(parents=True, exist_ok=True)
    out = []
    for i, t in enumerate(tele, 1):
        p = cartella / f"{prefisso}-{i:02d}.png"
        a_png(t).save(p, optimize=True)
        out.append(p)
    if pptx:
        a_pptx(tele, cartella / pptx)
    return out


def foglio_contatti(tele: list[Tela], percorso: Path, alt=640, colonne=None, margine=16, sfondo="#D9D9D9") -> None:
    """Tutte le slide affiancate in un'unica immagine: serve per le anteprime e i controlli."""
    imgs = [a_png(t) for t in tele]
    imgs = [im.resize((round(im.width * alt / im.height), alt), Image.LANCZOS) for im in imgs]
    colonne = colonne or len(imgs)
    righe = (len(imgs) + colonne - 1) // colonne
    lw = imgs[0].width
    foglio = Image.new("RGB", (margine + colonne * (lw + margine), margine + righe * (alt + margine)), sfondo)
    for i, im in enumerate(imgs):
        foglio.paste(im, (margine + (i % colonne) * (lw + margine), margine + (i // colonne) * (alt + margine)))
    percorso.parent.mkdir(parents=True, exist_ok=True)
    foglio.save(percorso, quality=88)
