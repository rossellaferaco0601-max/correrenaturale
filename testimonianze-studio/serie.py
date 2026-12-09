"""Testimonianze Studio — serie «problemi»: trova i problemi più ricorrenti nelle testimonianze e, per ognuno,
crea un carosello e un set di stories con il problema nel titolo di copertina e le schermate dei messaggi.

    python serie.py analisi                 legge le testimonianze valide e raggruppa i problemi (dati/problemi.json)
    python serie.py genera --quanti 10      un carosello + un set di stories per ciascuno dei primi 10 problemi
    python serie.py genera --solo 3         rifà solo il problema n. 3

Valgono tutte le regole del flusso quotidiano (consenso, minorenni, 90 giorni, citazioni fedeli, salute).
Ogni testimonianza entra in un solo contenuto della serie. Uscita in <radice>/Serie-problemi/.
"""
from __future__ import annotations

import argparse
import json
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

QUI = Path(__file__).resolve().parent
sys.path.insert(0, str(QUI))

from ts import consegna, controlli, dati, grafica, scrittura, selezione  # noqa: E402

CARTELLA = "Serie-problemi"
CARTELLA_PAURE = "Serie-paure"
TEMA_PAURE = 3   # sfasa la rotazione dei colori rispetto alla serie problemi
IN_PARALLELO = 4

ETICHETTA = """Per ogni testimonianza qui sotto dimmi QUALE PROBLEMA aveva la persona prima o durante il percorso: la difficoltà,
la paura, il blocco o la convinzione che la frenava (non il risultato). Scrivilo come lo direbbe lei, in 3-8 parole,
in minuscolo: «ho sempre dolore al ginocchio», «paura di non finire la maratona», «i miei tempi non migliorano».
- «problemi»: da 0 a 2 frasi. Lista vuota se il testo non racconta nessun problema (per esempio solo un ringraziamento o la cronaca di una gara andata bene).
- «dettaglio»: quanto il testo racconta quel problema: 0 per niente, 1 accenno, 2 chiaro, 3 raccontato con particolari.
Usa solo quello che c'è scritto: non dedurre problemi che il testo non dice.
Rispondi con un solo oggetto JSON: {"righe": [{"id": "...", "problemi": ["..."], "dettaglio": 0}]}

Testimonianze:
"""

RAGGRUPPA = """Qui sotto ci sono i problemi raccontati dagli allievi di una scuola di corsa (Correre Naturale), uno per riga: id e frase.
Raggruppali nei problemi più ricorrenti: da 12 a 16 gruppi, ognuno un problema preciso e riconoscibile da chi corre
(non categorie vaghe come «difficoltà varie»). Una riga può stare in un solo gruppo; le righe che non c'entrano con nessun gruppo si lasciano fuori.
Per ogni gruppo:
- «chiave»: 2-3 parole minuscole con trattini (es. dolori-ricorrenti);
- «titolo»: il problema detto a chi legge, in seconda persona, come titolo di copertina (max 60 caratteri, niente numeri, niente soluzione);
- «descrizione»: 1-2 frasi su come si presenta questo problema nelle testimonianze;
- «salute»: true se il gruppo riguarda una malattia o condizione medica (diabete, neuropatia, malattie croniche, tumori, problemi cardiaci…), false per dolori e infortuni da corsa;
- «righe»: gli indici (numeri interi) delle righe del gruppo.
Rispondi con un solo oggetto JSON: {"gruppi": [{"chiave": "...", "titolo": "...", "descrizione": "...", "salute": false, "righe": [0, 1]}]}

Righe:
"""


def _carica(radice: Path, config: dict, oggi: date):
    tutte = dati.carica(radice / "dati" / "testimonianze.csv")
    registro = selezione.Registro(radice / "dati" / "registro_utilizzi.csv")
    validi = [t for t in tutte if selezione.motivo_esclusione(t, oggi, registro, config) is None]
    return tutte, validi, registro


