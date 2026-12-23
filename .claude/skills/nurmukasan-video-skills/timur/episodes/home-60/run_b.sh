# home-60 part 1: sync the episode files, rebuild the plates, the timings, captions, sounds, music, build the edit and render check frames
set -eo pipefail
cd ~/owl && timeout 60 git fetch -q origin timur-grammar-60 && git reset -q --hard origin/timur-grammar-60 && git log --oneline -1
E=~/owl/.claude/skills/nurmukasan-video-skills/timur/episodes/home-60; D=~/what-if/home60
cp $E/plates/*.jsx $E/plates/dump.sh $E/plates/keys.mjs $D/plates/
cp $E/edit/sc.jsx $E/edit/edit.jsx $D/edit/
cp $E/times.py $E/captions.py $E/sfx.py $E/mix.py $E/final.sh $E/script.txt $D/
if [ "$1" = "plates" ]; then cd $D/plates && higgsedit build plates.jsx > build.log 2>&1 || { tail -5 build.log; exit 1; }; ./dump.sh $(node keys.mjs) > dump.log 2>&1; cat dump.log; cp out/*.png ../edit/plates/; fi
cd $D && python3 times.py | tail -1 | cut -c1-200 && python3 captions.py | head -2 && python3 sfx.py && python3 mix.py
cd $D/edit && { higgsedit build edit.jsx > build.log 2>&1 || true; }; grep -m5 -i "error" build.log || true
mkdir -p rv && rm -f rv/*
python3 - <<'PY'
import json, re, subprocess
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('times.jsx').read()).group(1))
fr = [('a0', 1.0), ('a1', T['age'] + 0.5), ('a2', T['cant'] + 0.9), ('a3', T['need'] + 0.6), ('a4', T['rule'] + 0.9), ('a5', T['mom'] + 1.1),
      ('b0', T['where'] + 0.6), ('b1', T['dunno'] + 0.8), ('b2', T['tip1'] + 0.6), ('b3', T['bigru'] + 0.4), ('b4', T['got'] + 0.6), ('b5', T['exam1'] + 0.8),
      ('c0', T['work'] + 0.8), ('c1', T['tea'] + 0.6), ('c2', T['socks'] + 0.8), ('c3', T['alone'] + 0.6), ('c4', T['lack'] + 0.8), ('c5', T['tmrw'] + 0.6),
      ('d0', T['part2'] + 0.8), ('d1', T['prep'] + 0.6), ('d2', T['two'] + 0.6), ('d3', T['descru'] + 0.6), ('d4', T['mirror'] + 0.6), ('d5', T['uhh'] + 0.6),
      ('e0', T['tip5'] + 0.5), ('e1', T['goodq'] + 0.8), ('e2', T['time'] + 0.5), ('e3', T['mock'] + 0.5), ('e4', T['now'] + 0.8), ('e5', T['main'] + 0.6),
      ('f0', T['next'] + 0.8), ('f1', T['watch'] + 0.5), ('f2', T['END'] - 0.3), ('f3', T['d1'] + 0.3), ('f4', T['w1'] + 0.4), ('f5', T['d15'] + 0.4)]
for k, t in fr: subprocess.run(['higgsedit', 'frame', '.', '%.2f' % t, '--out', 'rv/%s.png' % k], capture_output=True)
print('END', T['END'])
PY
for g in a b c d e f; do montage rv/${g}*.png -tile 6x1 -geometry 180x320+2+2 -quality 70 rv/$g.jpg; done
ls rv/*.jpg | wc -l; echo ALLDONE
