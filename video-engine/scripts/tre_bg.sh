#!/usr/bin/env bash
# V1 «3 motivi per cui torni a casa distrutto» (30/12): materiali dai tre video del telefono di Daniele (Drive «Reel Daniele»,
# scaricati in work/respiro/dl/NNNN/v.mov, 720x1280 HEVC): il discorso (3395) ingrandito a 1080x1920, i due modi di respirare
# (3397 bocca chiusa, 3398 fiatone) per l'apertura, la voce pulita e a volume giusto. T0 = 0,45 s: il reel parte poco prima di «Ci sono».
cd "$(dirname "$0")/.." && mkdir -p public/respiro
D=work/respiro/dl; T0=0.45
ffmpeg -v error -y -ss $T0 -i $D/3395/v.mov -vf "fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.45:5:5:0,setsar=1,format=yuv420p" -c:v libx264 -crf 15 -preset medium -g 15 -an public/respiro/talk.mp4 </dev/null
ffmpeg -v error -y -ss $T0 -i $D/3395/v.mov -vn -af "highpass=f=75,loudnorm=I=-15:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k public/respiro/voce.m4a </dev/null
for p in "3397 calmo" "3398 fiatone"; do set -- $p
  ffmpeg -v error -y -i $D/$1/v.mov -vf "fps=30,setsar=1,format=yuv420p" -c:v libx264 -crf 16 -preset medium -g 15 -an public/respiro/$2.mp4 </dev/null
done
ffmpeg -v error -y -i $D/3398/v.mov -vn -af "highpass=f=90,loudnorm=I=-27:TP=-6:LRA=7" -ar 48000 -c:a aac -b:a 128k public/respiro/fiatone.m4a </dev/null
# respiro VERO dei due spezzoni per il reel LC46 (Ross 31/12: «devi mettere audio del respiro»): stesso guadagno per tutti e due, così il fiatone resta più forte del respiro tranquillo
for p in "3397 calmo" "3398 fiatone"; do set -- $p
  ffmpeg -v error -y -i $D/$1/v.mov -vn -af "highpass=f=90,volume=13dB,alimiter=limit=0.7:level=disabled" -ar 48000 -c:a aac -b:a 160k public/respiro/$2_lc.m4a </dev/null
done
for f in talk calmo fiatone; do echo "$f $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,width,height -of csv=p=0 public/respiro/$f.mp4)"; done
ffprobe -v error -show_entries format=duration -of csv=p=0 public/respiro/voce.m4a
