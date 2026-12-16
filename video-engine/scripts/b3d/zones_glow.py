"""Incorpora il bagliore nelle png/webp delle zone (N7, 16/12): con i filtri CSS (sfocatura + due aloni) su ogni zona il render di Remotion
impiegava diversi secondi a fotogramma; qui l'alone si calcola una volta sola e nel reel resta solo l'opacità.
Uso: ../.claude/skills/effects/.venv/bin/python scripts/b3d/zones_glow.py public/cn/props/corpo   (salta i file corpo_*; scrive sopra i file delle zone, una volta sola: crea il file .glow)"""
import sys, os, glob
import numpy as np, cv2

d = sys.argv[1]
if os.path.exists(os.path.join(d, ".glow")): print("già fatto"); sys.exit(0)
LIME = np.array([0, 255, 149], np.float32) / 255  # BGR
n = 0
for f in sorted(glob.glob(os.path.join(d, "*.webp"))):
    if os.path.basename(f).startswith("corpo_"): continue
    im = cv2.imread(f, cv2.IMREAD_UNCHANGED).astype(np.float32) / 255
    a = im[..., 3]; pm = im[..., :3] * a[..., None]
    # la zona, con il bordo ammorbidito
    a0 = cv2.GaussianBlur(a, (0, 0), 1.3); p0 = cv2.GaussianBlur(pm, (0, 0), 1.3)
    # due aloni lime dietro
    a1 = cv2.GaussianBlur(a, (0, 0), 8) * 0.85; a2 = cv2.GaussianBlur(a, (0, 0), 21) * 0.5
    oa = a2; op = LIME[None, None, :] * a2[..., None]
    oa, op = a1 + oa * (1 - a1), LIME[None, None, :] * a1[..., None] + op * (1 - a1[..., None])
    oa, op = a0 + oa * (1 - a0), p0 + op * (1 - a0[..., None])
    out = np.dstack([np.where(oa[..., None] > 1e-4, op / np.maximum(oa[..., None], 1e-4), 0), oa])
    cv2.imwrite(f, np.clip(out * 255 + 0.5, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88]); n += 1
open(os.path.join(d, ".glow"), "w").write("ok\n"); print(n, "zone")
