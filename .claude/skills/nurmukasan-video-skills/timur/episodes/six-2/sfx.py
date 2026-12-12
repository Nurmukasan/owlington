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
# 01 the question: a thud, the score rolls 5.0 -> 8.0 (rising ticks), a fanfare on 8.0
at(0.0, thud()); at(0.05, tone(330, 0.5, 0.08, k=4))
for i in range(7): at(0.2 + (0.5 + i * 0.2 if i else 0.1), tone(523 + i * 60, 0.06, 0.09, k=18))
at(0.2 + 0.5 + 6 * 0.2 + 0.05, levelup())
at(T['timur'] - 0.08, whoosh()); at(T['timur'] + 0.05, pop()); at(T['months'], pop()); at(T['need'], ding()); at(T['mock0'], buzz())
# month 1: the mistake, the diagnosis, the scores; ielts.org; Anki; the garden
at(T['m1'] - 0.05, big()); at(T['err'], buzz()); at(T['diag'], page())
for k in ('sL', 'sR', 'sW', 'sS'): at(T[k], tick())
at(T['sS'] + 0.8, stamp())
at(T['crit'] - 0.08, whoosh()); at(T['site'], pop()); at(T['seven'] + 0.4, ding()); at(T['cut'], buzz())
at(T['anki'] - 0.08, whoosh()); at(T['awl'], coin()); at(T['forget'], pop()); at(T['d1'], pop()); at(T['d1'] + 0.7, pop()); at(T['d1'] + 1.4, pop())
at(T['interval'] - 0.08, whoosh()); at(T['interval'] + 0.4, sweep(0.8, 300, 700, 0.05)); at(T['interval'] + 1.2, levelup())
# month 2: elllo, shadowing, the pitfall, reading, the eagle, Not Given
at(T['m2'] - 0.05, big()); at(T['elllo'], pop()); [at(T['elllo'] + 0.3 + i * 0.25, tick()) for i in range(4)]
at(T['shadow'] - 0.08, whoosh()); at(T['shadow'] + 0.3, tone(784, 0.1, 0.08, k=14)); at(T['shadow'] + 0.55, tone(784, 0.1, 0.06, k=14)); at(T['echo'], ding())
at(T['pit'] - 0.05, thud()); at(T['week'], buzz()); at(T['letter'], ding())
at(T['rstuck'] - 0.08, whoosh()); at(T['rstuck'] + 0.1, down()); at(T['sol'], power())
at(T['eagle'] - 0.08, whoosh()); at(T['eagle'] + 0.3, sweep(0.6, 900, 500, 0.05)); at(T['t20'], tick()); at(T['t20'] + 0.3, tick())
at(T['ng'] - 0.05, page()); at(T['textonly'], ding()); at(T['textonly'] + 0.3, pop())
# month 3: writing, Write & Improve, the template factory, speaking
at(T['m3'] - 0.05, big()); at(T['wday'], scribble(1.0)); at(T['wi'], pop())
at(T['tmpl'] - 0.08, whoosh()); [at(T['tmpl'] + 0.3 + i * 0.35, thud() * 0.4) for i in range(3)]; at(T['caught'], buzz())
at(T['speak'] - 0.08, whoosh()); at(T['rec'], blip()); [at(T['rec'] + 0.4 + i * 0.3, pop()) for i in range(5)]
# the month-3 mock, the cliffhanger
at(T['mock3'] - 0.05, big())
for k in ('rL', 'rR', 'rS'): at(T[k], coin())
at(T['overall'], ding()); at(T['rW'] - 0.05, thud()); at(T['rW'], fanfare_sad())
at(T['left'] - 0.08, whoosh()); at(T['left'] + 0.3, sweep(0.9, 300, 700, 0.06)); at(T['see'], hoot()); at(T['see'] + 0.5, pop())
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
