# narration only (no character clips): the voice track is the sped-up narration with 0.02 s lead-in and 0.8 s tail
import json, subprocess, numpy as np
SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'narr_f.wav', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
W = json.load(open('words.json'))['narr_f']; t0 = max(0.0, W[0]['s'] - 0.04)
y = np.concatenate([np.zeros(int(0.02 * SR), np.float32), x[int(t0 * SR):], np.zeros(int(0.8 * SR), np.float32)])
import os
if os.path.exists('end.json'):   # loop-1 v3: run on to the end of the «To Be Continued» sound (+0.1 s)
    n = int((json.load(open('end.json'))['mend'] - t0 + 0.02 + 0.1) * SR)
    if n > len(y): y = np.concatenate([y, np.zeros(n - len(y), np.float32)])
y = y / np.max(np.abs(y)) * 0.89
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice.wav'], input=y.tobytes())
sh = 0.02 - t0
N = [{'w': w['w'], 's': round(w['s'] + sh, 3), 'e': round(w['e'] + sh, 3)} for w in W]
for w in N:   # whisper can swallow a sentence into one long word: fail loudly so it gets re-transcribed
    assert w['e'] - w['s'] < 3.0, w
json.dump({'narr': N, 'clips': {}, 'dwords': {}, 'dur': round(len(y) / SR, 3)}, open('timeline.json', 'w'), ensure_ascii=False)
print('dur', round(len(y) / SR, 2))
