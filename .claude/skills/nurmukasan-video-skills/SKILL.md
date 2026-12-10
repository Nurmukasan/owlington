---
name: nurmukasan-video-skills
description: Nurmukasan's Owlington video playbook — how to make the "Что если…" IELTS pixel-art shorts (TikTok/Reels, 2-2.5 min) exactly like the Katya "one week before IELTS" episode the user loved - script & directing, voices, AI pixel-art stills with varied camera angles, Kling camera-motion clips on a budget, higgsedit edit with the lilac UI kit, karaoke captions, 8-bit SFX, safe zones, render/upload, covers, plus the user's standing rules (comment replies, Telegram, book recommendations). Use for any new Owlington video, cover, episode description or comment reply.
---

# Nurmukasan video skills — Owlington «Что если…»

The reference episode: **«Что если до IELTS осталась всего неделя?» (Катя, 2:21)** —
https://d2ol7oe51mr4n9.cloudfront.net/user_3KxFmbQfyWKL3YsBolHSttAGFiE/0ddeecb1-ceaf-4602-a45c-91bdc10e689d.mp4
The user's verdict: «вот можешь же когда хочешь… сохрани стиль, озвучку, директирование, движение камеры — всё». Every new video matches this level or beats it.

Code template (copy, then rewrite the episode-specific parts): `template/` next to this file
(`scripts/mk.py shots.py words.py assemble.py times.py captions.py sfx.py`, `edit/lib.jsx ui.jsx edit.jsx sc.example.jsx`).

---

## 0. Standing rules about the user (always)

- Reply in **Russian**. The user gave blanket permission («разрешаю тебе всё, не проси меня больше») — act, don't ask, except for spending above the budgets below.
- Brand: **Owlington | IELTS по ночам**. TikTok/Instagram `owlington.fm`, Telegram channel **owlingtonedu** (t.me/owlingtonedu).
- Owl mascot is in every video (the series motto: «всегда есть сова»). Katya's owl wears a **pink bow**.
- **Comment replies** (TikTok/IG): sound like a real person — short, casual, lowercase ok, light slang, at most 1 emoji (none if the user says «без эмодзи»). No `**`, no `•`, no polished "AI" phrasing or em-dash lists. One recommendation per reply.
- **Book recommendations: only books from our Telegram channel**, always mention «в нашем тгк owlingtonedu». Current list: B1 — The Wonderful Wizard of Oz, Peter Pan, Alice in Wonderland; B1+ — The Adventures of Sherlock Holmes, Treasure Island, Around the World in Eighty Days; B2 — The Hound of the Baskervilles, The Time Machine, The War of the Worlds.
- «Где найти Маргарет / носителя» → Slowly (letters), HelloTalk, Tandem.
- Price questions: «цена зависит от ваших целей, можно записаться на бесплатную консультацию».
- Never promise things that aren't real; the stories are fiction (profile is labelled AI) — never sell a course with Timur/Katya results as real.
- Never put model names/IDs into anything published.

## 1. Budget (the user feels credit spend)

| item | price | per episode |
|---|---|---|
| gpt_image_2_6 still 9:16 | 0.75 | ~45-50 stills incl. re-dos ≈ 35-40 |
| Kling 3.0 **pro**, sound off, 9:16 | 1.75 / s (3 s = 5.25, 4 s = 7, 5 s = 8.75) | **≤ 70-80 total** — ~10 clips |
| ElevenLabs v4 narration + lines + 2 takes | ~25-40 | |
| **Episode total** | **≈ 150-160** | ask before going over |

Don't animate every shot ("не все кадры должны двигать камерой туда-сюда"). ~10 hero clips; everything else is a still with a different camera angle + an edit-camera move. Check `balance` before and after.

## 2. Story & directing (what made it work)

