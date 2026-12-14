"""Tratti SFOCATI dentro un master (14/12, YTCN 36): nei video di YouTube da cui sono state tolte scritte e immagini può restare lo sfondo
sfocato su cui stavano. Misura la nitidezza a 5 fotogrammi al secondo e stampa i tratti dove crolla rispetto alla mediana del video.
Uso: python3 scripts/cn_blurcheck.py master.mp4 [...]   → «nessun tratto sfocato» oppure l'elenco [da, a] in secondi del master."""
import subprocess, sys
import numpy as np
for M in sys.argv[1:]:
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", M, "-vf", "fps=5,scale=270:480,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
    a = np.frombuffer(p, np.uint8).reshape(-1, 480, 270).astype(np.float32)
    sh = np.array([np.abs(np.diff(f, axis=1)).mean() for f in a]); med = float(np.median(sh)); out, st = [], None
    for i, v in enumerate(sh):
        b = v < med * 0.55
        if b and st is None: st = i
        if not b and st is not None: out.append((st / 5, i / 5)); st = None
    if st is not None: out.append((st / 5, len(sh) / 5))
    out = [(x, y) for x, y in out if y - x >= 0.4]
    print(f"{M.split('/')[-1]}: " + ("nessun tratto sfocato" if not out else "SFOCATO " + ", ".join(f"{x:.1f}-{y:.1f} s" for x, y in out)) + f" (nitidezza mediana {med:.1f})")