def analisi(radice: Path, config: dict, oggi: date) -> dict:
    _, validi, _ = _carica(radice, config, oggi)
    lotti = [validi[i:i + 20] for i in range(0, len(validi), 20)]

    def etichetta(lotto):
        righe = [dict(id=t.id, risultato=t.risultato, testo=t.testo_pulito[:1800]) for t in lotto]
        for _ in range(3):
            try:
                r = scrittura.chiedi_a_claude(ETICHETTA + json.dumps(righe, ensure_ascii=False, indent=1), config)
                return [x for x in r.get("righe", []) if str(x.get("id")) in {t.id for t in lotto}]
            except Exception as e:
                print("  riprovo un lotto:", str(e)[:120])
        return []

    with ThreadPoolExecutor(IN_PARALLELO) as ex:
        etichette = [x for l in ex.map(etichetta, lotti) for x in l]
    print(f"Etichettate {len(etichette)} testimonianze su {len(validi)}")
    frasi = [(str(e["id"]), p, int(e.get("dettaglio") or 0)) for e in etichette for p in (e.get("problemi") or [])[:2] if p]
    elenco = "\n".join(f"{i}. {p}" for i, (_, p, _) in enumerate(frasi))
    gruppi = scrittura.chiedi_a_claude(RAGGRUPPA + elenco, config)["gruppi"]
    per_id = {t.id: t for t in validi}
    pref = config["selezione"]["forza_preferita"]
    out = []
    for g in gruppi:
        membri = {}
        for i in g.get("righe", []):
            if isinstance(i, int) and 0 <= i < len(frasi):
                tid, frase, det = frasi[i]
                if tid not in membri or det > membri[tid]["dettaglio"]:
                    membri[tid] = dict(id=tid, frase=frase, dettaglio=det)
        membri = list(membri.values())
        out.append(dict(chiave=g["chiave"], titolo=g["titolo"], descrizione=g.get("descrizione", ""), salute=bool(g.get("salute")),
                        testimonianze=len(membri), forti=sum(1 for m in membri if per_id[m["id"]].forza >= pref), membri=membri))
    out.sort(key=lambda g: (-g["testimonianze"], -g["forti"]))
    ris = dict(data=oggi.isoformat(), valide=len(validi), con_problema=len({f[0] for f in frasi}), problemi=out)
    (radice / "dati" / "problemi.json").write_text(json.dumps(ris, ensure_ascii=False, indent=1), encoding="utf-8")
    return ris


def _punti(t, m, oggi, config) -> float:
    return m["dettaglio"] * 3 + t.forza * 2 + selezione.punti_stagione(t, oggi, config) * .5 + min(len(t.testo_pulito), 1500) / 500


def assegna(problemi: list[dict], validi: list, registro, oggi: date, config: dict, quanti: int, per_rosa=4, salta=(),
            solo_carosello=False) -> list[dict]:
    """Sceglie i problemi della serie e divide le testimonianze: nessuna entra in due contenuti."""
    per_id = {t.id: t for t in validi}
    gia = {r["id"] for r in registro.righe if CARTELLA not in r.get("cartella", "")}  # usate nelle consegne quotidiane, anche di oggi
    minima = config["selezione"]["forza_minima"]
    prese, piano = set(gia), []
    for p in problemi:
        if len(piano) >= quanti:
            break
        if p["salute"] or p["chiave"] in salta:
            continue  # i problemi di salute non diventano «titolo + soluzione»: restano esperienze personali
        liberi = [(per_id[m["id"]], m) for m in p["membri"] if m["id"] in per_id and m["id"] not in prese
                  and per_id[m["id"]].forza >= minima and m["dettaglio"] >= 1 and not per_id[m["id"]].salute]
        liberi.sort(key=lambda tm: -_punti(tm[0], tm[1], oggi, config))
        if len(liberi) < (3 if solo_carosello else 4):
            continue
        if solo_carosello:
            car, sto = [t for t, _ in liberi[:per_rosa]], []
        else:
            car, sto = [t for t, _ in liberi[0::2][:per_rosa]], [t for t, _ in liberi[1::2][:per_rosa]]
        prese |= {t.id for t in car + sto}
        piano.append(dict(n=len(piano) + 1, problema=p, carosello=car, stories=sto))
    return piano


