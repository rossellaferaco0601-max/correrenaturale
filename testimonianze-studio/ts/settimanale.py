"""I due format settimanali delle testimonianze (stile delle reference Pinterest di Ross, 16/12/2026).

- VOCI   (format A): testimonianze generiche. Sfondo verde con «vo / ci» gigante color crema tagliato dal bordo.
- IL TEMA (format B): testimonianze raggruppate per tema. Sfondo crema con la parola del tema ripetuta, tono su tono.

Le due serie hanno la stessa ossatura, così si riconoscono come una famiglia:
copertina · una slide per testimonianza (scheda bianca con lo SCREEN ORIGINALE, nome e contesto sopra, frase chiave sotto) · chiusura.
Lo screen e l'audio li inserisce Ross: qui la grafica lascia lo spazio con scritto cosa mettere, e riferimenti.md
dice esattamente quale file prendere (ID, riga del foglio, nome file, link Drive e Slack).
Il testo scritto da noi è fisso e minimo: le parole sono quelle degli allievi."""
from __future__ import annotations

import re

from PIL import Image

from .dati import RE_SALUTE
from .grafica import AZZURRO, BIANCO, CREMA, NERO, VERDE, Tela, adatta, font, mescola
from .modelli import CH, CW, GRIGIO, M, _avatar, _barra_commento, _lettore, _piede_c

SFONDO = {"voci": VERDE, "tema": CREMA}
SCURO = {"voci": True, "tema": False}
SEGNAPOSTO = "#ECE8DC"


# ── sfondi ───────────────────────────────────────────────────────────────────
def _sfondo_voci(t: Tela):
    """«vo / ci» gigante tagliato dai bordi, virgolette e etichette ruotate (reference «rev / iew»)."""
    c = CREMA
    t.testo(-90, -300, 1400, "vo", 860, c, peso="Black", inter=1)
    t.testo(-1400 + CW + 60, 560, 1400, "ci", 860, c, peso="Black", inter=1, allinea="dx")
    # etichette ruotate, nelle zone verdi lungo i bordi (il centro del riquadro è il centro della rotazione)
    t.testo(64 - 260, 555 - 26, 520, "#testimonianze", 44, CREMA, peso="Black", rot=-90, allinea="centro", traccia=2)
    t.testo(CW - 62 - 230, 250 - 23, 460, "#correrenaturale", 40, CREMA, peso="Black", rot=90, allinea="centro", traccia=2)


def _sfondo_tema(t: Tela, parola: str):
    """La parola del tema ripetuta su tutta la slide, tono su tono (reference «testimonial / Feedback» ripetuti)."""
    tinta = mescola(CREMA, VERDE, .17)
    parola = parola.upper()
    dim = 300
    while font("Black", dim).getlength(parola) < CW * 1.05 and dim < 460:
        dim += 10
    while font("Black", dim).getlength(parola) > CW * 1.45 and dim > 150:
        dim -= 10
    passo = round(dim * .86)
    for k, y in enumerate(range(-round(dim * .35), CH, passo)):
        t.testo(-40 - (k % 2) * 90, y, CW * 2, parola, dim, tinta, peso="Black", inter=1)


def sfondo(formato: str, parola: str = "") -> Tela:
    t = Tela(CW, CH, SFONDO[formato])
    _sfondo_voci(t) if formato == "voci" else _sfondo_tema(t, parola)
    return t


# ── scheda centrale ──────────────────────────────────────────────────────────
def _scheda(t: Tela, formato, x, y, w, h, colore=BIANCO):
    """Scheda con due schede impilate dietro (reference 05 e 13)."""
    dietro = mescola(VERDE, BIANCO, .3) if formato == "voci" else mescola(CREMA, VERDE, .3)
    t.rett(x + 60, y + 56, w - 120, h, mescola(dietro, BIANCO, .35), raggio=46)
    t.rett(x + 30, y + 28, w - 60, h, dietro, raggio=46)
    t.rett(x, y, w, h, colore, raggio=46, ombra=.3)


