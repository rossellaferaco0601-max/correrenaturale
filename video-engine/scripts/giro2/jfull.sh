#!/bin/bash
# render + finitura in fila: jfull.sh SERIE(ytcn30) ID:V ...   (da video-engine/)
Y=${1:?}; shift
for x in "$@"; do
  ID=${x%%:*}; V=${x##*:}; S=${ID%%-*}
  rm -rf /tmp/remotion-* /tmp/react-motion-render*
  scripts/f_queue.sh $ID:$V 2>&1 | grep -v "^$" | tail -4
  [ -s out/$Y/${ID}_${V}_raw.mp4 ] || { echo "✗ render $ID"; continue; }
  CTA_S=${CTA_S:-8.2} OUT=out/$Y WK=work/$Y WMODEL=large-v3-turbo scripts/cn_finish.sh $ID $V > out/$Y/${S}_finish.log 2>&1 || { echo "✗ finish $ID"; tail -3 out/$Y/${S}_finish.log; continue; }
  tail -2 out/$Y/${S}_finish.log | cut -c1-300
  rm -f "out/${Y:?}/${ID}_${V}_raw.mp4"
  ls -la out/$Y/consegna/${ID}_${V}.mp4
done
echo FINE
