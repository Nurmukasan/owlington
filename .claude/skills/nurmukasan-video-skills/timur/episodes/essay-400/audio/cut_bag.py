# essay-400: cut the suitcase sentence («Как чемодан: впихнёшь всё — не закроется.») out of the sped-up narration — the user asked
# for no clever asides. Works on narr_f.wav + words.json (whisper), keeps a 0.45 s pause at the cut, shifts the later words.
import json, subprocess, numpy as np, re, shutil, os
SR = 48000
if not os.path.exists('narr_f_full.wav'): shutil.copy('narr_f.wav', 'narr_f_full.wav'); shutil.copy('words.json', 'words_full.json')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'narr_f_full.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32).copy()
W = json.load(open('words_full.json'))['narr_f']
norm = lambda w: re.sub(r'[^\wё]', '', w.lower())
i = next(k for k in range(len(W) - 1) if norm(W[k]['w']) == 'как' and norm(W[k + 1]['w']) == 'чемодан')
j = next(k for k in range(i, len(W)) if norm(W[k]['w']) == 'итог')
a = W[i - 1]['e'] + 0.225; b = W[j]['s'] - 0.225
assert b > a, (a, b)
y = np.concatenate([x[:int(a * SR)], x[int(b * SR):]])
d = b - a
N = W[:i] + [{**w, 's': round(w['s'] - d, 3), 'e': round(w['e'] - d, 3)} for w in W[j:]]
json.dump({'narr_f': N}, open('words.json', 'w'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.astype(np.float32).tobytes())
print('cut %.2f s (%s ... %s), %.2f -> %.2f s' % (d, W[i]['w'], W[j - 1]['w'], len(x) / SR, len(y) / SR))
