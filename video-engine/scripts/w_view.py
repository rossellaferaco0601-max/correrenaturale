#!/usr/bin/env python3
"""Serie W: un foglio solo da GUARDARE dopo fcheck.sh (finestra di Daniele, grafiche, ingresso della CTA).
Riga alta: quattro fotogrammi di ciascuna delle due strisce `out/chk/fc_ID_T.jpg`; riga bassa: il finale (`fc_ID_fin.jpg`).
Uso: python3 scripts/w_view.py W8-visto 4 14   → out/chk/fc_W8-visto_view.jpg"""
import sys
from PIL import Image
i, t1, t2 = sys.argv[1:4]
a, b, f = (Image.open(f"out/chk/fc_{i}_{t}.jpg") for t in (t1, t2, "fin"))
w, h = a.width // 12, a.height // 2
o = Image.new("RGB", (w * 8, h * 2))
o.paste(a.crop((0, 0, w * 4, h)), (0, 0)); o.paste(b.crop((0, 0, w * 4, h)), (w * 4, 0))
o.paste(f.crop((max(0, f.width - w * 8), max(0, f.height - h), f.width, f.height)).resize((w * 8, h)), (0, h))
o.save(f"out/chk/fc_{i}_view.jpg", quality=85); print(f"out/chk/fc_{i}_view.jpg")
