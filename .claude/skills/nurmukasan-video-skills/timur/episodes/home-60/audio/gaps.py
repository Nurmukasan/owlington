# home-60 v2: a short extra pause before each new day and before each tip (the user: fix the pacing, make it structured), so the
# day -> problem -> tip blocks are heard. Runs after whisper: inserts silence into narr_f.wav and shifts the words in words.json.
import json, subprocess, numpy as np, re, shutil, os
SR = 48000
if not os.path.exists('narr_f_nogaps.wav'): shutil.copy('narr_f.wav', 'narr_f_nogaps.wav'); shutil.copy('words.json', 'words_nogaps.json')
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'narr_f_nogaps.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
J = json.load(open('words_nogaps.json')); W = J['narr_f']
norm = lambda w: re.sub(r'[^0-9a-zа-яё]', '', w.lower().replace('ё', 'е'))
tk = [norm(w['w']) for w in W]
RULES = [(['день', 'перв'], 0.3), (['первая', 'недел'], 0.3), (['день', ('пятнадцат', '15')], 0.3), (['день', ('двадцат', '25')], 0.3),
         (['день', ('сороков', '40')], 0.3), (['день', ('шестидесят', '60')], 0.3), (['совет'], 0.12), (['главное'], 0.2), (['а', 'что', 'будет'], 0.25)]
hit = lambda t, a: any(t.startswith(p) for p in (a if isinstance(a, tuple) else (a,)))
ins = sorted({(i, g) for seq, g in RULES for i in range(1, len(tk) - len(seq) + 1) if all(hit(tk[i + k], seq[k]) for k in range(len(seq)))})
out, last, NW = [], 0, [dict(w) for w in W]
for i, g in ins:
    s = int((W[i - 1]['e'] + W[i]['s']) / 2 * SR)
    out += [x[last:s], np.zeros(int(g * SR), np.float32)]; last = s
    for k in range(i, len(NW)): NW[k]['s'] = round(NW[k]['s'] + g, 3); NW[k]['e'] = round(NW[k]['e'] + g, 3)
out.append(x[last:]); y = np.concatenate(out)
J['narr_f'] = NW; json.dump(J, open('words.json', 'w'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.tobytes())
print('gaps', len(ins), '+%.2f s' % sum(g for _, g in ins), '%.2f -> %.2f s' % (len(x) / SR, len(y) / SR), [W[i]['w'] for i, _ in ins])
