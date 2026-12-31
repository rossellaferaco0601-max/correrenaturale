#!/usr/bin/env python3
"""Reel di fine anno «Grazie per aver corso insieme a noi» (Ross 31/12, src/cn/Grazie.tsx): sfondi delle tre scene con gli spezzoni
delle testimonianze degli allievi (work/flex/dl/NOMEn/v.mp4, gli stessi «spezzoni stories» del Drive usati per Y1; non nel repo).
  s1.mp4 = apertura, nove volti a stacchi veloci (0,43 s l'uno)
  s2.mp4 = i traguardi, nove allievi da 2,2 s
  s3.mp4 = messaggio finale: due sorrisi e i runner che corrono via sul prato (rallentati al 50%)
Daniela è ripresa da lontano: ritaglio 1,7x attorno al busto (quarto valore dello spezzone = ritaglio suo, perché si muove). Tutto a 1080x1920, 30 fps, muto (la musica la mette Ross).
Uso: python3 scripts/grazie_bg.py"""
import os, subprocess
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
os.makedirs("public/grazie", exist_ok=True)
D = "work/flex/dl"
DAN = "crop=636:1130:200:197,"
S1 = [("massimiliano1", 0.4, 13), ("giulia2", 9.6, 13), ("davide3", 11.0, 13), ("laura2", 2.8, 13), ("taddeo2", 0.3, 13), ("daniela1", 0.3, 13),
      ("giancarlo1", 3.1, 13), ("franco3", 0.3, 13), ("mattia1", 6.9, 16)]
S2 = [("franco2", 18.5, 66), ("giulia3", 3.9, 66), ("daniela3", 5.9, 66, "crop=636:1130:152:467,"), ("laura1", 11.6, 66), ("taddeo1", 20.7, 66), ("mattia1", 4.0, 66),
      ("giancarlo3", 13.9, 66), ("massimiliano2", 2.4, 66), ("davide1", 7.8, 72)]
S3 = [("massimiliano3", 5.6, 48), ("giulia3", 26.3, 48), ("daniela2", 18.4, 144, "", True)]

def build(out, clips):
    args, parts = [], []
    for i, c in enumerate(clips):
        name, ss, n = c[0], c[1], c[2]
        crop = c[3] if len(c) > 3 else (DAN if name.startswith("daniela") else "")
        slow = len(c) > 4
        args += ["-ss", f"{ss:.3f}", "-t", f"{(n / 30) * (0.5 if slow else 1) + 0.4:.3f}", "-i", f"{D}/{name}/v.mp4"]
        f = f"[{i}:v]fps=30," + crop + "scale=1080:1920:flags=lanczos,"
        if slow: f += "setpts=2*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,"
        f += f"trim=end_frame={n},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[v{i}]"
        parts.append(f)
    fc = ";".join(parts) + ";" + "".join(f"[v{i}]" for i in range(len(clips))) + f"concat=n={len(clips)}:v=1:a=0[v]"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args, "-filter_complex", fc, "-map", "[v]", "-r", "30", "-c:v", "libx264", "-crf", "14", "-preset", "medium", "-g", "1", "-pix_fmt", "yuv420p", "-an", f"public/grazie/{out}.mp4"], check=True, stdin=subprocess.DEVNULL)
    n = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", f"public/grazie/{out}.mp4"], capture_output=True, text=True).stdout.strip()
    print(out, n, "fotogrammi (attesi", sum(c[2] for c in clips), ")")
build("s1", S1); build("s2", S2); build("s3", S3)
