"""I due format settimanali delle testimonianze.

Stile: le reference Pinterest di Ross (board «testimonianze») dentro la NUOVA identità di Correre Naturale
(restyling novembre 2026, PDF «nati per correre»): Saira Condensed per i titoli, Rubik per i testi, scritte a mano,
carta, schizzi a matita, adesivi, sfondi verdi sfumati, parola evidenziata nel riquadro verde.
Palette: #49762E · #181F22 · #1B3C09 · #D4FFBA · #EBF8FE · bianco.

- VOCI VERE (format A, testimonianze generiche): sfondo verde sfumato con «VOCI / VERE» gigante, inclinato e
  tagliato dai bordi, adesivi con gli hashtag (reference «rev / iew»).
- IL TEMA (format B, testimonianze per tema): carta con la parola del tema ripetuta tono su tono e il titolo
  al centro in colore, come nelle pagine del restyling e nelle reference «Feedback / testimonial» ripetuti.

Ossatura comune: copertina · una slide per testimonianza (scheda bianca con lo SCREEN ORIGINALE) · chiusura.
Lo screen e l'audio li inserisce Ross: la grafica lascia lo spazio, riferimenti.md dice quale file prendere.
Il testo scritto da noi è fisso e minimo: le parole sono quelle degli allievi."""
from __future__ import annotations

import hashlib
import re
from functools import lru_cache

from PIL import Image

from .dati import RE_SALUTE
from .grafica import RISORSE, Tela, adatta, font, mescola

CW, CH, M = 1080, 1350, 70
V, N, VS, VC, AZ, B = "#49762E", "#181F22", "#1B3C09", "#D4FFBA", "#EBF8FE", "#FFFFFF"
CARTA, CARTA_SCRITTA = "#F5F5F4", "#DCDDD9"
GRIGIO = mescola(N, B, .42)
SEGNAPOSTO = "#F2FEE6"
B2, LOGO = RISORSE / "brand2", RISORSE / "logo"
SCURO = {"voci": True, "tema": False}


@lru_cache(maxsize=16)
def _fondo(nome: str) -> Image.Image:
    return Image.open(B2 / nome).convert("RGB").resize((CW * 2, CH * 2), Image.LANCZOS)


def _schizzo(t: Tela, nome, colore, x, y, w, rot=0):
    f = B2 / "schizzi" / f"{nome}-{colore}.png"
    with Image.open(f) as im:
        h = round(w * im.height / im.width)
    t.immagine(f, x, y, w, h, copri=False)
    if rot:
        t.el[-1]["rot"] = rot
    return h


