# cbt-1: sync the episode files, rebuild the plates, the timings, captions, sounds, music, build the edit and render check frames
set -e
cd ~/owl && timeout 60 git fetch -q origin timur-grammar-60 && git reset -q --hard origin/timur-grammar-60 && git log --oneline -1
E=~/owl/.claude/skills/nurmukasan-video-skills/timur/episodes/cbt-1; D=~/what-if/cbt1
cp $E/plates/plates.jsx $E/plates/sets4.jsx $E/plates/sets5.jsx $D/plates/
cp $E/edit/sc.jsx $E/edit/edit.jsx $E/edit/ui9.jsx $E/edit/uip.jsx $D/edit/
cp $E/times.py $E/captions.py $E/sfx.py $E/mix.py $E/final.sh $E/script.txt $D/
cd $D/plates && higgsedit build plates.jsx > build.log 2>&1 || { tail -5 build.log; exit 1; }
./dump.sh $(node keys.mjs) > dump.log 2>&1; cat dump.log; cp out/*.png ../edit/plates/
cd $D && python3 times.py | tail -1 | cut -c1-300 && python3 captions.py | tail -3 && python3 sfx.py && python3 mix.py
cd $D/edit && { higgsedit build edit.jsx > build.log 2>&1 || true; }; grep -m5 -i "error" build.log || true
mkdir -p rv && rm -f rv/*
python3 - <<'PY'
import json, re, subprocess
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('times.jsx').read()).group(1))
fr = [('a0_hook', 3.2), ('a1_museum', T['s1'] + 1.8), ('a2_intro', T['one'] + 0.4), ('a3_same', T['same'] + 0.6),
      ('b0_r1', T['R1'] + 0.6), ('b1_scrib', T['ten'] + 1.2), ('b2_count', T['two_m'] + 1.6), ('b3_closed', T['closed'] + 0.9),
      ('c0_cind', T['cind'] + 0.8), ('c1_half', T['half'] + 1.0), ('c2_tip', T['note'] + 0.8), ('c3_r2', T['lost'] + 0.6),
      ('d0_hl', T['hl'] + 1.6), ('d1_ari', T['ari'] + 0.8), ('d2_r3', T['hunt'] + 0.8), ('d3_kb', T['move'] + 1.0),
      ('e0_axe', T['ctrl'] + 0.6), ('e1_spell', T['spell'] + 0.8), ('e2_squig', T['squig'] + 0.8), ('e3_words', T['words'] + 1.0),
      ('f0_wop', T['wop'] + 1.2), ('f1_spk', T['live'] + 1.0), ('f2_resB', T['ovB'] + 0.5), ('f3_resA', T['rA'] + 1.4),
      ('g0_moral', T['habits'] + 0.6), ('g1_osr', T['osr'] + 0.8), ('g2_site', T['pass'] + 0.5), ('g3_next', T['next'] + 1.2)]
for k, t in fr: subprocess.run(['higgsedit', 'frame', '.', '%.2f' % t, '--out', 'rv/%s.png' % k], capture_output=True)
print('END', T['END'])
PY
for g in a b c d e f g; do montage rv/${g}*.png -tile 4x1 -geometry 270x480+2+2 -quality 74 rv/$g.jpg; done
ls rv/*.jpg | wc -l; echo ALLDONE
