import numpy as np, wave, json, re
_src = open('edit/times.jsx').read()
T = json.loads(re.search(r'export const T = (\{.*?\})\n', _src).group(1))
D = json.loads(re.search(r'export const D = (\{.*\})', _src).group(1))
SR = 48000; DUR = T['END']
out = np.zeros(int(SR * DUR))
rng = np.random.default_rng(3)
def sq(f, d, v=0.25, duty=0.5):
    t = np.arange(int(SR * d)) / SR
    w = np.where((t * f) % 1 < duty, 1.0, -1.0) * v
    return w * np.minimum(1, (len(t) - np.arange(len(t))) / (SR * 0.02))
def tri(f, d, v=0.4, k=18):
    t = np.arange(int(SR * d)) / SR
    return (2 * np.abs(2 * ((t * f) % 1) - 1) - 1) * v * np.exp(-t * k)
def noise(d, v=0.3, k=0.04):
    n = rng.uniform(-1, 1, int(SR * d)); return n * v * np.exp(-np.arange(len(n)) / (SR * k))
def at(t, s):
    i = int(max(0, t) * SR); j = min(len(out), i + len(s)); out[i:j] += s[: j - i]
cat = lambda parts: np.concatenate(parts)
blip = lambda: sq(988, 0.05, 0.16)
pop = lambda: sq(1318, 0.04, 0.12)
power = lambda: cat([sq(f, 0.055, 0.15, 0.25) for f in (523, 659, 784, 1046, 1318)])
tick = lambda: sq(1568, 0.025, 0.10)
thud = lambda: tri(70, 0.25, 0.9) + np.pad(noise(0.08, 0.2), (0, int(SR * 0.25) - int(SR * 0.08)))
whoosh = lambda: noise(0.18, 0.12)
glitch = lambda: cat([sq(f, 0.03, 0.12, 0.3) for f in (1800, 300, 2400, 220, 1500, 900)])
big = lambda: cat([sq(f, 0.07, 0.17, 0.5) for f in (392, 523, 659, 784)] + [sq(1046, 0.25, 0.15, 0.5)])
down = lambda: cat([sq(f, 0.09, 0.15, 0.5) for f in (523, 440, 349, 262)])
coin = lambda: cat([sq(988, 0.05, 0.14), sq(1318, 0.12, 0.14)])
hoot = lambda: tri(420, 0.18, 0.6) + tri(380, 0.18, 0.4)
ding = lambda: cat([sq(1318, 0.08, 0.13), sq(1760, 0.2, 0.12)])
fanfare_sad = lambda: cat([sq(f, d, 0.13, 0.5) for f, d in ((523, 0.12), (494, 0.12), (466, 0.12), (440, 0.4))])
levelup = lambda: cat([sq(f, 0.05, 0.14, 0.25) for f in (523, 659, 784, 1046, 1318, 1568)] + [sq(2093, 0.3, 0.12, 0.25)])
buzz = lambda: sq(110, 0.35, 0.18, 0.35) + sq(117, 0.35, 0.12, 0.5)
def sweep(d, f0, f1, v=0.13):
    t = np.arange(int(SR * d)) / SR; f = f0 + (f1 - f0) * t / d; ph = np.cumsum(f) / SR
    return np.where(ph % 1 < 0.5, 1.0, -1.0) * v
def lowpass(x, n=40): return np.convolve(x, np.ones(n) / n, 'same')
# the shadow-clone poof: a soft low-passed burst with a little thump
def poof(v=1.0):
    n = rng.uniform(-1, 1, int(SR * 0.45)); env = np.exp(-np.arange(len(n)) / (SR * 0.11)); env[: int(SR * 0.01)] *= np.linspace(0, 1, int(SR * 0.01))
    return lowpass(n, 30) * env * 0.9 * v + np.pad(tri(90, 0.3, 0.55, 14), (0, len(n) - int(SR * 0.3))) * v
# the jutsu: a rising sweep and a bright "shing"
shing = lambda: sweep(0.35, 300, 2200, 0.08) * np.linspace(0.3, 1, int(SR * 0.35))
def scribble(d):  # pen on paper: filtered noise bursts
    o = []
    while sum(len(x) for x in o) < SR * d:
        n = rng.uniform(-1, 1, int(SR * (0.05 + rng.random() * 0.08))) * 0.07
        n = np.convolve(n, np.ones(6) / 6, 'same'); o.append(n); o.append(np.zeros(int(SR * rng.random() * 0.04)))
    return cat(o)[: int(SR * d)]
page = lambda: np.convolve(noise(0.12, 0.2, 0.05), np.ones(10) / 10, 'same')
fanfare = lambda: cat([sq(f, 0.08, 0.15, 0.5) for f in (523, 659, 784, 1046)] + [sq(1318, 0.12, 0.15, 0.5), sq(1046, 0.08, 0.15, 0.5), sq(1318, 0.4, 0.15, 0.5)])
stamp = lambda: thud() * 0.8

