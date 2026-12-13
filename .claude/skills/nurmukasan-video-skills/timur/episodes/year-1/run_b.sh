# year-1 part 1: sync the episode files, rebuild the plates, the timings, captions, sounds, music, build the edit and render check frames
set -e
cd ~/owl && timeout 60 git fetch -q origin timur-grammar-60 && git reset -q --hard origin/timur-grammar-60 && git log --oneline -1
E=~/owl/.claude/skills/nurmukasan-video-skills/timur/episodes/year-1; D=~/what-if/year1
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
fr = [('a0', 1.2), ('a1', T['q40'] + 0.6), ('a2', T['n35'] + 0.8), ('a3', T['q9'] + 1.4), ('a4', T['age'] + 0.4), ('a5', T['m12'] + 1.6),
      ('b0', T['ev'] + 0.5), ('b1', T['air'] + 0.6), ('b2', T['test'] + 0.8), ('b3', T['weak'] + 0.8), ('b4', T['tip1'] + 0.5), ('b5', T['r3'] + 0.8),
      ('c0', T['start'] + 0.5), ('c1', T['secret'] + 0.5), ('c2', T['rec'] + 0.8), ('c3', T['same'] + 0.6), ('c4', T['missed'] + 1.2), ('c5', T['echoAns'] + 0.8),
      ('d0', T['syn'] + 0.8), ('d1', T['N'] + 0.6), ('d2', T['tN'] + 0.5), ('d3', T['stmt'] + 0.8), ('d4', T['pop'] + 0.6), ('d5', T['ans'] + 0.8),
      ('e0', T['ex2'] + 0.8), ('e1', T['line'] + 0.6), ('e2', T['nf'] + 0.6), ('e3', T['mock'] + 0.6), ('e4', T['Wr'] + 0.6), ('e5', T['avg'] + 0.8),
      ('f0', T['round'] + 0.5), ('f1', T['ov65'] + 0.8), ('f2', T['stuck'] + 1.0), ('f3', T['next'] + 1.0), ('f4', T['watch'] + 0.6), ('f5', T['END'] - 0.3)]
for k, t in fr: subprocess.run(['higgsedit', 'frame', '.', '%.2f' % t, '--out', 'rv/%s.png' % k], capture_output=True)
print('END', T['END'])
PY
for g in a b c d e f; do montage rv/${g}*.png -tile 6x1 -geometry 180x320+2+2 -quality 70 rv/$g.jpg; done
ls rv/*.jpg | wc -l; echo ALLDONE
