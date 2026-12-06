#!/usr/bin/env python3
"""Parole con punteggiatura e maiuscole quando Whisper le ha tolte (YTCN 30: tutto minuscolo, senza punti): prende i TEMPI dalle parole
allineate (scripts/cn_align.py) e il TESTO dalla trascrizione scritta a mano (capoversi «[mm:ss] …» di consegne/trascrizioni/*.md).
Le parole si accoppiano una a una; dove il testo a mano ha più o meno parole (correzioni: «ea» → «e a», «sonno» «-veglia» → «sonno-veglia»)
il tempo del tratto si divide in proporzione alle lettere. Stampa ogni tratto che non combacia, da LEGGERE.
Uso: python3 scripts/j_words_text.py work/ytcn30/ytcn30_words.json ../video-editing/consegne/trascrizioni/YTCN30_trascrizione.md src/cn/words30.json"""
import difflib, json, re, sys
al = json.load(open(sys.argv[1]))
txt = " ".join(re.sub(r"^\[\d+:\d+\]\s*", "", l) for l in open(sys.argv[2], encoding="utf8").read().splitlines() if re.match(r"^\[\d+:\d+\]", l))
tok = txt.split()
norm = lambda t: re.sub(r"[^a-zàáèéìíòóùú0-9]", "", t.lower().replace("’", "'"))
A = [norm(t) for t in tok]; B = [norm(x["text"]) for x in al]
out = []
def put(i1, i2, s, e):
    """Le parole tok[i1:i2] nel tratto s-e (ms), in proporzione alle lettere."""
    n = sum(max(1, len(A[i])) for i in range(i1, i2)); t = s
    for i in range(i1, i2):
        d = (e - s) * max(1, len(A[i])) / n
        out.append({"text": " " + tok[i], "startMs": round(t), "endMs": round(t + d), "timestampMs": round(t + d / 2), "confidence": 1})
        t += d
for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if op == "equal":
        for k in range(i2 - i1):
            x = al[j1 + k]; out.append({"text": " " + tok[i1 + k], "startMs": x["startMs"], "endMs": x["endMs"], "timestampMs": (x["startMs"] + x["endMs"]) // 2, "confidence": 1})
        continue
    print(f"{op:8s} {al[j1]['startMs'] / 1000 if j1 < len(al) else 0:7.2f}  testo: {' '.join(tok[i1:i2])!r}  parlato: {' '.join(x['text'].strip() for x in al[j1:j2])!r}")
    if i1 == i2: continue  # parola in più nel parlato: resta fuori dai sottotitoli
    if j1 == j2:  # parola in più nel testo: una fessura fra le due vicine
        s = al[j1 - 1]["endMs"] if j1 else 0; e = al[j1]["startMs"] if j1 < len(al) else s + 100
        put(i1, i2, s, max(e, s + 40))
    else:
        put(i1, i2, al[j1]["startMs"], al[j2 - 1]["endMs"])
for a, b in zip(out, out[1:]):
    assert a["startMs"] <= b["startMs"], (a, b)
json.dump(out, open(sys.argv[3], "w"), ensure_ascii=False)
print(len(al), "parole allineate →", len(out), "parole nel testo")
