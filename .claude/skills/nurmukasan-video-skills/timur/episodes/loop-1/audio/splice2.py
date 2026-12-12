# loop-1 narration v3 — the twist ending (the user: «скажи в конце какой то поворот и ту би контиуед»). Run in audio/ on the v2
# narration (narr_f.wav + words.json from asr_n.py; the first run keeps them as narr_f_v2.wav / words_v2.json), then asr_n.py,
# mk_timeline.py. Keeps v2 up to «Кажется, она всё знала.», drops the old tease («А что будет, если… Смотри в следующей серии.»)
# and appends the four lines of tw.mp3 (the same voice and settings, atempo 1.13 like the rest of the narration):
#   A «Тимур открывает письмо из университета: «Нужно семь — по каждому навыку».»   B «А у него ра́йтинг — шесть с половиной.»
#   C «И тут… будильник звонит снова.»   D «To be continued.»
# After C the alarm rings for RING s, then the picture freezes exactly on the bass drop of the user's «To Be Continued» sound
# (to_be_continued.mp3: a guitar intro, the bass comes in at DROP s) — so that sound starts DROP s before the freeze, under C.
# D comes TBC_D s after the freeze; mk_timeline.py pads the voice track to the end of the sound. Writes narr_f.wav and end.json
# (narr_f time): tw, w65, ring2 (line starts), bud («будильник»; not 'alarm' — that key is the intro's «Будильник — семь утра»), cend (end of C), freeze, tbc, meme (sound start), mend (its end).
import json, re, subprocess, shutil, os, numpy as np
SR = 48000; LEAD = 0.02
GAP_A, GAP_B, GAP_C, RING, TBC_D = 0.6, 0.45, 0.55, 1.0, 0.6
def load(f, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', f] + (['-af', af] if af else []) + ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()
def envdb(y):   # 10 ms frames, dB under the clip's peak
    n = len(y) // 480; e = np.sqrt((y[:n * 480].reshape(n, 480) ** 2).mean(1)) + 1e-9
    return 20 * np.log10(e / (np.abs(y).max() + 1e-9))
def runs_of(on, merge):   # voiced runs in 10 ms frames, gaps shorter than `merge` frames joined
    runs = []; i = 0
    while i < len(on):
        if on[i]:
            j = i
            while j < len(on) and on[j]: j += 1
            if runs and i - runs[-1][1] < merge: runs[-1][1] = j
            else: runs.append([i, j])
            i = j
        else: i += 1
    return runs
def loud(y):
    e = np.sqrt(np.mean(y[:len(y) // 480 * 480].reshape(-1, 480) ** 2, 1)); e = np.sort(e)[len(e) // 2:]; return np.sqrt(np.mean(e ** 2)) + 1e-9
def fade(y, a=0.005, b=0.03):
    y = y.copy(); k = int(SR * a); y[:k] *= np.linspace(0, 1, k); k = int(SR * b); y[-k:] *= np.linspace(1, 0, k); return y
if not os.path.exists('narr_f_v2.wav'):
    shutil.copy('narr_f.wav', 'narr_f_v2.wav'); shutil.copy('words.json', 'words_v2.json')
x = load('narr_f_v2.wav'); W = json.load(open('words_v2.json'))['narr_f']; ex = envdb(x)
nw = lambda s: re.sub(r'[^а-яёa-z0-9]', '', s.lower()).replace('ё', 'е')
tk = [nw(w['w']) for w in W]
ik = max(i for i in range(len(tk)) if tk[i].startswith('кажется'))
iz = next(i for i in range(ik, len(tk)) if tk[i].startswith('знал'))
def quiet(t0, t1):
    a, b = max(0, int(t0 * 100)), min(len(ex), int(t1 * 100) + 1); return (a + int(np.argmin(ex[a:b]))) / 100
cut = quiet(W[iz]['e'] - 0.01, W[iz]['e'] + 0.2)
k = int(cut * 100) - 1
while k > 0 and ex[k] < -40: k -= 1
tail = cut - (k + 1) / 100   # the silence already kept after «знала»
print('keep v2 up to %.2f («%s %s»), next was «%s»' % (cut, W[ik]['w'], W[iz]['w'], W[iz + 1]['w'] if iz + 1 < len(W) else '-'))
# the drop: where the band comes in — the biggest 30 ms rise of sub-bass and highs TOGETHER between 2.5 and 5 s (a bass pickup
# note at 3.41 s has no highs, a strum at 3.55 s has no sub-bass; the full hit is at ~3.61 s), taken at the window centre
m = load('to_be_continued.mp3'); MLEN = len(m) / SR; hop, win = 120, 1024
f = np.fft.rfftfreq(win, 1 / SR); sb, hb = (f >= 30) & (f < 120), (f >= 2000) & (f < 8000)
S = [np.abs(np.fft.rfft(m[i:i + win] * np.hanning(win))) ** 2 for i in range(0, len(m) - win, hop)]
cmb = np.array([10 * np.log10(s_[sb].sum() + 1e-12) + 10 * np.log10(s_[hb].sum() + 1e-12) for s_ in S])
d = cmb[12:] - cmb[:-12]; lo, hi = int(2.5 * SR / hop), int(5.0 * SR / hop)
k = lo + int(np.argmax(d[lo:hi])) + 12
DROP = round((k * hop + win / 2) / SR, 3)
print('sound %.2f s, bass drop at %.3f s' % (MLEN, DROP))
# the four new lines: voiced runs of the clip (pauses under 0.3 s joined), split at the three longest pauses between them
# (A|B 0.39 s, B|C 0.78 s, C|D 1.0 s — «И тут…» has a 0.33 s pause inside C, so no single threshold works)
p = load('tw.mp3', 'atempo=1.13'); ep = envdb(p)
rr = [r for r in runs_of(ep > -38, 30) if r[1] - r[0] > 8]
cuts = sorted(sorted(range(1, len(rr)), key=lambda i: rr[i][0] - rr[i - 1][1])[-3:])
g = [[rr[a][0], rr[b - 1][1]] for a, b in zip([0] + cuts, cuts + [len(rr)])]
print('voiced runs', [(a / 100, b / 100) for a, b in rr], '-> lines', [(a / 100, b / 100) for a, b in g]); assert len(g) == 4, g
P = [fade(p[max(0, a * 480 - int(LEAD * SR)):min(len(p), b * 480 + int(0.06 * SR))]) for a, b in g]
sub = runs_of(ep[g[2][0]:g[2][1]] > -38, 0)   # «будильник» = the run after the longest pause inside C («И тут…»)
ib = max((sub[i + 1][0] - sub[i][1], i + 1) for i in range(len(sub) - 1))[1]
ALARM_OFF = sub[ib][0] / 100 + LEAD
# each line levelled to the main narration (82-104 s: the sixth chance, the results, the morning), C a touch lower for the drama.
# Matching the quiet owl sentence before it (one gain) left B and C 6-8 dB under the narration — inaudible under the alarm
ref = loud(x[int(82 * SR):int(104 * SR)]); OFF = [0.0, -1.0, -1.5, -1.0]
GL = [ref * 10 ** (o / 20) / loud(p[a * 480:b * 480]) for o, (a, b) in zip(OFF, g)]
out = [x[:int(cut * SR)]]; E = {}
now = lambda: sum(len(a) for a in out) / SR
def sil(d): out.append(np.zeros(int(max(0.0, d) * SR), np.float32))
sil(GAP_A - tail - LEAD); E['tw'] = now() + LEAD; out.append(P[0] * GL[0])
sil(GAP_B - 0.06 - LEAD); E['w65'] = now() + LEAD; out.append(P[1] * GL[1])
sil(GAP_C - 0.06 - LEAD); E['ring2'] = now() + LEAD; E['bud'] = now() + ALARM_OFF; out.append(P[2] * GL[2])
E['cend'] = now() - 0.06; E['freeze'] = E['cend'] + RING
sil(E['freeze'] + TBC_D - LEAD - now()); E['tbc'] = now() + LEAD; out.append(P[3] * GL[3]); sil(0.3)
E['meme'] = E['freeze'] - DROP; E['mend'] = E['meme'] + MLEN
y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.astype(np.float32).tobytes(), check=True)
E = {k: round(v, 3) for k, v in E.items()}; E['DROP'] = DROP; E['MLEN'] = round(MLEN, 3)
json.dump(E, open('end.json', 'w'))
print('narr_f.wav %.2f -> %.2f s, line gains %s' % (len(x) / SR, len(y) / SR, [round(v, 2) for v in GL]), E)
