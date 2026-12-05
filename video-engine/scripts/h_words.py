#!/usr/bin/env python3
"""Parole di Whisper ripulite prima dell'allineamento: unisce gli apostrofi («all» + «'altro» → «all'altro») e i trattini dei numeri
(«170» + «-180» → «170-180»), applica le correzioni a mano (testo esatto della parola → nuovo testo).
Uso: python3 scripts/h_words.py work/ytcn32/whisper.json work/ytcn32/words_in.json ['{"pronti":"pronte"}']"""
import json, sys
w = json.load(open(sys.argv[1])); fix = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
out = []
for x in w:
    t = x["text"].strip()
    if out and (t.startswith("'") or t.startswith("-") or out[-1]["text"].endswith("'")):
        out[-1]["text"] += t; out[-1]["endMs"] = x["endMs"]; continue
    out.append({**x, "text": t})
for x in out:
    k = x["text"]
    if k in fix: x["text"] = fix[k]
    x["text"] = " " + x["text"]
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False, indent=0); print(len(w), "→", len(out), "parole")
