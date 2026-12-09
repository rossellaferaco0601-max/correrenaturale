"""Modelli grafici dedicati alle testimonianze: caroselli (1080×1350) e stories (1080×1920).
Ogni modello riceve il contenuto già controllato e restituisce una lista di Tele.

Il formato è uno solo e riconoscibile, qualunque sia il modello:
- COPERTINA: il problema nel titolo (parola chiave con l'evidenziatore) e, sotto, il messaggio di chi l'ha vissuto.
  Se la testimonianza ha un audio, al posto del messaggio c'è il lettore: l'audio originale si monta sopra dopo.
- SLIDE INTERNE: barra di avanzamento in alto, tappa numerata, freccia «continua» in basso; cambia solo il modo
  di mostrare le citazioni (schermata, virgolette, prima/dopo, percorso, voci).
- CHIUSURA: la parola chiave scritta dentro una barra «commento».

Foto: solo quelle in assets/foto (nessun volto), in bicromia scura dietro copertina e chiusura."""
from __future__ import annotations

import hashlib

from .grafica import (AZZURRO, BIANCO, CREMA, NERO, RISORSE, VERDE, Tela, adatta, bicromia, font, mescola)

CW, CH = 1080, 1350  # carosello 4:5
SW, SH = 1080, 1920  # storia 9:16
S_ALTO, S_BASSO = 280, 1470  # zona sicura delle stories (sopra e sotto c'è l'interfaccia di Instagram)
M = 84
LOGO = RISORSE / "logo"
GRIGIO = mescola(NERO, BIANCO, .45)

ETICHETTE = {"problema": "Il problema", "difficolta": "La difficoltà", "soluzione": "Il metodo",
             "risultato": "Il risultato", "sintesi": "In breve", "cta": "E tu?"}

MODELLI = {
    "C-schermo": dict(formato="carosello", nome="Schermata del messaggio", famiglia="schermo",
                      richiede="Le citazioni compaiono come schermate di messaggio: almeno 3 elementi dopo la copertina hanno una citazione."),
    "C-virgolette": dict(formato="carosello", nome="Virgolette", famiglia="virgolette",
                         richiede="La citazione è protagonista: almeno 2 elementi con una citazione; un elemento può avere solo la citazione (titolo e testo vuoti)."),
    "C-primadopo": dict(formato="carosello", nome="Prima / Dopo", famiglia="primadopo",
                        richiede="Esattamente un elemento (ruolo «risultato» o «soluzione») con i campi «prima» e «dopo» compilati (max 110 caratteri l'uno, fatti presi dalla testimonianza) e titolo/testo vuoti."),
    "C-percorso": dict(formato="carosello", nome="Il percorso", famiglia="percorso",
                       richiede="Ogni elemento è una tappa in ordine di tempo: titoli brevi che fanno avanzare la storia."),
    "C-voci": dict(formato="carosello", nome="Voci a confronto", famiglia="voci", solo_unita=True,
                   richiede="Solo per storia unita: ogni allievo ha almeno una citazione; un elemento può affiancare 2-3 citazioni brevi (max 150 caratteri l'una) di allievi diversi."),
    "S-schermo": dict(formato="stories", nome="Schermata del messaggio", famiglia="schermo",
                      richiede="Le citazioni compaiono come schermate di messaggio: ogni storia centrale ha una citazione."),
    "S-messaggio": dict(formato="stories", nome="Messaggio e risposta", famiglia="messaggio",
                        richiede="Le citazioni compaiono come messaggi ricevuti; il campo «testo» è la risposta/commento di Correre Naturale (max 160 caratteri)."),
    "S-virgolette": dict(formato="stories", nome="Virgolette", famiglia="virgolette",
                         richiede="Una citazione grande per storia nelle storie centrali (max 180 caratteri)."),
    "S-tappe": dict(formato="stories", nome="Tappe", famiglia="percorso",
                    richiede="Ogni storia è una tappa in ordine di tempo, titoli brevi."),
    "S-voci": dict(formato="stories", nome="Voci a confronto", famiglia="voci", solo_unita=True,
                   richiede="Solo per storia unita: nelle storie centrali 1-2 citazioni brevi di allievi diversi (max 150 caratteri l'una)."),
}

# Copertina e chiusura: sei combinazioni che ruotano. «foto» = foto in bicromia scura; «tinta» = colore pieno del brand.
TEMI = [
    dict(tipo="foto", tit=BIANCO, marca=AZZURRO, enf=NERO, pill=(AZZURRO, NERO), scuro=True),
    dict(tipo="tinta", bg=VERDE, tit=BIANCO, marca=CREMA, enf=VERDE, pill=(CREMA, VERDE), scuro=True),
    dict(tipo="foto", tit=BIANCO, marca=CREMA, enf=NERO, pill=(CREMA, NERO), scuro=True),
    dict(tipo="tinta", bg=CREMA, tit=NERO, marca=VERDE, enf=BIANCO, pill=(VERDE, BIANCO), scuro=False),
    dict(tipo="foto", tit=BIANCO, marca=BIANCO, enf=VERDE, pill=(BIANCO, VERDE), scuro=True),
    dict(tipo="tinta", bg=AZZURRO, tit=NERO, marca=VERDE, enf=BIANCO, pill=(BIANCO, VERDE), scuro=False),
]
ORIGINI = (("recension", "dalla sua recensione"), ("lettera", "dalla sua lettera"), ("commento", "dal suo commento"),
           ("post", "dal suo post"))


