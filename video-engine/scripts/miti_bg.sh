#!/bin/bash
# Reel-infografica «Corsa: miti e verità» (src/cn/Miti.tsx): fotine VERE di Daniele per le righe, ritagliate dalle sue riprese
# (niente disegni, niente foto di altre persone). Uso: scripts/miti_bg.sh
set -e
cd "$(dirname "$0")/.." && mkdir -p public/miti
S=public/caption/src
cut() { ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf "crop=$3,scale=240:300:flags=lanczos" -q:v 2 -update 1 "public/miti/$4.jpg" </dev/null; }
cut public/forma/t1.mp4            1.5  360:450:330:1010  ginocchia     # gambe di profilo
cut $S/mot7_159299/v.mp4           2.0  560:700:300:330   spalle        # di spalle in pista
cut public/respiro/calmo.mp4       2.0  560:700:60:120    calmo         # respiro tranquillo, bocca chiusa
cut $S/mot5_500/v.mp4              2.0  864:1080:108:420  pista         # la pista dall'alto
cut $S/mot7_158774/v.mp4           3.0  720:900:180:900   piedi         # piedi da vicino
ls -la public/miti
