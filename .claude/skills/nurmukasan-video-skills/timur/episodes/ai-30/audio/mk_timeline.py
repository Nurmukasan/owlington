# narration only (no character clips): the voice track is the sped-up narration with 0.02 s lead-in and 0.8 s tail
import json, subprocess, numpy as np
SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'narr_f.wav', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
W = json.load(open('words.json'))['narr_f']; t0 = max(0.0, W[0]['s'] - 0.04)
y = np.concatenate([np.zeros(int(0.02 * SR), np.float32), x[int(t0 * SR):], np.zeros(int(0.8 * SR), np.float32)])
y = y / np.max(np.abs(y)) * 0.89
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice.wav'], input=y.tobytes())
sh = 0.02 - t0
N = [{'w': w['w'], 's': round(w['s'] + sh, 3), 'e': round(w['e'] + sh, 3)} for w in W]
# whisper dropped «…лиснинг тоже по шесть с половиной. Общий балл шесть с половиной. ИИ отличный» (one word spanned 4 s):
# a second pass on 79.4-84.6 s of voice.wav gave these (voice-track time)
P = [('и', 79.82, 79.94), ('листнинг', 79.94, 80.18), ('тоже', 80.18, 80.54), ('по', 80.54, 80.72), ('6', 80.72, 80.86), (',5.', 80.86, 81.16),
     ('Общий', 81.48, 81.82), ('балл', 81.82, 82.16), ('6', 82.16, 82.34), (',5.', 82.34, 82.72), ('ИИ', 83.06, 83.46), ('отличный', 83.46, 84.14)]
k = next(i for i, w in enumerate(N) if w['e'] - w['s'] > 3.0)
N[k:k + 1] = [{'w': a, 's': b, 'e': c} for a, b, c in P]
json.dump({'narr': N, 'clips': {}, 'dwords': {}, 'dur': round(len(y) / SR, 3)}, open('timeline.json', 'w'), ensure_ascii=False)
print('dur', round(len(y) / SR, 2))
