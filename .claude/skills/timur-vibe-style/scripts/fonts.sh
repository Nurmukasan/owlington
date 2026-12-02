#!/usr/bin/env bash
# fonts.sh OUTDIR -> OUTDIR/rubik-900.ttf (Rubik Black, Latin + Cyrillic merged) for the subtitles.
# npm registry is reachable from the sandbox; fontsource ships subsets as woff, libass needs ttf.
set -e
O=${1:-fonts}; mkdir -p "$O"; T=$(mktemp -d)
(cd "$T" && npm pack @fontsource/rubik --silent >/dev/null && tar xzf fontsource-rubik-*.tgz)
pip install -q fonttools >/dev/null 2>&1 || true
python3 - "$T" "$O" <<'P'
import sys
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
T,O=sys.argv[1],sys.argv[2];outs=[]
for sub in ['latin','cyrillic']:
    f=TTFont(f'{T}/package/files/rubik-{sub}-900-normal.woff'); f.flavor=None; p=f'{T}/{sub}.ttf'; f.save(p); outs.append(p)
Merger().merge(outs).save(f'{O}/rubik-900.ttf'); print(f'{O}/rubik-900.ttf  (family name: "Rubik Black")')
P
