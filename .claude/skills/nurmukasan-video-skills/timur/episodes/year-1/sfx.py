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
# 01 the hook: a soft hit on frame 0; the 40 answers fill (soft ticks), 35 = a ding, the gold cells coins, the last one a level-up
at(0.0, thud() * 0.5); at(0.12, pop())
at(T['q8'] - 0.1, power())
for k in range(10): at(T['q8'] + 0.2 + k * (T['n35'] + 0.4 - T['q8']) / 10, tick())
at(T['n35'] + 0.4, ding())
for k in range(4): at(T['q9'] + 0.3 + k * 0.14, coin() * 0.6)
at(T['q9'] + 1.1, levelup() * 0.7)
# 02 Timur, 17; 6.0 -> 9.0; the twelve months, part 1 lights up
at(T['timur'] - 0.08, whoosh()); at(T['timur'] + 0.05, pop()); at(T['age'], pop()); at(T['six'], blip()); at(T['goal'], ding())
at(T['m12'], power()); at(T['today'] + 0.3, coin())
# 03 Everest: a shimmer, the tags pop in, a breath of wind on «меньше воздуха»
at(T['ev'] - 0.08, whoosh()); at(T['ev'] + 0.1, sweep(1.2, 400, 1100, 0.04)); at(T['ev'] + 0.3, pop())
for k in range(4): at(T['base'] + k * 0.3, pop() * 0.7)
at(T['air'], lowpass(noise(1.0, 0.05, 0.6), 30))
# 04 September: the practice test (typing), the score card, Writing the weakest
at(T['S1'] - 0.08, whoosh()); typing(T['test'], 1.6); at(T['ov6'], pop()); at(T['weak'] + 0.5, buzz())
# 05 tip 1: the error log, three rows, a month later — the bars
at(T['tip1'] - 0.05, power()); at(T['each'], page()); at(T['why'], blip())
for k in ('r1', 'r2', 'r3'): at(T[k], pop())
at(T['month'], ding()); at(T['month'] + 0.5, blip())
# 06 October: rain and the street; the question, the recording
at(T['O'] - 0.08, whoosh()); at(T['secret'], blip()); at(T['qcheap'], pop()); at(T['rec'] + 0.3, pop())
# 07 the echo: an alphorn note and its two echoes; tip 2
horn(T['echo'] + 0.1); at(T['back'] + 0.1, pop()); at(T['syn'] - 0.05, power())
# 08 words in pairs: two right ones, the wrong one bonks
at(T['pairs'] - 0.05, page()); at(T['make'], pop()); at(T['doR'] + 0.1, pop()); at(T['doR'] + 0.75, buzz())
# 09 the puzzle: a soft click, the pyramid piece that does not fit
at(T['puz'] - 0.08, whoosh()); at(T['puz'] + 0.5, pop()); at(T['pyr'], thud() * 0.4); at(T['pyr'] + 0.05, buzz())
# 10 tip 4: the card, eyes closed, the answer comes
at(T['recall'] - 0.05, power()); at(T['close'], blip()); at(T['said'] + 0.3, coin())
# 11 the beanstalk: a flat note for rereading, drops and the stalk growing for recall
at(T['reread'] - 0.08, whoosh()); at(T['reread'] + 0.2, tone(330, 0.3, 0.06, k=8))
at(T['water'], drops()); [at(T['water'] + 0.3 + k * 0.3, tone(659 + k * 131, 0.1, 0.08, k=12)) for k in range(3)]
# 12-13 November: the library; the three roads
at(T['N'] - 0.08, whoosh()); at(T['N'] + 0.3, pop())
at(T['tfng'], pop()); at(T['tF'], pop()); at(T['tN'], pop())
# 14 the example: the text, the statement, the answer NOT GIVEN
at(T['txt'], page()); at(T['stmt'], page()); at(T['ans'] + 0.5, ding()); at(T['nothing'], pop())
# 15 FALSE: the barrier
at(T['false'] - 0.08, whoosh()); at(T['false'] + 0.2, buzz() * 0.8)
# 16 tip 5: the evidence line highlighted, no line = NOT GIVEN
at(T['tip3'] - 0.05, power()); at(T['line'], sweep(0.35, 700, 1300, 0.05)); at(T['nf'], blip())
# 17 December: soft winter bells; the essay rewritten
at(T['D'] - 0.08, whoosh()); [at(T['D'] + 0.05 + k * 0.16, tone(f, 0.4, 0.05, k=6)) for k, f in enumerate((1318, 1568, 2093))]
at(T['D'] + 0.6, page()); at(T['rewrite'] - 0.1, power()); at(T['rewrite'] + 0.4, scribble(1.0) * 0.8); at(T['rewrite'] + 1.4, ding())
# 18 the mirror: a shimmer
at(T['spk'] - 0.08, whoosh()); at(T['spk'] + 0.1, sweep(0.9, 500, 1400, 0.045))
# 19 voice typing: «I think» typed, «I sink» bonks, the tip
at(T['voice'] + 0.15, blip()); typing(T['think'] + 0.35, 0.5, step=0.07, v=0.5); at(T['sink'] + 0.5, buzz()); at(T['fix'], ding())
# 20 the mock: the skills rise, the average, the rounding sweeps up, the overall fanfare
at(T['mock'] - 0.08, whoosh()); at(T['mock'] + 0.1, pop())
for i, k in enumerate(('L', 'R', 'Wr', 'Sp')): at(T[k] + (0.1 if k == 'L' else 0), tone(523 + i * 98, 0.14, 0.1, k=10))
at(T['avg'], pop()); at(T['round'] + 0.6, sweep(0.5, 500, 1200, 0.06)); at(T['ov7'], thud() * 0.6); at(T['ov7'] + 0.05, fanfare())
# 21 the mountain: Timur at 7.0, Writing stuck, the death zone (falling notes, a low rumble), every half band heavier
at(T['plus'] - 0.08, whoosh()); at(T['plus'] + 0.4, coin()); at(T['stuck'], buzz())
at(T['death'], down()); at(T['death'], lowpass(noise(1.2, 0.08, 0.8), 60)); at(T['every'], thud() * 0.4)
# 22 the tease
at(T['next'] - 0.08, whoosh()); at(T['next'] + 0.2, pop()); at(T['watch'], big())
out = np.clip(out, -1, 1)
with wave.open('sfx.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('sfx ok', DUR)