def origine(tipo: str) -> str:
    return next((v for k, v in ORIGINI if (tipo or "").lower().startswith(k)), "dal suo messaggio")


# ── pezzi comuni ─────────────────────────────────────────────────────────────
def _tema(con, ctx):
    k = ctx.get("tema")
    if k is None:
        k = sum(ord(ch) for ch in "".join(con.get("ids") or ["x"]))
    return k, TEMI[k % len(TEMI)]


def _foto(k, ctx):
    foto = sorted((RISORSE / "foto").glob("*.jpg")) if ctx.get("usa_foto", True) else []
    return str(foto[k % len(foto)]) if foto else None


def _tinta(W, H, bg, k, ctx) -> Tela:
    """Fondo a colore pieno con la foto appena accennata, tono su tono: dà profondità senza togliere leggibilità."""
    t = Tela(W, H, bg)
    f = _foto(k, ctx)
    if f:
        scuro = bg in (VERDE, NERO)
        t.foto_sfondo(bicromia(f, W, H, scuro=mescola(bg, NERO, .26 if scuro else .07), chiaro=mescola(bg, BIANCO, .05 if scuro else .4),
                               velo=0, velo_alto=0))
    return t


def _sfondo(W, H, T, k, ctx) -> Tela:
    if T["tipo"] == "tinta":
        return _tinta(W, H, T["bg"], k, ctx)
    t = Tela(W, H, NERO)
    f = _foto(k, ctx)
    if f:
        t.foto_sfondo(bicromia(f, W, H))
    return t


def _virgolette(t: Tela, x, y, alt, colore):
    """Virgolette grandi: (x, y) è l'angolo in alto a sinistra del segno, alt la sua altezza."""
    l, tp, r, b = font("Black", 100).getbbox("“")
    dim = alt / (b - tp) * 100
    asc, desc = font("Black", dim).getmetrics()
    t.testo(round(x - l * dim / 100), round(y - tp * dim / 100 - (dim - asc - desc) / 2), round(dim), "“", dim, colore,
            peso="Black", inter=1)


def _barra(t: Tela, i, n, scuro):
    """Barra di avanzamento in alto: un segmento per slide."""
    gap = 8
    w = (CW - 2 * M - gap * (n - 1)) / n
    acceso = BIANCO if scuro else VERDE
    spento = mescola(NERO, BIANCO, .32) if scuro else mescola(t.sfondo, NERO, .14)
    for k in range(n):
        t.rett(round(M + k * (w + gap)), 56, round(w), 6, acceso if k < i else spento, raggio=3)


def _piede_c(t: Tela, i, n, scuro, colore=None, freccia=True):
    """Piè di pagina del carosello: pittogramma, profilo e freccia «continua»."""
    col = colore or (BIANCO if scuro else NERO)
    t.immagine(LOGO / ("pittogramma-bianco.png" if scuro else "pittogramma-verde.png"), M, CH - 108, 34, copri=False)
    t.testo(M + 52, CH - 96, 400, "@correrenaturale", 28, col, peso="SemiBold")
    if freccia and i < n:
        d = 72
        t.cerchio(CW - M - d, CH - 120, d, BIANCO if scuro else VERDE)
        t.freccia(CW - M - d + 19, CH - 120 + 21, 34, 30, "dx", NERO if scuro else BIANCO)


def _piede_s(t: Tela, scuro, colore=None, x=M):
    col = colore or (BIANCO if scuro else NERO)
    t.immagine(LOGO / ("pittogramma-bianco.png" if scuro else "pittogramma-verde.png"), x, S_BASSO + 22, 34, copri=False)
    t.testo(x + 52, S_BASSO + 34, 400, "@correrenaturale", 28, col, peso="SemiBold")


def _etichetta(el):
    return (el.get("etichetta") or ETICHETTE.get(el["ruolo"], "")).strip()


def _tappa(t: Tela, i, el, y=104, sfondo=VERDE, col=BIANCO):
    """Etichetta numerata in alto: «03 · Il metodo»."""
    lab = _etichetta(el)
    return t.pillola(M, y, f"{i:02d}" + (f"  ·  {lab}" if lab else ""), 28, sfondo, col, traccia=3)


def _firma(c):
    return "— " + (c.get("firma") or "dai messaggi dei nostri allievi")


def _avatar(t: Tela, x, y, d, c, sfondo=VERDE, col=BIANCO, bordo=None):
    """Cerchio con l'iniziale del nome (o le virgolette se la testimonianza è anonima)."""
    if bordo:
        t.cerchio(x - 6, y - 6, d + 12, bordo)
    t.cerchio(x, y, d, sfondo)
    lettera = (c.get("firma") or "").strip()[:1].upper()
    if lettera:
        dim = d * .56
        t.testo(x, round(y + (d - dim * 1.16) / 2), d, lettera, dim, col, peso="Black", allinea="centro")
    else:
        _virgolette(t, x + d * .3, y + d * .36, d * .28, col)


