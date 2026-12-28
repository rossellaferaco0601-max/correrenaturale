#!/usr/bin/env bash
# Y2 «Il 2027 sta arrivando» (28/12): sfondo = Daniele che corre DI SPALLE ripreso dal drone (public/caption/src/drone_inv, 10-20 s, una sola
# inquadratura), ingrandito 1,35x per averlo al centro come nella reference e scurito come il video originale (palestra in penombra).
cd "$(dirname "$0")/.." && mkdir -p public/flex
SRC=$(ls public/caption/src/drone_inv/*.mp4 | head -1)
ffmpeg -v error -y -ss 10 -t 10.2 -i "$SRC" -vf "crop=800:1422:172:470,scale=1080:1920:flags=lanczos,eq=brightness=-0.10:contrast=1.10:saturation=0.62:gamma=0.80,vignette=PI/4.2,fps=30,trim=end_frame=300,setsar=1,format=yuv420p" \
  -c:v libx264 -crf 14 -preset medium -g 1 -an public/flex/anno_bg.mp4 </dev/null
ffprobe -v error -count_frames -show_entries stream=nb_read_frames -of csv=p=0 public/flex/anno_bg.mp4
