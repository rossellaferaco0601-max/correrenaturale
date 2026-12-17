"""Testimonianze Studio — i due format settimanali (stile reference Pinterest, 16/12/2026).

    python settimanale.py --uscite 4            4 uscite di VOCI (testimonianze generiche) e 4 di IL TEMA (per tema)
    python settimanale.py --uscite 1 --da 5     solo la quinta uscita di ciascun format
    python settimanale.py --esempio             anteprima con uno screen di prova inventato (come verrà)

Il testo scritto da noi è fisso e minimo; le parole sono quelle degli allievi.
Gli screen e gli audio originali li inserisce Ross: per ogni slide riferimenti.md (e le note del PPTX) dicono
quale file prendere dal foglio (ID, riga, nome file, link Drive, link Slack) e cosa oscurare.
Servono dati/testimonianze.csv (scheda Archivio) e dati/allegati.csv (scheda Allegati)."""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from collections import Counter
from datetime import date
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))

from ts import dati, grafica, selezione  # noqa: E402
from ts import settimanale as st  # noqa: E402
from ts.controlli import normalizza  # noqa: E402

CARTELLA = "Format-settimanali"
PER_USCITA = {"voci": 5, "tema": 4}
PAROLA_CTA = "CORRO"
FIRMA_VUOTA = "Un allievo"


# ── dati ─────────────────────────────────────────────────────────────────────
def carica(radice: Path, config: dict, oggi: date):
    csv_t = radice / "dati" / "testimonianze.csv"
    tutte = dati.carica(csv_t)
    with open(csv_t, newline="", encoding="utf-8-sig") as f:
        riga = {r["ID"].strip(): k + 2 for k, r in enumerate(csv.DictReader(f)) if (r.get("ID") or "").strip()}
    allegati = {}
    with open(radice / "dati" / "allegati.csv", newline="", encoding="utf-8-sig") as f:
        for a in csv.DictReader(f):
            allegati.setdefault(a["ID testimonianza"].strip(), []).append(a)
    registro = selezione.Registro(radice / "dati" / "registro_utilizzi.csv")
    return tutte, riga, allegati, registro


def immagini(allegati, t):
    """Allegati immagine con link Drive: prima i png (di solito screenshot), poi le foto."""
    im = [a for a in allegati.get(t.id, []) if a["Tipo"].startswith("image") and "drive.google" in a["Link Drive"]]
    return sorted(im, key=lambda a: (not a["Tipo"].endswith("png"), a["Nome file"] != "image.png"))


def audio_video(allegati, t):
    return [a for a in allegati.get(t.id, []) if a["Tipo"].startswith(("audio", "video"))]


def frase(t) -> str:
    """La frase sotto lo screen: la «Citazione chiave» del foglio, solo se è parola per parola nel messaggio."""
    c = re.sub(r":[a-z0-9_+\-]{2,40}:", "", t.citazione or "").strip().strip("\"“”«»")
    if not c or len(c) > 170 or normalizza(c) not in normalizza(t.testo_pulito):
        return ""
    if any(re.search(rf"(?<![\wÀ-ÿ]){re.escape(p)}(?![\wÀ-ÿ])", c, re.I) for p in t.vietati):
        return ""
    return c


def punti(t, allegati) -> float:
    im = immagini(allegati, t)
    return (t.forza * 3 + 2 * (not t.da_oscurare) + bool(frase(t)) + bool(im and im[0]["Tipo"].endswith("png"))
            + min(len(t.testo_pulito), 1200) / 1200)


def nel_tema(t, tema) -> bool:
    testo = (t.testo_pulito + " " + t.evento + " " + t.risultato).lower()
    return (any(p in testo for p in tema.get("parole_testo", []))
            or bool(set(t.obiezioni) & set(tema.get("obiezioni", []))) or bool(set(t.profilo) & set(tema.get("profili", [])))
            or any(a.lower() in [x.lower() for x in t.angolo] for a in tema.get("angoli", []))
            or any(t.tipo.startswith(x) for x in tema.get("tipi", [])))


