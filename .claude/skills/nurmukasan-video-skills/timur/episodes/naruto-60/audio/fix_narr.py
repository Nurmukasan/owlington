# Replace two sentences inside narr_f.wav with re-recorded ones (same atempo 1.2, level-matched), keeping the pauses around them:
# «Новое правило деревни Листа…» -> «Новое правило Конохи: Хокаге обязан знать английский.» (whisper heard «Веста»)
# «Четвёртый болтает по-английски с Ирукой в Ичираку.» -> «…с сенсеем Ирукой.» (whisper heard «с рукой»)
# usage (audio dir, after asr.py): python3 fix_narr.py fix1.mp3 fix2.mp3  -> narr_f.wav rewritten (the old one kept as narr_f_old.wav)
import json, re, subprocess, sys, wave, shutil
import numpy as np
SR = 48000
def load(f, tempo=None):
    af = ['-af', f'atempo={tempo}'] if tempo else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, *af, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    return x[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.06 * SR)]
shutil.copy('narr_f.wav', 'narr_f_old.wav')
narr = load('narr_f_old.wav')
W = json.load(open('words.json'))['narr_f']
norm = lambda s: re.sub(r'[^0-9a-zа-яё]', '', s.lower()).replace('ё', 'е')
tk = [norm(w['w']) for w in W]
def span(first, last):
    i = tk.index(first)
    j = next(k for k in range(i, len(tk)) if tk[k].startswith(last))
    return W[i]['s'], W[j]['e']
spans = [span('новое', 'английск'), span('четвертый', 'ичерак' if any(t.startswith('ичерак') for t in tk) else 'ичирак')]
vr = lambda a: np.sqrt(np.mean(a[np.abs(a) > 0.02] ** 2))
ref = vr(narr)
out, cur = [], 0
for (a, b), f in zip(spans, sys.argv[1:3]):
    x = trim(load(f, 1.2)); x = x * (ref / vr(x))
    out.append(narr[cur:int(SR * (a - 0.02))]); out.append(x); cur = int(SR * (b + 0.03))
    print('replaced %.2f-%.2f (%.2f s) with %.2f s' % (a, b, b - a, len(x) / SR))
out.append(narr[cur:])
y = np.clip(np.concatenate(out), -1, 1)
with wave.open('narr_f.wav', 'wb') as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((y * 32767).astype(np.int16).tobytes())
print('narr_f %.2f s (was %.2f)' % (len(y) / SR, len(narr) / SR))
