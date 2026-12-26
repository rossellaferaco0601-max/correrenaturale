#!/usr/bin/env python3
"""«Teste animate» di Daniele (reel del 26/12, src/avvento/Reel25.tsx): da un primo piano VERO esce una sequenza di PNG trasparenti con la
sola testa, ferma nello stesso punto del riquadro (agganciata agli occhi), tagliata sotto il mento con un bordo tondo e con il contorno
bianco da adesivo. Niente disegni: è la ripresa, scontornata (RVM) e agganciata ai punti del volto (DWPose).
Uso (venv della skill effects):
  ../.claude/skills/effects/.venv/bin/python scripts/ai/teste.py SORGENTE inizio_s durata_s CARTELLA_USCITA [foglio.jpg]
SORGENTE = video verticale 1080x1920 con la testa nella parte alta (i reel finiti vanno bene: il volto è sempre libero da grafiche).
Esce CARTELLA/000.png … (560x640, 30 fps) e stampa il numero di fotogrammi da scrivere in Reel25.tsx."""
import os, subprocess, sys, time
import numpy as np, cv2, onnxruntime as ort
src, ss, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
sheet = sys.argv[5] if len(sys.argv) > 5 else None
W, H, CH = 1080, 1920, 1152            # si lavora sulla parte alta del fotogramma
CW, CHH, LF, EYE_Y = 560, 640, 215.0, 340.0   # riquadro d'uscita; LF = sopracciglia-mento in pixel d'uscita; altezza degli occhi
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
so = ort.SessionOptions(); so.log_severity_level = 3
rvm = ort.InferenceSession(os.path.join(ROOT, "work/models/ai/rvm_mobilenetv3_fp32.onnx"), so, providers=["CPUExecutionProvider"])
dw = ort.InferenceSession(os.path.join(ROOT, "work/models/ai/dwpose/dw-ll_ucoco_384.onnx"), so, providers=["CPUExecutionProvider"]); dwin = dw.get_inputs()[0].name
mean, std = np.float32([123.675, 116.28, 103.53]), np.float32([58.395, 57.12, 57.375])
rd = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src, "-vf", f"fps=30,scale={W}:{H},crop={W}:{CH}:0:0", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
rec = [np.zeros([1, 1, 1, 1], np.float32)] * 4; ds = np.array([0.375], np.float32)
imgs, alphas, faces, t0 = [], [], [], time.time()
MW, MH = 288, 384; sc = MH / 1440.0     # riquadro di ricerca: tutta la larghezza, 1440 px d'altezza dall'alto (busto in primo piano)
M = np.float32([[sc, 0, 0], [0, sc, 0]])
while True:
    buf = rd.stdout.read(W * CH * 3)
    if len(buf) < W * CH * 3: break
    img = np.frombuffer(buf, np.uint8).reshape(CH, W, 3)
    x = (img.astype(np.float32) / 255).transpose(2, 0, 1)[None]
    fgr, pha, *rec = rvm.run(None, {"src": x, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": ds})
    big = np.zeros((1440, W, 3), np.uint8); big[:CH] = img
    xi = ((cv2.warpAffine(big, M, (MW, MH), flags=cv2.INTER_LINEAR).astype(np.float32) - mean) / std).transpose(2, 0, 1)[None]
    sx, sy = dw.run(None, {dwin: xi})
    X, Y = sx[0].argmax(1) / 2.0 / sc, sy[0].argmax(1) / 2.0 / sc; conf = np.minimum(sx[0].max(1), sy[0].max(1))
    faces.append(np.stack([X[23:91], Y[23:91], conf[23:91]], 1)); imgs.append(img.copy()); alphas.append(np.clip(pha[0, 0], 0, 1))
n = len(imgs); F = np.array(faces)
if n == 0: sys.exit("nessun fotogramma")
def smooth(v, w):
    k = np.ones(w, np.float32) / w; return np.convolve(np.pad(v, w // 2, mode="edge"), k, mode="valid")[:len(v)]
eye = (F[:, 36, :2] + F[:, 45, :2]) / 2                         # punto fermo: a metà tra gli angoli esterni degli occhi
D = np.linalg.norm(F[:, 45, :2] - F[:, 36, :2], axis=1)          # distanza tra gli occhi: la scala (non cambia quando parla)
brow, chin = F[:, 17:27, 1].mean(1), F[:, 8, 1]
ratio = float(np.median((chin - brow) / D))                      # sopracciglia-mento in «distanze tra gli occhi»
jump = np.abs(np.diff(eye, axis=0)).max() if n > 1 else 0
ex, ey, Ds = smooth(eye[:, 0], 5), smooth(eye[:, 1], 5), smooth(D, 15)
S = LF / (ratio * Ds)                                            # scala fotogramma per fotogramma
chin_c = EYE_Y + (chin - ey) * S                                 # il mento nel riquadro d'uscita
cut0 = float(chin_c.max()) + 0.10 * LF                           # taglio: sotto il mento più basso di tutta la sequenza
jaw = float(np.median((F[:, 16, 0] - F[:, 0, 0]) * S)) / 2       # mezza larghezza della mandibola
xs = np.arange(CW, dtype=np.float32) - CW / 2
curve = np.maximum(cut0 - (0.26 * LF) * (xs / max(jaw, 1)) ** 2, cut0 - 0.55 * LF)    # bordo tondo che risale ai lati
yy = np.arange(CHH, dtype=np.float32)[:, None]
cutmask = np.clip((curve[None, :] - yy) / 2.0 + 0.5, 0, 1)
ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17)); os.makedirs(out, exist_ok=True); thumbs = []
for i in range(n):
    A = np.float32([[S[i], 0, CW / 2 - ex[i] * S[i]], [0, S[i], EYE_Y - ey[i] * S[i]]])
    rgb = cv2.warpAffine(imgs[i], A, (CW, CHH), flags=cv2.INTER_AREA if S[i] < 1 else cv2.INTER_CUBIC)
    al = cv2.warpAffine(alphas[i], A, (CW, CHH), flags=cv2.INTER_LINEAR)
    al = cv2.erode(al, np.ones((3, 3), np.uint8)) * cutmask       # via il filo di sfondo attorno ai capelli, poi il taglio sotto il mento
    al[:, :3] = 0; al[:, -3:] = 0; al[:3] = 0
    nc, lab = cv2.connectedComponents((al > 0.3).astype(np.uint8))      # solo la testa: via le mani che entrano ai lati
    if nc > 2: al = al * (lab == lab[int(EYE_Y), CW // 2])
    edge = cv2.GaussianBlur(cv2.dilate((al > 0.5).astype(np.float32), ker), (0, 0), 1.2)      # contorno bianco da adesivo
    outa = np.maximum(al, edge)
    col = rgb.astype(np.float32) * al[..., None] + 255.0 * (1 - al[..., None])                # testa sopra il bianco
    rgba = np.dstack([np.clip(col, 0, 255), outa * 255]).astype(np.uint8)
    cv2.imwrite(os.path.join(out, f"{i:03d}.png"), cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGRA), [cv2.IMWRITE_PNG_COMPRESSION, 6])
    if sheet and i % max(1, n // 8) == 0:
        bg = np.full((CHH, CW, 3), (46, 118, 73), np.float32); a = outa[..., None]
        thumbs.append((col * a + bg[..., ::-1] * 0 + np.float32([73, 118, 46]) * (1 - a)).astype(np.uint8))
if sheet: cv2.imwrite(sheet, cv2.cvtColor(np.hstack(thumbs[:8]), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 85])
print(f"{out}: {n} fotogrammi in {time.time() - t0:.0f} s; fiducia volto {F[:, :, 2].mean():.2f}; salto massimo degli occhi tra due fotogrammi {jump:.0f} px (oltre 40 = c'è uno stacco); scala {S.min():.2f}-{S.max():.2f}")
