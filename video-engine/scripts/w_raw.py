#!/usr/bin/env python3
"""Testo grezzo di Whisper (work/web17/web17_words.json) fra due tempi, a capo a ogni pausa > 0,7 s: base per scrivere a mano i testi di testi.json.
Uso: python3 scripts/w_raw.py 1029 1095 [...altre coppie]"""
import json, sys
ws = json.load(open("work/web17/web17_words.json")); v = [float(a) for a in sys.argv[1:]]
for a, b in zip(v[::2], v[1::2]):
    out = []; last = None
    for x in ws:
        t = x["startMs"] / 1000
        if a <= t <= b:
            if last is None or t - last > 0.7: out.append(f"\n[{t:.1f}]")
            out.append(x["text"].strip()); last = x["endMs"] / 1000
    print(" ".join(out)); print("=====")
