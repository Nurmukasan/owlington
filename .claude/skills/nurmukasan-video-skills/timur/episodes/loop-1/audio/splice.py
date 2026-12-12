# loop-1 narration v2 (the user: «не петля вторая, а второй шанс»). Run in audio/ before asr_n.py and mk_timeline.py.
# The six «Петля N.» lines of the approved narration are replaced by «N-й шанс.» from phr.mp3 (the same voice and settings,
# sped up by the same atempo 1.13), «Петля разорвана.» by «Седьмой шанс не понадобился.». «Второй шанс.» moves to the jump
# itself (before «И снова — семь утра»); the old «Петля вторая.» before «Ли́снинг» is dropped. Before chances 2-6 the voice
# leaves exactly GAP seconds of silence: the jump between chances plays there with the user's «time resumes» sound.
import json, re, subprocess, shutil, os, numpy as np
SR = 48000; GAP = 1.55; LEAD = 0.02
def load(f, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', f] + (['-af', af] if af else []) + ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()
def envdb(y):   # 10 ms frames, dB under the clip's peak
    n = len(y) // 480; e = np.sqrt((y[:n * 480].reshape(n, 480) ** 2).mean(1)) + 1e-9
    return 20 * np.log10(e / (np.abs(y).max() + 1e-9))
if not os.path.exists('narr_f_v1.wav'):
    shutil.copy('narr_f.wav', 'narr_f_v1.wav'); shutil.copy('words.json', 'words_v1.json')
x = load('narr_f_v1.wav'); W = json.load(open('words_v1.json'))['narr_f']
p = load('phr.mp3', 'atempo=1.13')
# the new lines = voiced runs of phr (gaps under 0.25 s inside a line are kept)
ep = envdb(p); on = ep > -38; runs = []; i = 0
while i < len(on):
    if on[i]:
        j = i
        while j < len(on) and on[j]: j += 1
        if runs and i - runs[-1][1] < 25: runs[-1][1] = j
        else: runs.append([i, j])
        i = j
    else: i += 1
runs = [r for r in runs if r[1] - r[0] > 15]
print('new lines', [(round(a / 100, 2), round(b / 100, 2)) for a, b in runs])
assert len(runs) == 7, len(runs)
def fade(y, a=0.005, b=0.03):
    y = y.copy(); k = int(SR * a); y[:k] *= np.linspace(0, 1, k); k = int(SR * b); y[-k:] *= np.linspace(1, 0, k); return y
P = [fade(p[max(0, a * 480 - int(LEAD * SR)):min(len(p), b * 480 + int(0.06 * SR))]) for a, b in runs]
ex = envdb(x)
def quiet(t0, t1):   # the quietest 10 ms frame in [t0, t1]
    a, b = max(0, int(t0 * 100)), min(len(ex), int(t1 * 100) + 1); return (a + int(np.argmin(ex[a:b]))) / 100
def speech_end_before(t):
    k = int(t * 100) - 1
    while k > 0 and ex[k] < -40: k -= 1
    return (k + 1) / 100
def loud(y):
    e = np.sqrt(np.mean(y.reshape(-1, 480)[:len(y) // 480] ** 2, 1)); e = np.sort(e)[len(e) // 2:]; return np.sqrt(np.mean(e ** 2)) + 1e-9
nw = lambda s: re.sub(r'[^а-яёa-z0-9]', '', s.lower()).replace('ё', 'е')
tk = [nw(w['w']) for w in W]
def find(seq, after=0):
    for i in range(after, len(tk) - len(seq) + 1):
        if all(any(tk[i + k].startswith(a) for a in (seq[k] if isinstance(seq[k], tuple) else (seq[k],))) for k in range(len(seq))): return i
    raise SystemExit('not found %s after %d' % (seq, after))
i1 = find(['петл', ('перв', '1')]); iag = find(['и', 'снова'], i1); i2 = find(['петл', ('втор', '2')], iag)
i3 = find(['петл', ('трет', '3')], i2); i4 = find(['петл', ('четв', '4')], i3); i5 = find(['петл', ('пят', '5')], i4)
i6 = find(['петл', ('шест', '6')], i5); i7 = find(['петл', 'разорв'], i6)
print('old lines at', [(W[i]['w'], W[i + 1]['w'], W[i]['s']) for i in (i1, i2, i3, i4, i5, i6, i7)], 'again', W[iag]['s'], 'next after 2:', W[i2 + 2]['w'])
out = []; cur = 0.0; JT = {}; GA = {}
now = lambda: sum(len(a) for a in out) / SR
def take(a, b): out.append(x[int(a * SR):int(b * SR)])
def sil(d): out.append(np.zeros(int(max(0.0, d) * SR), np.float32))
def line(k, i, key=None):   # the k-th new line, as loud as the old two words at i; key: remember its exact onset (jumps.json)
    ref = x[int(W[i]['s'] * SR):int(W[i + 1]['e'] * SR)]
    if key: JT[key] = round(now() + LEAD, 3)
    out.append(P[k] * (loud(ref) / loud(P[k])))
def gap_before(c):   # the cut at c, then silence so the next line starts exactly GAP after the speech before c
    pause = c - speech_end_before(c); GA_end = now() - pause; sil(GAP - pause - LEAD); return GA_end
def start_cut(i): return quiet(W[i]['s'] - 0.15, W[i]['s'] + 0.01)
def end_cut(i): return quiet(W[i]['e'] - 0.01, W[i]['e'] + 0.15)
# 1: «Петля первая.» -> «Первый шанс.»
c = start_cut(i1); take(cur, c); line(0, i1); cur = end_cut(i1 + 1)
# 2: the jump, then «Второй шанс.» before «И снова — семь утра»
c = start_cut(iag); take(cur, c); GA['L2'] = gap_before(c); line(1, i2, 'L2'); sil(0.32); cur = c
# the old «Петля вторая.» goes: straight from the pause before it to «Ли́снинг»
c = start_cut(i2); take(cur, c); cur = start_cut(i2 + 2)
# 3-6: the jump, then «N-й шанс.» in place of «Петля N.»
for k, i in ((2, i3), (3, i4), (4, i5), (5, i6)):
    c = start_cut(i); take(cur, c); GA['L%d' % (k + 1)] = gap_before(c); line(k, i, 'L%d' % (k + 1)); cur = end_cut(i + 1)
# 7: «Петля разорвана.» -> «Седьмой шанс не понадобился.»
c = start_cut(i7); take(cur, c); line(6, i7); cur = end_cut(i7 + 1)
take(cur, len(x) / SR)
y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.astype(np.float32).tobytes(), check=True)
print('narr_f.wav', round(len(x) / SR, 2), '->', round(len(y) / SR, 2))
# the exact onsets of «N-й шанс» (narr_f time): times.py uses them for the jumps instead of whisper's word starts
json.dump(JT, open('jumps.json', 'w'))
print('onsets', JT, 'silence before each', {k: round(JT[k] - GA[k], 3) for k in JT})
