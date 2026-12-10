# replace the narration's opening (everything before "День ноль") with the new hook take; keep the rest untouched.
# words.json['narr_f'] gets the hook's own word timings + the old words shifted by the length difference.
import json, subprocess, numpy as np, os, shutil
from faster_whisper import WhisperModel
SR = 48000
def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
if not os.path.exists('narr_f_v1.wav'): shutil.copy('narr_f.wav', 'narr_f_v1.wav'); shutil.copy('words.json', 'words_v1.json')
W = json.load(open('words_v1.json')); nw = W['narr_f']
i = next(k for k in range(len(nw) - 1) if nw[k]['w'].lower().startswith('день') and nw[k + 1]['w'].lower().strip('.,').startswith(('ноль', '0')))
cut = nw[i]['s'] - 0.1
narr = load('narr_f_v1.wav'); hook = load('hook2_f.wav')
idx = np.where(np.abs(hook) > 0.01)[0]; hook = hook[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.12 * SR)]
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2))
hook = hook * (rms(narr) / rms(hook))
gap = np.zeros(int(0.3 * SR), np.float32)
y = np.concatenate([hook, gap, narr[int(cut * SR):]]); y = y / max(1.0, np.max(np.abs(y)) / 0.98)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.astype(np.float32).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'hook_cut.wav'], input=hook.astype(np.float32).tobytes())
m = WhisperModel('medium', device='cpu', compute_type='int8')
segs, _ = m.transcribe('hook_cut.wav', language='ru', word_timestamps=True, initial_prompt='Тимур готовится к IELTS 60 дней.')
hw = [{'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)} for s in segs for w in s.words]
shift = len(hook) / SR + 0.3 - cut
W['narr_f'] = hw + [{'w': w['w'], 's': round(w['s'] + shift, 3), 'e': round(w['e'] + shift, 3)} for w in nw[i:]]
json.dump(W, open('words.json', 'w'), ensure_ascii=False)
print('hook %.2f s, old opening %.2f s, shift %+.2f s; ' % (len(hook) / SR, cut, shift) + ' '.join(w['w'] for w in hw))
