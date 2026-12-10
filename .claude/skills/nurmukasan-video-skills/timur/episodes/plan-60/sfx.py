import numpy as np, wave, json, re
_src = open('edit/times.jsx').read()
T = json.loads(re.search(r'export const T = (\{.*?\})\n', _src).group(1))
D = json.loads(re.search(r'export const D = (\{.*\})', _src).group(1))
SR = 48000; DUR = T['END']
out = np.zeros(int(SR * DUR))
rng = np.random.default_rng(3)
def env(n, a=0.006, k=10.0):
    e = np.exp(-np.arange(n) / SR * k); na = max(1, int(SR * a)); e[:na] *= np.linspace(0, 1, na); return e
def tone(f, d, v=0.2, k=10.0, h2=0.25):
    """a soft bell: sine + a little second harmonic, 6 ms attack, exponential decay (no square-wave edges)"""
    t = np.arange(int(SR * d)) / SR
    return (np.sin(2 * np.pi * f * t) + h2 * np.sin(4 * np.pi * f * t)) / (1 + h2) * v * env(len(t), k=k)
def sq(f, d, v=0.25, duty=0.5):   # kept for the old names: now a soft bell, an octave lower above 1.4 kHz
    return tone(f / 2 if f > 1400 else f, max(d, 0.06), v * 0.75, k=9)
def tri(f, d, v=0.4, k=18):
    t = np.arange(int(SR * d)) / SR
    return (2 * np.abs(2 * ((t * f) % 1) - 1) - 1) * v * np.exp(-t * k)
def noise(d, v=0.3, k=0.04):
    n = rng.uniform(-1, 1, int(SR * d)); return n * v * np.exp(-np.arange(len(n)) / (SR * k))
def at(t, s):
    i = int(max(0, t) * SR); j = min(len(out), i + len(s)); out[i:j] += s[: j - i]
cat = lambda parts: np.concatenate(parts)
def lowpass(x, n=40): return np.convolve(x, np.ones(n) / n, 'same')
blip = lambda: tone(784, 0.07, 0.12, k=14)
pop = lambda: tone(988, 0.08, 0.11, k=16)
power = lambda: cat([tone(f, 0.07, 0.11, k=14) for f in (392, 494, 587, 784)])
tick = lambda: tone(880, 0.035, 0.06, k=70)
thud = lambda: tri(70, 0.25, 0.7) + np.pad(lowpass(noise(0.08, 0.12), 12), (0, int(SR * 0.25) - int(SR * 0.08)))
whoosh = lambda: lowpass(noise(0.24, 0.13, 0.07), 16)
glitch = lambda: whoosh() * 0.6
big = lambda: cat([tone(f, 0.08, 0.13, k=12) for f in (392, 523, 659)] + [tone(784, 0.35, 0.12, k=6)])
down = lambda: cat([tone(f, 0.11, 0.12, k=10) for f in (523, 440, 349, 294)])
coin = lambda: cat([tone(988, 0.06, 0.11, k=18), tone(1318, 0.18, 0.1, k=10)])
hoot = lambda: tri(420, 0.18, 0.5) + tri(380, 0.18, 0.35)
ding = lambda: mixs(tone(1046, 0.45, 0.12, k=6), tone(1568, 0.3, 0.05, k=8))
fanfare_sad = lambda: cat([tone(f, d, 0.11, k=6) for f, d in ((523, 0.14), (494, 0.14), (466, 0.14), (440, 0.45))])
levelup = lambda: cat([tone(f, 0.06, 0.1, k=14) for f in (523, 659, 784, 1046)] + [tone(1318, 0.35, 0.09, k=6)])
mixs = lambda *xs: sum(np.pad(x, (0, max(len(y) for y in xs) - len(x))) for x in xs)
buzz = lambda: mixs(tone(165, 0.22, 0.2, k=10), tone(123, 0.28, 0.16, k=8))          # a soft low "bonk" for a wrong answer
def sweep(d, f0, f1, v=0.13):
    t = np.arange(int(SR * d)) / SR; ph = 2 * np.pi * np.cumsum(f0 + (f1 - f0) * t / d) / SR
    return np.sin(ph) * v * 0.7 * env(len(t), a=0.02, k=3)
def scribble(d):  # pen on paper: filtered noise bursts
    o = []
    while sum(len(x) for x in o) < SR * d:
        n = rng.uniform(-1, 1, int(SR * (0.05 + rng.random() * 0.08))) * 0.05
        n = np.convolve(n, np.ones(8) / 8, 'same'); o.append(n); o.append(np.zeros(int(SR * rng.random() * 0.04)))
    return cat(o)[: int(SR * d)]
page = lambda: lowpass(noise(0.12, 0.16, 0.05), 12)
fanfare = lambda: cat([tone(f, 0.1, 0.12, k=9) for f in (523, 659, 784)] + [tone(1046, 0.16, 0.12, k=8), tone(784, 0.1, 0.1, k=10), tone(1046, 0.5, 0.12, k=4)])
stamp = lambda: thud() * 0.7
chirp = lambda: cat([tone(1975, 0.05, 0.03, k=30), tone(2349, 0.06, 0.025, k=30)])
ring = lambda: cat([tone(880, 0.12, 0.07, k=8), tone(698, 0.12, 0.07, k=8), tone(880, 0.12, 0.07, k=8), tone(698, 0.2, 0.07, k=6)])
wt = lambda k, rx, n=0: [w[1] for w in D.get(k, []) if re.search(rx, w[0], re.I)][n]
# 01 hook: a soft thud on frame 0; "Тимур тоже застрял" a low note; the plan + the score; a low sting on "и ошибка"
at(0.0, thud()); at(0.05, tone(220, 0.6, 0.1, k=3))
at(T['h_stuck'] - 0.05, down())
at(T['h_plan'] - 0.08, whoosh()); at(T['h_plan'], power()); at(T['h_score'], coin())
at(T['h_err'] - 0.08, thud()); at(T['h_err'], mixs(tone(147, 0.9, 0.16, k=2.5), tone(139, 0.9, 0.1, k=2.5)))
# day 0: the full mock (the textbook crossed out, the timer ticking), the result, the weak spot
at(T['day0'] + 0.05, big()); at(T['first'], pop()); at(T['first'] + 0.35, buzz()); at(T['first'] + 1.0, coin())
for k in range(3): at(T['timer'] + k * 0.5, tick())
at(T['overall0'] - 0.05, whoosh())
at(T['overall0'] + 0.5, stamp()); at(T['weak'], down())
# the criteria and the task weights
at(T['crit'] - 0.05, page()); at(T['crit4'] - 1.15, whoosh()); at(T['vocab1'], ding()); at(T['task2'] - 0.1, whoosh()); at(T['double'] - 0.1, coin())
# the plan: the timetable rows, the morning, the week, Sunday
at(T['plan'] - 0.05, power())
at(T['every'], pop())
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
at(T['plan4'], pop())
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
for k in range(3): at(T['last10'] + 0.3 + k * 0.5, tick())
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
