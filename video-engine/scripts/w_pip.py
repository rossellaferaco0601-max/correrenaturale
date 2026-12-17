#!/usr/bin/env python3
"""Webinar: DOVE STA il riquadro di Daniele in ogni pezzo di un reel (nel sorgente lo spostano e lo ingrandiscono a mano, anche a metà frase).
Per ogni pezzo campiona il sorgente (default 12,5 fps), trova il volto e ne ricava il riquadro: lato = larghezza del volto / 0,27, poi il
più vicino tra quelli noti. Stampa, nel tempo del REEL, ogni cambio: sono i valori da mettere in `web.pip` / `web.pips` (src/cn/reelsW.ts).
Uso: ../.claude/skills/effects/.venv/bin/python scripts/w_pip.py work/web17/W1-alluce.json [fps]
     ../.claude/skills/effects/.venv/bin/python scripts/w_pip.py public/web17/masters/W1-alluce.mp4   (sul MASTER, fotogramma per fotogramma: tempi esatti dei cambi)"""
import sys, os, json, subprocess, cv2, numpy as np
M = sys.argv[1].endswith(".mp4")
c = {"src": sys.argv[1], "segments": [{"from": 0, "to": 9999}]} if M else json.load(open(sys.argv[1])); FPS = 30 if M else float(sys.argv[2]) if len(sys.argv) > 2 else 12.5
model = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".claude", "skills", "effects", "models", "yunet.onnx")
W, H = 960, 540
det = cv2.FaceDetectorYN.create(model, "", (W, H), 0.5)
# riquadri noti (px del sorgente 1920x1080): nome → [x, y, lato]
KNOWN = {"basso-dx 242": [1670, 830, 242], "basso-sx 242": [9, 830, 242], "basso-sx 310": [9, 762, 310], "alto-dx 242": [1670, 8, 242], "alto-dx 310": [1601, 8, 310], "basso-dx 176": [1737, 897, 176], "basso-dx 310": [1601, 762, 310], "TUTTO SCHERMO": [0, 0, 1920]}
def layout(f):
    if f is None: return "nessun volto"
    x, y, w, h = [v * 2 for v in f[:4]]; cx, cy = x + w / 2, y + h / 2
    if w > 180: return "TUTTO SCHERMO"
    best = min((k for k in KNOWN if k != "TUTTO SCHERMO"), key=lambda k: abs(KNOWN[k][0] + KNOWN[k][2] / 2 - cx) + abs(KNOWN[k][1] + KNOWN[k][2] * 0.4 - cy) + abs(KNOWN[k][2] * 0.27 - w) * 2)
    b = KNOWN[best]; off = abs(b[0] + b[2] / 2 - cx) + abs(b[1] + b[2] * 0.4 - cy)
    return best if off < b[2] * 0.45 else f"ALTRO volto {cx:.0f},{cy:.0f} largo {w:.0f}"
t0 = 0.0
for i, s in enumerate(c["segments"]):
    n = int((s["to"] - s["from"]) * FPS)
    p = subprocess.Popen(["ffmpeg", "-loglevel", "error", *([] if M else ["-ss", f"{s['from']:.3f}", "-t", f"{s['to'] - s['from']:.3f}"]), "-i", c["src"], "-vf", (f"scale={W}:{H}" if M else f"fps={FPS},scale={W}:{H}"), "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE)
    cur = None; k = 0
    while True:
        buf = p.stdout.read(W * H * 3)
        if len(buf) < W * H * 3: break
        img = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
        _, fs = det.detect(img)
        # più volti (disegni e foto nelle slide): vale quello che cade in un riquadro noto; altrimenti il più grande
        lays = [layout(x) for x in fs] if fs is not None else []
        ok = [l for l in lays if not l.startswith("ALTRO")]
        lay = ok[0] if ok else (layout(max(fs, key=lambda x: x[2])) if fs is not None else layout(None))
        if lay != cur: print(f"fotogramma {k:5d}  reel {k / 30:7.3f}  {lay}" if M else f"pezzo {i}  reel {t0 + k / FPS:6.2f}  sorgente {s['from'] + k / FPS:8.2f}  {lay}"); cur = lay
        k += 1
    t0 += round((s["to"] - s["from"]) * 30) / 30
