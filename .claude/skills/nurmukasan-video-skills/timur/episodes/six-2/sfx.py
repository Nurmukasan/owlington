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
# 01 the question, «part 2», the status card
at(0.0, thud()); at(0.05, tone(330, 0.5, 0.08, k=4)); at(min(T['part2'], 1.0), coin())
at(T['after3'] - 0.05, whoosh()); at(T['after3'] + 0.1, tick()); at(T['w55'], buzz()); at(T['left3'], tick()); at(T['left3'] + 0.3, tick())
# month 4: the question, the four types, the plan, the burger
at(T['m4'] - 0.05, big()); at(T['crit'], page()); at(T['wrongq'] + 0.3, buzz())
at(T['types'] - 0.08, whoosh())
for k in ('t1', 't2', 't3', 't4'): at(T[k], pop())
at(T['plan5'], ding())
at(T['burger'] - 0.08, whoosh()); [at(T['burger'] + 0.3 + i * 0.3, tone(523 + i * 130, 0.08, 0.09, k=14)) for i in range(4)]; at(T['mush'], buzz())
# Franklin: the steps, the puzzle; the word count
at(T['franklin'] - 0.08, whoosh()); at(T['simon'], pop()); at(T['reads'] + 0.4, page()); at(T['reads'] + 1.2, scribble(0.8)); at(T['compare'], ding())
at(T['compare'] + 0.72, whoosh()); at(T['compare'] + 1.3, coin())
at(T['pit'] - 0.05, thud()); at(T['pit'] + 0.4, buzz())
# month 5: HelloTalk, the scheme, the rocket, the examiner
at(T['m5'] - 0.05, big()); at(T['hellotalk'], ring()); at(T['daily'], coin()); at(T['scheme'], pop())
for i in range(3): at(T['scheme'] + 0.6 * (i + 1), tone(440 + i * 220, 0.1, 0.1, k=12))
at(T['rocket'] - 0.08, whoosh()); at(T['rocket'] + 0.2, sweep(1.4, 200, 900, 0.07))
at(T['memo'] - 0.05, thud()); at(T['memo'] + 0.1, buzz()); at(T['examiner'] + 1.0, pop())
# month 6: the Saturday mock, the twist, the scale, the new rule, the last week
at(T['m6'] - 0.05, big()); at(T['sat'], ring())
at(T['twist'] - 0.08, glitch()); at(T['twist'], big()); at(T['w65'], fanfare_sad()); at(T['half'], tick()); at(T['half'] + 0.3, tick())
at(T['double'] - 0.08, whoosh()); at(T['double'] + 0.6, thud())
at(T['rule'] - 0.05, power()); at(T['rule'] + 0.5, ding())
at(T['week'] - 0.08, whoosh()); at(T['week'] + 0.2, sweep(0.9, 600, 250, 0.05))
# exam day, the result
at(T['exam'] - 0.05, big())
for i, k in enumerate(('rL', 'rR', 'rW', 'rS')): at(T[k], tone(659 + i * 110, 0.16, 0.11, k=10))
at(T['overall'] - 0.05, thud()); at(T['overall'], fanfare())
at(T['moral'] - 0.05, whoosh()); [at(T['moral'] + t, pop()) for t in (0.5, 0.9, 1.3, 1.8, 2.4)]; at(T['save'], coin())
at(T['next'] - 0.08, whoosh()); at(T['next'] + 0.3, hoot()); at(T['next'] + 0.8, pop())
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
