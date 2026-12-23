# essay-400 part 1: sync the episode files, rebuild the plates, the timings, captions, sounds, music, build the edit and render check frames
set -eo pipefail
cd ~/owl && timeout 60 git fetch -q origin timur-grammar-60 && git reset -q --hard origin/timur-grammar-60 && git log --oneline -1
E=~/owl/.claude/skills/nurmukasan-video-skills/timur/episodes/essay-400; D=~/what-if/essay400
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
fr = [('a0', 1.0), ('a1', T['timur'] - 0.4), ('a2', T['sure'] + 0.6), ('a3', T['t1'] + 0.6), ('a4', T['t2'] + 0.6), ('a5', T['both'] + 0.6),
      ('b0', T['writes'] + 0.8), ('b1', T['left'] - 0.3), ('b2', T['left'] + 1.0), ('b3', T['short'] - 0.5), ('b4', T['len'] + 0.6), ('b5', T['more'] + 0.8),
      ('c0', T['writes'] + 2.5), ('c1', T['res'] + 0.8), ('c2', T['tip'] + 0.6), ('c3', T['w40'] + 0.6), ('c4', T['weight'] + 0.6), ('c5', T['aim'] + 0.8),
      ('d0', T['next'] + 0.8), ('d1', T['watch'] + 0.5), ('d2', T['END'] - 0.3), ('d3', T['timur'] + 0.3), ('d4', T['w60'] + 0.3), ('d5', T['tip'] + 0.2)]
for k, t in fr: subprocess.run(['higgsedit', 'frame', '.', '%.2f' % t, '--out', 'rv/%s.png' % k], capture_output=True)
print('END', T['END'])
PY
for g in a b c d; do montage rv/${g}*.png -tile 6x1 -geometry 180x320+2+2 -quality 70 rv/$g.jpg; done
ls rv/*.jpg | wc -l; echo ALLDONE
