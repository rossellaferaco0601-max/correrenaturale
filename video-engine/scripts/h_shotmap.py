#!/usr/bin/env python3
"""Mappa delle inquadrature per scripts/cn_master_shots.py a partire dall'analisi di scripts/cn_shots.py (volto fotogramma per fotogramma
a 30 fps + stacchi). Ogni stacco viene fissato al fotogramma NATIVO del sorgente (differenza tra fotogrammi alla cadenza vera, es. 23,976),
così nel master non resta un fotogramma dell'inquadratura vicina. Volto in frazioni del fotogramma, x = BORDO SINISTRO (errore del 24/11: non il centro).
Uso: python3 scripts/h_shotmap.py public/ytcn32/ytcn32_src.mp4 work/ytcn32_shots.json   (il file viene riscritto come lista; l'analisi resta in *_analisi.json)
Poi: python3 scripts/g_unify.py work/ytcn32_shots.json"""
import json, os, subprocess, sys
import numpy as np
src, path = sys.argv[1], sys.argv[2]
raw = path.replace(".json", "_analisi.json")
a = json.load(open(path))
if isinstance(a, dict): os.replace(path, raw)
a = json.load(open(raw)); SW, SH = a["size"]; faces, cuts30 = a["faces"], a["cuts"]
r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate,nb_frames", "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip().split(",")
num, den = r[0].split("/"); FN = int(num) / int(den)
p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", src, "-vf", "scale=160:90", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE, bufsize=160 * 90 * 64)
d, prev = [], None
while True:
    b = p.stdout.read(160 * 90)
    if len(b) < 160 * 90: break
    g = np.frombuffer(b, np.uint8).astype(np.int16); d.append(0.0 if prev is None else float(np.mean(np.abs(g - prev)))); prev = g
N = len(d); dur = N / FN
bounds = [0.0]
for c in cuts30:
    k0 = round(c / 30 * FN); ks = [k for k in range(max(1, k0 - 2), min(N, k0 + 3))]
    k = max(ks, key=lambda i: d[i]); bounds.append(round(k / FN, 4))
bounds.append(round(dur, 4))
out = []
for f0, f1 in zip(bounds[:-1], bounds[1:]):
    fr = [faces[i] for i in range(int(np.ceil(f0 * 30)) + 1, min(len(faces), int(f1 * 30) - 1)) if faces[i]] or [faces[i] for i in range(int(f0 * 30), min(len(faces), int(np.ceil(f1 * 30)))) if faces[i]]
    tot = max(1, int(f1 * 30) - int(f0 * 30))
    s = {"from": f0, "to": f1}
    if fr:
        m = np.median(np.array(fr), axis=0); cx = [(q[0] + q[2] / 2) / SW for q in fr]
        s.update(face=[round(m[0] / SW, 4), round(m[1] / SH, 4), round(m[2] / SW, 4), round(m[3] / SH, 4)], spread=round(max(cx) - min(cx), 3),
                 ymin=round(min(q[1] for q in fr) / SH, 3), botmax=round(max(q[1] + q[3] for q in fr) / SH, 3), nf=round(min(1, len(fr) / tot), 2))
    out.append(s)
json.dump(out, open(path, "w"), indent=0)
print(f"{len(out)} inquadrature, cadenza nativa {FN:.3f}, durata {dur:.2f} s")
for s in out: print(f"{s['from']:8.3f} {s['to']:8.3f}", s.get("face"), s.get("spread"), s.get("botmax"))
