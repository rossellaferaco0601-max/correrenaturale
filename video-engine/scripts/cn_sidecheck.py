#!/usr/bin/env python3
"""Controllo «il volto non esce di lato»: nel master verticale misura la posizione orizzontale del volto (YuNet, un fotogramma ogni 3)
e segnala i tratti in cui il volto tocca il bordo dell'inquadratura o il suo centro arriva a meno di 0,2 della larghezza dal bordo.
Serve per i sorgenti in cui chi parla si sposta di lato dentro la stessa inquadratura (J14, 6/12): il ritaglio fisso lo taglia.
Uso (venv della skill effects): ../.claude/skills/effects/.venv/bin/python scripts/cn_sidecheck.py public/x/masters/A.mp4 [B.mp4 ...]"""
import sys, os, cv2
model = os.path.join(os.path.dirname(__file__), "..", "..", ".claude", "skills", "effects", "models", "yunet.onnx")
tot = 0
for path in sys.argv[1:]:
    cap = cv2.VideoCapture(path); W, H = int(cap.get(3)), int(cap.get(4))
    det = cv2.FaceDetectorYN.create(model, "", (W // 2, H // 2), 0.6)
    i, bad, miss = 0, [], 0
    while True:
        ok, fr = cap.read()
        if not ok: break
        if i % 3 == 0:
            _, faces = det.detect(cv2.resize(fr, (W // 2, H // 2)))
            faces = [r for r in (faces if faces is not None else []) if r[3] * 2 / H > 0.12]
            if faces:
                f = max(faces, key=lambda r: r[-1]); x0, x1 = f[0] * 2 / W, (f[0] + f[2]) * 2 / W; c = (x0 + x1) / 2
                if x0 < 0.01 or x1 > 0.99 or c < 0.2 or c > 0.8: bad.append((i / 30, c))
            else: miss += 1
        i += 1
    runs = []
    for t, c in bad:
        if runs and t - runs[-1][1] < 0.35: runs[-1][1] = t; runs[-1][2] = max(runs[-1][2], abs(c - 0.5))
        else: runs.append([t, t, abs(c - 0.5)])
    runs = [r for r in runs if r[1] - r[0] >= 0.15]
    tot += len(runs)
    print(f"{os.path.basename(path)}: " + ("volto sempre dentro" if not runs else "  ".join(f"{a:.1f}-{b:.1f} s (centro a {0.5 + d:.2f}/{0.5 - d:.2f})" for a, b, d in runs)) + (f"  [senza volto: {miss} fotogrammi]" if miss > 8 else ""))
sys.exit(1 if tot else 0)