def _schermo(t: Tela, s, x, y, w, cit: list, dim=42, ombra=.2):
    """Finestra di messaggio in stile brand (non imita nessuna app): intestazione con iniziale e nome, poi una
    nuvoletta per citazione, con la frase chiave in evidenza. Restituisce l'altezza."""
    c0 = cit[0]
    pad, d, rb = round(34 * s), round(76 * s), round(28 * s)
    testa = pad + d + round(26 * s)
    tw = w - pad * 2 - rb * 2
    alt = [t.misura(tw, c["testo"], dim * s, "Regular", 1.3, peso_enfasi="Bold") + rb * 2 for c in cit]
    H = testa + sum(alt) + round(16 * s) * (len(cit) - 1) + pad
    t.rett(x, y, w, H, BIANCO, raggio=46, ombra=ombra)
    _avatar(t, x + pad, y + pad, d, c0)
    t.testo(x + pad + d + round(22 * s), y + pad + round(3 * s), w - pad * 2 - d - 30, c0.get("firma") or "Dai nostri allievi", 35 * s, NERO, peso="Bold")
    t.testo(x + pad + d + round(22 * s), y + pad + round(44 * s), w - pad * 2 - d - 30, c0.get("origine") or "dal suo messaggio", 25 * s, GRIGIO)
    yy = y + testa
    for c, h in zip(cit, alt):
        t.rett(x + pad, yy, w - pad * 2, h, CREMA, raggio=30)
        t.rett(x + pad, yy + h - 30, 30, 30, CREMA)   # angolo vivo: la «coda» del messaggio
        t.testo(x + pad + rb, yy + rb, tw, c["testo"], dim * s, NERO, inter=1.3, enfasi=NERO, peso_enfasi="Bold", marca=AZZURRO)
        yy += h + round(16 * s)
    return H


def _lettore(t: Tela, s, x, y, w, c, ombra=.3):
    """Lettore audio: la grafica è pronta, l'audio originale si monta sopra dopo. Restituisce l'altezza."""
    pad, d = round(44 * s), round(184 * s)
    H = d + pad * 2
    t.rett(x, y, w, H, BIANCO, raggio=48, ombra=ombra)
    t.cerchio(x + pad, y + pad, d, VERDE)
    t.triangolo(round(x + pad + d * .38), round(y + pad + d * .28), round(d * .34), round(d * .44), BIANCO)
    x0 = x + pad + d + round(34 * s)
    x1 = x + w - pad
    nome, largo, dim = c.get("firma") or "Dai nostri allievi", x1 - x0 - round(250 * s), 40 * s
    while dim > 26 * s and font("Bold", dim).getlength(nome) > largo:   # il nome sta sempre su una riga
        dim *= .94
    t.testo(x0, round(y + pad + (40 * s - dim) * .6), largo, nome, dim, NERO, peso="Bold")
    t.testo(x1 - 300, y + pad + round(10 * s), 300, "audio originale", 25 * s, GRIGIO, allinea="dx")
    n = 30
    passo = (x1 - x0) / n
    seme = hashlib.sha256(str(c.get("id", "")).encode()).digest()
    by, bh = y + pad + round(72 * s), round(104 * s)
    for i in range(n):
        v = .22 + .78 * ((seme[i % 32] / 255) * .6 + .4 * abs(((i * 7) % 11) - 5) / 5)
        h = max(8, round(bh * v))
        t.rett(round(x0 + i * passo), by + (bh - h) // 2, max(6, round(passo * .55)), h,
               VERDE if i < n * .36 else mescola(BIANCO, VERDE, .3), raggio=4)
    return H


