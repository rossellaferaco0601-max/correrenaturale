#!/usr/bin/env bash
# Y1 «Il vero traguardo» (27/12): sfondo = nove allievi che sorridono, 1,1 s l'uno (33 fotogrammi), stacchi netti.
# Sorgenti: gli spezzoni per le stories delle testimonianze sul Drive di Ross («Spezzoni stories», NOME_storiaN_sottotitoli.mp4), scaricati
# uno alla volta in work/flex/dl/NOMEn/v.mp4 (non nel repo). Hanno il sottotitolo a y≈1440: lo copre il pannello verde del titolo.
# Daniela è ripresa da lontano: ritaglio 1,7x attorno al busto.
cd "$(dirname "$0")/.." && mkdir -p public/flex
D=work/flex/dl; N="trim=end_frame=33,setpts=PTS-STARTPTS,setsar=1,format=yuv420p"
ffmpeg -v error -y \
 -ss 2.2 -t 1.5 -i $D/massimiliano2/v.mp4 -ss 13.8 -t 1.5 -i $D/giulia3/v.mp4 -ss 4.75 -t 1.5 -i $D/mattia1/v.mp4 \
 -ss 12.2 -t 1.5 -i $D/laura1/v.mp4 -ss 20.7 -t 1.5 -i $D/taddeo1/v.mp4 -ss 0.3 -t 1.5 -i $D/daniela1/v.mp4 \
 -ss 1.1 -t 1.5 -i $D/giancarlo3/v.mp4 -ss 17.3 -t 1.5 -i $D/franco2/v.mp4 -ss 0.3 -t 1.5 -i $D/davide1/v.mp4 \
 -filter_complex "[0:v]$N[a];[1:v]$N[b];[2:v]$N[c];[3:v]$N[d];[4:v]$N[e];[5:v]crop=636:1130:200:197,scale=1080:1920:flags=lanczos,$N[f];[6:v]$N[g];[7:v]$N[h];[8:v]$N[i];[a][b][c][d][e][f][g][h][i]concat=n=9:v=1:a=0[v]" \
 -map "[v]" -r 30 -c:v libx264 -crf 13 -preset medium -g 1 -pix_fmt yuv420p -an public/flex/bg.mp4 </dev/null
ffprobe -v error -count_frames -show_entries stream=nb_read_frames -of csv=p=0 public/flex/bg.mp4
