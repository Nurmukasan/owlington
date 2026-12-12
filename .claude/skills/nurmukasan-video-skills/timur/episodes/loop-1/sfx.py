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
rew = lambda: sweep(0.5, 1100, 160, 0.09)
def rewind_at(t):
    at(t, glitch()); at(t + 0.02, rew()); at(t + 0.35, ring() * 0.8)
# 01 the question: the alarm rings on frame 0, the loop counter races (a blip per number)
at(0.0, thud()); at(0.05, ring()); at(0.6, ring() * 0.6)
for i in range(6): at(0.4 + i * 0.32, tone(523 + i * 70, 0.07, 0.1, k=16))
at(0.4 + 5 * 0.32 + 0.05, coin())
at(T['timur'] - 0.08, whoosh()); at(T['timur'] + 0.05, pop()); at(T['today'], pop()); at(T['today'] + 0.9, ding()); at(T['alarm'], tick()); at(T['alarm'] + 0.3, tick())
# loop 1: the alarm, snooze, 8:40; the closed door
at(T['L1'] - 0.05, ring()); at(T['snooze'], blip()); at(T['eyes'], buzz()); at(T['eyes'] + 0.1, sweep(0.6, 300, 900, 0.06))
at(T['centre'] - 0.08, whoosh()); [at(T['centre'] + 0.1 + k * 0.18, tick()) for k in range(5)]; at(T['door'], thud()); at(T['door'] + 0.05, fanfare_sad())
# rewind -> loop 2; secret 1
rewind_at(T['again'] - 0.1); at(T['again'] + 1.4, tone(1568, 0.06, 0.04, k=20))
at(T['s1'] - 0.05, power()); at(T['pass'] + 0.4, pop()); at(T['pass'] + 1.3, pop()); at(T['phone'], buzz())
# loop 2: listening — missed, three more lost, 5.5; secret 2; read ahead
at(T['L2'] - 0.08, whoosh()); at(T['miss'] + 0.6, buzz()); [at(T['three'] + k * 0.3, tone(196, 0.1, 0.1, k=12)) for k in range(3)]; at(T['l55'], stamp())
at(T['s2'] - 0.05, power()); at(T['s2'] + 0.4, sweep(0.9, 500, 200, 0.05)); at(T['next1'], ding())
at(T['pauses'] - 0.05, page()); [at(T['pauses'] + 0.4 + k * 0.35, tick()) for k in range(4)]
# loop 3: reading — the bar, no transfer time; secret 3
rewind_at(T['L3'] - 0.5); at(T['half'], pop()); at(T['nothird'], buzz()); at(T['nomin'], stamp())
at(T['s3'] - 0.05, power()); [at(T['s3'] + 0.4 + k * 0.3, tick()) for k in range(3)]; at(T['sheet'], ding())
# loop 4: writing — the chart, the missing overview; secret 4
rewind_at(T['L4'] - 0.5); at(T['graph'], page()); [at(T['each'] + k * 0.25, tick()) for k in range(4)]; at(T['forget'], buzz()); at(T['five'], stamp())
at(T['s4'] - 0.05, power()); at(T['s4'] + 0.4, sweep(1.0, 300, 900, 0.05)); at(T['s4'] + 1.2, ding())
# loop 5: speaking — the cue card, silence; secret 5
rewind_at(T['L5'] - 0.5); at(T['card'], page()); at(T['silent'], down())
at(T['s5'] - 0.05, power()); at(T['s5'] + 0.4, levelup()); at(T['truth'], ding())
# loop 6: everything right — a rising ping for every tick on the checklist
rewind_at(T['L6'] - 0.5)
for i, k in enumerate(('f1', 'f2', 'f3', 'f4', 'f5', 'f6')): at(T[k], tone(523 + i * 98, 0.12, 0.11, k=12))
# the result
at(T['rL'] - 0.6, whoosh())
for i, k in enumerate(('rL', 'rR', 'rW', 'rS')): at(T[k], tone(659 + i * 110, 0.16, 0.11, k=10))
at(T['overall'] - 0.05, thud()); at(T['overall'], fanfare())
# the morning after: a gentle alarm, the calendar flips, the loop breaks; the owl winks
at(T['morning'], ring() * 0.5); at(T['cal'] + 0.3, page()); at(T['broken'], levelup())
at(T['owl'] + 0.1, hoot()); at(T['owl'] + min(1.4, (T['next'] - T['owl']) * 0.5), tone(1318, 0.12, 0.08, k=10))
at(T['next'] - 0.08, whoosh()); at(T['next'] + 0.8, pop())
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
