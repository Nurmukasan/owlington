# Universe #10: "60 days, all four parts, the optimal way — no magic". The classic Timur format (all-60 is the template).
# The realistic evidence-based plan: a full mock first (the map), learn the marking criteria (vocabulary is 1 of 4; Task 2 = 2x Task 1),
# 4 h a day, every skill every day, the hardest (writing) in the morning, a full mock once a week, a day off, 8 h of sleep;
# per-skill technique (listening: re-listen with the transcript, distractors; reading: questions first, paraphrases;
# writing: one essay a day on a 4-paragraph plan; speaking: record 2 min and listen back; words as phrases in spaced repetition);
# twist at day 30: writing stuck at 5.0 — 30 essays nobody checked; Margaret (the Edinburgh teacher, on a video call) checks two a week:
# he never answered the question -> rewrite every essay -> 5.5, 6.0, 6.5; last 10 days: dress rehearsals at 9 am, nothing new 2 days before.
# Result: L 7.5, R 7.5, S 7.0, W 6.5 -> 7.125 -> 7.0 (from 5.5). Honest: +1.5 in two months is a lot; more = magic.
# Pronunciation rules: never list the four skills in one breath; IELTS is «а́йлтс»; stress marks on the skill names.
import json
A = '7c2133e5-68ab-511f-9aed-9a67664382b1'; TIM = 'b847bc29-f184-583a-8ad9-d1f1e16d1a60'; EXAM = '3811e986-0891-47cf-a1f5-78a1d62a547a'
MAR = '64cf4f1a-61c8-5938-9aea-83d12b2e1d13'   # Maeve: Margaret, the retired teacher from Edinburgh
N = ("[intense, gripping, fast] Занимаешься каждый день — а балл не растёт? [deadpan] Тимур тоже застрял. [engaging, brisk] Вот его план на шестьдесят дней — с пяти с половиной до семи по а́йлтс. [dramatic, lower] И ошибка, которая чуть всё не испортила. "
"[engaging storyteller, crisp clear diction, brisk pace] День ноль. Первым делом — не учебник, а полный пробный экзамен. С таймером и за один присест, как настоящий. "
"[deadpan] Общий — пять с половиной. Слабее всего — письмо: пять. "
"[explaining, clear] Потом — разобраться, за что ставят баллы. Письмо и спи́кинг оценивают по четырём критериям, и словарный запас — только один из них. "
"А второе задание в письме весит вдвое больше первого. "
"[determined] План: четыре часа в день. Каждый навык — каждый день. Утром, на свежую голову, — самое трудное: письмо. "
"Раз в неделю — полный пробник. В воскресенье — отдых. [warm] И восемь часов сна: память закрепляется ночью. "
"[engaging, brisk] Ли́снинг: тест — и сразу ещё раз, уже с текстом. Так видно ловушки: часто сначала звучит один ответ, а потом его исправляют. "
"[engaging, brisk] Ри́динг: не читать всё подряд. Сначала вопросы, потом ищешь в тексте тот же смысл, но другими словами. "
"Письмо: одно эссе в день, по плану из четырёх абзацев. "
"Спи́кинг: две минуты на диктофон — и обязательно переслушать. "
"[deadpan] Двенадцать «эм» за две минуты. Теперь понятно, что чинить. "
"[engaging, brisk] А новые слова — не списком, а фразами из сегодняшних текстов, в карточки с повторением. "
"[excited] День тридцатый. Ли́снинг — семь! Ри́динг — шесть с половиной. Спи́кинг — шесть. [deadpan] А письмо — снова пять. "
"[surprised] Тридцать эссе — и ноль прогресса. Почему? Их никто не проверял. Тимур повторял свои же ошибки и только закреплял их. "
"[determined] Он нашёл преподавателя: два эссе в неделю — на проверку. "
"[thoughtful, clear] Спрашивали про транспорт, а он писал про экологию вообще. Теперь каждое эссе — переписать по замечаниям. Без обратной связи практика закрепляет ошибки. "
"[excited, building momentum] Пробник каждую неделю. Письмо: пять с половиной. Шесть. Шесть с половиной. "
"[calm] Последние десять дней — генеральные репетиции: весь экзамен в девять утра, как в настоящий день. А за два дня до — ничего нового. Прогулка и сон. "
"[suspense] Результат. Ли́снинг — семь с половиной. Ри́динг — семь с половиной. Спи́кинг — семь. Письмо — шесть с половиной. [excited] Общий — семь! "
"[warm] Полтора балла за два месяца — это очень много. Обещают больше? Это уже магия. "
"[thoughtful] Рецепт без магии: пробник, критерии, каждый навык каждый день, проверка письма — и сон. "
"[playful, warm] А какой навык проседает у тебя? Пиши в комментах — сова подскажет, с чего начать.")
D = {
 'trap':  [(EXAM, "[clear, neutral, like an exam recording] The workshop is on Tuesday... oh, sorry, I mean Wednesday.")],
 'um':    [(TIM, "[nervous, hesitant, many filler words, long pauses] So, um... my hometown is, um... quite, um... big. And, um... yeah.")],
 'tutor': [(MAR, "[kind but direct, warm older Scottish teacher] Your English is fine, dear. But you didn't answer the question.")],
 'exam':  [(EXAM, "[calm, friendly British examiner] So, tell me about your hometown."),
           (TIM, "[confident, fluent, natural, relaxed] Well, it's a mid-sized city by a river, and what I love most about it is the old park in the centre.")],
}
req = [{'index': 0, 'params': {'model': 'elevenlabs_v4', 'prompt': 'Narration: Timur, 60 days, the optimal plan', 'stability': 0.4, 'dialogue': [{'text': N, 'voice_type': 'preset', 'voice_id': A}]}}]
for i, (k, lines) in enumerate(D.items(), 1):
    req.append({'index': i, 'params': {'model': 'elevenlabs_v4', 'prompt': 'Dialogue line: ' + k, 'stability': 0.45, 'dialogue': [{'text': t, 'voice_type': 'preset', 'voice_id': v} for v, t in lines]}})
for r in req: r['params']['folder_id'] = 'abd74583-6d81-4494-b1aa-1af6d76451f5'
json.dump({'requests': req, 'keys': ['narr'] + list(D)}, open('audio/requests.json', 'w'), ensure_ascii=False, indent=1)
open('script.txt', 'w').write(N)
import re
print('words', len(re.sub(r'\[[^\]]*\]', '', N).split()))
