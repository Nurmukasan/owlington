# a dry-run timeline from script.txt (no narration yet): ~0.36 s a word, pauses at punctuation, a silent voice.wav — lets the edit be
# built and checked frame by frame before the voice exists. The real run replaces it (squeeze -> asr -> gaps -> mk_timeline).
import json, re, subprocess, numpy as np
s = re.sub(r'\[[^\]]*\]', '', open('../script.txt').read()).replace('́', '')
t, N = 0.3, []
for w in s.split():
    if not re.sub(r'[^0-9A-Za-zА-Яа-яЁё]', '', w): continue
    d = 0.2 + 0.03 * len(re.sub(r'[^0-9A-Za-zА-Яа-яЁё]', '', w)); N.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3)}); t += d + 0.06
    if re.search(r'[.?!…»]$', w): t += 0.45
    elif re.search(r'[,:;—]$', w): t += 0.2
dur = round(t + 0.8, 3)
json.dump({'narr': N, 'clips': {}, 'dwords': {}, 'dur': dur}, open('timeline.json', 'w'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice.wav'], input=np.zeros(int(dur * 48000), np.float32).tobytes())
print('fake dur', dur, 'words', len(N))
