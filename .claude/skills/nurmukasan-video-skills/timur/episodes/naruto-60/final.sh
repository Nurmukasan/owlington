# final render + mix (run in the sandbox from ~/what-if/naruto): ALWAYS rebuild the edit first — the build copies the plates into
# edit/media, so a plate re-rendered after the last build is silently ignored by the render
set -e
cd ~/what-if/naruto/edit && mkdir -p renders
higgsedit build edit.jsx > build.log 2>&1
higgsedit render . --out renders/raw.mp4 --quality final > renders/final.log 2>&1
cd ~/what-if/naruto
# music: the user's "Wind" (it has vocals) at 0.36 -> about -22..-26 dB under the narration after the sidechain duck
ffmpeg -y -v error -i edit/renders/raw.mp4 -i voice_x.wav -i sfx.wav -i music.wav -filter_complex "[1:a]aresample=48000,asplit=2[v][vsc];[3:a]aresample=48000,volume=0.36[m0];[m0][vsc]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[m];[2:a]aresample=48000,volume=0.38[s];[v][s][m]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart edit/renders/final.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 edit/renders/final.mp4
ls -la edit/renders/final.mp4