def _barra_commento(t: Tela, s, x, y, w, parola, invito="Scrivi nei commenti", col_invito=CREMA):
    """La parola chiave dentro una barra «commento»: dice cosa fare senza spiegarlo. Restituisce l'altezza."""
    hi = t.testo(x + 8, y, w, invito, 28 * s, col_invito, peso="Bold", traccia=3, maiuscolo=True) + round(20 * s)
    h = round(132 * s)
    d = h - round(32 * s)
    t.rett(x, y + hi, w, h, BIANCO, raggio=h // 2, ombra=.3)
    t.cerchio(x + round(16 * s), y + hi + round(16 * s), d, VERDE)
    ph = round(d * .62)
    t.immagine(LOGO / "pittogramma-bianco.png", round(x + 16 * s + (d - ph * 340 / 563) / 2), round(y + hi + 16 * s + (d - ph) / 2), round(ph * 340 / 563), ph, copri=False)
    dim = 66 * s
    t.testo(x + round(16 * s) + d + round(28 * s), round(y + hi + (h - dim * 1.16) / 2), w - d * 2 - 100, parola, dim, NERO, peso="Black", traccia=3)
    t.cerchio(x + w - round(16 * s) - d, y + hi + round(16 * s), d, VERDE)
    fw = round(d * .4)
    t.freccia(x + w - round(16 * s) - d + (d - fw) // 2, y + hi + round(16 * s) + round(d * .26), fw, round(d * .48), "su", BIANCO)
    return hi + h


def _carta_citazione(t: Tela, s, x, y, w, c, sfondo, col, col_firma, dim=42, banda=None, bordo=None, raggio=34,
                     peso="SemiBold", ombra=0.0, marca=None, enf=None):
    """Scheda con una citazione e la firma. Restituisce l'altezza."""
    pad = round(40 * s)
    rientro = 22 if banda else 0
    tw = w - pad * 2 - rientro
    q = "«" + c["testo"] + "»"
    h1 = t.misura(tw, q, dim * s, peso, 1.3, peso_enfasi="Bold")
    hf = round(32 * s * 1.2)
    H = pad * 2 + h1 + round(18 * s) + hf
    t.rett(x, y, w, H, sfondo, raggio=raggio, bordo=bordo, spessore=3 if bordo else 0, ombra=ombra)
    if banda:
        t.rett(x + 22, y + pad, 8, H - pad * 2, banda, raggio=4)
    t.testo(x + pad + rientro, y + pad, tw, q, dim * s, col, peso=peso, inter=1.3, enfasi=enf or col, peso_enfasi="Bold", marca=marca)
    t.testo(x + pad + rientro, y + pad + h1 + round(18 * s), tw, _firma(c), 32 * s, col_firma, peso="Bold")
    return H


def _gruppi(cit: list) -> list[list]:
    """Citazioni consecutive della stessa persona stanno nella stessa finestra."""
    out = []
    for c in cit:
        if out and out[-1][0]["id"] == c["id"]:
            out[-1].append(c)
        else:
            out.append([c])
    return out


def _voci_uniche(con):
    viste, out = set(), []
    for el in con["elementi"]:
        for c in el.get("citazioni") or []:
            if c["id"] not in viste:
                viste.add(c["id"])
                out.append(c)
    return out


# ── copertina e chiusura: uguali per tutti i modelli ─────────────────────────
def _scheda_copertina(t: Tela, c, x, w, alto_max, basso, ombra=.34):
    """Sotto il titolo: il lettore audio se la testimonianza ha un audio, altrimenti la schermata del messaggio.
    Sta appoggiata in basso e si riduce finché entra. Restituisce la y del suo bordo alto."""
    for ss in (1.3, 1.2, 1.1, 1, .92, .85, .78, .7, .62):
        prova = t.vuota()
        hs = _lettore(prova, ss, 0, 0, w, c) if c.get("audio") else _schermo(prova, ss, 0, 0, w, [c], dim=42)
        if hs <= alto_max:
            break
    y = basso - hs
    (_lettore(t, ss, x, y, w, c, ombra=ombra) if c.get("audio") else _schermo(t, ss, x, y, w, [c], dim=42, ombra=ombra))
    return y


def _copertina_c(con, el, n, ctx, voci=None):
    k, T = _tema(con, ctx)
    t = _sfondo(CW, CH, T, k, ctx)
    _barra(t, 1, n, T["scuro"])
    cit = el.get("citazioni") or []
    audio = bool(cit and cit[0].get("audio"))
    t.pillola(M, 104, el.get("etichetta") or ("Ascolta" if audio else "Ti succede?"), 28, *T["pill"], traccia=3)
    basso = CH - 160
    if cit:
        basso = _scheda_copertina(t, cit[0], M - 20, CW - 2 * M + 40, 500, CH - 160) - 50
    elif voci:
        for j, c in enumerate(voci[:4]):
            _avatar(t, M + j * 112, CH - 400, 140, c, bordo=BIANCO if T["scuro"] else VERDE)
        t.testo(M, CH - 232, CW - 2 * M, ", ".join(c.get("firma") or "…" for c in voci[:4]), 32, T["tit"], peso="SemiBold")
        basso = CH - 450

    def dis(tt, s, y):
        y += tt.testo(M, y, CW - 2 * M, el["titolo"], 104 * s, T["tit"], peso="Black", enfasi=T["enf"], marca=T["marca"], inter=1.06)
        if el.get("testo") and not cit:
            y += round(34 * s) + tt.testo(M, y + round(34 * s), CW - 2 * M, el["testo"], 44 * s, T["tit"], inter=1.3)
        return y

    adatta(t, dis, 196, basso, centra=True, scale=[1.25, 1.16, 1.08, 1, .93, .86, .8, .74, .68, .62, .56, .5])
    _piede_c(t, 1, n, T["scuro"])
    return t


def _cta_c(con, el, n, ctx):
    k, T = _tema(con, ctx)
    foto = T["tipo"] == "foto"
    t = _sfondo(CW, CH, T, k + 3, ctx) if foto else _tinta(CW, CH, VERDE, k + 3, ctx)
    marca, enf = (AZZURRO, NERO) if foto else (CREMA, VERDE)
    _barra(t, n, n, True)
    t.pillola(M, 104, _etichetta(el) or "E tu?", 28, marca, enf, traccia=3)

    def dis(tt, s, y):
        y += tt.testo(M, y, CW - 2 * M, el["titolo"], 86 * s, BIANCO, peso="Black", enfasi=enf, marca=marca, inter=1.08) + round(34 * s)
        if el.get("testo"):
            y += tt.testo(M, y, CW - 2 * M, el["testo"], 44 * s, CREMA, inter=1.3) + round(56 * s)
        y += _barra_commento(tt, s, M - 10, y, CW - 2 * M + 20, con["cta"]["parola"])
        return y

    adatta(t, dis, 196, CH - 170, centra=True, scale=[1.15, 1.08, 1, .93, .86, .8, .74, .68, .62, .56])
    _piede_c(t, n, n, True)
    return t


def _copertina_s(con, el, ctx, voci=None):
    k, T = _tema(con, ctx)
    t = _sfondo(SW, SH, T, k, ctx)
    cit = el.get("citazioni") or []
    audio = bool(cit and cit[0].get("audio"))
    W = SW - 2 * M
    t.pillola(M, S_ALTO, el.get("etichetta") or ("Ascolta" if audio else "Ti succede?"), 28, *T["pill"], traccia=3)
    basso = S_BASSO - 20
    if cit:
        basso = _scheda_copertina(t, cit[0], M - 20, W + 40, 560, S_BASSO - 20) - 56
    elif voci:
        for j, c in enumerate(voci[:4]):
            _avatar(t, M + j * 112, S_BASSO - 190, 140, c, bordo=BIANCO if T["scuro"] else VERDE)
        basso = S_BASSO - 240

    def dis(tt, s, y):
        y += tt.testo(M, y, W, el["titolo"], 104 * s, T["tit"], peso="Black", enfasi=T["enf"], marca=T["marca"], inter=1.06)
        if el.get("testo") and not cit:
            y += round(36 * s) + tt.testo(M, y + round(36 * s), W, el["testo"], 46 * s, T["tit"], inter=1.3)
        return y

    adatta(t, dis, S_ALTO + 100, basso, centra=True, scale=[1.2, 1.1, 1, .93, .86, .8, .74, .68, .62, .56, .5])
    _piede_s(t, T["scuro"])
    return t


def _cta_s(con, el, ctx, x=M, w=SW - 2 * M):
    """Ultima storia: domanda, spazio pulito per lo sticker di Instagram, parola chiave da scrivere in DM."""
    k, T = _tema(con, ctx)
    foto = T["tipo"] == "foto"
    t = _sfondo(SW, SH, T, k + 3, ctx) if foto else _tinta(SW, SH, VERDE, k + 3, ctx)
    marca, enf = (AZZURRO, NERO) if foto else (CREMA, VERDE)
    cta = con["cta"]
    con_sticker = cta.get("tipo") in ("sondaggio", "domanda", "slider")

    def dis(tt, s, y):
        y += tt.testo(x, y, w, el.get("titolo", ""), 86 * s, BIANCO, peso="Black", enfasi=enf, marca=marca, inter=1.07) + round(40 * s)
        if con_sticker:
            hz = round(390 * s)
            tt.rett(x, y, w, hz, mescola(NERO if foto else VERDE, BIANCO, .16), raggio=44)
            y += hz + round(46 * s)
        if el.get("testo"):
            y += tt.testo(x, y, w, el["testo"], 44 * s, CREMA, peso="SemiBold", inter=1.26) + round(40 * s)
        if cta.get("parola"):
            y += _barra_commento(tt, s, x - 10, y, w + 20, cta["parola"], invito="Scrivimi in DM")
        return y

    adatta(t, dis, S_ALTO + 20, S_BASSO - 30, centra=True, scale=[1.1, 1, .93, .86, .8, .74, .68, .62, .56])
    _piede_s(t, True)
    return t


# ═════════════════════════════ CAROSELLI ════════════════════════════════════
def _carosello(con, ctx, interna, voci=None):
    """Ossatura comune: copertina, slide interne (disegnate dal modello), chiusura."""
    els, n, out = con["elementi"], len(con["elementi"]), []
    for i, el in enumerate(els, 1):
        if el["ruolo"] == "hook":
            out.append(_copertina_c(con, el, n, ctx, voci=voci))
        elif el["ruolo"] == "cta":
            out.append(_cta_c(con, el, n, ctx))
        else:
            out.append(interna(i, n, el, el.get("citazioni") or []))
    return out


def c_schermo(con, ctx):
    def interna(i, n, el, cit):
        solo = cit and not el.get("titolo") and not el.get("testo")
        t = Tela(CW, CH, VERDE if solo else CREMA)
        _barra(t, i, n, solo)
        _tappa(t, i, el, sfondo=CREMA if solo else VERDE, col=VERDE if solo else BIANCO)

        def dis(tt, s, y):
            if el.get("titolo"):
                y += tt.testo(M, y, CW - 2 * M, el["titolo"], 72 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.12) + round(28 * s)
            if el.get("testo"):
                y += tt.testo(M, y, CW - 2 * M, el["testo"], 44 * s, NERO, inter=1.32) + round(42 * s)
            for g in _gruppi(cit):
                y += _schermo(tt, s, M - 20, y, CW - 2 * M + 40, g, dim=50 if solo else 42, ombra=.3 if solo else .16) + round(26 * s)
            return y

        adatta(t, dis, 200, CH - 170, centra=True)
        _piede_c(t, i, n, solo)
        return t

    return _carosello(con, ctx, interna)


def c_virgolette(con, ctx):
    def interna(i, n, el, cit):
        if cit and not el.get("testo") and not el.get("titolo"):
            t = Tela(CW, CH, VERDE)
            _barra(t, i, n, True)
            _tappa(t, i, el, sfondo=CREMA, col=VERDE)
            _virgolette(t, M, 230, 150, AZZURRO)

            def dis(tt, s, y, c=cit[0]):
                y += tt.testo(M, y, CW - 2 * M, c["testo"], 70 * s, BIANCO, peso="Bold", inter=1.2, enfasi=NERO, peso_enfasi="Bold", marca=AZZURRO) + round(44 * s)
                tt.rett(M, y, 90, 6, AZZURRO, raggio=3)
                y += round(30 * s)
                return y + tt.testo(M, y, CW - 2 * M, _firma(c), 38 * s, CREMA, peso="SemiBold")

            adatta(t, dis, 430, CH - 170, centra=True)
            _piede_c(t, i, n, True)
            return t
        t = Tela(CW, CH, CREMA)
        _barra(t, i, n, False)
        _tappa(t, i, el)

        def dis(tt, s, y):
            if el.get("titolo"):
                y += tt.testo(M, y, CW - 2 * M, el["titolo"], 74 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.12) + round(30 * s)
            if el.get("testo"):
                y += tt.testo(M, y, CW - 2 * M, el["testo"], 44 * s, NERO, inter=1.32) + round(44 * s)
            for c in cit:
                y += _carta_citazione(tt, s, M, y, CW - 2 * M, c, VERDE, BIANCO, CREMA, ombra=.2, marca=CREMA, enf=VERDE) + round(24 * s)
            return y

        adatta(t, dis, 200, CH - 170, centra=True)
        _piede_c(t, i, n, False)
        return t

    return _carosello(con, ctx, interna)


def c_primadopo(con, ctx):
    els = con["elementi"]
    dopo_da = next((k for k, e in enumerate(els) if e["ruolo"] in ("soluzione", "risultato") or e.get("dopo")), len(els) - 1)

    def banda(t, i, n, punto):
        """PRIMA ────●──── DOPO: il punto avanza a ogni slide."""
        t.testo(M, 96, 160, "PRIMA", 30, BIANCO, peso="Bold", traccia=4)
        t.testo(CW - M - 160, 96, 160, "DOPO", 30, BIANCO, peso="Bold", traccia=4, allinea="dx")
        x0, x1 = M + 150, CW - M - 140
        t.rett(x0, 110, x1 - x0, 6, mescola(t.sfondo, BIANCO, .35), raggio=3)
        t.cerchio(round(x0 + (x1 - x0 - 34) * (i - 1) / max(1, n - 1)), 96, 34, punto)

    def interna(i, n, el, cit):
        dopo = i - 1 >= dopo_da
        if el.get("prima") and el.get("dopo"):
            t = Tela(CW, CH, NERO)
            t.rett(0, CH // 2, CW, CH - CH // 2, VERDE)
            for testo, y0, pill_fg, nome in ((el["prima"], 0, NERO, "Prima"), (el["dopo"], CH // 2, VERDE, "Dopo")):
                def dis(tt, s, y, testo=testo, pill_fg=pill_fg, nome=nome):
                    y += tt.pillola(M, y, nome, 32 * s, CREMA, pill_fg, traccia=4)[1] + round(34 * s)
                    return y + tt.testo(M, y, CW - 2 * M, testo, 66 * s, BIANCO, peso="Bold", inter=1.14)
                adatta(t, dis, y0 + 110, y0 + CH // 2 - (90 if y0 == 0 else 170), centra=True)
            t.cerchio(CW // 2 - 60, CH // 2 - 60, 120, BIANCO)
            t.freccia(CW // 2 - 26, CH // 2 - 32, 52, 64, "giu", VERDE)
            _piede_c(t, i, n, True)
            return t
        t = Tela(CW, CH, VERDE if dopo else NERO)
        banda(t, i, n, AZZURRO if dopo else VERDE)

        def dis(tt, s, y):
            y += tt.pillola(M, y, f"{i:02d}  ·  {_etichetta(el)}", 28 * s, CREMA if dopo else VERDE, VERDE if dopo else BIANCO, traccia=3)[1] + round(36 * s)
            if el.get("titolo"):
                y += tt.testo(M, y, CW - 2 * M, el["titolo"], 74 * s, BIANCO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.12) + round(30 * s)
            if el.get("testo"):
                y += tt.testo(M, y, CW - 2 * M, el["testo"], 44 * s, CREMA, inter=1.32) + round(44 * s)
            for c in cit:
                y += _carta_citazione(tt, s, M, y, CW - 2 * M, c, BIANCO, NERO, VERDE, ombra=.3, marca=AZZURRO, enf=NERO) + round(24 * s)
            return y

        adatta(t, dis, 220, CH - 170, centra=True)
        _piede_c(t, i, n, True)
        return t

    return _carosello(con, ctx, interna)


def c_percorso(con, ctx):
    LY = 236  # altezza della linea del percorso: uguale su tutte le slide, così scorrendo è continua
    tenue = mescola(CREMA, VERDE, .35)

    def interna(i, n, el, cit):
        t = Tela(CW, CH, CREMA)
        _barra(t, i, n, False)
        t.rett(0, LY - 4, CW, 8, VERDE)
        for k in range(3, 10):
            t.rett(k * 108 - 2, LY + 14, 4, 18, tenue)
        t.cerchio(150 - 56, LY - 56, 112, VERDE)
        t.testo(150 - 56, LY - 35, 112, str(i - 1), 60, BIANCO, peso="Black", allinea="centro")
        t.testo(236, LY - 70, 760, f"Tappa {i - 1} · {_etichetta(el)}", 30, VERDE, peso="Bold", traccia=3, maiuscolo=True)

        def dis(tt, s, y):
            if el.get("titolo"):
                y += tt.testo(M, y, CW - 2 * M, el["titolo"], 74 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.12) + round(30 * s)
            if el.get("testo"):
                y += tt.testo(M, y, CW - 2 * M, el["testo"], 44 * s, NERO, inter=1.32) + round(44 * s)
            for c in cit:
                y += _carta_citazione(tt, s, M, y, CW - 2 * M, c, BIANCO, NERO, VERDE, banda=VERDE, ombra=.16, marca=AZZURRO, enf=NERO) + round(24 * s)
            return y

        adatta(t, dis, 350, CH - 170, centra=True)
        _piede_c(t, i, n, False)
        return t

    return _carosello(con, ctx, interna)


def _carta_voce(t: Tela, s, x, y, w, c, grande=True, ombra=.18):
    """Scheda bianca con iniziale, nome e citazione."""
    pad = round((44 if grande else 34) * s)
    d = round((104 if grande else 80) * s)
    dim = (46 if grande else 38) * s
    tw = w - pad * 2
    q = "«" + c["testo"] + "»"
    hq = t.misura(tw, q, dim, "Regular", 1.32, peso_enfasi="Bold")
    H = pad * 2 + d + round(28 * s) + hq
    t.rett(x, y, w, H, BIANCO, raggio=40, ombra=ombra)
    _avatar(t, x + pad, y + pad, d, c)
    nd = (40 if grande else 34) * s
    t.testo(x + pad + d + round(26 * s), round(y + pad + d / 2 - nd * .58), tw - d - 30, c.get("firma") or "Dai nostri messaggi", nd, NERO, peso="Bold")
    t.testo(x + pad, y + pad + d + round(28 * s), tw, q, dim, NERO, inter=1.32, enfasi=NERO, peso_enfasi="Bold", marca=AZZURRO)
    return H


def c_voci(con, ctx):
    def interna(i, n, el, cit):
        t = Tela(CW, CH, CREMA)
        _barra(t, i, n, False)
        _tappa(t, i, el)

        def dis(tt, s, y):
            if el.get("titolo"):
                y += tt.testo(M, y, CW - 2 * M, el["titolo"], 66 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.12) + round(32 * s)
            for c in cit:
                y += _carta_voce(tt, s, M - 14, y, CW - 2 * M + 28, c, grande=len(cit) == 1) + round(24 * s)
            if el.get("testo"):
                y += round(12 * s) + tt.testo(M, y + round(12 * s), CW - 2 * M, el["testo"], 42 * s, NERO, inter=1.32)
            return y

        adatta(t, dis, 200, CH - 170, centra=True)
        _piede_c(t, i, n, False)
        return t

    return _carosello(con, ctx, interna, voci=None if (con["elementi"][0].get("citazioni")) else _voci_uniche(con))


# ═════════════════════════════ STORIES ══════════════════════════════════════
def _stories(con, ctx, interna, voci=None):
    out = []
    for i, el in enumerate(con["elementi"], 1):
        if el["ruolo"] == "identificazione":
            out.append(_copertina_s(con, el, ctx, voci=voci))
        elif el["ruolo"] == "cta":
            out.append(_cta_s(con, el, ctx))
        else:
            out.append(interna(i, el, el.get("citazioni") or []))
    return out


def s_schermo(con, ctx):
    W = SW - 2 * M

    def interna(i, el, cit):
        t = Tela(SW, SH, CREMA)

        def dis(tt, s, y):
            y += tt.pillola(M, y, f"{i:02d}  ·  {_etichetta(el)}", 28 * s, VERDE, BIANCO, traccia=3)[1] + round(36 * s)
            if el.get("titolo"):
                y += tt.testo(M, y, W, el["titolo"], 68 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.1) + round(38 * s)
            for g in _gruppi(cit):
                y += _schermo(tt, s, M - 20, y, W + 40, g, dim=46, ombra=.18) + round(28 * s)
            if el.get("testo"):
                y += round(10 * s) + tt.testo(M, y + round(10 * s), W, el["testo"], 44 * s, NERO, inter=1.32)
            return y

        adatta(t, dis, S_ALTO, S_BASSO - 30, centra=True)
        _piede_s(t, False)
        return t

    return _stories(con, ctx, interna)


def _fumetto(t: Tela, s, x, y, w, testo, sfondo, col, dim=46, peso="Regular", lato="sx", nome=None, col_nome=VERDE, marca=None, enf=None):
    """Nuvoletta di messaggio in stile brand (non imita nessuna app). Restituisce l'altezza."""
    pad, r = round(38 * s), 44
    hn = 0
    if nome:
        hn = t.testo(x + 8, y, w, nome, 32 * s, col_nome, peso="Bold") + round(12 * s)
    ht = t.misura(w - pad * 2, testo, dim * s, peso, 1.3, peso_enfasi="Bold")
    H = ht + pad * 2
    t.rett(x, y + hn, w, H, sfondo, raggio=r, ombra=.14)
    t.rett(x if lato == "sx" else x + w - r, y + hn + H - r, r, r, sfondo)  # un angolo vivo: la «coda» del messaggio
    t.testo(x + pad, y + hn + pad, w - pad * 2, testo, dim * s, col, peso=peso, inter=1.3, enfasi=enf or col, peso_enfasi="Bold", marca=marca)
    return hn + H


def s_messaggio(con, ctx):
    W = SW - 2 * M

    def interna(i, el, cit):
        t = Tela(SW, SH, CREMA)

        def dis(tt, s, y):
            y += tt.pillola(M, y, f"{i:02d}  ·  {_etichetta(el)}", 28 * s, VERDE, BIANCO, traccia=3)[1] + round(34 * s)
            if el.get("titolo"):
                y += tt.testo(M, y, W, el["titolo"], 66 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.1) + round(46 * s)
            for c in cit:
                y += _fumetto(tt, s, M, y, W - 120, c["testo"], BIANCO, NERO, nome=c.get("firma") or "Un messaggio ricevuto", marca=AZZURRO, enf=NERO) + round(34 * s)
            if el.get("testo"):
                y += _fumetto(tt, s, M + 120, y, W - 120, el["testo"], VERDE, BIANCO, peso="SemiBold", lato="dx",
                              nome="Correre Naturale" if cit else None, dim=44)
            return y

        adatta(t, dis, S_ALTO, S_BASSO - 30, centra=True)
        _piede_s(t, False)
        return t

    return _stories(con, ctx, interna)


def s_virgolette(con, ctx):
    W = SW - 2 * M

    def interna(i, el, cit):
        scuro = el["ruolo"] == "risultato"
        bg, fg, acc = (VERDE, BIANCO, AZZURRO) if scuro else (CREMA, NERO, VERDE)
        t = Tela(SW, SH, bg)
        _virgolette(t, M, S_ALTO, 110, acc)
        t.testo(SW - M - 560, S_ALTO + 30, 560, f"{i:02d}  ·  {_etichetta(el)}", 30, CREMA if scuro else VERDE, peso="Bold", traccia=3, maiuscolo=True, allinea="dx")

        def dis(tt, s, y):
            for c in cit[:1]:
                y += tt.testo(M, y, W, c["testo"], 66 * s, fg, peso="Bold", inter=1.2, enfasi=NERO, peso_enfasi="Bold", marca=AZZURRO) + round(30 * s)
                y += tt.testo(M, y, W, _firma(c), 36 * s, CREMA if scuro else VERDE, peso="Bold") + round(56 * s)
                tt.rett(M, y - round(28 * s), W, 4, mescola(tt.sfondo, fg, .25))
                y += round(16 * s)
            if el.get("titolo"):
                y += tt.testo(M, y, W, el["titolo"], (60 if cit else 84) * s, fg, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.1) + round(24 * s)
            if el.get("testo"):
                y += tt.testo(M, y, W, el["testo"], 44 * s, CREMA if scuro else NERO, inter=1.32)
            return y

        adatta(t, dis, S_ALTO + 170, S_BASSO - 30, centra=True)
        _piede_s(t, scuro)
        return t

    return _stories(con, ctx, interna)


def s_tappe(con, ctx):
    LX, MY = 122, 400  # la linea verticale sta nello stesso punto in ogni storia
    X0 = 226
    W = SW - X0 - M

    def interna(i, el, cit):
        t = Tela(SW, SH, CREMA)
        t.rett(LX - 4, 0, 8, SH, VERDE)
        t.cerchio(LX - 54, MY - 54, 108, VERDE)
        t.testo(LX - 54, MY - 34, 108, str(i - 1), 58, BIANCO, peso="Black", allinea="centro")
        t.testo(X0, MY - 20, W, f"Tappa {i - 1} · {_etichetta(el)}", 30, VERDE, peso="Bold", traccia=3, maiuscolo=True)

        def dis(tt, s, y):
            if el.get("titolo"):
                y += tt.testo(X0, y, W, el["titolo"], 68 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.1) + round(30 * s)
            if el.get("testo"):
                y += tt.testo(X0, y, W, el["testo"], 44 * s, NERO, inter=1.32) + round(40 * s)
            for c in cit:
                y += _carta_citazione(tt, s, X0, y, W, c, BIANCO, NERO, VERDE, banda=VERDE, dim=42, ombra=.16, marca=AZZURRO, enf=NERO) + round(24 * s)
            return y

        adatta(t, dis, MY + 100, S_BASSO - 30, centra=True)
        _piede_s(t, False, x=X0)
        return t

    return _stories(con, ctx, interna)


def s_voci(con, ctx):
    W = SW - 2 * M

    def interna(i, el, cit):
        t = Tela(SW, SH, CREMA)

        def dis(tt, s, y):
            y += tt.pillola(M, y, f"{i:02d}  ·  {_etichetta(el)}", 28 * s, VERDE, BIANCO, traccia=3)[1] + round(34 * s)
            if el.get("titolo"):
                y += tt.testo(M, y, W, el["titolo"], 64 * s, NERO, peso="Bold", enfasi=NERO, marca=AZZURRO, inter=1.1) + round(40 * s)
            for c in cit:
                y += _carta_voce(tt, s, M - 14, y, W + 28, c, grande=len(cit) == 1) + round(26 * s)
            if el.get("testo"):
                y += round(10 * s) + tt.testo(M, y + round(10 * s), W, el["testo"], 46 * s, NERO, inter=1.3)
            return y

        adatta(t, dis, S_ALTO, S_BASSO - 30, centra=True)
        _piede_s(t, False)
        return t

    return _stories(con, ctx, interna, voci=None if (con["elementi"][0].get("citazioni")) else _voci_uniche(con))


FUNZIONI = {"C-schermo": c_schermo, "C-virgolette": c_virgolette, "C-primadopo": c_primadopo, "C-percorso": c_percorso,
            "C-voci": c_voci, "S-schermo": s_schermo, "S-messaggio": s_messaggio, "S-virgolette": s_virgolette,
            "S-tappe": s_tappe, "S-voci": s_voci}


def disegna(modello: str, contenuto: dict, ctx: dict | None = None) -> list[Tela]:
    return FUNZIONI[modello](contenuto, ctx or {})
