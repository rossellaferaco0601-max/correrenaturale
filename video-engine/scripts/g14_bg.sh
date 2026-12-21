#!/usr/bin/env bash
# G14 «Come vestirsi al freddo» (Ross 21/12): fondo del reel-infografica. Dal video che ha mandato Ross (public/ytcn26/freddo_src.mp4,
# 24 fotogrammi al secondo) si tengono SOLO i pezzi senza scritte e in cui Daniele non parla: la corsa di spalle dopo il parlato, i due
# campi larghi d'apertura e i due campi larghi finali. Muto, velocità vera (la composizione è a 24 fps, un fotogramma del sorgente per
# fotogramma). Ogni pezzo è spostato in verticale di qualche decina di pixel perché Daniele stia sempre nella fascia libera tra le
# righe dei capi (fino a ~1070 px) e il banner (da 1475 px); il bordo scoperto si riempie con lo stesso fotogramma a specchio
# (cielo o erba uniformi: non si nota, e in alto sta dietro al velo scuro delle scritte).
# Uso (da video-engine): scripts/g14_bg.sh
set -e; cd "$(dirname "$0")/.."
SRC=public/ytcn26/freddo_src.mp4; OUT=public/ytcn26/vest; mkdir -p "$OUT"
# pezzo: fotogramma d'inizio, fotogramma di fine (escluso), spostamento in giù in pixel (negativo = in su)
PEZZI=("468 612 50" "0 56 100" "56 101 -20" "613 649 240" "649 720 -25")
F=""; L=""; i=0
for p in "${PEZZI[@]}"; do
  set -- $p
  F+="[0:v]trim=start_frame=$1:end_frame=$2,setpts=PTS-STARTPTS,split=3[a$i][b$i][c$i];[a$i]vflip[ta$i];[c$i]vflip[tc$i];[ta$i][b$i][tc$i]vstack=3,crop=1080:1920:0:$((1920 - $3))[v$i];"
  L+="[v$i]"; i=$((i + 1))
done
ffmpeg -v error -y -i "$SRC" -filter_complex "${F}${L}concat=n=$i:v=1:a=0,fps=24,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 14 -g 12 "$OUT/bg.mp4"
ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames,r_frame_rate,width,height -of csv=p=0 "$OUT/bg.mp4"
