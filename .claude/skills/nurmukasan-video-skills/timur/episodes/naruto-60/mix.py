# music bed (naruto-60): the user's track (Naruto ending 1, "Wind") under the whole episode, ducked under the voice by the
# sidechain in the final mix. The track is ~100 s and the episode ~150 s: it plays from the start, dips out for the twist
# (the switching card) and comes back from its first chorus for the clone era; a second pass carries the ending.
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
w = norm(load('audio/naruto_wind.mp3'), 0.12)
L = len(w) / SR
# 1) from the hook to the twist
p1 = place(w, 0.0, T['twist'] - 0.05, 0.0, fi=0.02, fo=1.2)
# 2) the clone era: from the jutsu, continuing the song where part 1 stopped
p2 = place(w, T['jutsu'] - 0.3, T['jutsu'] - 0.3 + (L - p1), p1, fi=0.6, fo=2.0)
# 3) the rest of the episode: the song again from its start (the intro is calm, the chorus lands near the results)
s3 = T['jutsu'] - 0.3 + p2 - 1.0
place(w, s3, T['END'], 0.0, fi=1.5, fo=2.0)
out = np.clip(out, -1, 1)
with wave.open('music.wav', 'wb') as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((out * 32767).astype(np.int16).tobytes())
print('music: wind 0-%.1f, again %.1f-%.1f (from %.1f), third pass from %.1f, track %.1f s' % (p1, T['jutsu'] - 0.3, T['jutsu'] - 0.3 + p2, p1, s3, L))
