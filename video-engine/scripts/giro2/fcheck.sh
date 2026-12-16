#!/bin/bash
# controlli sul file finito (da video-engine/): fcheck.sh ytcn33 P6-intensita v2 [secondi delle strisce da 24 fotogrammi …]
# → out/chk/fc_ID_first.jpg (primi 12 fotogrammi), fc_ID_T.jpg (24 fotogrammi da T), fc_ID_cta.jpg, fc_ID_fin.jpg; livelli audio e ritrascrizione a schermo
Y=${1:?}; ID=${2:?}; V=${3:?}; shift 3
F=out/$Y/consegna/${ID}_${V}.mp4; S=${ID%%-*}
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F"); echo "durata $D"
C=$(python3 -c "print(round($D-8.2,2))")
ffmpeg -hide_banner -loglevel error -y -i "$F" -vf "select='lt(n,12)',scale=270:-1,tile=12x1" -frames:v 1 out/chk/fc_${ID}_first.jpg
for T in "$@"; do ffmpeg -hide_banner -loglevel error -y -ss $T -i "$F" -vf "select='lt(n,24)',scale=270:-1,tile=12x2" -frames:v 1 out/chk/fc_${ID}_$T.jpg; done
ffmpeg -hide_banner -loglevel error -y -ss $C -i "$F" -vf "fps=2,scale=270:-1,tile=8x2" -frames:v 1 out/chk/fc_${ID}_cta.jpg
python3 scripts/g_sheets.py finale "$F" out/chk/fc_${ID}_fin.jpg 2>&1 | tail -1
ffmpeg -hide_banner -i "$F" -af ebur128 -vn -f null - 2>&1 | grep "I:" | tail -1
python3 - "$F" "$C" <<'EOF'
import subprocess, sys, re
f, c = sys.argv[1], float(sys.argv[2])
out = []
t = int(c)
while t < c + 8.3:
    r = subprocess.run(["ffmpeg", "-hide_banner", "-ss", str(t), "-t", "1", "-i", f, "-af", "volumedetect", "-vn", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = re.search(r"max_volume: (-?[\d.]+)", r); out.append(f"{t}s {m.group(1) if m else '?'}")
    t += 1
print("CTA, picco per secondo (dB):", " | ".join(out))
EOF
grep ritrascrizione out/$Y/${S}_finish.log | cut -c1-900
python3 -c "
import re
t=open('out/$Y/consegna/${ID}_didascalia.txt').read()
print('didascalia, emoji:', bool(re.search('[\U0001F300-\U0001FAFF☀-➿]', t)))"
