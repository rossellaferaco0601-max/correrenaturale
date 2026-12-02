#!/usr/bin/env bash
# Calendario dell'Avvento: i file di consegna di una casella (video intero, sola apertura, sola schermata del regalo, immagine fissa).
# Uso: scripts/avvento_giorno.sh 2     (servono i ritagli dello sportello: scripts/avvento_assets.py pilota N oppure tagli)
set -e; cd "$(dirname "$0")/.."; N=$(printf %02d "$1"); D=../video-editing/consegne/avvento; mkdir -p out/avv "$D"
for P in "" "-apertura" "-regalo"; do
  npx remotion render "Avvento-$N$P" "out/avv/a$N$P.mp4" --codec=h264 --crf=17 --muted --log=error
  ffmpeg -loglevel error -y -i "out/avv/a$N$P.mp4" -an -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -movflags +faststart "$D/avvento-$N$P.mp4"; rm -f "out/avv/a$N$P.mp4"
done
npx remotion still "Avvento-$N-regalo" "$D/avvento-$N.png" --frame=239 --log=error
for f in "$D"/avvento-$N*.mp4; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f") s, tracce audio: $(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 "$f" | wc -l)"; done
