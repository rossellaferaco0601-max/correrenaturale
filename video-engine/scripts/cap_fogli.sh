#!/usr/bin/env bash
# Reel «leggi la caption» (21/12): foglio di controllo di un video sorgente (16 fotogrammi a intervalli regolari) + dati tecnici.
# Uso: scripts/cap_fogli.sh nome [nome …]   (sorgenti in public/caption/src/<nome>/v.mp4, fogli in out/chk/cap/<nome>.jpg)
cd "$(dirname "$0")/.."; mkdir -p out/chk/cap
for n in "$@"; do
  f="public/caption/src/$n/v.mp4"
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  v=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name,color_transfer:stream_side_data=rotation -of csv=p=0 "$f" | tr '\n' ' ')
  a=$(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 "$f" | wc -l)
  vol=$( [ "$a" -gt 0 ] && ffmpeg -nostdin -i "$f" -vn -af volumedetect -f null - 2>&1 | grep mean_volume | sed 's/.*mean_volume: //' )
  echo "$n: ${d}s | $v| audio $a $vol"
  ffmpeg -nostdin -loglevel error -y -i "$f" -vf "fps=16/$d,scale=-2:400,tile=16x1" -frames:v 1 -q:v 4 "out/chk/cap/$n.jpg"
done
