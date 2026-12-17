#!/usr/bin/env python3
"""Parole di wordsW.json fra due tempi del sorgente, compatte: tempo|parola (per agganciare `cues` e tagli)."""
import json, sys
a, b = float(sys.argv[1]), float(sys.argv[2])
ws = json.load(open(sys.argv[3] if len(sys.argv) > 3 else "src/cn/wordsW.json"))
print("  ".join(f"{x['startMs']/1000:.2f}|{x['text'].strip()}|{x['endMs']/1000:.2f}" for x in ws if a <= x["startMs"] / 1000 <= b))
