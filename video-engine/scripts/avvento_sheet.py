"""Foglio di controllo: affianca i fotogrammi di scripts/avvento_stills.ts.  Uso: python3 scripts/avvento_sheet.py out/avv/s Avvento-01 out/avv/foglio.jpg [colonne]"""
import sys, glob, os
from PIL import Image, ImageDraw
d, pid, out = sys.argv[1:4]; cols = int(sys.argv[4]) if len(sys.argv) > 4 else 6
fs = sorted(glob.glob(os.path.join(d, pid + "_*.jpg"))); ims = [Image.open(f) for f in fs]
w, h = ims[0].size; k = 300 / w; w, h = 300, round(h * k); rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cols * (w + 6), rows * (h + 6)), (30, 30, 30)); dr = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * (w + 6), (i // cols) * (h + 6); S.paste(im.resize((w, h)), (x, y)); dr.text((x + 6, y + 4), f[-7:-4], fill=(255, 255, 0))
S.save(out, quality=88)
