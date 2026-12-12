# final render + mix (run in the sandbox from ~/what-if/loop1). The build copies plates into edit/media, so it always runs first.
set -e
cd ~/what-if/loop1/edit && mkdir -p renders
higgsedit build edit.jsx > build.log 2>&1
higgsedit render . --out renders/raw.mp4 --quality final > renders/final.log 2>&1
cd ~/what-if/loop1
# SFX: soft bells, low-passed at 5 kHz, at 0.26 (the user: the old square-wave effects hurt the ears)
# the user's «time resumes» jump sound and the alarm clock (fx2.wav, written at half scale) at 0.72, the jump sound as loud as the voice
# the user's «To Be Continued» sound (meme.wav) as mix.py levelled it; the soundtrack 3 dB louder than v2 (0.45, the user: «чуть громче»)
# the soundtrack at 0.45: about -24 dB under the narration after the sidechain duck, -16 dB at the results swell
ffmpeg -y -v error -i edit/renders/raw.mp4 -i audio/voice.wav -i sfx.wav -i music.wav -i fx2.wav -i meme.wav -filter_complex "[1:a]aresample=48000,asplit=2[v][vsc];[3:a]aresample=48000,volume=0.45[m0];[m0][vsc]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[m];[2:a]aresample=48000,lowpass=f=5000,volume=0.26[s];[4:a]aresample=48000,volume=0.72[f];[5:a]aresample=48000[mm];[v][s][m][f][mm]amix=inputs=5:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart edit/renders/final.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 edit/renders/final.mp4
ls -la edit/renders/final.mp4