def scrivi_pezzo(radice: Path, config: dict, oggi: date, voce: dict, formato: str, registro_lock) -> dict:
    p, rosa_l = voce["problema"], voce[formato]
    rosa = {t.id: t for t in rosa_l}
    for t in rosa_l:
        t.extra = dict(leva=1, stagione=selezione.punti_stagione(t, oggi, config), evento=None, punti=0)
    modello = "C-schermo" if formato == "carosello" else "S-schermo"
    piano = dict(formato=formato, giorno=selezione.GIORNI[oggi.weekday()])
    piano.update({"taglio": "Educativo" if voce["n"] % 2 else "Pratico"} if formato == "carosello" else {"leva": "Obiezioni"})
    base = scrittura.istruzioni(oggi, piano, rosa_l, [modello], config, problema=p)
    errori, con, avvisi = [], None, []
    for _ in range(config["claude"].get("tentativi", 2) + 1):
        try:
            con = controlli.rifinisci(scrittura.chiedi_a_claude(base + (scrittura.correzione(errori) if errori else ""), config))
        except Exception as e:
            errori, con = [f"Risposta non utilizzabile: {e}"], None
            continue
        con["modello"] = con.get("modello") or modello
        errori, avvisi = controlli.controlla(con, formato, rosa, [modello], config, serie=True)
        obb = voce.get("obbligatoria")
        if obb and (obb not in con.get("ids", []) or not con["elementi"] or
                    (con["elementi"][0].get("citazioni") or [{}])[0].get("id") != obb):
            errori.append(f"La testimonianza {obb} (quella con l'audio) è obbligatoria e la sua citazione va in copertina.")
        if not errori:
            break
    cartella = radice / voce.get("cartella", CARTELLA) / f"{voce['n']:02d}-{p['chiave']}" / formato
    if errori or not con:
        consegna.scrivi_errore(cartella, "CONTENUTO NON GENERATO", "- " + "\n- ".join(errori))
        return dict(n=voce["n"], formato=formato, ok=False, errori=errori, cartella=cartella)
    usate = [rosa[i] for i in con["ids"]]
    sel = dict(validi=voce["validi"], forti_liberi=voce["forti"], in_leva=len(rosa_l), esclusi={}, note=[])
    for c in (con["elementi"][0].get("citazioni") or [])[:1]:
        c["audio"] = rosa[c["id"]].audio
    file = consegna.scrivi(cartella, oggi, piano, con, usate, sel, avvisi, config, ctx={"tema": voce["n"] - 1 + voce.get("tema", 0) + (formato == "stories")})
    scheda = cartella / "scheda.md"
    scheda.write_text(f"**{voce.get('serie', 'Serie problemi')} · n. {voce['n']} · «{p['titolo']}»** — problema raccontato in {p['testimonianze']} testimonianze "
                      f"({p['forti']} con Forza 4–5).\n\n" + scheda.read_text(encoding="utf-8"), encoding="utf-8")
    (cartella / "contenuto.json").write_text(json.dumps(con, ensure_ascii=False, indent=1), encoding="utf-8")
    _foglio(file, cartella.parent / f"anteprima-{formato}.jpg", 560 if formato == "carosello" else 640)
    return dict(n=voce["n"], formato=formato, ok=True, con=con, usate=usate, avvisi=avvisi, cartella=cartella, piano=piano, pezzi=len(file))


def genera(radice: Path, config: dict, oggi: date, quanti: int, solo: int | None, salta=()) -> list[dict]:
    pj = radice / "dati" / "problemi.json"
    if not pj.exists():
        analisi(radice, config, oggi)
    problemi = json.loads(pj.read_text(encoding="utf-8"))["problemi"]
    _, validi, registro = _carica(radice, config, oggi)
    forti = sum(1 for t in validi if t.forza >= config["selezione"]["forza_preferita"])
    piano = assegna(problemi, validi, registro, oggi, config, quanti, salta=salta)
    for v in piano:
        v.update(validi=len(validi), forti=forti)
    lavori = [(v, f) for v in piano for f in ("carosello", "stories") if solo in (None, v["n"])]
    with ThreadPoolExecutor(IN_PARALLELO) as ex:
        ris = list(ex.map(lambda vf: scrivi_pezzo(radice, config, oggi, vf[0], vf[1], None), lavori))
    # registro: una riga per testimonianza usata (i contenuti della serie si aggiungono, non sostituiscono la giornata)
    rifatti = {str(r["cartella"]) for r in ris}
    registro.righe = [r for r in registro.righe if r.get("cartella") not in rifatti]
    for r in ris:
        if r["ok"]:
            registro.registra(oggi, r["usate"], r["formato"], r["con"]["modello"], "Serie problemi", r["con"]["storia"], r["cartella"], aggiungi=True)
    _indice(radice, piano, ris, problemi, oggi)
    return ris


