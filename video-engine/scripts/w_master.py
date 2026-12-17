#!/usr/bin/env python3
"""Master ORIZZONTALE 1920x1080 a 30 fps per i reel «a pannello» (serie W, webinar con slide e Daniele in un riquadro):
il sorgente non si ritaglia qui. I pezzi vengono solo tagliati e messi in fila; slide e riquadro di Daniele li separa Remotion
(src/cn/Web.tsx, prop `web` di CNReel), che li impagina in verticale. Tagli dell'audio e coda al rallentatore come in cn_master_shots.py.
Uso: npx tsx scripts/f_cfg.ts W1-alluce && python3 scripts/w_master.py work/web17/W1-alluce.json
config: {id, src, out, tail, tailLive, tailSlow, fadeOut, segments: [{from, to}]}"""
import json, os, subprocess, sys

FPS, AX = 30, 0.04
c = json.load(open(sys.argv[1]))
TAIL, SLOW, FOUT = c.get("tail", 0.7), c.get("tailSlow"), c.get("fadeOut", 0.09)
tmp = os.path.join(os.path.dirname(c["out"]), f"tmp_{c['id']}"); os.makedirs(tmp, exist_ok=True)

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-2500:]); raise SystemExit("ffmpeg fallito")

segs, parts = c["segments"], []
for i, s in enumerate(segs):
    n = round((s["to"] - s["from"]) * FPS); last = i == len(segs) - 1
    live = min(round(c.get("tailLive", TAIL) * FPS), round(TAIL * FPS)) if last else 0
    nt = round(TAIL * FPS) if last else 0
    ss = round(s["from"] - 0.001, 3)
    fc = f"[0:v]fps={FPS}:round=down:start_time=0,scale=1920:1080:flags=lanczos,setsar=1,trim=end_frame={n + live},setpts=PTS-STARTPTS[vc];"
    if last and SLOW and live > 0:
        # coda al rallentatore: i fotogrammi dopo l'ultima parola durano SLOW volte tanto (fusi tra loro) e riempiono la coda
        fc += f"[vc]split[vma][vta];[vma]trim=end_frame={n},setpts=PTS-STARTPTS[vm];[vta]trim=start_frame={n}:end_frame={n + live},setpts=PTS-STARTPTS,setpts={SLOW}*(PTS-STARTPTS),framerate=fps={FPS}:interp_start=0:interp_end=255:scene=100,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={nt},setpts=PTS-STARTPTS[vt];[vm][vt]concat=n=2:v=1:a=0[vo]"
    else:
        fc += "[vc]" + (f"tpad=stop_mode=clone:stop_duration={TAIL}," if last else "") + f"trim=end_frame={n + nt},setpts=PTS-STARTPTS[vo]"
    pre = AX / 2 if i else 0.0   # stacco netto: l'audio parte un filo prima, così il micro-incrocio non lo accorcia rispetto al video
    a1 = (n / FPS if last else n / FPS + AX / 2) + pre
    af = f"aresample=48000,atrim=0:{a1:.4f},asetpts=PTS-STARTPTS" + (f",afade=t=out:st={a1 - FOUT:.4f}:d={FOUT},apad=whole_dur={a1 + TAIL:.4f}" if last else "")
    p = f"{tmp}/p{i}.mp4"
    run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{ss:.3f}", "-t", f"{(n + live) / FPS + 0.4:.3f}", "-i", c["src"], "-ss", f"{s['from'] - pre:.3f}", "-t", f"{n / FPS + 0.3 + pre:.3f}", "-i", c["src"],
         "-filter_complex", fc, "-map", "[vo]", "-frames:v", str(n + nt), "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-pix_fmt", "yuv420p", "-an", p,
         "-map", "1:a", "-af", af, "-c:a", "pcm_s16le", p.replace(".mp4", ".wav")])
    parts.append((p, n + nt))

NP = len(parts); inputs = []; fv = fa = ""; pa = f"[{NP}:a]"
for p, _ in parts: inputs += ["-i", p]
for p, _ in parts: inputs += ["-i", p.replace(".mp4", ".wav")]
fv = "".join(f"[{i}:v]" for i in range(NP)) + f"concat=n={NP}:v=1:a=0[vt];"
for i in range(1, NP):
    fa += f"{pa}[{NP + i}:a]acrossfade=d={AX}:c1=tri:c2=tri[a{i}];"; pa = f"[a{i}]"
total = sum(n for _, n in parts)
run(["ffmpeg", "-loglevel", "error", "-y", *inputs, "-filter_complex", fv + fa + f"{pa}anull[at]", "-map", "[vt]", "-map", "[at]",
     "-r", str(FPS), "-frames:v", str(total), "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", c["out"]])
got = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_frames", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", c["out"]], capture_output=True, text=True).stdout.strip()
print(f"{c['id']}: pezzi={NP} frame attesi={total} letti={got}")
t = 0
for (p, n), s in zip(parts, segs): print(f"  reel {t / FPS:6.2f}-{(t + n) / FPS:6.2f}  sorgente {s['from']:8.2f}-{s['to']:8.2f}"); t += n
for p, _ in parts:
    for f in (p, p.replace(".mp4", ".wav")): os.remove(f)
os.rmdir(tmp)
