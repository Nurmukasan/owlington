#!/usr/bin/env bash
# sheet.sh CLIP OUTDIR [MOUTH_CROP=w:h:x:y]
# Makes the review sheets every clip must pass before it goes to the user:
#   OUTDIR/sheet.png   - whole frame every 0.5 s with timestamps (logic, props, background, people)
#   OUTDIR/mouth.png   - mouth crop at 8 fps (when it opens/closes -> slots for align.py)
set -e
C=$1; O=$2; M=${3:-}
mkdir -p "$O"
ffmpeg -v error -y -i "$C" -vf "fps=2,scale=270:-1,drawtext=text='%{pts\:hms}':x=4:y=4:fontsize=16:fontcolor=yellow:box=1,tile=8x3" -frames:v 1 "$O/sheet.png"
if [ -n "$M" ]; then
ffmpeg -v error -y -i "$C" -vf "fps=8,crop=$M,drawtext=text='%{pts\:hms}':x=3:y=3:fontsize=15:fontcolor=yellow:box=1,tile=10x8" -frames:v 1 "$O/mouth.png"
fi
echo "$O/sheet.png ${M:+$O/mouth.png}"
