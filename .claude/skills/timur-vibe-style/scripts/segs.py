#!/usr/bin/env python3
"""segs.py FILE [THRESH_DB=-45] [MIN_GAP=0.2] -> speech segments [(start,end),...] from the 50 ms speech-band envelope.
Use -45 for MAGI clips (room tone sits at -45..-50), and -55..-58 for ElevenLabs takes to keep soft word endings ("-тки")."""
import sys,subprocess,numpy as np
f=sys.argv[1]; th=float(sys.argv[2]) if len(sys.argv)>2 else -45; gap=float(sys.argv[3]) if len(sys.argv)>3 else 0.2
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=150,lowpass=3500','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.float32);h=800
r=[20*np.log10(np.sqrt(np.mean(x[i:i+h]**2))+1e-9) for i in range(0,len(x)-h,h)]
t=[i*0.05 for i,v in enumerate(r) if v>th]
if not t: print([]); sys.exit()
segs=[];s=p=t[0]
for v in t[1:]:
    if v-p>gap: segs.append((round(s,2),round(p+0.05,2))); s=v
    p=v
segs.append((round(s,2),round(p+0.05,2)))
print(segs)
