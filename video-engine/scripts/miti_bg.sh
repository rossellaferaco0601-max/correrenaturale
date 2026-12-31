#!/bin/bash
# Reel-infografica «Corsa: miti e verità» (src/cn/Miti.tsx): le fotine delle righe sono MINI-VIDEO veri di Daniele, ritagliati dalle
# sue riprese (niente disegni, niente foto di altre persone), lunghi quanto il reel (13 s). Uso: scripts/miti_bg.sh
set -e
cd "$(dirname "$0")/.." && mkdir -p public/miti
S=public/caption/src; W=184; H=264; ENC="-an -r 30 -c:v libx264 -crf 17 -preset medium -g 15 -pix_fmt yuv420p"
# ripresa in cui Daniele passa davanti alla camera: si tiene solo il tratto in cui si vede (2,4-7,2 s), ripetuto
pass() { ffmpeg -v error -y -i "$1" -vf "fps=30,trim=2.4:7.2,setpts=PTS-STARTPTS,crop=$2,scale=$W:$H:flags=lanczos,setsar=1,loop=loop=3:size=144:start=0" -t 13 $ENC "public/miti/$3.mp4" </dev/null; }
one() { ffmpeg -v error -y -stream_loop 3 -i "$1" -t 13 -vf "crop=$2,scale=$W:$H:flags=lanczos,fps=30,setsar=1" $ENC "public/miti/$3.mp4" </dev/null; }
pass $S/mot7_158774/v.mp4     560:804:250:250    ginocchia     # ginocchia da vicino
one public/respiro/calmo.mp4  720:1033:0:60      calmo         # respiro tranquillo, bocca chiusa
one $S/mot5_500/v.mp4         864:1240:108:340   pista         # la pista dall'alto
pass $S/mot7_158774/v.mp4     600:861:150:900    piedi         # piedi da vicino
# di spalle in pista: tre spezzoni uno dopo l'altro
ffmpeg -v error -y -i $S/mot7_159299/v.mp4 -i $S/mot7_159949/v.mp4 -i $S/mot7_160399/v.mp4 -filter_complex \
 "[0:v]crop=700:1004:340:60,scale=$W:$H,fps=30,setsar=1[a];[1:v]crop=600:861:420:400,scale=$W:$H,fps=30,setsar=1[b];[2:v]crop=600:861:150:500,scale=$W:$H,fps=30,setsar=1[c];[a][b][c]concat=n=3:v=1[v]" \
 -map "[v]" -t 13 $ENC public/miti/spalle.mp4 </dev/null
for f in ginocchia spalle calmo pista piedi; do echo "$f $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 public/miti/$f.mp4)"; done
