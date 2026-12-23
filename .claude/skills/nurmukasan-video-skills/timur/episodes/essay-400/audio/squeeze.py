# narr.mp3 -> narr_f.wav at natural speed (the user: «не спеши … но и длинных пауз не надо»): every pause longer than MAXP is
# shortened to KEEP seconds (half of it kept on each side of the cut), so the explanations breathe without dead air
import subprocess, sys, numpy as np
SR = 48000; MAXP = float(sys.argv[1]) if len(sys.argv) > 1 else 0.7; KEEP = float(sys.argv[2]) if len(sys.argv) > 2 else 0.45
tempo = sys.argv[3] if len(sys.argv) > 3 else '1.0'
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'narr.mp3', '-af', f'atempo={tempo}', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32).copy()
hop = int(0.01 * SR); n = len(x) // hop
rms = np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
quiet = 20 * np.log10(rms) < -45
out, last, i, cuts = [], 0, 0, 0
while i < n:
    if quiet[i]:
        j = i
        while j < n and quiet[j]: j += 1
        if (j - i) * 0.01 > MAXP and i > 0 and j < n:
            a = i * hop + int(KEEP / 2 * SR); b = j * hop - int(KEEP / 2 * SR)
            out.append(x[last:a]); last = b; cuts += 1
        i = j
    else: i += 1
out.append(x[last:])
y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'narr_f.wav'], input=y.astype(np.float32).tobytes())
print('pauses shortened', cuts, 'duration %.2f -> %.2f s' % (len(x) / SR, len(y) / SR))
