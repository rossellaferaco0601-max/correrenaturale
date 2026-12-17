#!/usr/bin/env bash
# Serie F (YTCN 22): coda dei render, un reel alla volta. Per ogni ID:VERSIONE cerca i fotogrammi da copertina (cn_smile.py) e renderizza
# il file grezzo out/ytcn22/<ID>_<V>_raw.mp4; la finitura (audio, anteprima, copertina, didascalia, ritrascrizione) si fa dopo con
#   OUT=out/ytcn22 WK=work/ytcn22 WMODEL=large-v3-turbo scripts/cn_finish.sh ID V
# Uso: scripts/f_queue.sh F1-normale:v2 F2-ciclista:v1 ...
set -uo pipefail
cd "$(dirname "$0")/.."; mkdir -p out/ytcn22
for item in "$@"; do
  ID="${item%%:*}"; V="${item##*:}"; case "$ID" in G*) Y=ytcn26;; H*) Y=ytcn32;; J*) Y=ytcn30;; K*) Y=ytcn27;; M*) Y=ytcn36;; N*) Y=ytcn31;; P*) Y=ytcn33;; Q*) Y=ytcn28;; W*) Y=web17;; *) Y=ytcn22;; esac; mkdir -p "out/$Y"   # serie F = YTCN 22, serie G = YTCN 26, serie H = YTCN 32, serie J = YTCN 30, serie K = YTCN 27, serie M/N/P/Q = YTCN 36/31/33/28 (14/12), serie W = webinar del 17 novembre (17/12)
  echo "=== START $ID $V $(date +%H:%M)"
  [ "$Y" = web17 ] || [ -f "public/$Y/masters/${ID}_sorriso.json" ] || ../.claude/skills/effects/.venv/bin/python scripts/cn_smile.py "public/$Y/masters/$ID.mp4" 2>/dev/null | head -1
  rm -f "out/$Y/${ID}_${V}_raw.mp4"
  npx remotion render "$ID" "out/$Y/${ID}_${V}_raw.mp4" --codec=h264 --crf=18 --log=error 2>&1 | grep -v "Memory\|docker\|lower amount" | tail -2
  ls -la "out/$Y/${ID}_${V}_raw.mp4" | awk '{print $5}'
  echo "=== DONE $ID $(date +%H:%M)"
done
echo "=== QUEUE FINISHED"
