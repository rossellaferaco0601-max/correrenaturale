#!/usr/bin/env python3
"""Sfondo e punti del corpo del reel T1 «Le 7 fondamenta» (src/cn/Forma.tsx, 23/12): monta in UN video le riprese in pista al
rallentatore (50 fotogrammi al secondo portati a 25: un fotogramma del sorgente = un fotogramma del reel) con i due FERMO IMMAGINE
come nella reference (appoggio sotto il baricentro; testa, bacino e piedi in linea) e scrive, fotogramma per fotogramma del reel,
i punti del corpo, il centro della «cinepresa» e l'altezza del terreno.
Uso (da video-engine/):  python3 scripts/forma_bg.py
Prima: ../.claude/skills/effects/.venv/bin/python scripts/ai/pose_run.py public/caption/src/mot7_150391/v.mp4 0 6.1 src/cn/poses/forma_a.json 150,640,560,820
       ../.claude/skills/effects/.venv/bin/python scripts/ai/pose_run.py public/caption/src/mot7_149916/v.mp4 0 4.6 src/cn/poses/forma_b.json 100,640,560,860
Esce: public/forma/t1.mp4 e src/cn/poses/forma_t1.json {frames: [{p, cx, g}], marks: {f1, f2, move, end, n}, contacts: [fotogrammi d'arrivo a terra]}."""
import json, subprocess, sys
import numpy as np
SRC = {"a": "public/caption/src/mot7_150391/v.mp4", "b": "public/caption/src/mot7_149916/v.mp4"}
WIDE = 117          # fotogrammi della prima parte (scritte che si sommano) prima di cercare l'appoggio del primo fermo immagine
F1, F2 = 65, 60     # durata dei due fermo immagine (fotogrammi a 25 al secondo)
MOVE = 110          # seconda ripresa: ritmo e parabola
END = 100           # di nuovo la prima ripresa dall'inizio: riepilogo e cartello finale

def load(k):
    P = np.array(json.load(open(f"src/cn/poses/forma_{k}.json"))["pts"])[:, :, :2]   # (n, 23, 2)
    n = len(P); hx = (P[:, 11, 0] + P[:, 12, 0]) / 2
    def smooth(v, r):
        return np.array([v[max(0, i - r):i + r + 1].mean() for i in range(n)])
    low = P[:, [17, 19, 20, 22], 1].max(1)                       # il punto più basso dei due piedi
    g = smooth(np.array([low[max(0, i - 20):i + 21].max() for i in range(n)]), 12)   # terreno: segue la cinepresa che si inclina
    return {"P": P, "cx": smooth(hx, 25), "g": g, "hx": hx, "n": n}

A, B = load("a"), load("b")

def mids(c):
    """fotogrammi di pieno appoggio: il piede più basso passa sotto le anche (da davanti a dietro). Si riconoscono dal movimento
    del piede rispetto alle anche, non dalla quota del terreno (la cinepresa si muove): uno ogni 17 fotogrammi circa = 173 passi al minuto"""
    P, hx, res = c["P"], c["hx"], []
    dx = [(P[:, a, 0] + P[:, b, 0]) / 2 - hx for a, b in ((17, 19), (20, 22))]
    fy = [np.maximum(P[:, a, 1], P[:, b, 1]) for a, b in ((17, 19), (20, 22))]
    for s in (0, 1):
        for i in range(1, c["n"]):
            if dx[s][i - 1] > 0 >= dx[s][i] and fy[s][i] > fy[1 - s][i]: res.append(i)
    return sorted(res)

mA, mB = mids(A), mids(B)
print("pieno appoggio A:", mA); print("pieno appoggio B:", mB)
gaps = np.diff(mA + [x + 10000 for x in mB]); gaps = gaps[gaps < 40]
print(f"cadenza misurata: {60 * 50 / gaps.mean():.0f} passi al minuto")
# Daniele è di profilo pieno solo nei primi due secondi di ogni ripresa (poi la cinepresa lo prende da dietro): si usano quelli.
# primo fermo immagine: tre fotogrammi prima del pieno appoggio (il piede è appena atterrato); secondo: il pieno appoggio dopo
# la ripresa principale è la B (mot7_149916: Daniele più grande e di profilo pieno), la A fa da seconda inquadratura
k1 = next(j for j, i in enumerate(mB) if i - 3 >= WIDE); fA = mB[k1] - 3; fB = mB[k1 + 1]
print(f"fermo 1: fotogramma {fA}  fermo 2: fotogramma {fB}")
# (ripresa, primo fotogramma, ultimo escluso, ripetizioni del primo se è un fermo immagine)
SEG = [("b", 0, fA + 1, 0), ("b", fA, fA + 1, F1), ("b", fA + 1, fB + 1, 0), ("b", fB, fB + 1, F2), ("a", 0, MOVE, 0), ("b", 0, END, 0)]
seq, starts = [], []
for k, a, b, rep in SEG:
    starts.append(len(seq)); seq += [(k, a)] * rep if rep else [(k, i) for i in range(a, b)]
clips = {"a": A, "b": B}
frames = [{"p": np.round(clips[k]["P"][i], 1).tolist(), "cx": round(float(clips[k]["cx"][i]), 1), "g": round(float(clips[k]["g"][i]), 1)} for k, i in seq]
con = [j for j, (k, i) in enumerate(seq) if (i + 4) in (mA if k == "a" else mB) and (j == 0 or seq[j - 1] != (k, i))]   # arrivo a terra = quattro fotogrammi prima del pieno appoggio
marks = {"f1": [starts[1], F1], "f2": [starts[3], F2], "move": starts[4], "end": starts[5], "n": len(seq)}
json.dump({"frames": frames, "marks": marks, "contacts": con}, open("src/cn/poses/forma_t1.json", "w"), separators=(",", ":"))
print(f"{len(seq)} fotogrammi ({len(seq) / 25:.2f} s):", marks)
if "--solo-punti" in sys.argv: sys.exit(0)
parts, labels = [], []
na = sum(1 for s_ in SEG if s_[0] == "a"); nb = len(SEG) - na
fc = "".join((f"[{n_}:v]split={c_}" + "".join(f"[{k_}{j}]" for j in range(c_)) + ";") if c_ > 1 else f"[{n_}:v]null[{k_}0];" for n_, k_, c_ in ((0, "a", na), (1, "b", nb)))
ia = ib = 0
for j, (k, a, b, rep) in enumerate(SEG):
    src = f"[a{ia}]" if k == "a" else f"[b{ib}]"
    if k == "a": ia += 1
    else: ib += 1
    fc += f"{src}trim=start_frame={a}:end_frame={b}," + (f"loop=loop={rep - 1}:size=1:start=0," if rep else "") + f"setpts=N/25/TB[s{j}];"
fc += "".join(f"[s{j}]" for j in range(len(SEG))) + f"concat=n={len(SEG)}:v=1:a=0,fps=25,format=yuv420p[v]"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", SRC["a"], "-i", SRC["b"], "-filter_complex", fc, "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "13", "-preset", "medium", "-r", "25", "public/forma/t1.mp4"], check=True)
n = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", "public/forma/t1.mp4"], capture_output=True, text=True).stdout.strip()
print(f"public/forma/t1.mp4: {n} fotogrammi (attesi {len(seq)})")
