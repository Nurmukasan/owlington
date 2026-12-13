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
fr = [('a0', 1.2), ('a1', T['n35'] + 0.8), ('a2', T['q9'] + 1.4), ('a3', T['age'] + 0.4), ('a4', T['goal'] + 0.6), ('a5', T['today'] + 0.8),
      ('b0', T['ev'] + 0.5), ('b1', T['air'] + 0.6), ('b2', T['test'] + 0.8), ('b3', T['weak'] + 0.8), ('b4', T['tip1'] + 0.5), ('b5', T['r3'] + 0.8),
      ('c0', T['month'] + 1.2), ('c1', T['secret'] + 0.5), ('c2', T['rec'] + 0.8), ('c3', T['back'] + 0.6), ('c4', T['syn'] + 0.8), ('c5', T['make'] + 0.4),
      ('d0', T['doR'] + 1.0), ('d1', T['pyr'] + 0.6), ('d2', T['recall'] + 0.4), ('d3', T['said'] + 0.6), ('d4', T['reread'] + 0.5), ('d5', T['water'] + 1.2),
      ('e0', T['N'] + 0.6), ('e1', T['tN'] + 0.4), ('e2', T['stmt'] + 0.6), ('e3', T['nothing'] + 0.5), ('e4', T['false'] + 0.8), ('e5', T['line'] + 0.6),
      ('f0', T['nf'] + 0.6), ('f1', T['D'] + 1.0), ('f2', T['rewrite'] + 1.0), ('f3', T['mirror'] + 0.5), ('f4', T['think'] + 0.8), ('f5', T['sink'] + 1.0),
      ('g0', T['fix'] + 0.8), ('g1', T['Wr'] + 0.6), ('g2', T['round'] + 0.9), ('g3', T['ov7'] + 0.6), ('g4', T['death'] + 0.8), ('g5', T['watch'] + 0.6)]
for k, t in fr: subprocess.run(['higgsedit', 'frame', '.', '%.2f' % t, '--out', 'rv/%s.png' % k], capture_output=True)
print('END', T['END'])
PY
for g in a b c d e f g; do montage rv/${g}*.png -tile 6x1 -geometry 180x320+2+2 -quality 70 rv/$g.jpg; done
ls rv/*.jpg | wc -l; echo ALLDONE
