#!/usr/bin/env python3
"""G14: ritaglia i capi dal loro fondo (GrabCut di OpenCV) e li salva come PNG trasparenti per gli adesivi del reel.
Uso: work/venv_img/bin/python scripts/g14_ritagli.py work/ytcn26/capi public/ytcn26/vest
Sorgenti in work/ytcn26/capi: base, gilet, giacca, guanti = immagini fotografiche generate qui (scripts/g14_capi.py e prove del 21/12,
senza marchi veri e senza persone); cappello_burst.jpg = foto vera «Children's Black Beanie» di Burst (Shopify, uso libero)."""
import sys, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]
# nome: (file, ritaglio x0 y0 x1 y1 in frazioni, margine del rettangolo di partenza, scritte finte da coprire [x0 y0 x1 y1 in px
# del PNG finale], True = togli l'ombra scura rimasta sul bordo, numero = pixel di bordo da togliere)
CAPI = {
    "base": ("base.png", (0, 0, 1, 1), 6, [(196, 22, 258, 50), (198, 86, 262, 114)], False),
    "gilet": ("gilet.png", (0, 0, 1, 1), 10, [(156, 38, 184, 56)], False),
    "giacca": ("giacca.png", (0, 0, 1, 1), 8, [(258, 142, 310, 168)], True),
    "guanti": ("guanti.png", (0, 0, 1, 1), 8, [], False),
    "cappello": ("cappello_burst.jpg", (0.22, 0.03, 0.80, 0.84), 10, [(28, 330, 112, 382, 110)], 5),
}
for name, (f, (x0, y0, x1, y1), m, fix, peel) in CAPI.items():
    im = cv2.imread(f"{src}/{f}")
    H, W = im.shape[:2]; im = im[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)]
    H, W = im.shape[:2]
    if max(H, W) > 640: s = 640 / max(H, W); im = cv2.resize(im, (int(W * s), int(H * s)), interpolation=cv2.INTER_AREA); H, W = im.shape[:2]
    mask = np.zeros((H, W), np.uint8); bgd = np.zeros((1, 65), np.float64); fgd = np.zeros((1, 65), np.float64)
    cv2.grabCut(im, mask, (m, m, W - 2 * m, H - 2 * m), bgd, fgd, 6, cv2.GC_INIT_WITH_RECT)
    a = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a)   # solo i pezzi grandi (via i puntini di fondo)
    keep = np.zeros_like(a)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 0.02 * H * W: keep[lab == i] = 255
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    if peel is True:   # ombra del capo sul fondo: pixel scuri e grigi attaccati al bordo
        hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); dark = ((hsv[..., 2] < 95) & (hsv[..., 1] < 110)).astype(np.uint8) * 255
        for _ in range(16):
            edge = keep & ~cv2.erode(keep, np.ones((3, 3), np.uint8))
            keep[(edge > 0) & (dark > 0)] = 0
        keep = cv2.morphologyEx(keep, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    if peel and peel is not True: keep = cv2.erode(keep, np.ones((2 * peel + 1, 2 * peel + 1), np.uint8))   # bordo del fondo rimasto attaccato
    keep = cv2.erode(keep, np.ones((3, 3), np.uint8)); keep = cv2.GaussianBlur(keep, (0, 0), 1.2)
    ys, xs = np.nonzero(keep > 20); p = 6
    y0c, y1c, x0c, x1c = max(0, ys.min() - p), min(H, ys.max() + p), max(0, xs.min() - p), min(W, xs.max() + p)
    rgb = np.ascontiguousarray(im[y0c:y1c, x0c:x1c])
    for (a, b, c, d, *dx) in fix:   # scritte finte ed etichette: si coprono con il tessuto intorno (o con il tessuto `dx` px più a destra)
        if dx: rgb[b:d, a:c] = rgb[b:d, a + dx[0]:c + dx[0]]; continue
        mk = np.zeros(rgb.shape[:2], np.uint8); mk[b:d, a:c] = 255
        rgb = cv2.inpaint(rgb, mk, 5, cv2.INPAINT_TELEA)
    rgba = np.dstack([rgb, keep[y0c:y1c, x0c:x1c]])
    cv2.imwrite(f"{out}/{name}.png", rgba); print(name, rgba.shape[1], "x", rgba.shape[0])
