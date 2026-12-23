"""Reel «Leggi la caption» (Ross 21/12): il video muto che sta sotto il titolo.
Da ogni sorgente pulito (niente scritte, Daniele non parla) prende uno o più tratti e li porta a 1080x1920 senza audio:
public/caption/bg/<ID>.mp4. I tratti stanno in src/cn/capBg.json (uno per reel):
  { "id": "LC1-…", "fps": 30, "pezzi": [ { "src": "drone_inv", "da": 7.5, "dur": 7, "vel": 1, "zoom": 1, "cx": 0.5, "cy": 0.5, "cx1": 0.5 } ] }
vel 0.5 = rallentatore vero (solo con sorgenti a 50/60 fotogrammi; con "fluido": true un rallentamento leggero anche a 30); zoom > 1 stringe il ritaglio attorno a (cx, cy) in frazioni
del fotogramma; cx1 (facoltativo) sposta il ritaglio in orizzontale da cx a cx1 lungo il pezzo (riprese larghe del drone).
Uso: python3 scripts/cap_bg.py [ID …]   (senza ID li rifà tutti)"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, "public", "caption", "src"), os.path.join(ROOT, "public", "caption", "bg")
os.makedirs(OUT, exist_ok=True)

def size(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", f], capture_output=True, text=True)
    s = json.loads(r.stdout)["streams"][0]; w, h = s["width"], s["height"]
    rot = abs(int(next((d.get("rotation", 0) for d in s.get("side_data_list", []) if "rotation" in d), 0)))
    return (h, w) if rot in (90, 270) else (w, h)

def piece(p, fps, out):
    f = os.path.join(SRC, p["src"], "v.mp4"); iw, ih = size(f)
    z, cx, cy, vel = p.get("zoom", 1), p.get("cx", 0.5), p.get("cy", 0.5), p.get("vel", 1)
    ch = min(ih / z, iw * 16 / 9); cw = ch * 9 / 16; dur = p["dur"]
    y = min(max(cy * ih - ch / 2, 0), ih - ch)
    def x(c): return min(max(c * iw - cw / 2, 0), iw - cw)
    x0, x1 = x(cx), x(p.get("cx1", cx))
    xe = f"{x0:.1f}" if abs(x1 - x0) < 1 else f"{x0:.1f}+({x1 - x0:.1f})*t/{dur}"
    # "fluido": rallentamento leggero di una ripresa a 30 fotogrammi quasi ferma: fotogrammi intermedi sfumati invece che duplicati
    # (l'ultimo fotogramma dell'interpolazione esce nero: si toglie)
    rate = f"minterpolate=fps={fps}:mi_mode=blend,trim=end_frame={int(dur / vel * fps) - 2}" if p.get("fluido") else f"fps={fps}"
    vf = f"crop={cw:.0f}:{ch:.0f}:{xe}:{y:.0f},scale=1080:1920:flags=lanczos,setpts=(PTS-STARTPTS)/{vel},{rate},format=yuv420p"
    # "fot": numero esatto di fotogrammi del pezzo (reel a più inquadrature: gli stacchi cadono dove cambiano le scritte)
    n = ["-frames:v", str(p["fot"])] if p.get("fot") else []
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-ss", str(p["da"]), "-t", str(dur), "-i", f, "-an", "-vf", vf, *n,
                    "-c:v", "libx264", "-crf", "14", "-preset", "medium", out], check=True)

cfg = json.load(open(os.path.join(ROOT, "src", "cn", "capBg.json")))
for r in cfg:
    if len(sys.argv) > 1 and r["id"] not in sys.argv[1:]: continue
    parts = []
    for i, p in enumerate(r["pezzi"]):
        o = os.path.join(OUT, f"_{r['id']}_{i}.mp4"); piece(p, r["fps"], o); parts.append(o)
    final = os.path.join(OUT, r["id"] + ".mp4")
    if len(parts) == 1: os.replace(parts[0], final)
    else:
        lst = os.path.join(OUT, f"_{r['id']}.txt"); open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:v", "libx264", "-crf", "14", "-preset", "medium", "-r", str(r["fps"]), final] if any(p.get("fot") for p in r["pezzi"])
                       else ["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", final], check=True)
        for p in parts + [lst]: os.remove(p)
    n = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", final], capture_output=True, text=True).stdout.strip()
    print(r["id"], r["fps"], "fps", n, "fotogrammi", round(int(n) / r["fps"], 2), "s")
