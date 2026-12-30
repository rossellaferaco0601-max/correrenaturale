#!/usr/bin/env python3
"""V1 breve (30/12): versione sotto il minuto di «3 motivi per cui torni a casa distrutto».
Tiene solo le frasi scelte (R, in secondi del video originale) e accorcia le pause oltre 0,6 s a 0,3 s.
Scrive src/cn/treBreve.json (pezzi in fotogrammi del sorgente a 30/s, usati da src/cn/Tre.tsx per spostare parole e grafiche)
e i materiali public/respiro/talk_breve.mp4 + voce_breve.m4a.   Uso: python3 scripts/tre_breve.py [--solo-json]"""
import json, subprocess, sys, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = 'work/respiro/dl/3395/v.mov'
R = [(0.76, 6.72), (7.80, 12.26), (28.62, 37.70), (38.54, 44.18), (46.12, 59.90), (72.76, 78.40), (84.44, 89.62), (113.26, 123.36)]
TH, PAD, TAIL = 0.6, 0.15, 1.0          # TAIL: coda di solo video sotto il foglio finale che sale
w = json.load(open('src/cn/wordsV1.json'))
segs = []
for a, b in R:
    ws = [(x['startMs'] / 1000, x['endMs'] / 1000) for x in w if x['startMs'] / 1000 >= a - 0.01 and x['endMs'] / 1000 <= b + 0.01]
    s, p = ws[0]
    for ws_, we_ in ws[1:]:
        if ws_ - p > TH:
            segs.append([s - PAD, p + PAD]); s = ws_
        p = we_
    segs.append([s - PAD, p + PAD])
fr = [[round(a * 30), round(b * 30)] for a, b in segs]
speech = sum(b - a for a, b in fr)
fr[-1][1] += round(TAIL * 30)
json.dump({'segs': fr, 'speech': speech}, open('src/cn/treBreve.json', 'w'))
print(len(fr), 'pezzi; parlato', round(speech / 30, 2), 's; con la coda', round(sum(b - a for a, b in fr) / 30, 2), 's')
if '--solo-json' in sys.argv: sys.exit(0)
sel = '+'.join(f'between(n,{a},{b - 1})' for a, b in fr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf',
                f"fps=30,select='{sel}',setpts=N/30/TB,scale=1080:1920:flags=lanczos,unsharp=5:5:0.45:5:5:0,setsar=1,format=yuv420p",
                '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-g', '15', '-r', '30', '-an', 'public/respiro/talk_breve.mp4'], check=True, stdin=subprocess.DEVNULL)
parts = []
for i, (a, b) in enumerate(fr):
    d = (b - a) / 30
    parts.append(f"[0:a]atrim={a / 30:.5f}:{b / 30:.5f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={d - 0.012:.5f}:d=0.012[a{i}]")
fc = ';'.join(parts) + ';' + ''.join(f'[a{i}]' for i in range(len(fr))) + f"concat=n={len(fr)}:v=0:a=1,highpass=f=75,loudnorm=I=-15:TP=-1.5:LRA=11[o]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[o]', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', 'public/respiro/voce_breve.m4a'], check=True, stdin=subprocess.DEVNULL)
for f in ('talk_breve.mp4', 'voce_breve.m4a'):
    print(f, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'public/respiro/' + f], capture_output=True, text=True).stdout.strip())