def _adesivo(t: Tela, cx, cy, testo, rot=0, sfondo=B, colore=VS, bordo=VS, dim=30):
    """Etichetta «adesivo» inclinata, come le pillole del restyling."""
    da = len(t.el)
    w = round(font("S-Bold", dim).getlength(testo.upper()) + 1.5 * len(testo) + 56)
    h = round(dim * 1.16 + 22)
    t.rett(cx - w // 2, cy - h // 2, w, h, sfondo, raggio=h // 2, bordo=bordo, spessore=4 if bordo else 0, ombra=.22)
    t.testo(cx - w // 2, cy - h // 2 + 10, w, testo, dim, colore, peso="S-Bold", allinea="centro", traccia=1.5, maiuscolo=True)
    if rot:
        t.ruota(da, rot, cx, cy)


def _pittogramma(t: Tela, x, y, w, rot=0):
    f = B2 / "pittogramma-adesivo.png"
    with Image.open(f) as im:
        h = round(w * im.height / im.width)
    t.immagine(f, x, y, w, h, copri=False)
    t.el[-1]["rot"] = rot


def _testata(t: Tela, formato, etichetta):
    """Logo in alto a sinistra e nome della rubrica a destra, come nei post del restyling."""
    scuro = SCURO[formato]
    t.immagine(LOGO / ("logo-bianco.png" if scuro else "logo-verde-nero.png"), M - 8, 46, 200, copri=False)
    t.testo(CW - M - 620, 74, 620, etichetta, 30, B if scuro else N, peso="S-Bold", allinea="dx", traccia=2, maiuscolo=True)


def _piede(t: Tela, formato, freccia=True):
    scuro = SCURO[formato]
    t.testo(M, CH - 86, 500, "@correrenaturale", 27, B if scuro else N, peso="R-Medium")
    if freccia:
        d = 76
        t.cerchio(CW - M - d, CH - 112, d, VC if scuro else V)
        t.freccia(CW - M - d + 21, CH - 112 + 22, 34, 32, "dx", VS if scuro else B)


# ── sfondi ───────────────────────────────────────────────────────────────────
def _sfondo_voci(numero: int, adesivi=False) -> Tela:
    """Verde sfumato (gli «Sfondi CN») con VOCI / VERE gigante, inclinato e tagliato dai bordi."""
    t = Tela(CW, CH, VS)
    t.foto_sfondo(_fondo(f"sfumatura-{(numero - 1) % 6 + 1}.jpg"))
    t.testo(-250, 120, 1600, "VOCI", 720, VC, peso="S-Black", inter=.86, rot=-13)
    t.testo(-110, 700, 1600, "VERE", 720, VC, peso="S-Black", inter=.86, rot=-13, allinea="dx")
    t.rett(0, 0, CW, 132, VS)            # fascia pulita per il logo
    t.rett(0, CH - 122, CW, 122, VS)     # e per il piè di pagina
    if adesivi:
        _adesivo(t, 250, 1150, "#testimonianze", rot=-13)
        _adesivo(t, 868, 216, "#correrenaturale", rot=-13, sfondo=VS, colore=VC, bordo=VC)
    return t


def _titolo_blocco(t: Tela, x, y, larg, righe, colore, box, box_testo):
    """Titolo «a blocco»: ogni riga larga uguale; la riga con gli *asterischi* sta nel riquadro."""
    for r, pulita, dim, h in _blocco(righe, larg):
        if "*" in r:   # il riquadro sale un po' sopra la riga: gli accenti delle maiuscole restano dentro
            y += round(h * .08)
            t.rett(x - 14, y - round(h * .06), larg + 28, round(h * 1.04), box, raggio=10)
        t.testo(x, y, larg + 40, pulita, dim, box_testo if "*" in r else colore, peso="S-Black", inter=.9)
        y += h
    return y


def _riga_ripetuta(t: Tela, testo, y, dim, colore, sfasa=0):
    passo = font("S-Black", dim).getlength(testo) + dim * .24
    x = -sfasa
    while x < CW:
        t.testo(round(x), y, round(passo), testo, dim, colore, peso="S-Black", inter=.9)
        x += passo


def _sfondo_tema(parola: str) -> Tela:
    """Carta con la parola del tema ripetuta tono su tono, fra testata e piè di pagina."""
    t = Tela(CW, CH, CARTA)
    t.foto_sfondo(_fondo("carta.jpg"))
    parola = parola.upper()
    dim = 250
    while font("S-Black", dim).getlength(parola) > 760 and dim > 120:
        dim -= 6
    passo, y, k = round(dim * .9), 168, 0
    while y + passo <= CH - 128:
        _riga_ripetuta(t, parola, y, dim, CARTA_SCRITTA, sfasa=(k % 2) * dim * .9 + 30)
        y += passo
        k += 1
    return t


# ── scheda con lo screen ─────────────────────────────────────────────────────
def _segnaposto(t: Tela, x, y, w, h, righe, immagine=None):
    t.rett(x, y, w, h, SEGNAPOSTO, raggio=24, bordo=mescola(SEGNAPOSTO, V, .35), spessore=3)
    if immagine:   # solo per l'anteprima: uno screen di prova dentro il riquadro
        with Image.open(immagine) as im:
            r = min((w - 12) / im.width, (h - 12) / im.height)
            iw, ih = round(im.width * r), round(im.height * r)
        t.immagine(immagine, x + (w - iw) // 2, y + 6, iw, ih, raggio=18, copri=False)
        return
    t.cerchio(x + w // 2 - 48, y + h // 2 - 176, 96, V)
    t.freccia(x + w // 2 - 19, y + h // 2 - 156, 38, 54, "giu", B)
    yy = y + h // 2 - 52
    for k, r in enumerate(righe):
        if k == 0:
            yy += t.testo(x + 30, yy, w - 60, r, 52, VS, peso="S-Black", allinea="centro", inter=1.05, maiuscolo=True) + 14
        else:
            yy += t.testo(x + 30, yy, w - 60, r, 25, GRIGIO, peso="R-Medium", allinea="centro", inter=1.3) + 4


def _avatar(t: Tela, x, y, d, firma):
    t.cerchio(x, y, d, V)
    lettera = (firma or "").strip()[:1].upper() or "“"
    dim = d * .6
    t.testo(x, round(y + (d - dim * .96) / 2), d, lettera, dim, B, peso="S-Black", allinea="centro", inter=.96)


def slide_testimonianza(formato, parola, numero, i, n, voce: dict, anteprima_screen=None) -> Tela:
    """voce: firma, contesto, frase (citazione esatta), rif (righe del segnaposto)."""
    t = _sfondo_voci(numero) if formato == "voci" else _sfondo_tema(parola)
    _testata(t, formato, f"Voci vere · {i - 1} di {n - 2}" if formato == "voci" else f"Il tema · {parola}")
    x, y, w, h = 140, 204, 800, 900
    t.rett(x, y, w, h, B, raggio=40, ombra=.36)
    # intestazione: iniziale, nome, gara
    _avatar(t, x + 36, y + 32, 88, voce.get("firma"))
    t.testo(x + 146, y + 30, w - 190, voce.get("firma") or "Un allievo", 50, N, peso="S-Black", maiuscolo=True, inter=1)
    t.testo(x + 146, y + 84, w - 190, voce.get("contesto") or "allievo Correre Naturale", 26, GRIGIO, peso="R-Regular")
    # frase chiave dentro la scheda, sotto lo screen
    zona = 0
    if voce.get("frase"):
        q = "«" + voce["frase"] + "»"
        for dim in (36, 33, 30, 27, 25):
            hf = t.misura(w - 96, q, dim, "R-Bold", 1.24)
            if hf <= 140:
                break
        zona = hf + 40
        t.testo(x + 48, y + h - 32 - hf, w - 96, q, dim, N, peso="R-Bold", allinea="centro", inter=1.24)
    _segnaposto(t, x + 32, y + 144, w - 64, h - 144 - 32 - zona, voce["rif"], immagine=anteprima_screen)
    # appunto a mano e schizzo, fuori dalla scheda
    chiaro = SCURO[formato]
    da = len(t.el)                         # appunto a mano su un foglietto, leggermente storto
    t.rett(x - 20, y + h + 26, 470, 78, VS if chiaro else B, raggio=14, ombra=.25)
    t.testo(x - 20, y + h + 32, 470, "parole sue, non nostre!", 60, VC if chiaro else N, peso="Mano", allinea="centro", inter=1)
    t.ruota(da, -3, x + 215, y + h + 65)
    _schizzo(t, "passi", "chiaro" if chiaro else "verde", 700, y + h + 14, 150, rot=-8)
    _pittogramma(t, x + w - 104, y - 58, 110, rot=12)
    _piede(t, formato)
    return t


def _lettore(t: Tela, x, y, w, audio: dict):
    """Lettore audio: la grafica è pronta, l'audio originale si monta sopra."""
    h, d = 216, 150
    t.rett(x, y, w, h, SEGNAPOSTO, raggio=32, bordo=mescola(SEGNAPOSTO, V, .35), spessore=3)
    t.cerchio(x + 30, y + 33, d, V)
    t.triangolo(x + 30 + round(d * .39), y + 33 + round(d * .28), round(d * .34), round(d * .44), B)
    x0, x1 = x + 30 + d + 30, x + w - 34
    t.testo(x0, y + 26, x1 - x0, audio.get("firma") or "Dai nostri allievi", 44, N, peso="S-Black", maiuscolo=True, inter=1)
    t.testo(x1 - 300, y + 36, 300, "audio originale", 24, GRIGIO, peso="R-Regular", allinea="dx")
    n = 30
    passo = (x1 - x0) / n
    seme = hashlib.sha256(str(audio.get("id", "")).encode()).digest()
    for i in range(n):
        v = .22 + .78 * ((seme[i % 32] / 255) * .6 + .4 * abs(((i * 7) % 11) - 5) / 5)
        hh = max(8, round(84 * v))
        t.rett(round(x0 + i * passo), y + 92 + (84 - hh) // 2, max(6, round(passo * .55)), hh, V if i < n * .36 else mescola(SEGNAPOSTO, V, .4), raggio=4)
    t.testo(x0, y + h - 40, x1 - x0 + 20, audio["rif"], 20, GRIGIO, peso="R-Medium")


def _barra_commento(t: Tela, x, y, w, parola, invito, col_invito):
    hi = t.testo(x + 6, y, w, invito, 30, col_invito, peso="S-Bold", traccia=2.5, maiuscolo=True) + 14
    h, d = 128, 96
    t.rett(x, y + hi, w, h, B, raggio=h // 2, bordo=VS, spessore=4, ombra=.25)
    t.cerchio(x + 16, y + hi + 16, d, V)
    ph = round(d * .62)
    t.immagine(LOGO / "pittogramma-bianco.png", round(x + 16 + (d - ph * 340 / 563) / 2), round(y + hi + 16 + (d - ph) / 2), round(ph * 340 / 563), ph, copri=False)
    t.testo(x + 16 + d + 26, y + hi + 22, w - d * 2 - 90, parola, 84, N, peso="S-Black", traccia=3, inter=1)
    t.cerchio(x + w - 16 - d, y + hi + 16, d, V)
    t.freccia(x + w - 16 - d + 29, y + hi + 16 + 24, 38, 48, "su", B)
    return hi + h


# ── format A · VOCI VERE ─────────────────────────────────────────────────────
def copertina_voci(numero, voci: list[dict], audio: dict | None = None) -> Tela:
    t = _sfondo_voci(numero, adesivi=True)
    _testata(t, "voci", f"Voci vere · N° {numero:02d}")
    x, w = 130, 820
    h = 730 if audio else 640
    y = (CH - h) // 2 + 10
    t.rett(x, y, w, h, B, raggio=42, ombra=.4)
    t.testo(x + 54, y + 30, w - 108, "questa settimana:", 70, V, peso="Mano", rot=-2, inter=1)
    yy = _titolo_blocco(t, x + 56, y + 122, w - 112, ["Cosa ci scrivono", "*i nostri allievi*"], N, V, B) + 30
    t.testo(x + 54, yy, w - 108, "Messaggi veri, così come ci sono arrivati.", 33, GRIGIO, peso="R-Regular", inter=1.25)
    if audio:
        _lettore(t, x + 44, y + h - 216 - 44, w - 88, audio)
    else:
        for k, v in enumerate(voci[:6]):
            t.cerchio(x + 48 + k * 98, y + h - 152, 116, B)
            _avatar(t, x + 54 + k * 98, y + h - 146, 104, v.get("firma"))
    _pittogramma(t, x + w - 120, y - 70, 130, rot=12)
    _adesivo(t, x + w - 150, y + h + 6, "scorri  →", rot=-6, sfondo=VC, colore=VS, bordo=VS, dim=34)
    _piede(t, "voci", freccia=False)
    return t


def chiusura_voci(numero, n, parola_cta) -> Tela:
    t = _sfondo_voci(numero, adesivi=True)
    _testata(t, "voci", "Voci vere · e tu?")
    x, w, h = 130, 820, 800
    y = (CH - h) // 2 + 10
    t.rett(x, y, w, h, N, raggio=42, ombra=.4)
    t.testo(x + 54, y + 30, w - 108, "e adesso tocca a te:", 70, VC, peso="Mano", rot=-2, inter=1)
    yy = _titolo_blocco(t, x + 56, y + 122, w - 112, ["La prossima storia", "*può essere la tua*"], B, VC, VS) + 30
    yy += t.testo(x + 54, yy, w - 108, f"Commenta {parola_cta}: ti scriviamo noi per capire insieme da dove partire con il coaching personalizzato.",
                  32, mescola(B, N, .12), peso="R-Regular", inter=1.34) + 34
    _barra_commento(t, x + 44, yy, w - 88, parola_cta, "Scrivi nei commenti", VC)
    _pittogramma(t, x + w - 120, y - 70, 130, rot=12)
    _piede(t, "voci", freccia=False)
    return t


# ── format B · IL TEMA ───────────────────────────────────────────────────────
def _blocco(righe: list[str], larg: int):
    """Corpo e altezza di ogni riga perché tutte abbiano la stessa larghezza (titolo «a blocco» del restyling)."""
    out = []
    for r in righe:
        pulita = r.replace("*", "").upper()
        dim = 60
        while font("S-Black", dim + 4).getlength(pulita) <= larg and dim < 330:
            dim += 4
        out.append((r, pulita, dim, round(dim * .9)))
    return out


def _titolo_a_blocchi(t: Tela, righe: list[str], yc: int, larg=660, sopra="", alto=168, basso=CH - 128):
    """Il titolo ripetuto su tutta la slide in grigio carta; al centro la copia a colori (verde / nero / verde),
    con la riga segnata da *asterischi* nel riquadro verde. `sopra` = appunto scritto a mano."""
    bl = _blocco(righe, larg)
    hb = sum(h for *_, h in bl)
    x0 = (CW - larg) // 2
    y0 = yc - hb // 2
    for gy in range(-3, 4):
        for gx in (-1, 0, 1):
            if gx == 0 and gy == 0:
                continue
            y = y0 + gy * (hb + 6)
            for r, pulita, dim, h in bl:
                if y >= alto and y + h <= basso:
                    t.testo(x0 + gx * (larg + 44), y, larg + 40, pulita, dim, CARTA_SCRITTA, peso="S-Black", inter=.9)
                y += h
    y = y0
    for k, (r, pulita, dim, h) in enumerate(bl):
        if "*" in r:
            t.rett(x0 - 16, y - round(h * .02), larg + 32, round(h * 1.0), V, raggio=10)
            t.testo(x0, y, larg + 40, pulita, dim, B, peso="S-Black", inter=.9)
        else:
            t.testo(x0, y, larg + 40, pulita, dim, N if k % 2 else V, peso="S-Black", inter=.9)
        y += h
    if sopra:
        t.testo(x0 - 30, y0 - 112, 820, sopra, 84, N, peso="Mano", rot=-4, inter=1)
    return y0, hb


def copertina_tema(numero, tema: dict, n_voci: int) -> Tela:
    t = Tela(CW, CH, CARTA)
    t.foto_sfondo(_fondo("carta.jpg"))
    _testata(t, "tema", f"Il tema · N° {numero:02d}")
    y0, hb = _titolo_a_blocchi(t, tema["righe"], CH // 2 - 10, sopra="ti succede?")
    _adesivo(t, CW // 2 + 40, y0 + hb + 62, f"{n_voci} allievi raccontano com'è andata", rot=-3, dim=32)
    _pittogramma(t, CW // 2 + 250, y0 - 150, 124, rot=14)
    _schizzo(t, "orme", "verde", 120, y0 + hb + 110, 120, rot=-12)
    _schizzo(t, "raggi", "scuro", CW // 2 - 372, y0 - 20, 54, rot=200)
    _piede(t, "tema")
    return t


def chiusura_tema(numero, tema: dict, n, parola_cta) -> Tela:
    t = Tela(CW, CH, CARTA)
    t.foto_sfondo(_fondo("carta.jpg"))
    _testata(t, "tema", f"Il tema · {tema['parola']}")
    y0, hb = _titolo_a_blocchi(t, ["La prossima storia", "può essere", "*la tua*"], 560, larg=520, sopra="e adesso tocca a te:", basso=930)
    x, w = 110, 860
    t.rett(x, 962, w, 250, B, raggio=40, ombra=.3)
    _barra_commento(t, x + 40, 992, w - 80, parola_cta, "Ti ritrovi? Scrivi nei commenti", V)
    _pittogramma(t, CW // 2 + 250, y0 + 40, 116, rot=14)
    _piede(t, "tema", freccia=False)
    return t


# ── testi di servizio ────────────────────────────────────────────────────────
GARA = re.compile(r"marato|mezza|trail|ultra|passatore|\bkm\b|\d+\s?k\b|gara|triathlon|ironman|10 ?000|staffetta|corsa|run\b|half|cross", re.I)


def contesto(t) -> str:
    """Una riga breve accanto al nome: SOLO la gara o la distanza. La colonna «Evento / Contesto» contiene anche
    note private (salute, famiglia, lavoro) che non devono mai uscire: si usa solo se parla di una gara."""
    ev = re.sub(r"\s*\(.*?\)", "", t.evento or "").strip(" .,-")
    if (ev and len(ev) <= 34 and GARA.search(ev) and not RE_SALUTE.search(ev)
            and not re.search(r"salute|malat|figli|famiglia|lavor|lutto|ospedal|operaz|diagnos|intervent|terap|farmac|osteopat|fisio|"
                              r"medic|controllo|\bRS\b|\bCTE\b|running school|autonomia", ev, re.I)):
        return ev
    tipo = t.tipo or ""
    return tipo.replace("Gara - ", "") if tipo.startswith("Gara - ") else ""