# ── scelta delle uscite ──────────────────────────────────────────────────────
def scegli(tutte, allegati, registro, config, oggi, uscite: int, da: int):
    ok = lambda t: selezione.motivo_esclusione(t, oggi, registro, config) is None and t.forza >= 3 and immagini(allegati, t)
    valide = [t for t in tutte if ok(t)]
    usate: set[str] = set()
    temi = json.loads((QUI / "temi.json").read_text(encoding="utf-8"))["temi"]
    piano = {"tema": [], "voci": []}
    # IL TEMA: i temi nell'ordine di temi.json, 4 testimonianze ciascuno (minimo 3)
    for tema in temi:
        if len(piano["tema"]) >= da - 1 + uscite:
            break
        membri = sorted([t for t in valide if t.id not in usate and nel_tema(t, tema)], key=lambda t: -punti(t, allegati))
        scelte = membri[:PER_USCITA["tema"]]
        if len(scelte) < 3:
            continue
        usate |= {t.id for t in scelte}
        piano["tema"].append(dict(tema=tema, voci=scelte, audio=None))
    # VOCI: le migliori rimaste, al massimo 2 dello stesso tipo per uscita; la copertina audio se c'è un audio utilizzabile
    con_audio = [t for t in tutte if t.audio and audio_video(allegati, t) and t.id not in usate
                 and (selezione.motivo_esclusione(t, oggi, registro, config) in (None, "testo troppo breve per citarlo"))]
    for n in range(da - 1 + uscite):
        resto = sorted([t for t in valide if t.id not in usate], key=lambda t: -punti(t, allegati))
        scelte, tipi = [], Counter()
        for t in resto:
            cat = t.tipo.split(" - ")[0]
            if tipi[cat] < 2:
                scelte.append(t)
                tipi[cat] += 1
            if len(scelte) == PER_USCITA["voci"]:
                break
        a = con_audio.pop(0) if con_audio else None
        usate |= {t.id for t in scelte} | ({a.id} if a else set())
        piano["voci"].append(dict(tema=None, voci=scelte, audio=a))
    return {k: v[da - 1:da - 1 + uscite] for k, v in piano.items()}, len(valide)


# ── consegna di un'uscita ────────────────────────────────────────────────────
def rif_riga(t, riga) -> str:
    return f"ID {t.id} · riga {riga.get(t.id, '?')}"


def scrivi_uscita(radice, formato, numero, u, riga, allegati, esempio=None):
    tema = u["tema"]
    parola = tema["parola"] if tema else ""
    voci = u["voci"]
    n = len(voci) + 2
    nome = f"VOCI-{numero:02d}" if formato == "voci" else f"TEMA-{numero:02d}-{tema['chiave']}"
    cartella = radice / CARTELLA / nome
    cartella.mkdir(parents=True, exist_ok=True)
    for f in list(cartella.glob("*.png")) + list(cartella.glob("*.pptx")):
        f.unlink()
    firme = [dict(id=t.id, firma=t.firma) for t in voci]
    a = u.get("audio")
    audio = dict(id=a.id, firma=a.firma, rif=f"Monta qui l'audio originale · {rif_riga(a, riga)}") if a else None
    if formato == "voci":
        titolo, sotto = "Cosa ci scrivono *i nostri allievi*", "Messaggi veri, così come ci sono arrivati."
    else:
        titolo, sotto = tema["titolo"], f"{len(voci)} allievi ci raccontano com'è andata."
    tele = [st.copertina(formato, parola, numero, titolo, sotto, firme, audio=audio)]
    note = [_nota_copertina(a, riga, allegati)]
    for i, t in enumerate(voci, 2):
        im = immagini(allegati, t)
        rif = ["INSERISCI LO SCREEN", rif_riga(t, riga), f"file: {im[0]['Nome file']}" if im else "", f"→ riferimenti.md · slide {i}"]
        voce = dict(id=t.id, firma=t.firma or FIRMA_VUOTA, contesto=st.contesto(t), frase=frase(t), rif=[r for r in rif if r])
        tele.append(st.slide_testimonianza(formato, parola, i, n, voce, anteprima_screen=esempio))
        note.append(_nota_slide(i, t, riga, allegati, voce))
    tele.append(st.chiusura(formato, parola, n, PAROLA_CTA))
    note.append(f"Slide {n} · chiusura: niente da inserire.")
    file = grafica.salva(tele, cartella, "slide", pptx="carosello.pptx")
    _note_pptx(cartella / "carosello.pptx", note)
    grafica.foglio_contatti(tele, cartella / "anteprima.jpg", alt=560)
    (cartella / "riferimenti.md").write_text(_riferimenti(formato, numero, tema, voci, a, riga, allegati, note), encoding="utf-8")
    (cartella / "caption.txt").write_text(_caption(formato, tema, voci), encoding="utf-8")
    return cartella, file


