#!/bin/bash
# Webinar: fotogramma del sorgente con la griglia (una riga ogni 120 px, numeri = px del sorgente) per scegliere i riquadri delle viste (`web.views`).
# Uso: scripts/w_grid.sh SECONDI [uscita.jpg]
T=${1:?}; O=${2:-out/chk/w/grid_$T.jpg}
L=""; for x in 240 480 720 960 1200 1440 1680; do L="$L,drawtext=text='$x':x=$x+4:y=4:fontsize=26:fontcolor=red"; done
for y in 120 240 360 480 600 720 840 960; do L="$L,drawtext=text='$y':x=4:y=$y+4:fontsize=26:fontcolor=red"; done
ffmpeg -loglevel error -y -ss "$T" -i public/web17/web17_src.mp4 -frames:v 1 -vf "drawgrid=w=120:h=120:t=1:c=red@0.55$L,scale=1280:-1" -update 1 "$O"; echo "$O"