Length 2:20 (±5 s). Structure (Katya episode, times in brackets):
1. **Hook ≤ 3 s** — the question as a big title + a ticking number (`168:00:00`), heroine in shock, camera push-in clip, heartbeat SFX.
2. **Who + stakes** (3-17 s) — name tag, level bar (B2→C1), the bad mock as a red stamp, «moks решено 40+», friends prepared for months vs she worked in a café and helped mum with brothers → empathy.
3. **Twist of pain** — friend's voice message (waveform UI), heroine doesn't answer («Прочитано · 23:48»).
4. **Decision** — holidays; planner items struck through on the words; phone into the drawer; «7 дней = 168 часов»; hero shot (bun + pencil, low angle, orbit clip); her own line «Ладно. 168 часов. Поехали.» → HUD appears.
5. **Teaching, concrete and correct** (36-80 s) — Rule №1 «старые методы уже не работают» (no 100 words/day) → «ты учишь не английский, а экзамен» → the 4-part structure board; Rule №2 «не трать последнюю неделю на writing» + growth-speed chart; paraphrase with a real example; essay template; 20 min speaking aloud; the daily schedule; sleep = study + glowing brain with blue neurons (short → long memory).
6. **Low point** (87-99 s) — mock barely moves, she cries at night in the rain (clip through the rainy window), mum with tea + hug, the owl snuggles.
7. **Montage up** — mock bars 6.0 → 6.5 → 7.0, rest day (park), «никаких моков, сон в 22:00».
8. **Exam** — dolly clip down the exam hall, «каждая часть, каждая ловушка», speaking dialogue in English.
9. **Reveal** — result card fills row by row with a drumroll, OVERALL slam + confetti clip + fanfare.
10. **Message + CTA** — «Неделя — это не конец… пойми структуру → высокий балл», «Сколько дней до IELTS у тебя? Пиши в комменты ↓», Owlington logo, owl wink clip.

Rules: ~3.5 s per shot on average, cut **0.08 s before** the word that starts the next beat; every beat has one on-screen element (card/chip/number) synced to its word; no scene for the sake of a scene; check logic (time of day, location, who is present, numbers add up: IELTS overall = mean of 4, .25 → .5, .75 → next whole).

## 3. Characters & look (AI pixel art, gpt_image_2_6)

- Style: crisp detailed 16-bit pixel art, hard pixel edges, flat 2-3 tone shading, cosy night/lavender palette, **correct proportions — nothing stretched**, every object instantly recognisable, **no text/letters/numbers inside the image** (all text is UI in the edit).
- Order: (1) **character sheet** (16:9, 3 variants, pick one) → (2) **master room** wide shot with the heroine (2 variants) → (3) all shots with `image_references = [sheet, master room]` (job ids work as media ids) using the `PRE` prefix in `template/scripts/shots.py`.
- **Vary the camera angle every shot**: wide establishing, over-the-shoulder, top-down, low-angle hero, extreme close-up, side profile, through the rainy window, from the back of a hall, POV hands with phone.
- Leave blank surfaces for overlays (empty phone screen, empty laptop screen, blank sheet on the cork board).
- Out-of-room scenes: add «the location is different», forbid the owl/heroine when they shouldn't be there, state daylight/morning for exams.
- Review contact sheets (`montage … -tile 5x2`) and regenerate every frame with a logic error. Katya fixes: owl in friends' classroom, moon in a morning exam hall, speaking test in her bedroom, a person inside the brain shot.

Saved assets (Higgsfield ids):
- Katya + owl-with-bow sheet job **0c0dc3e9-e75f-4734-81bc-1773185e6c66**; Katya's master room job **5fa2c93f-b55e-4d12-a3ad-4dc8cd3c3f9b**.
- Series owl mascot media **3075ad85-4c10-4568-b595-f584af2b3438**; Timur listening frames media **b4faf92b-98a9-4f25-998b-9509f5ce2ead** (room) and **f27e37a8-553f-4ea6-97ed-a341be462030** (close-up); Writing cover job **7e836168-3ef1-48cd-9978-f24d825cdcba**.
- Katya: very pretty, sweet, polite 19-y-o; long wavy chestnut hair, lilac star hair clip, big brown eyes, rosy cheeks, lavender oversized sweater + white collar, jeans, white sneakers. Owl: brown, cream face, big yellow eyes, ear tufts, pink bow.

## 4. Camera motion clips (Kling 3.0 pro)