def _link(a):
    return f"{a['Nome file']} ({a['Tipo'].split('/')[-1]}, {a['Dimensione KB']} KB) → {a['Link Drive']}"


def _nota_copertina(a, riga, allegati) -> str:
    if not a:
        return "Slide 1 · copertina: niente da inserire."
    av = audio_video(allegati, a)
    return (f"Slide 1 · copertina AUDIO: monta sopra il lettore l'audio originale di {a.firma or 'questa testimonianza'} "
            f"({rif_riga(a, riga)}, allievo «{a.allievo}»). File: " + "; ".join(_link(x) for x in av) + f". Messaggio su Slack: {a.riga.get('Link Slack')}")


def _nota_slide(i, t, riga, allegati, voce) -> str:
    im = immagini(allegati, t)
    righe = [f"Slide {i} · {voce['firma']}" + (f" · {voce['contesto']}" if voce["contesto"] else ""),
             f"Screen da mettere: {_link(im[0])}"]
    if len(im) > 1:
        righe.append("Altri allegati: " + "; ".join(_link(x) for x in im[1:]))
    righe.append(f"Nel foglio: {rif_riga(t, riga)}, allievo «{t.allievo}», data {t.data}. Messaggio su Slack: {t.riga.get('Link Slack')}")
    if t.da_oscurare:
        righe.append(f"OSCURA prima di inserire: {t.oscurare}")
    return "\n".join(righe)


def _note_pptx(percorso, note):
    from pptx import Presentation
    prs = Presentation(str(percorso))
    for sl, testo in zip(prs.slides, note):
        sl.notes_slide.notes_text_frame.text = testo
    prs.save(str(percorso))


def _riferimenti(formato, numero, tema, voci, a, riga, allegati, note) -> str:
    nome = f"VOCI · N° {numero:02d}" if formato == "voci" else f"IL TEMA · N° {numero:02d} · {tema['parola']}"
    r = [f"# {nome} · cosa inserire", "",
         "Foglio «Archivio Testimonianze – Correre Naturale», scheda **Archivio** (le righe sono quelle del "
         f"{date.today():%d/%m/%Y}: se il foglio viene riordinato, cerca per ID). I file sono quelli della scheda **Allegati**.", ""]
    consensi = Counter(t.consenso or "vuoto" for t in voci + ([a] if a else []))
    if any(k.strip().lower() not in ("sì", "si") for k in consensi):
        r += [f"> **Consenso**: {', '.join(f'{k} ({v})' for k, v in consensi.items())}. Va verificato prima di pubblicare, "
              "a maggior ragione per screen e audio originali, dove la persona si riconosce.", ""]
    r += ["**Come inserire lo screen**: in Canva apri `carosello.pptx`, trascina lo screen sopra il riquadro grigio «Inserisci lo screen» "
          "e adattalo alla larghezza; ritaglia sul messaggio che conta. Nomi, numeri e foto profilo di altre persone visibili nello screen vanno sempre oscurati. "
          "Le stesse indicazioni sono nelle note di ogni slide del PPTX.", ""]
    if a:
        av = audio_video(allegati, a)
        r += ["## Slide 1 · copertina con AUDIO", "",
              f"- **Audio da montare:** " + "; ".join(f"`{x['Nome file']}` ({x['Tipo']}, {x['Dimensione KB']} KB) → {x['Link Drive']}" for x in av),
              f"- **Chi parla:** {a.firma or 'nessun nome nel contenuto'} · {rif_riga(a, riga)} · allievo «{a.allievo}» · data {a.data}",
              f"- **Messaggio su Slack:** {a.riga.get('Link Slack')}",
              ("- **Da controllare:** è un vocale WhatsApp" if any(x["Tipo"].startswith("audio") for x in av) else
               "- **Da controllare:** è un video (probabilmente girato in gara)") + f", Forza {a.forza} nel foglio. Ascoltalo prima: "
              "se non convince o non c'è una voce che parla, usa la copertina senza audio (dimmelo e la rifaccio). "
              "La slide va esportata come video, con l'audio sopra il lettore.", ""]
    else:
        r += ["## Slide 1 · copertina", "", "Niente da inserire.", ""]
    for i, t in enumerate(voci, 2):
        im = immagini(allegati, t)
        f = frase(t)
        r += [f"## Slide {i} · {t.firma or FIRMA_VUOTA}" + (f" · {st.contesto(t)}" if st.contesto(t) else ""), "",
              f"- **Screen da mettere:** `{im[0]['Nome file']}` ({im[0]['Tipo']}, {im[0]['Dimensione KB']} KB) → {im[0]['Link Drive']}"]
        if len(im) > 1:
            r.append("- **Altri allegati della stessa testimonianza** (se il primo non è lo screen del messaggio): "
                     + "; ".join(f"`{x['Nome file']}` → {x['Link Drive']}" for x in im[1:]))
        r += [f"- **Messaggio originale su Slack:** {t.riga.get('Link Slack')}",
              f"- **Nel foglio:** {rif_riga(t, riga)} · allievo «{t.allievo}» · data {t.data} · Forza {t.forza} · consenso {t.consenso or 'vuoto'}",
              f"- **Frase sotto lo screen:** «{f}» (colonna «Citazione chiave», parole esatte)" if f else
              "- **Frase sotto lo screen:** nessuna (la «Citazione chiave» del foglio non è parola per parola nel messaggio)"]
        if t.da_oscurare:
            r.append(f"- **OSCURA prima di inserire:** {t.oscurare}")
        r.append("")
    r += [f"## Slide {len(voci) + 2} · chiusura", "", "Niente da inserire.", ""]
    return "\n".join(r)


