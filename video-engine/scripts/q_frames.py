#!/usr/bin/env python3
"""Reel «quaderno» v2 (Ross 14/12: «più foto di Daniele, con magliette e loghi di Correre Naturale»): sceglie da un video lungo i fotogrammi
in cui Daniele ha gli occhi aperti, sorride e non ha la bocca spalancata (stessi criteri di cn_smile.py), e li salva larghi 1920 px con il
riquadro del volto, per le «stampe» dello sfondo (scripts/q_bg.py).
Uso (venv della skill effects): ../.claude/skills/effects/.venv/bin/python scripts/q_frames.py SORGENTE.mp4 PREFISSO [quanti=40] [passo_s=1.5]
Scrive work/ref14/d/PREFISSO_NN.jpg e work/ref14/d/PREFISSO.json"""
import sys, os, json, cv2, numpy as np
import mediapipe as mp
from mediapipe.tasks import python as mpp
from mediapipe.tasks.python import vision
src, pre = sys.argv[1], sys.argv[2]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 40; step = float(sys.argv[4]) if len(sys.argv) > 4 else 1.5
DETW = int(os.environ.get("DETW", "1280"))   # larghezza a cui si cerca il volto: 2560 quando Daniele è piccolo nel quadro (ripresa larga in 4K)
out = "work/ref14/d"; os.makedirs(out, exist_ok=True)
model = os.path.join(os.path.dirname(__file__), "..", "work", "models", "face_landmarker.task")
fl = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpp.BaseOptions(model_asset_path=model), output_face_blendshapes=True, num_faces=1))
cap = cv2.VideoCapture(src); fps = cap.get(5); dur = cap.get(7) / fps; res = []
t = 4.0
while t < dur - 12:
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, fr = cap.read()
    if not ok: break
    h, w = fr.shape[:2]; k = DETW / w; sm = cv2.resize(fr, (DETW, round(h * k)))
    r = fl.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(sm, cv2.COLOR_BGR2RGB)))
    if r.face_blendshapes:
        b = {c.category_name: c.score for c in r.face_blendshapes[0]}; lm = r.face_landmarks[0]
        xs = [p.x for p in lm]; ys = [p.y for p in lm]
        smile = (b["mouthSmileLeft"] + b["mouthSmileRight"]) / 2; blink = max(b["eyeBlinkLeft"], b["eyeBlinkRight"]); jaw = b["jawOpen"]
        odd = max(b.get("mouthPucker", 0), b.get("mouthFunnel", 0), b.get("browDownLeft", 0), b.get("mouthFrownLeft", 0))
        sharp = cv2.Laplacian(cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY), cv2.CV_64F).var()
        score = smile - 1.3 * max(0, blink - 0.25) - 0.9 * max(0, jaw - 0.22) - 0.6 * odd - (2 if sharp < 60 * (1280 / DETW) ** 2 else 0)   # i tratti sfocati del sorgente si scartano
        res.append((round(score, 3), round(t, 2), [min(xs), min(ys), max(xs), max(ys)]))
    t += step
res.sort(reverse=True); best = []
for s in res:
    if all(abs(s[1] - b[1]) > 3.5 for b in best): best.append(s)
    if len(best) == N: break
best.sort(key=lambda s: s[1]); meta = []
for i, (sc, t, box) in enumerate(best):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, fr = cap.read(); h, w = fr.shape[:2]; k = 1920 / w
    fr = cv2.resize(fr, (1920, round(h * k)), interpolation=cv2.INTER_AREA); H = fr.shape[0]
    name = f"{pre}_{i:02d}"; cv2.imwrite(f"{out}/{name}.jpg", fr, [cv2.IMWRITE_JPEG_QUALITY, 92])
    meta.append({"name": name, "t": t, "score": sc, "face": [round(box[0] * 1920), round(box[1] * H), round(box[2] * 1920), round(box[3] * H)]})
json.dump(meta, open(f"{out}/{pre}.json", "w"), indent=0)
print(pre, len(meta), "fotogrammi; punteggi", best and min(b[0] for b in best), "…", best and max(b[0] for b in best))