def _foglio(file: list[Path], uscita: Path, alt: int):
    from PIL import Image
    ims = [Image.open(f) for f in file]
    ims = [i.resize((round(i.width * alt / i.height), alt)) for i in ims]
    foglio = Image.new("RGB", (sum(i.width + 12 for i in ims) + 12, alt + 24), "#D9D9D9")
    x = 12
    for i in ims:
        foglio.paste(i, (x, 12))
        x += i.width + 12
    foglio.save(uscita, quality=86)


def _contenuti(radice: Path):
    """Tutti i contenuto.json già scritti: le serie e le consegne quotidiane."""
    return (sorted((radice / CARTELLA).glob("*/*/contenuto.json")) + sorted((radice / CARTELLA_PAURE).glob("*/*/contenuto.json"))
            + sorted((radice / "Serie-audio").glob("*/*/contenuto.json")) + sorted(radice.glob("Consegne/*/contenuto.json")))


def evidenzia(radice: Path, config: dict):
    """Aggiunge la frase chiave in evidenza alle citazioni dei contenuti già scritti (le parole non cambiano)."""
    def uno(cj):
        con = json.loads(cj.read_text(encoding="utf-8"))
        try:
            n = scrittura.evidenzia(con, config)
        except Exception as e:
            return f"{cj.parent}: non riuscito ({str(e)[:80]})"
        cj.write_text(json.dumps(con, ensure_ascii=False, indent=1), encoding="utf-8")
        return f"{cj.parent.parent.name}/{cj.parent.name}: {n} citazioni evidenziate"
    with ThreadPoolExecutor(IN_PARALLELO) as ex:
        for r in ex.map(uno, _contenuti(radice)):
            print(r)


def ridisegna(radice: Path, config: dict):
    """Rifà solo le grafiche (PNG, PPTX, anteprime) dai contenuto.json già scritti: serve dopo un ritocco ai modelli."""
    from ts import modelli
    audio = {t.id for t in dati.carica(radice / "dati" / "testimonianze.csv") if t.audio}
    for cj in _contenuti(radice):
        con = json.loads(cj.read_text(encoding="utf-8"))
        in_serie = CARTELLA in str(cj) or CARTELLA_PAURE in str(cj) or "Serie-audio" in str(cj)
        formato = cj.parent.name if in_serie else ("carosello" if con["modello"].startswith("C-") else "stories")
        tema = (int(cj.parent.parent.name[:2]) - 1 + (TEMA_PAURE if CARTELLA_PAURE in str(cj) else 1 if "Serie-audio" in str(cj) else 0)
                + (formato == "stories")) if in_serie else dati.leggi_data(cj.parent.name[:10]).toordinal()
        for c in (con["elementi"][0].get("citazioni") or [])[:1]:
            c["audio"] = c["id"] in audio
        tele = modelli.disegna(con["modello"], con, {"tema": tema, "usa_foto": config.get("grafica", {}).get("usa_foto", True)})
        for vecchio in list(cj.parent.glob("*.png")) + list(cj.parent.glob("*.pptx")):
            vecchio.unlink()
        file = grafica.salva(tele, cj.parent, "carosello" if formato == "carosello" else "storia",
                             pptx="carosello.pptx" if formato == "carosello" else "stories.pptx")
        _foglio(file, (cj.parent.parent / f"anteprima-{formato}.jpg") if in_serie else (cj.parent / "anteprima.jpg"), 560 if formato == "carosello" else 640)
        print("ridisegnato", cj.parent.parent.name if in_serie else "", cj.parent.name, len(file))


def _indice(radice: Path, piano: list[dict], ris: list[dict], problemi: list[dict], oggi: date):
    per = defaultdict(dict)
    for r in ris:
        per[r["n"]][r["formato"]] = r
    righe = [f"# Serie «problemi» · {oggi.isoformat()}", "",
             "Un carosello e un set di stories per ciascuno dei problemi più ricorrenti nelle testimonianze. In copertina c'è il problema; "
             "le schermate riportano le parole esatte degli allievi, ricomposte in stile brand (non sono gli screenshot originali).", "",
             "| N. | Problema in copertina | Testimonianze che lo raccontano | Carosello | Stories |", "|---|---|---|---|---|"]
    for v in piano:
        def cella(f):
            r = per.get(v["n"], {}).get(f)
            if not r:
                return "non rifatto"
            if not r["ok"]:
                return "NON GENERATO (vedi ERRORE.txt)"
            return f"{r['pezzi']} {'slide' if f == 'carosello' else 'storie'} · " + ", ".join(t.firma or "anonimo" for t in r["usate"])
        p = v["problema"]
        righe.append(f"| {v['n']:02d} | {p['titolo']} | {p['testimonianze']} ({p['forti']} con Forza 4–5) | {cella('carosello')} | {cella('stories')} |")
    righe += ["", "## Tutti i problemi trovati", "", "| Problema | Testimonianze | Forza 4–5 | Nota |", "|---|---|---|---|"]
    scelti = {v["problema"]["chiave"] for v in piano}
    for p in problemi:
        nota = "nella serie" if p["chiave"] in scelti else "tema di salute: escluso dalla serie" if p["salute"] else "non in serie"
        righe.append(f"| {p['titolo']} | {p['testimonianze']} | {p['forti']} | {nota} |")
    (radice / CARTELLA).mkdir(parents=True, exist_ok=True)
    (radice / CARTELLA / "INDICE.md").write_text("\n".join(righe) + "\n", encoding="utf-8")


