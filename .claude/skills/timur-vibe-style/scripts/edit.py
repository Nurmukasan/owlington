#!/usr/bin/env python3
"""edit.py episode.json -> final vertical video (1080x1920, 25 fps).
Cuts the scene clips together (hard cuts, PS2-cutscene style), per-scene gain, Rubik Black subtitles
with yellow keywords and a pop-in, PNG overlays at scene-relative times, user's music under everything
with side-chain ducking, limiter. See ../SKILL.md §9 for the JSON format and the numbers that worked."""
import json,subprocess,sys,os
E_=json.load(open(sys.argv[1])); here=os.path.dirname(os.path.abspath(__file__))
clips=E_['clips']; off=[];t=0
for c in clips: off.append(t); t+=c['dur']
T=round(t,3)
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
st=E_.get('sub_style',{}); size=st.get('size',92); mv=st.get('margin_v',470)
hdr=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Rubik Black,{size},&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,8,5,2,60,60,{mv},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
pop='{\\fscx70\\fscy70\\t(0,90,\\fscx108\\fscy108)\\t(90,160,\\fscx100\\fscy100)}'
ev=[]
for i,c in enumerate(clips):
    for a,b,tx in c.get('subs',[]):
        for k in E_.get('highlight',[]): tx=tx.replace(k,'{\\c&H28D6FF&}'+k+'{\\c&HFFFFFF&}')
        ev.append(f'Dialogue: 0,{ts(off[i]+a)},{ts(off[i]+b)},Sub,,0,0,0,,{pop}{tx}')
work=os.path.splitext(sys.argv[1])[0]+'_work'; os.makedirs(work,exist_ok=True)
open(f'{work}/subs.ass','w').write(hdr+'\n'.join(ev)+'\n')
args=['ffmpeg','-v','error','-y'];fc='';cc=''
for i,c in enumerate(clips):
    d=c['dur'];g=c.get('gain',1.0);args+=['-i',c['file']]
    fc+=f"[{i}:v]trim=0:{d},setpts=PTS-STARTPTS,fps=25,scale=1080:1920,format=yuv420p[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{d},volume={g},afade=t=in:d=0.02,afade=t=out:st={d-0.03:.3f}:d=0.03[a{i}];"
    cc+=f'[v{i}][a{i}]'
n=len(clips);fc+=f'{cc}concat=n={n}:v=1:a=1[cv][ca];';last='cv';k=n
for j,o in enumerate(E_.get('overlays',[])):
    a=off[o['clip']]+o['from']; b=off[o['clip']]+(clips[o['clip']]['dur'] if o['to']=='end' else o['to'])
    args+=['-loop','1','-i',o['png']]
    fc+=f"[{k}:v]format=rgba,fade=t=in:st={a:.3f}:d=0.2:alpha=1[ov{j}];[{last}][ov{j}]overlay={o['x']}:{o['y']}:enable='between(t,{a:.3f},{b:.3f})'[o{j}];"
    last=f'o{j}';k+=1
fonts=E_.get('fonts_dir',os.path.join(work,'fonts'))
fc+=f"[{last}]ass={work}/subs.ass:fontsdir={fonts}[vo];"
m=E_.get('music')
if m:
    args+=['-ss',str(m['start']),'-t',str(T),'-i',m['file']]
    fc+=(f"[ca]asplit[d][key];[{k}:a]aresample=48000,aformat=channel_layouts=stereo,volume={m.get('db',-13)}dB,"
         f"afade=t=in:d=0.6,afade=t=out:st={T-1.7:.2f}:d=1.7[m];[m][key]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=350[md];"
         f"[d][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95,apad,atrim=0:{T}[ao]")
else:
    fc+=f"[ca]alimiter=limit=0.95,apad,atrim=0:{T}[ao]"
args+=['-filter_complex',fc,'-map','[vo]','-map','[ao]','-t',str(T),'-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',E_['out']]
subprocess.run(args,check=True)
print(E_['out'],T,'scene offsets:',[round(x,2) for x in off])
