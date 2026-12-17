#!/bin/bash
# Webinar (serie W): preparazione in fila di più reel, un lavoro alla volta: master → audio → ritrascrizione del master (per controllare i tagli)
# → riquadro di Daniele fotogramma per fotogramma. Risultati in work/web17/ID_m.txt e ID_pip.txt; alla fine scrive PREP FINE.
# Uso: scripts/w_prep.sh W8-visto W9-moderni ...   (da video-engine/)
for ID in "$@"; do
  echo "== $ID $(date +%H:%M:%S)"
  npx tsx scripts/f_cfg.ts "$ID" > /dev/null 2>&1 || { echo "✗ cfg $ID"; continue; }
  python3 scripts/w_master.py "work/web17/$ID.json" 2>&1 | tail -1
  ffmpeg -loglevel error -y -i "public/web17/masters/$ID.mp4" -vn -ac 1 -ar 16000 "work/web17/${ID}_m.wav"
  ../.claude/skills/effects/.venv/bin/python scripts/w_pip.py "public/web17/masters/$ID.mp4" > "work/web17/${ID}_pip.txt" 2>&1
done
python3 - "$@" <<'PY'
import sys
from faster_whisper import WhisperModel
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
for ID in sys.argv[1:]:
    try:
        seg, _ = m.transcribe(f"work/web17/{ID}_m.wav", language="it", vad_filter=False)
        open(f"work/web17/{ID}_m.txt", "w").write(" ".join(s.text.strip() for s in seg) + "\n")
    except Exception as e: print("✗ whisper", ID, e)
PY
echo "PREP FINE"