`generate_video_batch` items: `{model:'kling3_0', mode:'pro', sound:'off', aspect_ratio:'9:16', duration:3|4|5, medias:[{value:<still job id>, role:'start_image'}], prompt, use_unlim:false}`.
Prompt = one camera move + one small action + this suffix:
`Keep the exact crisp 16-bit pixel-art style, colours and character designs of the start frame; no morphing, no extra limbs, no text, smooth natural motion.`
Moves that worked: fast dramatic push-in (hook); slow dolly forward with slight arc (room intro); low-angle crane up + slight orbit (decision hero shot); slow orbit with blue pulses travelling (brain); slow push-in through rain on glass (crying); gentle drift close-up (owl snuggle); dolly down the aisle (exam hall); quick swoop + slight rotate with confetti (result); slow push-in + wink (CTA owl); sideways slide with golden light sweep (montage).
**Double-check the start_image id is the intended still** (one clip got the wrong frame). Inspect frames at 10/50/95 % — use only the clean part (the jump clip morphs at the end → used the first 1.9 s). Re-encode for the edit:
`ffmpeg -i in.mp4 -vf "scale=720:1280,setpts=K*PTS" -an -c:v libx264 -crf 16 -pix_fmt yuv420p -r 24 clips/name.mp4` (K > 1 slows a short clip to fit).

## 5. Voices & audio (ElevenLabs v4 via Higgsfield)

| role | voice | id |
|---|---|---|
| Narrator (female, chosen by the user) | Nadine | 165d9309-bb17-56ff-964a-5d6a38dab92f |
| Heroine (young, sweet, RU + EN) | Chloe | e9cfbbf0-4476-46be-b396-596eb774b165 |
| Mum | Elena | ca83ca7f-c186-493d-bd69-0d765fa861b2 |
| Friend (voice message) | Kiki | 2d51d9d0-b2a4-5e8b-9c63-f310adafd5f7 |
| British examiner | Imogen | 3811e986-0891-47cf-a1f5-78a1d62a547a |
| Old male narrator (Timur seasons) | Alexey | 7c2133e5-68ab-511f-9aed-9a67664382b1 |

- Narrator energetic in happy beats, calm and soft in sad ones — written as audio tags per sentence (`[sad, slow]`, `[excited, joyful]`, `[pause]`). Stress marks for English skill names in Cyrillic (`ли́снинг`, `ра́йтинг`); IELTS written `айéлтс`; levels `би-два`, `си-один`.
- ~340 words of narration → ~147 s natural → `atempo=1.24` → ~119 s, + ~20 s of character lines = 2:20. Generate **2 narration takes**, pick the cleaner one by whisper transcript.
- Pipeline (sandbox, `~/what-if/<ep>/audio`): download mp3s → `ffmpeg -i narr.mp3 -filter:a atempo=1.24 -ar 48000 -ac 1 narr_f.wav` → `words.py` → `assemble.py` (cuts only inside silences, inserts character lines, level-matches) → `voice.wav` + `timeline.json` → `times.py` (anchors, skips dash tokens) → `captions.py` → `sfx.py`.
- Final mix: `ffmpeg -i raw.mp4 -i sfx.wav -filter_complex "[1:a]volume=0.38[s];[0:a][s]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-15.5:TP=-1.2:LRA=11[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 out.mp4`.

## 6. Edit (higgsedit, 720×1280, 24 fps) — template/edit

- `Scene` = still with eased zoom/pan (`zoom:[a,b], pan:[x0,x1], panY:[y0,y1]`); `Clip` = video (`trimStart` = `from`). Vignette + soft dark band behind captions on top of the shots.
- **Gotchas** (all hit at least once):
  - `SHOTS`/`OVERLAYS` must be functions called inside compose (IMG/VID are filled first).
  - Every nested `<Layer>` must end inside its parent: `dur = parentDur - at`. `Layer` clamps negative `at`.
  - Only one opacity track per layer (DayCard: offsetY + one opacity keyframe list).
  - Vector paths (pixel icons, owl head sprite) vanish in layers that **scale** or move **up/left** → use `popSlide` (moves down) for anything with icons; `popScale`/`slam` only for rects + text.
  - `<frame>` can't sit inside `<row>`; text has no background; supported: rect `radius`, `strokeColor`, linear/radial gradients; text `strokeColor`/`shadow`.
  - Press Start 2P: `→ ↓ × ■ · ~ №` work; `≠ ✓ ✗ ☀ ☾` and emoji don't.
  - Undefined `T[key]` → «duration must be a finite number» (add the anchor to times.py).
