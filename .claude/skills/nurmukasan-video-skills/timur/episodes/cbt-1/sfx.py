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
# --- cbt-1 events (soft bells, low-passed in final.sh; nothing harsh, nothing over the hook voice but a stamp) ---------------
bell = lambda: mixs(tone(1046, 0.6, 0.12, k=4), tone(2093, 0.4, 0.04, k=6))          # the round bell
def roundbell(t): at(t, bell()); at(t + 0.22, bell() * 0.8); at(t - 0.06, whoosh())
def typing(t0, d, step=0.09, v=0.6):                                                    # soft key clicks
    t = t0; k = 0
    while t < t0 + d: at(t, tone(1800 + (k % 3) * 150, 0.02, 0.05 * v, k=160) + np.pad(lowpass(noise(0.008, 0.05 * v, 0.003), 3), (0, int(SR * 0.012)))); t += step * (0.8 + 0.4 * ((k * 7) % 5) / 4); k += 1
snip = lambda: cat([lowpass(noise(0.02, 0.18, 0.006), 3), np.zeros(int(SR * 0.05)), lowpass(noise(0.02, 0.18, 0.006), 3)])
# 01 the hook: a soft hit on frame 0, the VS badge, the stamp «ОТМЕНЁН»
at(0.0, thud() * 0.6); at(0.15, pop()); at(2.7, stamp()); at(2.72, down())
# 02 the museum: a shimmer
at(T['s1'] - 0.08, whoosh()); at(T['s1'] + 0.1, tone(1318, 0.5, 0.06, k=5)); at(T['s1'] + 0.25, tone(1760, 0.5, 0.05, k=5)); at(T['s1'] + 0.6, pop())
# 03 Timur, two of him, the habits, the same English
at(T['timur'] - 0.08, whoosh()); at(T['timur'] + 0.05, pop()); at(T['need'], ding()); at(T['two'], power()); at(T['one'], pop()); at(T['other'], pop()); at(T['same'], ding())
at(T['exam'] - 0.08, whoosh())
# 04 round 1: scribbling vs typing; +10 min crossed out; the countdown ticks; the test closes
roundbell(T['R1']); at(T['scrib'] + 0.1, scribble(1.4) * 0.8); typing(T['scrib'] + 0.25, 1.8)
at(T['ten'], pop()); at(T['ten'] + 0.9, blip())
for k in range(int((T['closed'] - T['two_m']) / 0.25)): at(T['two_m'] + 0.25 + k * 0.25, tick())
at(T['closed'] + 0.3, buzz()); at(T['closed'] + 0.35, fanfare_sad())
# 05 Cinderella: three soft midnight bongs and sparkles
for k in range(3): at(T['cind'] + 0.1 + k * 0.42, tone(392, 0.5, 0.1, k=5))
at(T['cind'] + 0.2, sweep(1.0, 600, 1400, 0.04))
# 06 half the answers lost; tip 1
at(T['half'] + 0.5, buzz()); at(T['tip1'] - 0.05, power()); at(T['note'], pop()); at(T['note'] + 0.3, page())
# 07 round 2: tap-tap on the glass, the scroll, three highlights; Ariadne
roundbell(T['R2']); at(T['R2'] + 0.35, coin())
for k in range(2): at(T['poke'] + 0.45 + k * 0.3, tone(600, 0.04, 0.09, k=60))
at(T['lost'], whoosh()); at(T['lost'] + 0.5, whoosh() * 0.7)
for k in range(3): at(T['hl'] + 0.3 + k * 0.5, tone(880 + k * 110, 0.08, 0.08, k=16))
at(T['ari'] - 0.05, sweep(0.9, 300, 900, 0.05)); at(T['ari'] + 0.8, ding())
# 08 round 3: one finger hunting (slow clicks), fast typing, cut and paste
roundbell(T['R3']); at(T['R3'] + 0.35, coin())
typing(T['hunt'], 2.4, step=0.5, v=0.9); typing(T['kb'], 3.2, step=0.085)
at(T['move'] + 0.5, snip()); at(T['move'] + 1.1, whoosh() * 0.6)
# 09 the axe bounces off the scroll; Ctrl+X snips
at(T['axe'] + 0.2, thud()); at(T['axe'] + 0.25, tone(2093, 0.12, 0.05, k=30)); at(T['ctrl'] + 0.2, snip()); at(T['ctrl'] + 0.4, ding())
# 10 no spellcheck; the squiggle on holiday (a whoosh and two soft gull chirps); the words; Writing on Paper
at(T['spell'], blip()); at(T['squig'] - 0.05, whoosh()); at(T['squig'] + 0.6, chirp()); at(T['squig'] + 1.0, chirp())
at(T['words'], page()); [at(T['words'] + 0.15 + i * 0.25, pop() * 0.7) for i in range(4)]; at(T['wop'] + 0.1, levelup() * 0.7)
at(T['R4'] - 0.7, coin())
# 11 round 4: the universes merge (a soft shimmer), the live examiner, a draw
roundbell(T['R4']); at(T['merge'], sweep(0.8, 400, 1200, 0.05)); at(T['live'], ding()); at(T['live'] + 0.8, pop())
# 12 results: four rising notes and a fanfare for the keyboard, four falling ones and the sad fanfare for the pencil
at(T['res'] - 0.05, power())
for i, d in enumerate((0.95, 2.2, 2.45, 3.2)): at(T['rB'] + d, tone(659 + i * 110, 0.14, 0.1, k=10))
at(T['ovB'], thud() * 0.6); at(T['ovB'] + 0.05, fanfare())
for i in range(4): at(T['rA'] + 0.2 + i * 0.15, tone(523 - i * 60, 0.1, 0.08, k=12))
at(T['rA'] + 1.0, fanfare_sad())
at(T['same2'], pop()); at(T['habits'], ding()); at(T['osr'], pop())
# 13 the last tip; the tease
at(T['site'], page()); at(T['pass'], ding()); at(T['next'] - 0.08, whoosh()); at(T['next'] + 0.8, pop())
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
