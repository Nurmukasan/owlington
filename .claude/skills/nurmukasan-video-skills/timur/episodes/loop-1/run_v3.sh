# loop-1 v3 (the alarm sound, a louder soundtrack, the JoJo «To Be Continued» ending): run in the Higgsfield sandbox.
# Needs ~/what-if/loop1/audio/tw.mp3 (the twist lines) and audio/alarm_es.mp3 (the Epidemic Sound alarm, downloaded per video).
set -e
cd ~/owl && timeout 60 git fetch -q origin timur-grammar-60 && git reset -q --hard origin/timur-grammar-60
E=~/owl/.claude/skills/nurmukasan-video-skills/timur/episodes/loop-1; D=~/what-if/loop1
cp $E/plates/plates.jsx $D/plates/; cp $E/edit/sc.jsx $E/edit/edit.jsx $E/edit/freeze.jsx $D/edit/; cp $E/edit/tbc.png $D/edit/plates/tbc.png
cp $E/audio/splice2.py $E/audio/mk_timeline.py $E/audio/to_be_continued.mp3 $D/audio/
cp $E/times.py $E/captions.py $E/sfx.py $E/mix.py $E/final.sh $E/script.txt $D/
echo "sync: $(grep -c owlJo $D/plates/plates.jsx) $(grep -c Menace $D/edit/sc.jsx) $(grep -c end.json $D/times.py) $(grep -c meme.wav $D/final.sh)"
cd $D/plates && higgsedit build plates.jsx > build.log 2>&1 || { tail -5 build.log; exit 1; }
./dump.sh owl_jo tw_h tw_o tw_w tw_w_r1 tw_w_r2 > dump.log 2>&1; cat dump.log
for k in owl_jo tw_h tw_o tw_w tw_w_r1 tw_w_r2; do cp out/$k.png ../edit/plates/; done
cd $D/audio && python3 splice2.py && python3 asr_n.py | tail -2 | cut -c1-2500 && python3 mk_timeline.py
cd $D && python3 times.py | tail -2 && python3 captions.py | tail -4 && python3 sfx.py && python3 mix.py
cd $D/edit && cp plates/tw_w.png plates/freeze_c.png && cp plates/tw_w.png plates/freeze.png
FZ=$(python3 -c "import json,re;T=json.loads(re.search(r'export const T = (\{.*?\})\n',open('times.jsx').read()).group(1));print('%.3f'%(T['freeze']-0.02))")
higgsedit build freeze.jsx > build_fz.log 2>&1 || { grep -m5 -i error build_fz.log; exit 1; }
higgsedit frame . $FZ --out plates/freeze_c.png > /dev/null 2>&1
convert plates/freeze_c.png -colorspace Gray -sigmoidal-contrast 3x50% -colorspace sRGB +level-colors '#2b1709','#f7e0b0' plates/freeze.png
identify plates/freeze_c.png plates/freeze.png | cut -c1-80
higgsedit build edit.jsx > build.log 2>&1 || true; grep -m5 -i error build.log || true
mkdir -p rv8 && rm -f rv8/*
python3 - <<'PY'
import json, re, subprocess
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('times.jsx').read()).group(1))
fr = [('a1_wink', T['wink'] + 0.2), ('a2_reveal', T['knew'] + 0.7), ('a3_mail', T['tw'] + 2.7), ('a4_w65', T['w65'] + 1.6),
      ('b1_alarm', T['alarm'] + 0.35), ('b2_flip', T['cend'] + 0.4), ('b3_frz', T['freeze'] + 0.05), ('b4_arrow', T['freeze'] + 1.0)]
for k, t in fr: subprocess.run(['higgsedit', 'frame', '.', '%.3f' % t, '--out', 'rv8/%s.png' % k], capture_output=True)
print(json.dumps({k: round(t, 2) for k, t in fr})); print('END', T['END'], 'freeze', T['freeze'], 'meme', T['meme'], 'mend', T['mend'])
PY
for g in a b; do montage rv8/${g}*.png -tile 4x1 -geometry 270x480+2+2 -quality 74 rv8/$g.jpg; done
convert plates/owl_jo.png -crop 760x900+260+1000 -resize 50% -quality 82 rv8/c_owl.jpg
convert plates/tw_w.png -crop 560x560+820+520 -resize 50% -quality 82 rv8/c_sill.jpg
ls -la rv8/*.jpg; echo ALLDONE
