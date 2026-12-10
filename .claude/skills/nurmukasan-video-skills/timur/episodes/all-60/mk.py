# Universe #9: "Что если прокачивать все четыре навыка сразу?" — the classic Timur format (grammar-60 / series-60 are the templates).
# Rule of three: (1) literally at the same time — a one-man band, day 10 mock still 5.0 (the brain switches, up to 40 % of the time lost);
# (2) Naruto's shadow clones, one per skill — day 30: Listening/Reading 6.5, but the speaking mock freezes ("be green... very green"):
# new words come in through reading/listening (input) but never reach speaking/writing (output); (3) one topic a day for all four
# clones — a word is read, heard, written and said in one day -> day 60 (clones are not allowed into the exam, poof):
# L 8.0, R 7.5, S 7.0, W 7.0 -> 7.375 -> 7.5; universe #4 (Listening only) had 7.5 too, but Writing 6.0 fails "no band below 6.5".
# Pronunciation rules: never list the four skills in one breath; IELTS is written «а́йлтс»; stress marks on the skill names.
import json, re
A = '7c2133e5-68ab-511f-9aed-9a67664382b1'; TIM = 'b847bc29-f184-583a-8ad9-d1f1e16d1a60'; EXAM = '3811e986-0891-47cf-a1f5-78a1d62a547a'
N = ("[intense, gripping, fast] Что будет, если прокачивать все четыре навыка а́йлтс сразу? [deadpan] Спойлер: понадобятся клоны. "
"[engaging storyteller, crisp clear diction, brisk pace] Вселенная номер девять. Тот же Тимур. День ноль. Пробный экзамен: по всем навыкам — пять. "
"[excited] План: прокачивать всё сразу. [deadpan] И Тимур понял это буквально. "
"[fast, comedic] В ушах — подкаст. В руках — книга. Ручка пишет эссе. А вслух он пересказывает всё это сове. "
"[deadpan] День десятый. Пробный экзамен — снова пять. Тимур не запомнил ничего. "
"[surprised] Поворот: мозг не умеет одновременно слушать одно и читать другое. Он прыгает туда-сюда — и теряет на этих прыжках до сорока процентов времени. "
"[mischievous] Тогда Тимур вспомнил «Нару́то». "
"[excited, fast] Четыре навыка — четыре Тимура! Один читает. Второй слушает. Третий пишет. Четвёртый болтает с совой. "
"[playful] А опыт клонов, как в аниме, достаётся оригиналу. "
"[excited] День тридцатый. Пробный ли́снинг — шесть с половиной! Ри́динг — тоже! "
"[tense, slow] А потом — пробный спи́кинг. "
"[deadpan] Ри́динг-клон знал слово «sustainable». Но вслух его не говорил никто. "
"[thoughtful, clear] Слушать и читать — это вход. Говорить и писать — выход. Новые слова заходили, но до выхода не доходили. "
"[determined] Новое правило: одна тема в день — для всех четверых. Сегодня — экология. Первый читает статью и находит «sustainable». Второй слышит это слово в подкасте. Третий вставляет его в эссе. Четвёртый говорит вслух. "
"[warm] Четыре встречи за день — и слово уже твоё. "
"[excited, building momentum] День сороковой — шесть с половиной по всем. День пятидесятый — семь. "
"[playful] День шестидесятый. На экзамен клонов не пускают. Пуф — и весь опыт у Тимура. "
"[suspense] Результат: ли́снинг — восемь. Ри́динг — семь с половиной. Спи́кинг — семь. Ра́йтинг — тоже семь. [excited] Общий — семь с половиной! "
"[explaining, clear] В четвёртой вселенной Тимур качал только ли́снинг — и общий там тоже семь с половиной. Но ра́йтинг — шесть. А вузы часто требуют: ни один навык не ниже шести с половиной. Поступит только этот Тимур. "
"[thoughtful] Так что прокачивать всё сразу — можно. Только не одновременно, а вместе. "
"[warm] Клонов у тебя нет. Зато есть одна тема в день: по двадцать минут читаешь, слушаешь, пишешь и говоришь — про одно и то же. "
"[playful, warm] А какой навык отстаёт у тебя? Пиши в комментах. Сова проверит.")
D = {
 'band':  [(TIM, "[talking very fast, overwhelmed, losing track] Okay, so the podcast says... paragraph two... and in my essay... wait. What was I saying?")],
 'jutsu': [(TIM, "[shouting, epic anime battle cry, dramatic] Kage Bunshin no Jutsu!")],  # stability 0.3 (see below)
 'mock':  [(EXAM, "[calm, friendly British examiner] So, how can people protect the environment?"),
           (TIM, "[nervous, long awkward pauses, searching for words] Uh... people should... um... be green. Very... green.")],
 'exam':  [(EXAM, "[calm, friendly British examiner] So, how can people protect the environment?"),
           (TIM, "[confident, fluent, natural, relaxed] Well, I think we need more sustainable transport. And governments should invest in renewable energy.")],
}
req = [{'index': 0, 'params': {'model': 'elevenlabs_v4', 'prompt': 'Narration: what if all four skills at once', 'stability': 0.4, 'dialogue': [{'text': N, 'voice_type': 'preset', 'voice_id': A}]}}]
for i, (k, lines) in enumerate(D.items(), 1):
    req.append({'index': i, 'params': {'model': 'elevenlabs_v4', 'prompt': 'Dialogue line: ' + k, 'stability': 0.3 if k == 'jutsu' else 0.45, 'dialogue': [{'text': t, 'voice_type': 'preset', 'voice_id': v} for v, t in lines]}})
for r in req: r['params']['folder_id'] = 'abd74583-6d81-4494-b1aa-1af6d76451f5'
json.dump({'requests': req, 'keys': ['narr'] + list(D)}, open('audio/requests.json', 'w'), ensure_ascii=False, indent=1)
open('script.txt', 'w').write(N)
plain = re.sub(r'\[[^\]]*\]', '', N)
print(len(plain.split()), 'words,', len(plain), 'chars')
