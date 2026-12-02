#!/usr/bin/env python3
"""align.py SRC OUT.wav TOTAL s0:s1:d0:d1 ... -> time-stretch each source segment into its target slot (lip-sync timing)."""
import sys,subprocess,numpy as np,wave
src,out,total=sys.argv[1],sys.argv[2],float(sys.argv[3]); segs=[list(map(float,a.split(':'))) for a in sys.argv[4:]]
SR=48000; buf=np.zeros(int(total*SR),np.float32)
for s0,s1,d0,d1 in segs:
    t=(s1-s0)/(d1-d0)
    raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-af',f'atrim={s0}:{s1},asetpts=PTS-STARTPTS,aresample={SR},rubberband=tempo={t:.4f}:pitchq=quality,afade=t=in:d=0.02','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,np.float32).copy(); n=min(len(x),int((d1-d0)*SR)+int(0.05*SR))
    x=x[:n]; f=min(len(x),int(0.03*SR)); x[-f:]*=np.linspace(1,0,f)
    i=int(d0*SR); j=min(len(buf),i+len(x)); buf[i:j]+=x[:j-i]
pcm=(np.clip(buf,-1,1)*32767).astype(np.int16); st=np.repeat(pcm[:,None],2,1)
w=wave.open(out,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
