#!/usr/bin/env python3
"""handle.py FONT.ttf OUT.png [TOP_LINE=Telegram] [HANDLE=@owlingtonedu] -> 1080x420 transparent PNG, white Rubik Black
with black stroke + soft shadow. Place it with an overlay where it does NOT cover any face (chest level worked: y=860)."""
import sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
F=sys.argv[1];out=sys.argv[2];top=sys.argv[3] if len(sys.argv)>3 else 'Telegram';h=sys.argv[4] if len(sys.argv)>4 else '@owlingtonedu'
H=Image.new('RGBA',(1080,420),(0,0,0,0))
for tx,sz,yy in [(top,60,60),(h,108,140)]:
    f=ImageFont.truetype(F,sz);d=ImageDraw.Draw(H);w=d.textlength(tx,font=f);x=(1080-w)/2
    sh=Image.new('RGBA',H.size,(0,0,0,0));ImageDraw.Draw(sh).text((x+4,yy+6),tx,font=f,fill=(0,0,0,200),stroke_width=6,stroke_fill=(0,0,0,200))
    H=Image.alpha_composite(H,sh.filter(ImageFilter.GaussianBlur(5)))
    ImageDraw.Draw(H).text((x,yy),tx,font=f,fill=(255,255,255,255),stroke_width=4,stroke_fill=(0,0,0,255))
bb=H.getbbox();assert bb[0]>=60 and bb[2]<=1020, f'text too wide {bb} - lower the size'
H.save(out);print(out,bb)