chirp = lambda: cat([sweep(0.06, 2400, 3300, 0.035), sweep(0.05, 2700, 3500, 0.03)])
ring = lambda: cat([sq(880, 0.12, 0.08), sq(660, 0.12, 0.08), sq(880, 0.12, 0.08), sq(660, 0.12, 0.08)])
wt = lambda k, rx, n=0: [w[1] for w in D.get(k, []) if re.search(rx, w[0], re.I)][n]
# 01 hook: title thud on frame 0; the two crossed-out chips (pop + buzz on the strike); the mint chip; the punch-in on "Тимур проверил"
at(0.0, big()); at(0.02, thud())
for k in ('nomag1', 'nomag2'): at(T[k] - 0.05, pop()); at(T[k] + 0.17, buzz())
at(T['works'], ding()); at(T['checked'] - 0.08, whoosh()); at(T['checked'], thud())
# day 0: the full mock (the textbook crossed out, the timer ticking), the result, the weak spot
at(T['day0'] + 0.05, big()); at(T['first'], pop()); at(T['first'] + 0.35, buzz()); at(T['first'] + 1.0, coin())
for k in range(5): at(T['timer'] + k * 0.45, tick())
at(T['overall0'] - 0.05, whoosh())
for k in range(4): at(T['overall0'] + 0.1 + k * 0.1, pop())
at(T['overall0'] + 0.5, stamp()); at(T['weak'], down())
# the criteria and the task weights
at(T['crit'] - 0.05, page()); at(T['crit4'] - 1.15, whoosh()); at(T['vocab1'], ding()); at(T['task2'] - 0.1, whoosh()); at(T['double'] - 0.1, coin())
# the plan: the timetable rows, the morning, the week, Sunday
at(T['plan'] - 0.05, power())
for i in range(5): at(T['every'] + i * 0.12, blip())
at(T['hardest'], ding()); at(T['weekly'] - 0.05, whoosh()); at(T['sunday'], pop())
# sleep -> the brain files the cards
at(T['sleep'] - 0.05, sweep(0.7, 600, 260, 0.05)); at(T['memory'] - 0.08, whoosh())
for k in range(4): at(T['memory'] + 0.25 + k * 0.22, sq(1175 + k * 147, 0.05, 0.06))
# listening: again with the transcript, the trap (Tuesday -> Wednesday)
at(T['L'] - 0.08, whoosh()); at(T['again'], pop()); at(T['traps'], buzz())
tw, tr = wt('trap', 'tuesday'), wt('trap', 'wednesday')
at(tw, scribble(0.35)); at(tr, buzz()); at(tr + 0.25, scribble(0.5)); at(tr + 0.7, ding())
# reading: questions first, the paraphrase match
at(T['R'] - 0.08, whoosh()); at(T['qfirst'], pop()); at(T['meaning'] - 0.1, page()); at(T['synon'], ding()); at(T['synon'] + 0.5, pop())
# writing: the plan rows, the pen
at(T['W'] - 0.08, whoosh()); at(T['W'] + 0.2, scribble(1.6))
for i in range(4): at(T['plan4'] + i * 0.18, blip())
# speaking: REC, listen back; every "um" a low boop; 12
at(T['S'] - 0.08, whoosh()); at(T['dict'], blip()); at(T['relisten'], pop())
for w in D.get('um', []):
    if w[0].lower().startswith('um'): at(w[1], sq(196, 0.12, 0.12))
at(T['ums12'] - 0.08, stamp()); at(T['ums12'], down()); at(T['fix'], ding())
# words: the list crossed out, the flashcard, the repeats
at(T['V'] - 0.08, whoosh()); at(T['notlist'] + 0.25, buzz()); at(T['phrases'], page()); at(T['cards'], coin())
# day 30: three up, writing 5.0 again
at(T['d30'] + 0.05, big())
for k in ('L30', 'R30', 'S30'): at(T[k], coin())
at(T['W30'] + 0.45, stamp()); at(T['W30'] + 0.5, fanfare_sad())
# thirty essays, checked: zero
at(T['zero'], thud()); at(T['nobody'], buzz()); at(T['repeat'], sweep(0.5, 700, 250, 0.06))
# Margaret's call
at(T['teacher'] - 0.1, ring()); at(T['two_w'], pop())
# the question vs the essay: off topic
at(T['transport'] - 0.08, page()); at(T['eco'] - 0.05, stamp()); at(T['eco'], buzz())
# rewrite; blindfolded shots
at(T['rewrite'] - 0.08, whoosh()); at(T['rewrite'] + 0.2, scribble(1.4))
at(T['fb'] - 0.08, thud()); at(T['fb'] + 0.3, sweep(0.35, 520, 180, 0.07))
# weekly mocks: writing up three times
at(T['weekmock'] - 0.08, power())
for k in ('w55', 'w60', 'w65'): at(T[k], coin())
at(T['w65'] + 0.12, levelup())
# dress rehearsals at nine; nothing new — the park; the test centre at dawn (birds)
at(T['last10'] - 0.08, whoosh())
for k in range(4): at(T['last10'] + 0.3 + k * 0.45, tick())
at(T['nine'], ding())
at(T['nonew'] - 0.08, whoosh())
for k in range(3): at(T['walk'] + 0.2 + k * 0.6, chirp())
at(T['exam'] - 1.1, big())
for k in range(3): at(T['exam'] - 0.9 + k * 0.3, chirp())
# the exam answer: no "um"
at(T['exam'] + (wt('exam', 'well') - T['exam']) + 1.2, ding())
# the result
at(T['result'] + 0.05, big())
for i, k in enumerate(('rL', 'rR', 'rS', 'rW')): at(T[k], sq(659 + i * 130, 0.14, 0.13))
at(T['o7'] - 0.05, thud()); at(T['o7'], fanfare())
# +1.5, more = magic, the recipe, the CTA
at(T['plus15'] - 0.05, coin()); at(T['more'], pop()); at(T['magic'], buzz())
at(T['recipe'] - 0.08, whoosh())
for k in ('r_mock', 'r_crit', 'r_every', 'r_check', 'r_sleep'): at(T[k], pop())
at(T['cta'] + 0.1, whoosh()); at(T['cta'] + 0.3, hoot()); at(T['comments'], pop()); at(T['owl'] + 0.6, cat([sq(1318, 0.06, 0.12), sq(1760, 0.18, 0.12)]))
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
