#!/usr/bin/env python3
"""Punti di TUTTO il corpo di un corridore ripreso da lontano, fotogramma per fotogramma (DWPose, come scripts/ai/pose.py, ma la persona
non riempie il fotogramma: il riquadro di ricerca la SEGUE). Serve per le grafiche agganciate al corpo dei reel «tecnica di corsa»
(src/cn/Forma.tsx, 23/12).
Uso (venv della skill effects):
  ../.claude/skills/effects/.venv/bin/python scripts/ai/pose_run.py SORGENTE inizio_s durata_s uscita.json x,y,w,h [foglio.jpg]
x,y,w,h = riquadro di partenza attorno alla persona nel primo fotogramma, in pixel del sorgente (basta approssimativo).
Esce un JSON {from, fps, w, h, names, pts: [[x, y, fiducia] per punto] per fotogramma} nei pixel e nei fotogrammi del SORGENTE, già lisciato.
Punti: naso, occhi, orecchie, spalle, gomiti, polsi, anche, ginocchia, caviglie, alluci, mignoli, talloni («Sx»/«Dx» della PERSONA)."""
import json, subprocess, sys, time
import numpy as np, cv2, onnxruntime as ort
src, ss, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
bx, by, bw, bh = [float(v) for v in sys.argv[5].split(",")]
sheet = sys.argv[6] if len(sys.argv) > 6 else None
pr = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate", "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip().split(",")
W, H = int(pr[0]), int(pr[1]); a, b = pr[2].split("/"); FPS = float(a) / float(b)
MW, MH = 288, 384
MODEL = __file__.replace("scripts/ai/pose_run.py", "work/models/ai/dwpose/dw-ll_ucoco_384.onnx")
so = ort.SessionOptions(); so.log_severity_level = 3
sess = ort.InferenceSession(MODEL, so, providers=["CPUExecutionProvider"]); inp = sess.get_inputs()[0].name
mean, std = np.float32([123.675, 116.28, 103.53]), np.float32([58.395, 57.12, 57.375])
NAMES = ["naso", "occhioSx", "occhioDx", "orecchioSx", "orecchioDx", "spallaSx", "spallaDx", "gomitoSx", "gomitoDx", "polsoSx", "polsoDx", "ancaSx", "ancaDx",
         "ginocchioSx", "ginocchioDx", "cavigliaSx", "cavigliaDx", "alluceSx", "mignoloSx", "talloneSx", "alluceDx", "mignoloDx", "talloneDx"]
rd = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
raw, frames, n, t0 = [], [], 0, time.time()
cx, cy, hh = bx + bw / 2, by + bh / 2, max(bh, bw * MH / MW)
while True:
    buf = rd.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    img = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    sc = MH / hh; x0, y0 = cx - hh * MW / MH / 2, cy - hh / 2
    M = np.float32([[sc, 0, -x0 * sc], [0, sc, -y0 * sc]])
    x = ((cv2.warpAffine(img, M, (MW, MH), flags=cv2.INTER_LINEAR).astype(np.float32) - mean) / std).transpose(2, 0, 1)[None]
    sx, sy = sess.run(None, {inp: x})
    px, py = sx[0].argmax(1) / 2.0, sy[0].argmax(1) / 2.0; conf = np.minimum(sx[0].max(1), sy[0].max(1))
    X, Y = px / sc + x0, py / sc + y0
    raw.append([[float(X[i]), float(Y[i]), float(conf[i])] for i in range(23)])
    # il riquadro segue la persona: centro e altezza dai punti sicuri, con un po' di inerzia
    ok = conf[:23] > 0.4
    if ok.sum() >= 8:
        xs, ys = X[:23][ok], Y[:23][ok]
        cx = 0.6 * cx + 0.4 * float((xs.min() + xs.max()) / 2); cy = 0.6 * cy + 0.4 * float((ys.min() + ys.max()) / 2)
        hh = 0.8 * hh + 0.2 * max(float(ys.max() - ys.min()) * 1.3, float(xs.max() - xs.min()) * 1.3 * MH / MW)
    if sheet and n % max(1, int(FPS / 2)) == 0: frames.append((n, img.copy()))
    n += 1
a = np.array(raw)
k = np.float32([1, 2, 3, 2, 1]); k /= k.sum(); sm = a.copy()
for p in range(a.shape[1]):
    for c in (0, 1): sm[:, p, c] = np.convolve(np.pad(a[:, p, c], 2, mode="edge"), k, mode="valid")
json.dump({"from": ss, "fps": FPS, "w": W, "h": H, "names": NAMES, "pts": np.round(sm, 1).tolist()}, open(out, "w"))
print(f"{out}: {n} fotogrammi {W}x{H} a {FPS:g} in {time.time() - t0:.0f} s; fiducia media {a[:, :, 2].mean():.2f}, minima per punto {a[:, :, 2].mean(0).min():.2f}")
if sheet:
    LINKS = [(5, 7), (7, 9), (6, 8), (8, 10), (5, 6), (5, 11), (6, 12), (11, 12), (11, 13), (13, 15), (12, 14), (14, 16), (15, 19), (15, 17), (16, 22), (16, 20), (0, 5), (0, 6)]
    cols = []
    for i, img in frames[:12]:
        im = cv2.cvtColor(img, cv2.COLOR_RGB2BGR); p = sm[i]
        for u, v in LINKS: cv2.line(im, (int(p[u][0]), int(p[u][1])), (int(p[v][0]), int(p[v][1])), (0, 255, 0), 3)
        for j, (x, y, c) in enumerate(p): cv2.circle(im, (int(x), int(y)), 6, (0, 255, 255) if c > 0.4 else (0, 0, 255), -1)
        x1, x2 = int(max(0, p[:, 0].min() - 120)), int(min(W, p[:, 0].max() + 120)); y1, y2 = int(max(0, p[:, 1].min() - 80)), int(min(H, p[:, 1].max() + 60))
        cols.append(cv2.resize(im[y1:y2, x1:x2], (300, 560)))
    cv2.imwrite(sheet, np.hstack(cols))