def _segnaposto(t: Tela, x, y, w, h, righe: list[str], immagine=None):
    """Spazio per lo screen originale. Con `immagine` (solo anteprima) ci mette dentro uno screen di prova."""
    if immagine:
        with Image.open(immagine) as im:
            r = min(w / im.width, h / im.height)
            iw, ih = round(im.width * r), round(im.height * r)
        t.rett(x, y, w, h, SEGNAPOSTO, raggio=26)
        t.immagine(immagine, x + (w - iw) // 2, y, iw, ih, raggio=22, copri=False)
        return
    t.rett(x, y, w, h, SEGNAPOSTO, raggio=26)
    t.cerchio(x + w // 2 - 46, y + h // 2 - 170, 92, mescola(SEGNAPOSTO, NERO, .12))
    t.freccia(x + w // 2 - 18, y + h // 2 - 150, 36, 52, "giu", BIANCO)
    yy = y + h // 2 - 50
    for k, r in enumerate(righe):
        dim = 36 if k == 0 else 26
        yy += t.testo(x + 30, yy, w - 60, r, dim, GRIGIO if k else mescola(NERO, BIANCO, .3), peso="Black" if k == 0 else "SemiBold",
                      allinea="centro", inter=1.25) + (16 if k == 0 else 6)


def _etichetta_nome(t: Tela, cx, y, testo):
    return t.pillola(cx, y, testo, 28, NERO, BIANCO, traccia=2, centro=True, ombra=.25)


# ── slide ────────────────────────────────────────────────────────────────────
def slide_testimonianza(formato, parola, i, n, voce: dict, anteprima_screen=None) -> Tela:
    """voce: firma, contesto, frase (citazione esatta), rif (righe del segnaposto)."""
    t = sfondo(formato, parola)
    x, y, w, h = 130, 150, 820, 1020
    _scheda(t, formato, x, y, w, h)
    zona_frase = 0
    if voce.get("frase"):   # la frase chiave sta DENTRO la scheda, sotto lo screen: si legge sempre
        q = "«" + voce["frase"] + "»"
        for dim in (40, 37, 34, 31, 28):
            hf = t.misura(w - 100, q, dim, "Bold", 1.22)
            if hf <= 150:
                break
        zona_frase = hf + 44
        t.testo(x + 50, y + h - 34 - hf, w - 100, q, dim, NERO, peso="Bold", allinea="centro", inter=1.22)
    _segnaposto(t, x + 34, y + 58, w - 68, h - 92 - zona_frase, voce["rif"], immagine=anteprima_screen)
    _etichetta_nome(t, CW // 2, y - 30, " · ".join(p for p in (voce.get("firma") or "Un allievo", voce.get("contesto")) if p))
    _piede_c(t, i, n, SCURO[formato])
    return t


def copertina(formato, parola, numero, titolo, sotto, voci: list[dict], audio: dict | None = None) -> Tela:
    t = sfondo(formato, parola)
    x, w = 110, 860
    h = 760 if audio else 700
    y = (CH - h) // 2 - 10
    _scheda(t, formato, x, y, w, h)
    pill = f"Voci · N° {numero:02d}" if formato == "voci" else f"Il tema · N° {numero:02d}"
    t.pillola(x + 56, y + 56, pill, 28, VERDE, BIANCO, traccia=3)

    def dis(tt, s, yy):
        yy += tt.testo(x + 56, yy, w - 112, titolo, 84 * s, NERO, peso="Black", enfasi=NERO, marca=AZZURRO, inter=1.06) + round(24 * s)
        return yy + tt.testo(x + 56, yy, w - 112, sotto, 38 * s, GRIGIO, peso="SemiBold", inter=1.25)

    basso = y + h - (330 if audio else 210)
    adatta(t, dis, y + 140, basso, scale=[1.3, 1.2, 1.1, 1, .93, .86, .8, .74, .68])
    if audio:
        _lettore(t, 1, x + 40, y + h - 300, w - 80, audio, ombra=.15)
        t.testo(x + 40, y + h - 82, w - 80, audio["rif"], 24, GRIGIO, peso="SemiBold", allinea="centro")
    else:
        for k, v in enumerate(voci[:6]):
            _avatar(t, x + 56 + k * 96, y + h - 164, 108, v, bordo=BIANCO)
    t.pillola(CW // 2, y + h + 70, "Scorri  →", 30, NERO if not SCURO[formato] else CREMA, BIANCO if not SCURO[formato] else VERDE,
              traccia=3, centro=True)
    return t


def chiusura(formato, parola, n, parola_cta="CORRO") -> Tela:
    t = sfondo(formato, parola)
    x, w, h = 110, 860, 780
    y = (CH - h) // 2 - 20
    _scheda(t, formato, x, y, w, h, colore=NERO if formato == "voci" else VERDE)
    marca, enf = (AZZURRO, NERO) if formato == "voci" else (CREMA, VERDE)
    t.pillola(x + 56, y + 56, "E tu?", 28, marca, enf, traccia=3)

    def dis(tt, s, yy):
        yy += tt.testo(x + 56, yy, w - 112, "La prossima storia può essere *la tua*.", 84 * s, BIANCO, peso="Black", enfasi=enf, marca=marca, inter=1.06) + round(30 * s)
        yy += tt.testo(x + 56, yy, w - 112, f"Commenta {parola_cta}: ti scriviamo noi per capire insieme da dove partire con il coaching personalizzato.",
                       38 * s, CREMA, inter=1.3) + round(46 * s)
        return yy + _barra_commento(tt, s, x + 46, yy, w - 92, parola_cta)

    adatta(t, dis, y + 140, y + h - 50, centra=True, scale=[1, .94, .88, .82, .76])
    _piede_c(t, n, n, SCURO[formato])
    return t


# ── testi di servizio ────────────────────────────────────────────────────────
GARA = re.compile(r"marato|mezza|trail|ultra|passatore|\bkm\b|\d+\s?k\b|gara|triathlon|ironman|10 ?000|staffetta|corsa|run\b|half|cross", re.I)


def contesto(t) -> str:
    """Una riga breve sopra la scheda: SOLO la gara o la distanza. La colonna «Evento / Contesto» contiene anche
    note private (salute, famiglia, lavoro) che non devono mai uscire: si usa solo se parla di una gara."""
    ev = re.sub(r"\s*\(.*?\)", "", t.evento or "").strip(" .,-")
    if (ev and len(ev) <= 34 and GARA.search(ev) and not RE_SALUTE.search(ev)
            and not re.search(r"salute|malat|figli|lavor|lutto|ospedal|operaz|diagnos|intervent|terap|farmac", ev, re.I)):
        return ev
    tipo = t.tipo or ""
    return tipo.replace("Gara - ", "") if tipo.startswith("Gara - ") else ""
