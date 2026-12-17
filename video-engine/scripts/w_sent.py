#!/usr/bin/env python3
"""Webinar (serie W): frasi di src/cn/wordsW.json tra due tempi del sorgente, una per riga: «inizio fine testo» e, tra parentesi quadre,
le pause interne lunghe (≥ 0,7 s) con il tempo in cui cadono. Serve a scegliere i pezzi da passare a scripts/w_cut.py.
Uso: python3 scripts/w_sent.py 2084 2290"""
import json, sys
a, b = float(sys.argv[1]) * 1000, float(sys.argv[2]) * 1000
w = [x for x in json.load(open("src/cn/wordsW.json")) if a <= x["startMs"] <= b]
cur = []
def flush():
    if not cur: return
    gaps = [f"[{cur[i]['endMs'] / 1000:.2f}→{cur[i + 1]['startMs'] / 1000:.2f}]" for i in range(len(cur) - 1) if cur[i + 1]["startMs"] - cur[i]["endMs"] >= 700]
    print(f"{cur[0]['startMs'] / 1000:.2f} {cur[-1]['endMs'] / 1000:.2f} {''.join(x['text'] for x in cur).strip()} {' '.join(gaps)}")
for i, x in enumerate(w):
    if cur and x["startMs"] - cur[-1]["endMs"] > 4000: flush(); cur = []
    cur.append(x)
    if x["text"].strip()[-1:] in ".?!": flush(); cur = []
flush()
