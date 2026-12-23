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
# --- year-1 part 1 events (soft bells, low-passed in final.sh; nothing harsh under the voice) ---------------------------------------
def typing(t0, d, step=0.09, v=0.6):                                                    # soft key clicks
    t = t0; k = 0
    while t < t0 + d: at(t, tone(1800 + (k % 3) * 150, 0.02, 0.05 * v, k=160) + np.pad(lowpass(noise(0.008, 0.05 * v, 0.003), 3), (0, int(SR * 0.012)))); t += step * (0.8 + 0.4 * ((k * 7) % 5) / 4); k += 1
def horn(t, f=220, v=0.09):                                                             # a soft alphorn note and its echoes
    for k, g in enumerate((1.0, 0.45, 0.2)): at(t + k * 0.42, lowpass(tone(f, 0.6, v * g, k=3, h2=0.5), 6))
drops = lambda: cat([tone(f, 0.05, 0.07, k=40) for f in (1568, 1318, 1175)])
# 01-03 the hook: a soft hit on frame 0, a pop on each «даже», a short kettle-whistle-like chirp for the kitchen
at(0.0, thud() * 0.5); at(0.12, pop()); at(T['mom'] - 0.08, whoosh()); at(T['mom'] + 0.1, pop()); at(T['owl'] - 0.08, whoosh()); at(T['owl'] + 0.1, hoot() * 0.4)
# 04 Timur, 17, silent 5.5; nobody to talk to; the new rule
at(T['timur'] - 0.08, whoosh()); at(T['timur'] + 0.05, pop()); at(T['age'], pop()); at(T['noone'], buzz() * 0.7); at(T['rule'], power()); at(T['rule'] + 0.3, stamp())
# 05 day 1: the question, the silence (a sad little drop)
at(T['d1'] - 0.08, whoosh()); at(T['where'], blip()); at(T['stops'] + 0.2, down() * 0.6); at(T['ladle'], tone(330, 0.3, 0.06, k=8))
# 06 tip 1: the detour; the description lands; the criteria
at(T['tip1'] - 0.05, power()); at(T['big'], pop()); at(T['big'] + 0.6, ding()); at(T['crit'], coin() * 0.7)
# 07-09 week 1: tip 2, the booth (a soft crowd-like noise swell), «I'm making tea…», every action out loud
at(T['w1'] - 0.08, whoosh()); at(T['tip2'] - 0.05, power()); at(T['fb'] - 0.08, whoosh()); at(T['fb'], lowpass(noise(1.2, 0.06, 0.8), 40))
at(T['tea'], pop()); at(T['socks'], pop()); at(T['loud'], blip()); at(T['brain'], ding())
# 10 day 15: tip 3, the notebook — page, three words, the evening translations
at(T['d15'] - 0.08, whoosh()); at(T['tip3'] - 0.05, power()); at(T['write'], page()); at(T['write'] + 0.2, scribble(0.9) * 0.8)
for k in ('stove', 'pan', 'dict'): at(T[k] + 0.3, pop())
# 11-13 day 25: the mirror, «свет мой, зеркальце» (a shimmer), Part 2: 1 minute, 2 minutes, the topic
at(T['d25'] - 0.08, whoosh()); at(T['svet'] - 0.08, whoosh()); at(T['svet'] + 0.1, sweep(0.9, 500, 1400, 0.045))
at(T['tip4'] - 0.05, power()); at(T['prep'], tick()); at(T['two'], tick()); at(T['two'] + 0.15, tick()); at(T['desc'], page())
# 14-15 day 40: mom says okay (a happy ding), the owl stays silent (a flat tone)
at(T['d40'] - 0.08, whoosh()); at(T['okay'] + 0.4, ding()); at(T['owl2'] - 0.08, whoosh()); at(T['owl2'] + 0.5, tone(294, 0.25, 0.05, k=10))
# 16 tip 5: the fillers pop in one by one
at(T['tip5'] - 0.05, power()); [at(T[k], pop()) for k in ('well', 'think', 'goodq')]; at(T['pause'], blip())
# 17 day 60: the mock Speaking, 5.5 -> 6.5 fanfare
at(T['d60'] - 0.08, whoosh()); at(T['mock'], pop()); at(T['was'], tone(392, 0.2, 0.08, k=10)); at(T['now'], thud() * 0.6); at(T['now'] + 0.05, fanfare())
at(T['few'], blip()); at(T['stop'], ding())
# 18 the tease
at(T['next'] - 0.08, whoosh()); at(T['next'] + 0.2, pop()); at(T['watch'], big())
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
