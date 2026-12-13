# music bed (cbt-1): the series soundtrack under the whole episode, looped with a crossfade to the length, a soft fade in and a
# 2-s fade out; final.sh ducks it under the narration (sidechain) at 0.45
import numpy as np, json, re, subprocess, wave
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('edit/times.jsx').read()).group(1))
SR = 48000; N = int(SR * T['END'])
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/music_ai.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
x = x * (0.12 / np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)))
out = np.zeros(N, np.float32); xf = int(SR * 1.5); pos = 0
while pos < N:
    seg = x[:min(len(x), N - pos)].copy()
    if pos > 0: k = min(xf, len(seg)); seg[:k] *= np.linspace(0, 1, k); out[pos - xf:pos] *= np.linspace(1, 0, xf)
    out[pos:pos + len(seg)] += seg; pos += len(x) - xf
k = int(SR * 0.4); out[:k] *= np.linspace(0, 1, k); k = int(SR * 2.0); out[-k:] *= np.linspace(1, 0, k)
out = np.clip(out, -1, 1)
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('music ok, %.1f s of soundtrack for %.1f s' % (len(x) / SR, T['END']))
