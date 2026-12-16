#!/bin/bash
# master + controlli per un reel da rifare per intero: jprep.sh SERIE(ytcn30) ID ...   (da video-engine/)
Y=$1; shift; S=$(dirname $0); PY=../.claude/skills/effects/.venv/bin/python
for ID in "$@"; do
  echo "=== $ID"
  npx tsx scripts/f_cfg.ts $ID | tail -1
  python3 scripts/cn_master_shots.py work/$Y/$ID.json > out/$Y/${ID%%-*}_master.log 2>&1 || { echo "✗ master"; tail -3 out/$Y/${ID%%-*}_master.log; continue; }
  rm -rf public/$Y/masters/tmp_$ID
  M=public/$Y/masters/$ID.mp4
  ffprobe -v error -show_entries format=duration -of csv=p=0 $M
  echo "-- stacchi"; python3 $S/mcheck.py $M 2>&1 | tail -4 | cut -c1-400
  echo "-- lato"; $PY scripts/cn_sidecheck.py $M 2>&1 | tail -6 | cut -c1-300
  echo "-- mento"; $PY scripts/cn_facecheck.py $M 0.52 2>&1 | tail -3 | cut -c1-300
  echo "-- sorriso"; $PY scripts/cn_smile.py $M 2>&1 | tail -2 | cut -c1-300
  echo "-- mappa"; npx tsx scripts/f_map.ts $ID 2>&1 | tail -3 | cut -c1-200
done
echo FINE
