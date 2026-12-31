#!/usr/bin/env bash
# V1 «3 motivi», versione breve «cinematografica» (31/12): riprese VERE di Daniele da mettere sotto la sua voce.
# Tutte a 1080x1920, 30 fotogrammi al secondo, senza audio, in public/respiro/cine/ (durate = inquadrature di src/cn/TreCine.tsx).
cd "$(dirname "$0")/.." && mkdir -p public/respiro/cine
S=public/caption/src; O=public/respiro/cine
V="scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p"
E="-c:v libx264 -crf 15 -preset medium -g 15 -an"
ffmpeg -v error -y -ss 0.3  -i $S/mot7_159949/v.mp4 -vf "fps=30,$V" -frames:v 112 $E $O/c1.mp4 </dev/null      # motivo 1: di spalle sulla pista
ffmpeg -v error -y -ss 0.2  -i $S/mot7_160399/v.mp4 -vf "fps=30,$V" -frames:v 146 $E $O/c2.mp4 </dev/null      # motivo 2: di spalle in curva
ffmpeg -v error -y -ss 2.0  -i $S/mot7_158774/v.mp4 -vf "setpts=PTS/0.6,fps=30,$V" -frames:v 204 $E $O/piedi.mp4 </dev/null   # i piedi da vicino, al 60%
ffmpeg -v error -y -ss 24.5 -i $S/drone_inv/v.mp4   -vf "fps=30,$V" -frames:v 158 $E $O/c3.mp4 </dev/null      # motivo 3: drone sulla strada bianca
ffmpeg -v error -y -ss 0.3  -i $S/mot5_500/v.mp4    -vf "fps=30,$V" -frames:v 156 $E $O/alto.mp4 </dev/null    # chiusura: pista dall'alto
for f in c1 c2 piedi c3 alto; do echo "$f $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $O/$f.mp4)"; done
