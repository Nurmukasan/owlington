# music bed (plan-60), the series' chiptune cues: the playful one under the hook, the plan and the technique montage, out before day 30;
# silence through the twist (30 unchecked essays, Margaret's call); the grind cue from "rewrite every essay", its drop on the weekly mocks,
# out into the walk; the rise cue from the test centre at dawn, its loudest moment on "Общий — семь!".
import numpy as np, json, re, subprocess, wave
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('edit/times.jsx').read()).group(1))
SR = 48000; N = int(SR * T['END'])
def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def norm(x, rms=0.12): r = np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)); return x * (rms / r)
out = np.zeros(N, np.float32)
def place(src, t0, t1, off=0.0, fi=0.3, fo=1.5):
    a = int(SR * t0); n = min(int(SR * (t1 - t0)), len(src) - int(SR * off), N - a)
    if n <= 0: return 0
    seg = src[int(SR * off):int(SR * off) + n].copy()
    k = max(1, int(SR * fi)); seg[:k] *= np.linspace(0, 1, k)
    k = max(1, min(int(SR * fo), n)); seg[-k:] *= np.linspace(1, 0, k)
    out[a:a + n] += seg
    return n / SR
fun = norm(load('audio/music_fun.mp3'), 0.11)
L = len(fun) / SR
end1 = T['d30'] - 0.05
p = place(fun, 0.0, min(end1, L), fi=0.02, fo=1.2 if L >= end1 else 2.0)
if L < end1:   # the playful cue is shorter than the montage: a second pass from its start, crossfaded
    place(fun, p - 1.5, end1, 0.0, fi=1.5, fo=1.4)
g = load('audio/music_grind.mp3')
hop = SR // 20
rm = np.array([np.sqrt(np.mean(g[i:i + hop] ** 2)) for i in range(0, len(g) - hop, hop)])
intro = np.median(rm[20:200])
drop = next(i for i in range(100, len(rm)) if rm[i] > 2.5 * intro) * hop / SR
g = norm(g, 0.12)
land = T['weekmock'] - 0.05                  # the drop lands on "Пробник каждую неделю"
start = max(T['rewrite'] - 0.2, land - drop); off = start - (land - drop)
place(g, start, T['walk'] + 1.4, off=off, fi=0.6, fo=2.2)
r = norm(load('audio/music_rise.mp3'), 0.12)
win = SR // 2; rms = np.array([np.sqrt(np.mean(r[i:i + win] ** 2)) for i in range(0, len(r) - win, SR // 10)])
peak_t = (np.argmax(rms[int(15 / 0.1):]) + int(15 / 0.1)) * 0.1 + 0.25
S = T['o7'] - peak_t; start2 = max(S, T['exam'] - 1.2); off2 = start2 - S
place(r, start2, T['END'], off=off2, fi=1.2, fo=1.8)
out = np.clip(out, -1, 1)
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('music: fun 0-%.1f (track %.1f s), grind drop %.2f -> %.2f (from %.2f), rise from %.2f (peak %.2f -> %.2f)' % (end1, L, drop, land, start, start2, peak_t, T['o7']))
