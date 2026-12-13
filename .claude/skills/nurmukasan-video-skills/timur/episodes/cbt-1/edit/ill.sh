# the generated concept illustrations -> 1440x2560 plates. On a plain navy background: scaled to 80 % (pixel-exact) with the subject
# between y 360 and 760 (720 scale), so the chips above and the captions below never cover it. The rocket (a full scene with sky and smoke) fills the frame.
cd "$(dirname "$0")"
for k in ill_clock ill_book; do
  bg=$(convert ../ill/$k.png -format '%[pixel:p{8,8}]' info:)
  convert -size 1440x2560 "xc:$bg" \( ../ill/$k.png -filter point -resize 1152x \) -geometry +144+80 -composite plates/$k.png
done
for k in ill_train ill_balloon; do convert ../ill/$k.png -filter point -resize 1440x -gravity center -extent 1440x2560 plates/$k.png; done