- UI kit (`ui.jsx`): lilac/pink palette, rounded panels with shadow + highlight line, tabs, chips, **HUD** (day N/7 pips + hours left + mock), Title, DayCard, RuleCard, karaoke `Caption` with speaker tab (КАТЯ pink, МАМА mint, АНЯ · ГОЛОСОВОЕ yellow, EXAMINER sky). Episode cards in `sc.example.jsx`: CEFR bar, chat with voice-message waveform, struck planner, IELTS structure board, growth chart, paraphrase cards, essay template, schedule, brain labels, progress bars, results report, OVERALL slam, CTA + logo.
- Hide the HUD in emotional/full-screen moments (crying, mum, brain, speaking test).
- **NEVER cover the heroine's face or the key action (the user's #1 complaint).** Don't shrink the panels — move them. Before placing any card, look at the still/clip frames and find where the face is, then put the card on a free area: wall/window above the head (y 124-360 when the HUD is hidden or the head is low), or desk/legs/floor below the chin (y 560-860). Clips move (orbit/jump) — check frames across the whole clip. Final placements in Katya v4 (measured): hook timer → under the title (y 282, the push-in brings her face to y 540-800); level bar → wall above her head (y 236); plans list → compact card at the top (y 124-300, face y 525-645); «168 ЧАСОВ» in the bun shot → legs/floor (y 580, chip y 756); «100 слов» → wall (y 222-322); growth chart → compact at the top (y 150-340, HUD hidden for those 2 s); rule №2 → y 660; paraphrase → y 568-850; schedule → compact low (y 622-858); sleep chip → blanket (y 720); mock 6.0 → laptop (y 660); progress bars → low (y 656-846); park chips → small, left of her (x 60); results → compact at the top (y 124-374); OVERALL 7.5 → legs (y 650); ending cards → above her head (y 130/246). If a card must sit where the face is, reframe the still so the face leaves the shot (essay: zoom 2.0 on the notebook).
- A card must not hide the action it describes (plans card ends at the drawer cut so the phone-into-drawer is visible).
- The user allows **resizing** cards (smaller is fine) — a visible face beats a big card.
- **Measure the face across the WHOLE shot, on frames WITHOUT overlays**: build a copy of the edit with only `SHOTS()` (no OVERLAYS/CAPTIONS), render each shot at start+0.08 / middle / end-0.08 with a red line every 100 px, read the eyes→chin y-range in every frame (clips push in/orbit, Ken-Burns zooms move the face down). Then place each card fully outside the union of those ranges. Also check the **captions** (tab y 822, text y 872-960) against the face: extreme close-ups and low framings put the mouth there — reframe the still (pan/zoom) or regenerate it with «face in the UPPER half, eyes at ~32 % from the top» (Katya v4: new `eyes2` still; calendar shot reframed so her face sits at y 580-700).
- **Measure, don't guess** (guessing from small thumbnails failed three times): render the frame with `higgsedit frame . <t>`, draw a red line every 100 px (PIL), look at it at ≥ 220 px wide and write down the face's y-range for every shot. Close-ups put the face much lower than expected (Katya with the book: face y 500-820, at the desk: 495-610). Then place the card fully outside that range; if only the top is free, hide the HUD for those seconds and put the card at y 150 (growth chart).
- Final check before render: a grid sheet of every shot that has an overlay — every face visible, nothing in front of eyes/mouth.

## 7. Safe zones (TikTok + Instagram) — mandatory

