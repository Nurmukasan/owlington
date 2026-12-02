#!/usr/bin/env bash
# asr.sh AUDIO_OR_VIDEO [START_S] -> text recognised by Higgsfield speech2text (check every line, every scene, the whole video)
set -e
T=$(mktemp --suffix=.wav)
ffmpeg -v error -y ${2:+-ss $2} -i "$1" -vn -ac 1 -ar 16000 "$T"
higgsfield generate create speech2text --audio "$T" --wait --json 2>/dev/null | python3 -c "import sys,json;d=json.load(sys.stdin);d=d[0] if isinstance(d,list) else d;r=d.get('result_json',{});print(r.get('text'));print(r.get('vtt',''))"
rm -f "$T"
