#!/usr/bin/env python3
"""Webinar: parole con il tempo del sorgente, una riga ogni pausa (>0,35 s) o ogni 14 parole. Uso: w_words.py parole.json DA A"""
import json, sys
w = json.load(open(sys.argv[1])); a, b = float(sys.argv[2]), float(sys.argv[3]); line = []; prev = None
for x in w:
    s, e, t = x["startMs"] / 1000, x["endMs"] / 1000, x["text"].strip()
    if s < a or s > b: continue
    if line and (s - prev > 0.35 or len(line) >= 14): print(" ".join(line), f"→{prev:.2f}"); line = []
    if not line: line.append(f"[{s:.2f}]")
    line.append(t); prev = e
if line: print(" ".join(line), f"→{prev:.2f}")