CARTELLA_AUDIO = "Serie-audio"


def audio(radice: Path, config: dict, oggi: date, voci: list[dict]) -> list[dict]:
    """Caroselli con l'AUDIO in copertina: la testimonianza con l'audio apre il carosello (lettore su cui montare
    l'originale) e altre testimonianze libere sullo stesso tema completano il racconto.
    voci: [{chiave, titolo, descrizione, audio: ID, compagne: [ID, ...]}]"""
    tutte, validi, registro = _carica(radice, config, oggi)
    per_id = {t.id: t for t in tutte}
    lavori = []
    for n, v in enumerate(voci, 1):
        a = per_id[v["audio"]]
        motivo = selezione.motivo_esclusione(a, oggi, registro, config)
        if motivo and not (motivo.startswith("testo troppo breve") and len(a.testo_pulito) >= 60):
            raise SystemExit(f"{a.id} non si può usare: {motivo}")   # per la copertina audio basta una frase breve
        if not a.audio:
            raise SystemExit(f"{a.id} non ha audio o video tra gli allegati")
        compagne = [per_id[i] for i in v["compagne"] if i in {t.id for t in validi} and not per_id[i].salute]
        problema = dict(chiave=v["chiave"], titolo=v["titolo"], descrizione=v["descrizione"], salute=False, testimonianze=len(compagne) + 1, forti=0,
                        nota_candidati=f"La testimonianza {a.id} ha un AUDIO originale: è obbligatoria, apre il carosello e la sua citazione va in copertina. "
                                       "Le altre testimonianze completano il racconto: alcune raccontano questo problema, altre lo smentiscono con il loro percorso. "
                                       "Non attribuire mai a un allievo una paura o un pensiero che il suo testo non dice.",
                        citazione_copertina=f"della testimonianza {a.id}, quella con l'audio (in copertina comparirà il lettore audio con il suo nome)",
                        nota_scelta=f"Usa SEMPRE la {a.id} più 1 o 2 delle altre (storia unita).")
        lavori.append(dict(n=n, problema=problema, carosello=[a] + compagne, stories=[], validi=len(validi), forti=0,
                           cartella=CARTELLA_AUDIO, serie="Serie audio", tema=1, obbligatoria=a.id))
    with ThreadPoolExecutor(IN_PARALLELO) as ex:
        ris = list(ex.map(lambda v: scrivi_pezzo(radice, config, oggi, v, "carosello", None), lavori))
    rifatti = {str(r["cartella"]) for r in ris}
    registro.righe = [r for r in registro.righe if r.get("cartella") not in rifatti]
    for r in ris:
        if r["ok"]:
            registro.registra(oggi, r["usate"], "carosello", r["con"]["modello"], "Serie audio", r["con"]["storia"], r["cartella"], aggiungi=True)
    return ris


CLASSIFICA = """Qui sotto ci sono paure e problemi tipici dei runner, poi alcune testimonianze di allievi di una scuola di corsa.
Per ogni testimonianza dimmi quali di queste paure RACCONTA davvero (la persona dice di averla avuta, o il testo la mostra chiaramente),
e quanto ne parla: 1 accenno, 2 chiaro, 3 raccontata con particolari. Al massimo 2 paure per testimonianza; nessuna se non ne racconta.
Usa solo quello che c'è scritto: non dedurre paure che il testo non dice.
Rispondi con un solo oggetto JSON: {"righe": [{"id": "...", "paure": [{"chiave": "...", "dettaglio": 2, "frase": "la paura con le sue parole, 3-10 parole"}]}]}

Paure:
"""


