import numpy as np, wave, json, re
_src = open('edit/times.jsx').read()
T = json.loads(re.search(r'export const T = (\{.*?\})\n', _src).group(1))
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

# 01 hook + spoiler
at(0.0, big()); at(0.02, thud())
for k in range(4): at(T['four'] + k * 0.16, pop())
at(T['spoiler'], blip())
at(T['clonesw'] - 0.12, poof(0.9)); at(T['clonesw'] + 0.0, poof(0.6)); at(T['clonesw'] + 0.12, poof(0.6))
# universe, day 0
at(T['u9'], glitch()); at(T['u9'] + 0.1, blip()); at(T['same'], pop())
at(T['day0'] + 0.05, big()); at(T['mock0'], whoosh())
for k in range(4): at(T['all5'] + k * 0.1, pop())
at(T['five0'], stamp()); at(T['five0'] + 0.05, down())
# the plan and the one-man band (a chaotic blippy loop under the list, scribbles, page turns)
at(T['plan'], power()); at(T['understood'], pop()); at(T['lit'] - 0.05, glitch())
for k in ('ears', 'hands', 'pen', 'aloud'): at(T[k], pop())
at(T['hands'] + 0.1, page()); at(T['pen'] + 0.1, scribble(1.2))
t = T['ears']
while t < T['band_end']:
    at(t, sq(float(rng.choice([523, 659, 784, 880, 988])), 0.04, 0.05)); t += 0.18
at(T['band'] + 0.3, scribble(2.0)); at(T['band'] + 2.6, page())
at(T['band_end'] - 0.6, sweep(0.6, 900, 200, 0.07))
# day 10: still five, smoke
at(T['d10'] + 0.05, big()); at(T['mock10'], whoosh()); at(T['five10'] + 0.35, stamp()); at(T['five10'] + 0.4, fanfare_sad())
at(T['nothing'], sweep(0.5, 700, 250, 0.06))
# twist: the switching card (ticks hopping left/right), -40 %
at(T['twist'], glitch()); at(T['twist'] + 0.05, big()); at(T['brain'], whoosh())
t, k = T['jumps'] + 0.05, 0
while t < T['p40'] - 0.1:
    at(t, sq(1568 if k % 2 else 1175, 0.03, 0.1)); t += 0.22; k += 1
at(T['p40'], thud()); at(T['p40'] + 0.05, down())
# the idea and the jutsu
at(T['remem'], ding())
at(T['jutsu'] - 0.35, shing()); at(T['jutsu'] - 0.02, thud())
at(T['four4'] - 0.1, poof(1.0)); at(T['four4'] + 0.05, poof(0.7)); at(T['four4'] + 0.2, poof(0.7)); at(T['fourT'], power())
for k in ('one', 'two', 'three', 'fourth'): at(T[k], pop()); at(T[k] + 0.03, whoosh())
# +XP from the four clones
for i in range(4): at(T['xp'] + 0.4 + i * 0.3 + 0.85, coin())
at(T['orig'], levelup())
# day 30
at(T['d30'] + 0.05, big()); at(T['L30'], coin()); at(T['R30'], coin()); at(T['too'] + 0.3, pop()); at(T['too'] + 0.5, pop())
at(T['then2'] + 0.05, down())
at(T['mock_end'] + 0.05, fanfare_sad())
# the twist: the reading clone knew the word; input/output
at(T['knew'], pop()); at(T['sust1'] - 0.1, ding()); at(T['noone'], blip()); at(T['noone'] + 0.1, sweep(0.4, 800, 300, 0.06))
at(T['input'], power()); at(T['output'], blip())
for i in range(3): at(T['wordsin'] + i * 0.35, whoosh())
at(T['blocked'], thud()); at(T['blocked'] + 0.05, buzz())
# the rule and the relay
at(T['rule'] + 0.05, power()); at(T['eco'], pop())
at(T['find'], page()); at(T['sust2'], ding())
at(T['r2'], whoosh()); at(T['pod'], ding()); at(T['r3'], whoosh()); at(T['essay'], ding()); at(T['r3'] + 0.3, scribble(0.8)); at(T['r4'], whoosh()); at(T['aloud4'], ding())
at(T['yours'], levelup()); at(T['yours'] + 0.02, thud())
# days 40 / 50: topic flips and level-ups
at(T['d40'] + 0.05, big()); at(T['all65'], coin()); at(T['d50'] + 0.05, power()); at(T['seven50'], coin())
for i in range(7): at(T['d40'] + 0.1 + i * (T['d60'] - T['d40'] - 0.2) / 7, page() * 0.7)
# day 60: no clones at the exam — poof
at(T['d60'] + 0.05, big()); at(T['noclones'], buzz()); at(T['poof'] - 0.05, poof(1.0)); at(T['poof'] + 0.08, poof(0.8)); at(T['poof'] + 0.2, poof(0.8)); at(T['allxp'], levelup())
# the exam and the result
at(T['exam_end'] + 0.02, ding())
at(T['result'] + 0.05, big())
for i, k in enumerate(('rL', 'rR', 'rS', 'rW')): at(T[k], sq(659 + i * 130, 0.14, 0.13))
at(T['o75'] - 0.05, thud()); at(T['o75'], fanfare())
# universe #4 vs #9
at(T['u4'], glitch()); at(T['u4'] + 0.6, whoosh()); at(T['u4o'] + 0.3, pop()); at(T['six'], buzz())
at(T['notbelow'], blip()); at(T['enter'], stamp()); at(T['enter'] + 0.05, coin())
# the moral, the advice, the CTA
at(T['moral'], ding()); at(T['notsim'], pop()); at(T['together'], power())
at(T['noclones2'], poof(0.5)); at(T['onetopic'], power())
for k in ('a_read', 'a_listen', 'a_write', 'a_speak'): at(T[k], pop())
at(T['same1'], coin())
at(T['cta'] + 0.1, whoosh()); at(T['cta'] + 0.3, hoot()); at(T['comments'], pop()); at(T['check'] + 0.5, cat([sq(1318, 0.06, 0.12), sq(1760, 0.18, 0.12)]))
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
