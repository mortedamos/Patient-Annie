#!/bin/bash
# Six calls from audio-source/hello_crescendo.mp3, calmest first, a little deeper and as if they come down the shaft. Run from game/.
i=0; for s in "7.02 1.00" "9.76 1.28" "12.52 1.22" "15.34 1.18" "18.14 1.32" "20.62 1.30"; do set -- $s
f="aresample=44100,asetrate=42100,aresample=44100,highpass=f=200,lowpass=f=2800,afade=t=in:d=0.02,afade=t=out:st=$(awk "BEGIN{print $2*1.0475-0.14}"):d=0.14,apad=pad_dur=1.1,aecho=0.8:0.7:95|170|310:0.30|0.20|0.13,loudnorm=I=-17:TP=-2"
for e in "ogg libvorbis 4" "mp3 libmp3lame 3"; do set -- $s $e; ffmpeg -v error -y -ss $1 -t $2 -i audio-source/hello_crescendo.mp3 -af "$f" -ar 44100 -ac 1 -c:a $4 -q:a $5 public/assets/sound/hello_$i.$3; done; i=$((i+1)); done