def paure(radice: Path, config: dict, oggi: date, quanti: int, solo: int | None = None) -> list[dict]:
    """Serie «paure»: un carosello per ciascuna delle paure tipiche dei runner (paure.json), costruito sulle
    testimonianze non ancora usate che quella paura la raccontano."""
    elenco = json.loads((QUI / "paure.json").read_text(encoding="utf-8"))["paure"]
    _, validi, registro = _carica(radice, config, oggi)
    chiavi = {p["chiave"] for p in elenco}
    testa = "\n".join(f"- {p['chiave']}: {p['descrizione']}" for p in elenco) + "\n\nTestimonianze:\n"
    lotti = [validi[i:i + 20] for i in range(0, len(validi), 20)]

    def classifica(lotto):
        righe = [dict(id=t.id, obiezione=t.obiezioni, profilo=t.profilo, testo=t.testo_pulito[:1800]) for t in lotto]
        for _ in range(3):
            try:
                r = scrittura.chiedi_a_claude(CLASSIFICA + testa + json.dumps(righe, ensure_ascii=False, indent=1), config)
                return [x for x in r.get("righe", []) if str(x.get("id")) in {t.id for t in lotto}]
            except Exception as e:
                print("  riprovo un lotto:", str(e)[:120])
        return []

    with ThreadPoolExecutor(IN_PARALLELO) as ex:
        etichette = [x for l in ex.map(classifica, lotti) for x in l]
    per_id = {t.id: t for t in validi}
    pref = config["selezione"]["forza_preferita"]
    problemi = []
    for p in elenco:
        # chi RACCONTA la paura (letto da Claude) vale di più di chi la SMONTA col suo risultato (colonna «Obiezione che smonta»)
        membri = {}
        for e in etichette:
            for q in e.get("paure") or []:
                if q.get("chiave") == p["chiave"]:
                    membri[str(e["id"])] = dict(id=str(e["id"]), frase=q.get("frase", ""), dettaglio=int(q.get("dettaglio") or 0) + 1, racconta=True)
        for t in validi:
            if t.id not in membri and (set(t.obiezioni) & set(p.get("obiezioni", [])) or set(t.profilo) & set(p.get("profili", []))):
                membri[t.id] = dict(id=t.id, frase="", dettaglio=1, racconta=False)
        membri = list(membri.values())
        problemi.append(dict(chiave=p["chiave"], titolo=p["titolo"], descrizione=p["descrizione"], salute=False,
                             racconta=sum(m["racconta"] for m in membri),
                             nota_candidati="Alcuni candidati raccontano questa paura; altri la SMENTISCONO con il loro percorso e il loro risultato. "
                                            "Non attribuire mai a un allievo una paura o un pensiero che il suo testo non dice: la paura la dici tu, rivolta a chi legge.",
                             citazione_copertina="che risponda alla paura del titolo: l'allievo che la racconta con parole sue oppure, se nessuno la racconta, la frase che più la smentisce",
                             nota_scelta="Scegli i candidati il cui testo racconta questa paura o la smentisce in modo chiaro e concreto.",
                             testimonianze=len(membri), forti=sum(1 for m in membri if per_id[m["id"]].forza >= pref), membri=membri))
    (radice / "dati").mkdir(exist_ok=True)
    (radice / "dati" / "paure.json").write_text(json.dumps(dict(data=oggi.isoformat(), valide=len(validi), paure=problemi), ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Testimonianze libere e valide: {len(validi)}")
    for p in problemi:
        print(f"  {p['testimonianze']:3d} ({p['forti']:2d} forti, {p['racconta']} la raccontano)  {p['titolo']}")
    # l'ordine è quello di paure.json: prima le paure scelte, poi le altre se servono
    piano = assegna(problemi, validi, registro, oggi, config, quanti, per_rosa=4, solo_carosello=True)
    forti = sum(1 for t in validi if t.forza >= pref)
    for v in piano:
        v.update(validi=len(validi), forti=forti, cartella=CARTELLA_PAURE, serie="Serie paure", tema=TEMA_PAURE)
    lavori = [v for v in piano if solo in (None, v["n"])]
    with ThreadPoolExecutor(IN_PARALLELO) as ex:
        ris = list(ex.map(lambda v: scrivi_pezzo(radice, config, oggi, v, "carosello", None), lavori))
    rifatti = {str(r["cartella"]) for r in ris}
    registro.righe = [r for r in registro.righe if r.get("cartella") not in rifatti]
    for r in ris:
        if r["ok"]:
            registro.registra(oggi, r["usate"], "carosello", r["con"]["modello"], "Serie paure", r["con"]["storia"], r["cartella"], aggiungi=True)
    righe = [f"# Serie «paure» · {oggi.isoformat()}", "", "Un carosello per ciascuna delle paure tipiche dei runner, costruito sulle testimonianze "
             "non ancora usate che quella paura la raccontano.", "", "| N. | Paura | Testimonianze libere che la raccontano | Carosello |", "|---|---|---|---|"]
    per_n = {r["n"]: r for r in ris}
    for v in piano:
        r, p = per_n.get(v["n"]), v["problema"]
        cella = "non rifatto" if not r else (f"{r['pezzi']} slide · " + ", ".join(t.firma or "anonimo" for t in r["usate"])) if r["ok"] else "NON GENERATO (vedi ERRORE.txt)"
        righe.append(f"| {v['n']:02d} | {p['titolo']} | {p['testimonianze']} | {cella} |")
    fuori = [p for p in problemi if p["chiave"] not in {v["problema"]["chiave"] for v in piano}]
    if fuori:
        righe += ["", "Non in serie (meno di 3 testimonianze libere che la raccontano): " + "; ".join(f"{p['titolo']} ({p['testimonianze']})" for p in fuori) + "."]
    (radice / CARTELLA_PAURE).mkdir(parents=True, exist_ok=True)
    (radice / CARTELLA_PAURE / "INDICE.md").write_text("\n".join(righe) + "\n", encoding="utf-8")
    return ris


def main():
    ap = argparse.ArgumentParser(description="Serie problemi")
    ap.add_argument("comando", choices=["analisi", "genera", "ridisegna", "evidenzia", "paure", "audio"])
    ap.add_argument("--voci", help="con «audio»: file JSON con [{chiave, titolo, descrizione, audio, compagne}]")
    ap.add_argument("--radice")
    ap.add_argument("--data")
    ap.add_argument("--quanti", type=int, default=10)
    ap.add_argument("--solo", type=int)
    ap.add_argument("--modello", help="modello per claude -p (es. opus), al posto di quello in config.json")
    ap.add_argument("--salta", default="", help="chiavi dei problemi da lasciare fuori, separate da virgola")
    a = ap.parse_args()
    radice = Path(a.radice).resolve() if a.radice else QUI
    config = json.loads((QUI / "config.json").read_text(encoding="utf-8"))
    if a.modello:
        config["claude"]["modello"] = a.modello
    oggi = dati.leggi_data(a.data) if a.data else date.today()
    if a.comando == "ridisegna":
        return ridisegna(radice, config)
    if a.comando == "evidenzia":
        return evidenzia(radice, config)
    if a.comando == "audio":
        for r in audio(radice, config, oggi, json.loads(Path(a.voci).read_text(encoding="utf-8"))):
            print(f"  {r['n']:02d} {'ok · ' + str(r['pezzi']) + ' slide · ' + ', '.join(t.id for t in r['usate']) if r['ok'] else 'NON GENERATO: ' + '; '.join(r['errori'])[:300]}")
        return
    if a.comando == "paure":
        for r in paure(radice, config, oggi, a.quanti, a.solo):
            print(f"  {r['n']:02d} {'ok · ' + str(r['pezzi']) + ' slide · ' + ', '.join(t.id for t in r['usate']) if r['ok'] else 'NON GENERATO: ' + '; '.join(r['errori'])[:200]}")
        return
    if a.comando == "analisi":
        r = analisi(radice, config, oggi)
        print(f"Testimonianze valide {r['valide']}, con un problema raccontato {r['con_problema']}")
        for p in r["problemi"]:
            print(f"  {p['testimonianze']:3d} ({p['forti']:2d} forti) {'[salute] ' if p['salute'] else ''}{p['titolo']}")
    else:
        for r in genera(radice, config, oggi, a.quanti, a.solo, salta=tuple(x.strip() for x in a.salta.split(",") if x.strip())):
            print(f"  {r['n']:02d} {r['formato']:9s} {'ok · ' + str(r['pezzi']) + ' grafiche · ' + ', '.join(t.id for t in r['usate']) if r['ok'] else 'NON GENERATO: ' + '; '.join(r['errori'])[:200]}")


if __name__ == "__main__":
    main()
