#!/usr/bin/env python3
"""Palco a FIGURA INTERA (Ross 5/12: «la figura è tagliata lateralmente, mettila per intero»). Lo scontorno del palco non si fa più sul master
verticale (dove spalle e braccia finiscono sul bordo del ritaglio 9:16 e, quando Daniele arretra, si vedono tagliate in verticale), ma su un
ritaglio PIÙ LARGO dello stesso sorgente: stessa altezza, stessi fotogrammi e stessa scala del master, K volte più largo, centrato sullo stesso punto.
Uso (venv della skill effects):
  ../.claude/skills/effects/.venv/bin/python scripts/h_stage.py ID cutFrom durata uscita.mov [0.5]
  cutFrom e durata in secondi del master (durata = palco + mezzo secondo prima). Ultimo argomento 0.5 per i palchi che entrano sullo stacco
  (`hardIn`): il mezzo secondo in testa è il primo fotogramma ripetuto. Esce larga 1728 px: nell'elemento va `cutW: 1728`.
Controllo incluso: il centro del ritaglio largo deve coincidere con il master (differenza media stampata, deve restare bassa)."""
import json, os, subprocess, sys
import numpy as np
ID, t0, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
PRE = round(float(sys.argv[5]) * 30) if len(sys.argv) > 5 else 0   # secondi in testa da riempire con il primo fotogramma ripetuto (0.5 per i palchi `hardIn`)
K, WW = 1.6, 1728
FPS, OW, OH = 30, 1080, 1920
Y = {"G": "ytcn26", "H": "ytcn32", "J": "ytcn30", "K": "ytcn27"}.get(ID[0], "ytcn22")
c = json.load(open(f"work/{Y}/{ID}.json")); shots = json.load(open(c["shots"])); SW, SH = c.get("srcSize", [3840, 2160])
for k in ("push", "window", "stretch", "lead", "broll", "vstop"): assert not c.get(k), f"configurazione con `{k}`: caso non gestito"
pm = json.load(open(os.path.splitext(c["out"])[0] + "_pezzi.json"))
A, N = round(t0 * FPS), round(dur * FPS); MINH = 1250 * SH / 2160
tmp = out.replace(".mov", "_largo.mp4"); parts = []; info = []
for pc in pm:   # il palco può attraversare più inquadrature: ognuna con il suo ritaglio largo, poi in fila
    F0, F1 = round(pc["master"][0] * FPS), round(pc["master"][1] * FPS)
    a, b = max(A + PRE, F0) - F0, min(A + N, F1) - F0
    if b <= a: continue
    sh = next(x for x in shots if abs(x["from"] - pc["shot"]) < 1e-6); key = f"{sh['from']:.2f}"
    if key in c.get("crops", {}): cr = c["crops"][key]
    else:
        f = sh["face"]; ch = min(SH, max(MINH, f[3] * SH / 0.25)); ch = max(MINH, min(ch, (SH - f[1] * SH) / 0.9)); cw = ch * 9 / 16
        cr = [min(max(0, (f[0] + f[2] / 2) * SW - cw / 2), SW - cw), min(max(0, f[1] * SH - 0.10 * ch), SH - ch), cw, ch]
    assert len(cr) == 4, "ritaglio che scorre: caso non gestito"
    x, y, w, h = [int(v) // 2 * 2 for v in cr]
    w2 = 2 * round(w * K / 2); x2 = x - (w2 - w) // 2; OWW = 2 * round(OW * w2 / w / 2)
    pl, pr = max(0, -x2), max(0, x2 + w2 - SW)
    va = pc["src"][0]; ss = round(va - 0.001, 3); n_ok = int((sh["to"] - ss) * FPS + 1e-6) if sh["to"] - 0.001 > va else b
    pre = PRE if not parts else 0
    vf = (f"pad={SW + pl + pr}:{SH}:{pl}:0:black," if pl or pr else "") + f"crop={w2}:{h}:{x2 + pl}:{y},scale={OWW}:{OH}:flags=lanczos,pad='max(iw,{WW})':{OH}:(ow-iw)/2:0,crop={WW}:{OH},fps={FPS}:round=down:start_time=0,trim=end_frame={min(b, n_ok)}" \
        + (f",tpad=stop_mode=clone:stop={b - n_ok}" if b > n_ok else "") + f",trim=start_frame={a},setpts=PTS-STARTPTS" + (f",tpad=start_mode=clone:start={pre}" if pre else "") + ",setsar=1"
    pp = tmp.replace(".mp4", f"_{len(parts)}.mp4"); parts.append(pp)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{ss:.3f}", "-t", f"{b / FPS + 0.4:.3f}", "-i", c["src"], "-vf", vf, "-frames:v", str(b - a + pre), "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-pix_fmt", "yuv420p", pp], check=True)
    info.append(f"{sh['from']:.2f}-{sh['to']:.2f} ritaglio {w}x{h} → {w2}x{h}" + (f" (bordo aggiunto sx {pl} dx {pr})" if pl or pr else ""))
lst = tmp + ".txt"; open(lst, "w").write("".join(f"file '{os.path.abspath(p)}'\n" for p in parts))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", tmp], check=True)
for p in parts + [lst]: os.remove(p)
# controllo: il centro del ritaglio largo contro il master, su alcuni fotogrammi veri
def fr(src, n, vf=""): return np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", src, "-vf", f"select=eq(n\\,{n}),{vf}scale=54:96", "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True).stdout, np.uint8).astype(float)
d = np.array([np.abs(fr(tmp, j, f"crop={OW}:{OH},") - fr(c["out"], A + j)).mean() for j in sorted({PRE, PRE + 1, PRE + (N - PRE) // 4, (PRE + N) // 2, PRE + 3 * (N - PRE) // 4, N - 2, N - 1})])
print(f"{ID}: inquadrature {'; '.join(info)}; {N} fotogrammi ({PRE} ripetuti in testa); differenza dal master media {d.mean():.2f} max {d.max():.2f}{' ← NON COMBACIA' if d.max() > 4 else ''}")
subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "ai", "cutout.py"), tmp, "0", f"{N / FPS + 0.02:.3f}", out, str(WW)], check=True)
os.remove(tmp)
print(f"cutW: {WW}")
