# music bed (loop-1): the series soundtrack restarts from its first bar at every new chance, like the day itself.
# Each chance ends with a tape-stop (the playback slows down to a halt) under the jump's sound; the sixth chance jumps
# to the triumphant part of the track so its build lands on the result; the morning after is quieter, the music stops for the
# owl's wink, and the last tease starts the track again from the top.
import numpy as np, json, re, subprocess, wave
T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('edit/times.jsx').read()).group(1))
SR = 48000; N = int(SR * T['END'])
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/music_ai.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
x = x * (0.12 / np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)))
out = np.zeros(N, np.float32)
def fade(seg, a=0.05, b=0.05):
    k = min(len(seg), int(SR * a)); seg[:k] *= np.linspace(0, 1, k)
    k = min(len(seg), int(SR * b)); seg[len(seg) - k:] *= np.linspace(1, 0, k)
    return seg
def tape_stop(seg, d=0.55):
    n = int(SR * d)
    if len(seg) < n + 10: return seg
    head, tail = seg[:-n], seg[-n:]
    rate = np.linspace(1.0, 0.12, n); pos = np.cumsum(rate); pos = pos[pos < len(tail) - 1]
    slow = np.interp(pos, np.arange(len(tail)), tail) * np.linspace(1, 0.2, len(pos))
    return np.concatenate([head, slow])
def place(seg, t0):
    a = int(SR * t0); n = min(len(seg), N - a)
    if n > 0: out[a:a + n] += seg[:n]
# every jump between chances: the music tape-stops where the jump starts (the user's sound plays alone), and starts again
# from its first bar on the white flash, when the room at seven appears
GAP, FLASH = 1.55, 1.32
J = [T[k] - GAP - 0.08 for k in ('L2', 'L3', 'L4', 'L5', 'L6')]
R = [j + FLASH for j in J]
starts = [0.0] + R
for i in range(len(J)):
    a = starts[i]; b = J[i]
    seg = x[:int(SR * (b - a))].copy()
    place(fade(tape_stop(seg), 0.02 if i == 0 else 0.2, 0.04), a)
# the sixth chance: the triumphant part, its build on the overall score; quieter in the morning; silence for the owl
a = R[-1]; b = T['owl']
off = max(0.0, min(len(x) / SR - (b - a), 74.0 - (T['overall'] - a) + 2.0))
seg = x[int(SR * off):int(SR * (off + b - a))].copy()
g = np.ones(len(seg), np.float32); m0 = int(SR * (T['morning'] - 0.6 - a)); m1 = int(SR * (T['morning'] + 0.8 - a))
if 0 < m0 < m1 < len(g): g[m0:m1] = np.linspace(1, 0.45, m1 - m0); g[m1:] = 0.45
place(fade(seg * g, 0.25, 0.35), a)
# the ending (the user: «в конце пусть будет играть эта мелодия»): the user's «To Be Continued» sound on its own track meme.wav
# (final.sh, no sidechain). Its guitar intro starts under «И тут…», its bass drop lands on the freeze frame (audio/splice2.py
# placed the voice so), then it plays to its end over the frozen frame: 7 dB down under the voice, rising to full on the drop,
# 4 dB down under «To be continued», a 0.5 s fade at the very end. Full level = the narration's level minus 2 dB
mm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/to_be_continued.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
vv = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/voice.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
fr = np.sqrt((vv[:len(vv) // 480 * 480].reshape(-1, 480) ** 2).mean(1)); vr = np.sqrt(np.mean(fr[fr > fr.max() * 0.1] ** 2))
tF = T['freeze'] - T['meme']; tC = T['cend'] - T['meme']; tD = T['tbc'] - T['meme']
seg = mm[int(tF * SR):]; seg = seg[:len(seg) // 480 * 480]; mr = np.sqrt(np.mean(seg ** 2))
tt = np.arange(len(mm)) / SR; db = lambda v: 10 ** (v / 20)
gdb = np.interp(tt, [0, tC, tF - 0.02, tF, tD - 0.12, tD, tD + 1.0, tD + 1.15, tt[-1]], [-7, -7, -2, 0, 0, -4, -4, 0, 0])
env = db(gdb) * (vr * db(-2) / mr); k = int(0.5 * SR); env[-k:] *= np.linspace(1, 0, k)
meme = np.zeros(N, np.float32); a = int(T['meme'] * SR); n = min(len(mm), N - a); meme[a:a + n] = (mm * env)[:n]
with wave.open('meme.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(meme, -1, 1) * 32767).astype(np.int16).tobytes())
print('meme.wav: the sound at %.2f s, drop on the freeze at %.2f s, peak %.2f' % (T['meme'], T['freeze'], np.abs(meme).max()))
out = np.clip(out, -1, 1)
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('music: %d chance restarts, final offset %.1f s' % (len(R), off))