def _caption(formato, tema, voci) -> str:
    nomi = [t.firma for t in voci if t.firma]
    elenco = ", ".join(nomi[:-1]) + (" e " + nomi[-1] if len(nomi) > 1 else (nomi[0] if nomi else ""))
    if formato == "voci":
        corpo = ("Le voci della settimana.\n\nOgni settimana lasciamo la parola a chi corre con noi: messaggi veri, arrivati in chat "
                 "dopo allenamenti e gare." + (f" Questa settimana ci hanno scritto {elenco}." if elenco else "") +
                 f"\n\nSe vuoi capire da dove partire anche tu, commenta {PAROLA_CTA}: ti scriviamo noi per raccontarti come funziona il coaching personalizzato.")
    else:
        t = tema["titolo"].replace("*", "")
        corpo = (f"{t}\n\n{len(voci)} allievi ci hanno scritto com'è andata: sono i loro messaggi, così come ci sono arrivati."
                 f"\n\nSe ti ritrovi in queste storie, commenta {PAROLA_CTA}: ti scriviamo noi per capire insieme da dove partire con il coaching personalizzato.")
    return corpo + "\n\n#correrenaturale #corsa #running #testimonianze\n"


def main():
    ap = argparse.ArgumentParser(description="Format settimanali delle testimonianze")
    ap.add_argument("--radice")
    ap.add_argument("--data")
    ap.add_argument("--uscite", type=int, default=4)
    ap.add_argument("--da", type=int, default=1, help="numero della prima uscita da creare")
    ap.add_argument("--esempio", help="screen di prova (immagine) da mettere nei riquadri: solo per vedere come verrà")
    ap.add_argument("--registra", action="store_true", help="scrive le testimonianze usate nel registro (90 giorni)")
    a = ap.parse_args()
    radice = Path(a.radice).resolve() if a.radice else QUI
    config = json.loads((QUI / "config.json").read_text(encoding="utf-8"))
    oggi = dati.leggi_data(a.data) if a.data else date.today()
    tutte, riga, allegati, registro = carica(radice, config, oggi)
    piano, n_valide = scegli(tutte, allegati, registro, config, oggi, a.uscite, a.da)
    print(f"Testimonianze utilizzabili con almeno uno screen: {n_valide}")
    for formato in ("voci", "tema"):
        for k, u in enumerate(piano[formato], a.da):
            cartella, file = scrivi_uscita(radice, formato, k, u, riga, allegati, esempio=a.esempio)
            print(f"  {cartella.name}: {len(file)} slide · " + ", ".join(t.id for t in u["voci"]) + (f" · audio {u['audio'].id}" if u["audio"] else ""))
            if a.registra:
                registro.registra(oggi, u["voci"] + ([u["audio"]] if u["audio"] else []), "carosello", formato,
                                  (u["tema"] or {}).get("chiave", "voci"), "unita", cartella, aggiungi=True)


if __name__ == "__main__":
    main()