720×1280: text/panels inside **x 56-664**; nothing important above **y 120** (HUD starts at 128); captions **centred** at **y 872** in a 540-px row (x 90-630, centre 360 — the user wants them exactly centred, not shifted left); keep the right column (x > 610) free of text from y ≈ 600 down (TikTok buttons); IG grid shows the centre 3:4 — the cover's title must fit it.

## 8. Render, verify, deliver

1. `higgsedit build edit.jsx` → contact sheets `higgsedit sheet . --times … --cols 8` for the whole timeline; fix overlaps, faces, logic.
2. `higgsedit render . --quality final --out renders/raw.mp4` with sandbox `size:"xl"`, `background:true` (~3 min).
3. Mix SFX (above) → `ffmpeg -i mix.mp4 -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -movflags +faststart -c:a copy final.mp4` (~50 MB).
4. Spot-check frames inside every clip in the final file.
5. `media_upload` (video/mp4) → PUT with retry (got HTTP 520 once; `--upload-file` retry worked) → `media_confirm` → `register_what_if_result` → `show_result` → send the cloudfront link.
6. Report: plot beats, what moves, credits spent / balance left; offer description + cover.

## 9. Covers & descriptions

- Cover the user liked: AI flat pixel art (same style, no neon glow/gloss), big yellow pixel title with dark outline + red shadow (e.g. «60 ДНЕЙ / ТОЛЬКО LISTENING»), white-on-dark score badge («5.0 → 9.0»), the hero centre, owl present; **exact Owlington logo small in the top-left corner** — render it from the site sprite (`OWL_HEAD` from `src/scene/sprites.ts`) + Fraunces 650 (SOFT 100, WONK 1), colour #fff1c9, via Playwright in the sandbox (`NODE_PATH=$(npm root -g)`), never redraw it by hand.
- Description: 1-2 short lines with a hook + score jump, «книги и материалы бесплатно в тг: owlingtonedu», 5 hashtags incl. `#ielts #английский #higgsfield` + the skill hashtag.

## 11. Timur format (code-drawn pixel art, ~4-5 credits per episode) — `timur/`

