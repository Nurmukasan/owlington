#!/usr/bin/env python3
"""env.py FILE -> 50 ms RMS envelope (dB) of the speech band (150-3500 Hz) as t:dB pairs."""
import sys,subprocess,numpy as np
raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-af','highpass=150,lowpass=3500','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.float32);h=800
r=[20*np.log10(np.sqrt(np.mean(x[i:i+h]**2))+1e-9) for i in range(0,len(x)-h,h)]
print(' '.join(f'{i*0.05:.2f}:{v:.0f}' for i,v in enumerate(r)))
