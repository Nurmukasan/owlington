# naruto-60 audio beds:
#  voice_x.wav — the assembled voice padded to the episode end, with the user's "Dattebayo!" meme after the last line
#  music.wav   — the user's track (Naruto ending 1, "Wind") under the whole episode, ducked under the voice in the final mix.
#                The track is ~100 s and the episode ~150 s: it plays from the start, drops out for the twist (the switching
#                card), comes back where it stopped at the jutsu, and a second pass from its calm intro carries the ending.
import numpy as np, json, re, subprocess, wave
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('edit/times.jsx').read()).group(1))
SR = 48000; N = int(SR * T['END'])
def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def save(name, x):
    with wave.open(name, 'wb') as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))
# 1) voice + the closing meme
v = load('audio/voice.wav'); vx = np.zeros(N, np.float32); vx[:min(N, len(v))] = v[:N]
m = load('audio/dattebayo.mp3'); idx = np.where(np.abs(m) > 0.01)[0]; m = m[max(0, idx[0] - 480): idx[-1] + 2400]
a = int(SR * T['tail']); n = min(len(m), N - a); vx[a:a + n] += m[:n] * min(2.0, rms(v) / rms(m)) * 0.95
save('voice_x.wav', vx)
# 2) the music bed
def norm(x, r=0.12): return x * (r / rms(x))
out = np.zeros(N, np.float32)
def place(src, t0, t1, off=0.0, fi=0.3, fo=1.5):
    a = int(SR * t0); n = min(int(SR * (t1 - t0)), len(src) - int(SR * off), N - a)
    if n <= 0: return 0
    seg = src[int(SR * off):int(SR * off) + n].copy()
    k = max(1, int(SR * fi)); seg[:k] *= np.linspace(0, 1, k)
    k = max(1, min(int(SR * fo), n)); seg[-k:] *= np.linspace(1, 0, k)
    out[a:a + n] += seg
    return n / SR
w = norm(load('audio/naruto_wind.mp3'))
L = len(w) / SR
p1 = place(w, 0.0, T['twist'] - 0.05, 0.0, fi=0.02, fo=1.2)                       # hook -> twist
p2 = place(w, T['jutsu'] - 0.3, T['jutsu'] - 0.3 + (L - p1), p1, fi=0.6, fo=2.0)  # the clone era, where the song stopped
s3 = T['jutsu'] - 0.3 + p2 - 1.0
place(w, s3, T['END'], 0.0, fi=1.5, fo=2.0)                                       # the ending, from the song's intro
save('music.wav', out)
print('voice_x %.2f s, meme at %.2f; music: 0-%.1f, %.1f-%.1f (from %.1f), third pass from %.1f, track %.1f s' % (N / SR, T['tail'], p1, T['jutsu'] - 0.3, T['jutsu'] - 0.3 + p2, p1, s3, L))