The cheap format: every frame is drawn with code (no image/video credits), only the ElevenLabs voice costs (~4 credits for narration + 3 character lines).
- Pipeline in `timur/` (see its README): `plates/` pixel library (Boy=Timur, Owl, Jake, Examiner, Mom, Teacher, sets), `edit/` higgsedit UI kit, audio + caption + SFX scripts. Per-episode files in `timur/episodes/<ep>/` (vocab-60 is the newest, use it as the template).
- Sandbox setup: `git clone -b <branch> https://github.com/Nurmukasan/owlington.git owl`, copy `timur/plates/*`, `timur/edit/{lib,ui,ui3}.jsx`, the episode files, download Press Start 2P from google/fonts into `<ep>/fonts/` and `~/.fonts`. Then `higgsedit build plates.jsx` and `./dump.sh $(node keys.mjs)` -> `plates/out/*.png` -> `edit/plates/`.
- Audio: Alexey narrator, `ffmpeg -af atempo=1.2` -> `narr_f.wav`; whisper (`audio/asr.py`), `audio/assemble.py` inserts character clips at silence midpoints and starts the voice at 0.02 s (no lead-in silence); `times.py` (anchors; mode 'x' for mid-sentence cues), `captions.py` (number phrases merged before chunking, max ~2 lines), `sfx.py`.
- Fixes the user asked for (vocab-60 has them all): title + voice on frame 0 (HookTitle without pop-in), HUD at x 56 y 128 and stats panel x 404-640 (safe zone), captions centred x 90-630 at y 872, **camera guard** `Sc` in sc.jsx keeps every face bottom at y <= 800 (FB table = face bottoms measured on the plates by skin colour #f2c29b), overlays only above the faces, nothing text-like in the right column below y 600. Verify by measuring skin rows on rendered frames, not by eye on thumbnails.
- Review pass the user expects: one frame per second over the WHOLE video in 6x3 contact sheets, and look for "mini moments": props floating in the air (a card must overlap what it rests on and get tape), characters without legs not hidden behind a desk/table, extras' faces under the captions, overlays covering the owl on the window sill (room plates: keep x 460-570 / y 320-490 free), notes staying on screen after their line, cuts lagging the caption by 0.08 s.
- Metaphor scenes get a real set, not UI boxes on an empty sky: e.g. vocab-60 «слова = кирпичи, речь = дом» is the `lot` plate (sunset building site, crane, fence, wheelbarrow of mortar, owl in a hard hat) + `HouseWorld` in ui5.jsx (word-bricks fly from a heap into the wall, the rest drop in, mortar = grammar, lit windows = practice, then mortar and lights go and the house collapses into a bigger heap) — all in camera space.
- Numbers/counters never float loose on a busy set: put them on a dark bordered panel (`Counter` in ui5.jsx) aligned to the left column x 70 like the chips, or exactly centred under a centred title — never in between.
- Anything that belongs to the picture (a falling card that lands on a pile, words on a blackboard, a prop that touches the set) goes into `Scene`'s `world` prop — it lives in plate coordinates and moves with the camera zoom/pan. UI (titles, chips, HUD, captions) stays in `children`. Never aim a landing spot in screen coordinates while the camera zooms: the desk/pile top moves and the prop ends up in mid-air or vanishes in the middle of the furniture.
- When the user says «как в прошлом формате» they mean exactly this: code pixel art + HUD/stats + chips + counters + karaoke captions + 8-bit SFX. No AI illustrations, no new gimmicks (hours-16 lost two rounds to that). "Graphics via Higgsfield" meant UI graphics (charts, counters), not scenes.
- Lessons from hours-16 (the user flagged each one): energy drinks stand side by side, never stacked, and must read at a glance (black can, silver lid with a tab, neon-green bolt — `canUp/canDown/canCrushed` in its plates.jsx); a sleeping Timur is the front-view `mode:'sleepdesk'` pose (head on folded arms, closed eyes, headphones), never a grey blob; a state change keeps the object (the owl switches the lamp OFF: `deskFront({ lit: false })` darkens the shade and the room, the lamp and every desk prop stay).
- The cold open punches in (zoom 1.2): the sill owl then sits at screen y ~270-360, right behind the hook titles — no sill owl in the hook plates. Wide cards (PowerUp, 580 px) cover the sill owl too: use the 380-px `RuleCard` on the left column (hours-16 ui6.jsx).
- The hook counter must land exactly on the spoken number: `Counter` with `times` (hours-16 ui6.jsx) rolls 16 values that speed up and punch + flash on the last one; the times come from `T.roll` in times.py and sfx.py ticks on the same times (coin + thud on the landing). Lines of a score card appear on each spoken skill name (anchors L0/R0/W0/S0), the stamp on «везде пять». Whisper can return a zero-length word (e.g. "writing" 14.88-14.88): times.py moves its start right after the previous word.
- «спи́кинг» inside a list of the four skills came out as «спайкинг» (whisper wrote "spiking"; grammar-60, the user noticed). Don't list the four skills in one breath — say «по всем навыкам — пять», or read them one per sentence; after every narration grep the whisper text for English spellings of the skills (spiking, lisning...) and re-record that sentence before building.
- IELTS in a Russian narration: write «а́йлтс» (stress mark on а). «айе́лтс» came out as «аэлтс» (whisper heard «каелс») and the user noticed at once. Listen to/ASR-check the first sentence before building on a narration; a single wrong line can be re-recorded and spliced in with `audio/fix_line.py` (hours-16) without moving the timeline.
- Motivational music: one tense cue for the grind half (fades out before the twist), one rising cue aligned so its peak lands on the overall score (hours-16 mix.py), ducked under the voice with sidechaincompress.

## 10. Episode history

Timur 60 days: Reading R 8.5 → overall 7.0; Speaking S 8.0 (L7 R6 W6) → 7.0; Writing W 8.0 (R6 S6 L5.5) → 6.5; Listening L 9.0 (S8 R6.5 W6) → 7.5; Vocab-only (universe #5, 3000 words): R 6.5, L 5.5, W 5.0, S 5.0 → 5.5 (lesson: words need sentences, listening and speaking out loud). Final video v5 media 37e5b10c-10d3-4602-b4a5-579f96b0bb52 (new house scene; v4 e9433219; Higgsfield project «Owlington videos» abd74583-6d81-4494-b1aa-1af6d76451f5), 1:46 (v3 5b4cfe56: counters floated half-way; v1 0546fb35: card floating over the owl; v2 94d8cc1e: falling cards vanished mid-desk because they were in screen space while the camera zoomed).
Timur 16 hours a day (universe #6, `timur/episodes/hours-16`): day 0 everything 5.0 → 16 h/day, 5 h sleep: week 1 mock 6.0, week 2 6.5 + energy drinks, week 3 the same page three times, day 30 asleep in the mock listening → 5.0 again (480 h, zero progress) → the owl switches his lamp off, new rule 8 h/day (50 min + 10 rest, 8 h sleep, a walk every day) → day 40 6.5, day 50 7.5 → L 8.5, R 8.5, W 7.0, S 8.0 → overall 8.0 (moral: не часы, а качество; отдых = подготовка), 1:50. Final video v2 media 315fabcd-b6c7-44b5-9501-522613e593c7 (first line re-recorded: «айе́лтс» had come out as «аэлтс»; v1 22e7523c; project «Owlington videos»). Spent 54.58 credits (incl. 0.46 for the re-recorded line), only ~25 of them in the video (narration 9.43, music 13.09, 3 character clips 2.53); the rest went on AI scenes/UI art and two narrations that were thrown away — next time write the classic-format script first and generate the voice once.
Timur grammar only (universe #7, `timur/episodes/grammar-60`): 40 exercises/day, 2400 in total, all 12 tenses, test 90 %, day 30 mock Writing 6.0 with no tense mistakes, then the mock Speaking freezes (he picks a tense for every sentence) → twist: grammar is one of four criteria (25 %) in Writing and Speaking and is not marked on its own in Listening/Reading; «грамматика — скелет» (school skeleton set) → W 6.5, R 5.5, L 5.0, S 5.0 → overall 5.5; advice: 20 min of rules a day, then 3 sentences aloud, in the essay, find it in a text. 1:47, media 1196822c-351c-4361-9571-4dc7cf65f98b (project «Owlington videos»). Spent ~11 credits (narration + 2 character lines), music reused from hours-16. Timur's speaking line came out with a repeat: cut with `audio/trim_speak.sh` before assemble.py.
Timur TV series only (universe #8, `timur/episodes/series-60`): 3 episodes/day, 180 total — RU subtitles days 1-20 (laughs at every joke, reads it in Russian; day 20 mock L 5.0 = day 0) → twist: with RU subtitles the brain reads, not listens → EN subtitles 21-40 (1.5 h per episode, phrase notebook; day 40 L 6.0, R 6.0) → no subtitles 41-60 (half at first, day 50 laughs before the laugh track) → Jake's call: understands all, freezes on his own answer → L 8.0, R 6.0, S 6.5, W 5.0 → 6.5 (the user raised L and S; result block re-recorded with `audio/splice_results.py`); answer: understand yes, speak halfway, write no; tips: EN subtitles, repeat aloud, 5 phrases an episode. Cold open on the sitcom screen itself (title over the laptop screen), spoiler stamp «60 СЕРИЙ ВПУСТУЮ». Subtitles on the laptop are `world` text on the screen's bottom band; cards on the sitcom screen stay above the friends' heads (y 248-368). 1:54, final v2 media 5c54fa68-a829-4640-83c6-ddc2502163ad (v1 db76ee25). ~13 credits (narration + 2 lines); music reused (courtroom chiptune + hours-16 rise) — a new music generation was blocked without explicit approval.
  v3 (user feedback): never say «русские субтитры» — «на родном языке»; each stage is a different show with a nod to a popular one (Друзья → Шерлок (UK accent) → Во все тяжкие + Игра престолов), IELTS-listening accents fact (UK/USA/AUS), exam joke «Winter is coming.» (frost + snow), how-to-watch ladder, CTA «Какой сериал помог тебе?». Shows on the laptop = AI pixel stills (gpt_image_2_6, 4:3) fitted into the CLASSIC frontal screen plate with `plates/screen.py`; the GoT still animated in Kling (only dragon/snow/torches, used 1-5 s) and composited frame by frame. An over-the-shoulder perspective laptop was tried and the user hated it («ноут огромный, Тимур крошечный, формат не меняй») — keep the classic shots. 2:32, media e532e2ce-574e-4d56-9dad-5bc8ef85908e.
  v4 (viewer feedback): cold open «Say my name.» with Timur as Heisenberg (yellow hazmat suit, respirator, glasses, goatee) + a low sting; «Вы ещё смотрите?» popup on «по три серии в день»; binge montage line (separate narrator clip, captioned like narration) with 6 famous-scene stills on the laptop (Очень странные дела, Офис, Острые козырьки, Ведьмак, Бумажный дом, Уэнсдэй); Jon Snow look for «Winter is coming». Costumes drawn as code overlays looked weak («не похож») — edit the pixel plate itself with gpt_image_2_6 (plate as the only reference, «keep everything identical, change only his clothes/hair») and use the result as the plate. Keep the user's approved stills even if imperfect (they asked not to redo the Office still). 2:44, media 13cbb795-9529-47d6-be65-a19010a7506f.
Timur all four at once (universe #9, `timur/episodes/all-60`, the audience's most requested idea): rule of three — (1) literally at the same time: a one-man band (podcast in the ears, a book up in one hand, the essay with the other, retelling it to the owl), day 10 still 5.0, twist: the brain switches and loses up to 40 % of the time on the jumps (APA/Meyer); (2) Naruto's shadow clones (Kage Bunshin no Jutsu, Timur's own line; orange-and-black suit + a blue headband with an owl plate, focus lines, smoke puffs), one clone per skill in a 2x2 grid of cells (TL reading by the shelf, TR podcast on the bed, BR writing, BL talking to the owl on the desk), "the clones' experience goes to the original" → day 30 L/R 6.5, W/S 5.5, the speaking mock freezes ("be green... very green"): input (L, R) vs output (S, W) — new words come in but never reach the output; (3) one topic a day for all four: the word card SUSTAINABLE goes round the grid (read → heard → written → said, four pips, "ТВОЁ! ×4"); day 40 6.5 everywhere, day 50 7.0; day 60 clones are not allowed into the exam (poof at the door), the same examiner question answered fluently with sustainable/renewable → L 8.0, R 7.5, S 7.0, W 7.0 → 7.375 → 7.5; universe #4 (Listening only) also had 7.5 but Writing 6.0, and universities ask for "no band below 6.5" → only this Timur gets in. Moral: «всё сразу — не одновременно, а вместе»: one topic a day, 20 minutes each of reading, listening, writing, speaking. 2:16. ~14 credits (narration 11.04 + 4 lines); music reused (fun chiptune / grind drop on the jutsu shout / rise peaking on the overall).
  Lessons: higgsedit rejects a nested layer that outlives its parent AND keyframes that end after their layer («the chain ends at 0.5s but the node is only 0.42s long») — use `fit()` from all-60/edit/ui9.jsx for every nested layer and end keyframes at the fitted duration; `outlined()` draws every outline behind all fills, so a detail drawn over the torso (the hand sign) loses its outline — draw it as a small sprite with explicit ink pixels; keys.mjs must be depth-aware (the old regex counted nested `who:`/`puffs:` keys and shifted the plate indices); run `higgsedit build plates.jsx` once before `dump.sh`; in the sandbox `git pull` can hang — use `git fetch` + `git reset --hard origin/<branch>`; `register_what_if_result` is gone — upload, `media_confirm`, `show_result`; whisper wrote «Айлд» for «а́йлтс» in the full narration but the first 4 s alone transcribe as IELTS — check the head clip on its own before re-recording.
Katya one week: L 8.0, R 8.0, W 6.5, S 7.0 → 7.5 (mock 5.5 three months before; level B2-C1).
Next ideas the audience asked for: new heroes, «что если…» ideas tied to IELTS (только ИИ, только игры, сдать 5 раз подряд). Done: неделя до экзамена (Катя), сериалы, всё сразу.
