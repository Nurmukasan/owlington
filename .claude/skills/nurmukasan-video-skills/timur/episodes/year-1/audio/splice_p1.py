# part 1 = the autumn (the user: four parts by the seasons, ~2:00 each). The calm v2 narration (narr_f_v2.wav, its whisper words in
# words_v2.json) is cut to September-November, and four new lines (fix_f.wav, whisper words in words_fix.json) go in: «Например,
# ли́снинг — это сорок вопросов.» (v2 said «на лыснинге»), «Впереди двенадцать месяцев.» (without «первые четыре»), «Октябрь.
# Ли́снинг — и его главный секрет.», the November mock and the tease. Every piece is trimmed to its speech edges, joined with a 0.42-s
# pause and levelled to the v2 voice.
import json, subprocess, numpy as np
SR = 48000; HOP = 480; GAP = 0.42
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
def env(x):
    n = len(x) // HOP; return 20 * np.log10(np.sqrt(np.mean(x[:n * HOP].reshape(n, HOP) ** 2, axis=1)) + 1e-9)
def cut(x, s, e, thr=-45):
    E = env(x); a = int(s * 100); b = int(e * 100)
    while a > 0 and a > int(s * 100) - 30 and E[a - 1] > thr: a -= 1
    while a < b and E[a] <= thr: a += 1
    while b < len(E) - 1 and b < int(e * 100) + 35 and E[b] > thr: b += 1
    while b > a and E[b - 1] <= thr: b -= 1
    return x[max(0, a - 3) * HOP:(b + 6) * HOP]
def voiced_rms(x):
    E = env(x); n = len(x) // HOP; f = x[:n * HOP].reshape(n, HOP)[E > -35]; return float(np.sqrt(np.mean(f ** 2))) if len(f) else 1e-3
v2 = load('narr_f_v2.wav'); fx = load('fix_f.wav')
V = json.load(open('words_v2.json'))['narr_f']; F = json.load(open('words_fix.json'))['narr_f']
def span(Wd, i, j): return Wd[i]['s'], Wd[j]['e']
def find(Wd, first, after=0):
    for k in range(after, len(Wd)):
        if Wd[k]['w'].lower().strip('«».,!?–—- ').startswith(first): return k
    raise SystemExit('not found ' + first)
# v2 pieces (word indices from the v2 transcript)
iA = find(V, 'например'); iV = find(V, 'вопрос', iA); iD = find(V, 'впереди'); iE = find(V, 'девятка', iD); iO = find(V, 'октябрь')
iQ = find(V, 'вопросе', iO) - 1; iP = find(V, 'учит', iQ) - 2; iN = find(V, 'наябр', iP) if any(w['w'].lower().startswith('наябр') for w in V) else find(V, 'ноябр', iP)
iDec = find(V, 'декабрь', iN)
pieces = [('v', 0, iA - 1), ('f', 'A'), ('v', iV + 1, iD - 1), ('f', 'D'), ('v', iE, iO - 1), ('f', 'B'), ('v', iQ, iP - 1), ('v', iN, iDec - 1), ('f', 'C')]
# fix lines by their first words
fa = find(F, 'например'); fd = find(F, 'впереди'); fb = find(F, 'октябрь'); fc = find(F, 'конец')
FL = {'A': (fa, fd - 1), 'D': (fd, fb - 1), 'B': (fb, fc - 1), 'C': (fc, len(F) - 1)}
segs = []
for p in pieces:
    if p[0] == 'v': s, e = span(V, p[1], p[2]); segs.append(('v', cut(v2, s, e), ' '.join(w['w'] for w in V[p[1]:p[2] + 1])))
    else: i, j = FL[p[1]]; s, e = span(F, i, j); segs.append(('f', cut(fx, s, e), ' '.join(w['w'] for w in F[i:j + 1])))
ref = np.median([voiced_rms(x) for k, x, t in segs if k == 'v'])
out = []
for k, x, t in segs:
    if k == 'f': x = x * (ref / voiced_rms(x))
    out += [x, np.zeros(int(GAP * SR), np.float32)]
    print(k, '%.2f s' % (len(x) / SR), t[:90])
y = np.concatenate(out[:-1]); y = y / max(1e-6, np.max(np.abs(y))) * 0.95
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.astype(np.float32).tobytes())
print('total %.2f s' % (len(y) / SR))
