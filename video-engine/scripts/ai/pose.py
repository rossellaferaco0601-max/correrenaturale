#!/usr/bin/env python3
"""Punti del corpo di Daniele fotogramma per fotogramma (DWPose, ONNX, gratuito, Apache-2.0: work/models/ai/dwpose/dw-ll_ucoco_384.onnx da
huggingface.co/yzd-v/DWPose). Serve per le grafiche AGGANCIATE AL CORPO (il percorso della tensione di M2: pugno → avambraccio → spalla → collo).
Uso (venv della skill effects):  ../.claude/skills/effects/.venv/bin/python scripts/ai/pose.py master.mp4 inizio_s durata_s uscita.json [foglio.jpg]
Esce un JSON {from, fps, pts: [[naso, spalla sx, spalla dx, gomito sx, gomito dx, polso sx, polso dx, mano sx, mano dx] per fotogramma]}, ogni punto
[x, y, fiducia] in pixel del master 1080x1920 («sx»/«dx» sono quelli della PERSONA), già lisciati nel tempo. La mano è il centro delle nocche.
Con il quinto argomento salva un foglio di controllo (un fotogramma ogni secondo con i punti disegnati). CPU: ~0,25 s a fotogramma."""
import json, subprocess, sys, time
import numpy as np, cv2, onnxruntime as ort
src, ss, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
sheet = sys.argv[5] if len(sys.argv) > 5 else None
W, H, MW, MH = 1080, 1920, 288, 384
MODEL = __file__.replace("scripts/ai/pose.py", "work/models/ai/dwpose/dw-ll_ucoco_384.onnx")
so = ort.SessionOptions(); so.log_severity_level = 3
sess = ort.InferenceSession(MODEL, so, providers=["CPUExecutionProvider"]); inp = sess.get_inputs()[0].name
# la persona riempie il fotogramma: riquadro = tutto il fotogramma, allargato al formato del modello (3:4)
bw = H * MW / MH; x0 = (W - bw) / 2; sc = MH / H
M = np.float32([[sc, 0, -x0 * sc], [0, sc, 0]])
mean, std = np.float32([123.675, 116.28, 103.53]), np.float32([58.395, 57.12, 57.375])
rd = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src, "-vf", f"fps=30,scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
IDX = [0, 5, 6, 7, 8, 9, 10]   # naso, spalle, gomiti, polsi (COCO); mani: 91-111 sinistra, 112-132 destra (nocche = 5, 9, 13, 17 della mano)
raw, frames, n, t0 = [], [], 0, time.time()
while True:
    buf = rd.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    img = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    x = ((cv2.warpAffine(img, M, (MW, MH), flags=cv2.INTER_LINEAR).astype(np.float32) - mean) / std).transpose(2, 0, 1)[None]
    sx, sy = sess.run(None, {inp: x})
    px, py = sx[0].argmax(1) / 2.0, sy[0].argmax(1) / 2.0; conf = np.minimum(sx[0].max(1), sy[0].max(1))
    X, Y = px / sc + x0, py / sc
    def hand(o):
        k = [o + 5, o + 9, o + 13, o + 17, o]
        return [float(np.mean(X[k])), float(np.mean(Y[k])), float(np.min(conf[k]))]
    raw.append([[float(X[i]), float(Y[i]), float(conf[i])] for i in IDX] + [hand(91), hand(112)])
    if sheet and n % 30 == 0: frames.append((n, img.copy()))
    n += 1
a = np.array(raw)   # (fotogrammi, punti, 3)
# liscio nel tempo (media pesata su 7 fotogrammi): niente tremolio delle grafiche agganciate
k = np.float32([1, 2, 3, 4, 3, 2, 1]); k /= k.sum(); sm = a.copy()
for p in range(a.shape[1]):
    for c in (0, 1): sm[:, p, c] = np.convolve(np.pad(a[:, p, c], 3, mode="edge"), k, mode="valid")
json.dump({"from": ss, "fps": 30, "names": ["naso", "spallaSx", "spallaDx", "gomitoSx", "gomitoDx", "polsoSx", "polsoDx", "manoSx", "manoDx"], "pts": np.round(sm, 1).tolist()}, open(out, "w"))
print(f"{out}: {n} fotogrammi in {time.time() - t0:.0f} s ({(time.time() - t0) / max(1, n):.2f} s a fotogramma)")
if sheet:
    cols = []
    for i, img in frames:
        im = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)
        for j, (x, y, c) in enumerate(sm[i]):
            cv2.circle(im, (int(x), int(y)), 16, (0, 255, 0) if c > 0.4 else (0, 0, 255), -1); cv2.putText(im, str(j), (int(x) + 18, int(y)), cv2.FONT_HERSHEY_SIMPLEX, 1.4, (255, 255, 255), 3)
        cols.append(cv2.resize(im, (270, 480)))
    cv2.imwrite(sheet, np.hstack(cols[:14]))
