# music bed (phone-60): the soundtrack generated for this episode, under the whole video, faded in on frame 0 and out over the last 2 s
import numpy as np, json, re, subprocess, wave
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('edit/times.jsx').read()).group(1))
SR = 48000; N = int(SR * T['END'])
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/music_ai.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
x = x * (0.12 / np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)))
out = np.zeros(N, np.float32); n = min(N, len(x)); out[:n] = x[:n]
k = int(SR * 0.05); out[:k] *= np.linspace(0, 1, k)
k = int(SR * 2.0); out[N - k:] *= np.linspace(1, 0, k)
out = np.clip(out, -1, 1)
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('music: soundtrack %.1f s under %.1f s' % (len(x) / SR, T['END']))
