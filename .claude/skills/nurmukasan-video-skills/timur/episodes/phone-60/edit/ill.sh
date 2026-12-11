# the generated concept illustrations -> 1440x2560 plates: scaled to 80 % (pixel-exact) on their own navy background,
# the subject between y 360 and 760 (720 scale) so the chips above and the captions below never cover it
cd "$(dirname "$0")"
for k in ill_flatter ill_dart ill_head; do
  bg=$(convert ../ill/$k.png -format '%[pixel:p{8,8}]' info:)
  convert -size 1440x2560 "xc:$bg" \( ../ill/$k.png -filter point -resize 1152x \) -geometry +144+80 -composite plates/$k.png
done
