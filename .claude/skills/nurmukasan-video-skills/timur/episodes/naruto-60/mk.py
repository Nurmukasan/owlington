# "Что если Наруто 60 дней готовился бы к IELTS?" — the all-60 idea (all four skills at once, shadow clones, input/output,
# one topic a day) with Naruto as the hero, drawn in Timur's sprite style, scenes in Konoha. Classic Timur format (code pixel art + HUD).
# Hook: he failed the academy exam three times (canon). Stakes: the Hokage must have IELTS 7.5 with no band below 7 (mirrors real
# university requirements, said at the end). Day 0: 4.5 (L 5.0, R 4.5, W 4.0, S 4.5). Day 30: L/R 6.5, W/S 5.0. Day 40: 6.5. Day 50: 7.0.
# Result: L 8.0, R 7.5, S 7.0, W 7.0 -> 7.375 -> 7.5, nothing below 7. Character lines are in English (Naruto: "Piece of cake!",
# "Dattebayo"; Shikamaru: "What a drag..." — his English-dub catchphrase), with a Russian translation on the bubbles.
# Pronunciation rules: never list the four skills in one breath; IELTS is written «а́йлтс»; stress marks on the skill names.
import json, re
A = '7c2133e5-68ab-511f-9aed-9a67664382b1'; NAR = '1ffcdbb3-078b-5491-959d-359e3021e917'; SHIKA = 'a7b8abe9-47f1-553e-a9df-87945a7e5bc8'; EXAM = '3811e986-0891-47cf-a1f5-78a1d62a547a'
N = ("[intense, gripping, fast] Наруто трижды провалил экзамен в академии ниндзя. А теперь у него шестьдесят дней на а́йлтс. "
"[explaining, brisk] Новое правило деревни Листа: Хокаге обязан знать английский. Общий балл — семь с половиной, и ни одного навыка ниже семи. "
"[deadpan] День ноль. Пробный экзамен — четыре с половиной. "
"[engaging storyteller, crisp clear diction, brisk pace] План Наруто: прокачать всё сразу. [deadpan] И он понял это буквально. "
"[fast, comedic] В ушах — подкаст. В руках — книга. Ручка пишет эссе. А вслух он пересказывает всё это своему кошельку-лягушке. "
"[deadpan] День десятый. Снова четыре с половиной. Наруто не запомнил ничего. "
"[surprised] Поворот: мозг не умеет одновременно слушать одно и читать другое. Он прыгает туда-сюда — и теряет на этих прыжках до сорока процентов времени. "
"[mischievous] Тогда Наруто сделал то, что умеет лучше всех. "
"[excited, fast] Четыре навыка — четыре Наруто! Первый читает. Второй слушает. Третий пишет. Четвёртый болтает по-английски с Ирукой в Ичираку. "
"[playful] А опыт клонов достаётся оригиналу. "
"[excited] День тридцатый. Пробный ли́снинг — шесть с половиной! Ри́динг — тоже! "
"[tense, slow] А потом — пробный спи́кинг. "
"[deadpan] Ри́динг-клон знал слово «sustainable». Но вслух его не говорил никто. "
"[thoughtful, clear] Слушать и читать — это вход. Говорить и писать — выход. Новые слова заходили, но до выхода не доходили. "
"[engaging] И тут Шикамару, гений с ай-кью двести, оторвался от облаков. "
"[determined] Сегодня — экология. Первый находит в статье «sustainable». Второй слышит его в подкасте. Третий вставляет в эссе. Четвёртый говорит вслух. "
"[warm] Четыре встречи за день — и слово уже твоё. "
"[excited, building momentum] День сороковой — шесть с половиной по всем. День пятидесятый — семь. "
"[playful] День шестидесятый. На экзамен клонов не пускают. Пуф — и весь опыт у Наруто. "
"[suspense] Результат: ли́снинг — восемь. Ри́динг — семь с половиной. Спи́кинг — семь. Ра́йтинг — тоже семь. [excited] Общий — семь с половиной! И ни одного ниже семи. "
"[explaining, clear] Кстати, настоящие вузы требуют так же: общий балл плюс минимум по каждому навыку. "
"[thoughtful] Так что прокачивать всё сразу — можно. Только не одновременно, а вместе. "
"[warm] Клонов у тебя нет. Зато есть одна тема в день: прочитай статью и выпиши пять слов. Найди подкаст на ту же тему. Напиши абзац с этими словами — и две минуты расскажи о теме вслух. "
"[playful, warm] А какая техника помогла тебе в английском? Пиши в комментах. Сова проверит.")
D = {
 'easy':  [(NAR, "[cocky, loud, excited, grinning] English? Piece of cake! Dattebayo!")],
 'band':  [(NAR, "[talking very fast, overwhelmed, losing track] Okay, so the podcast says... paragraph two... and in my essay... wait. What was I saying, dattebayo?!")],
 'jutsu': [(NAR, "[shouting, epic anime battle cry, dramatic] Kage Bunshin no Jutsu!")],
 'mock':  [(EXAM, "[calm, friendly British examiner] So, how can people protect the environment?"),
           (NAR, "[nervous, long awkward pauses, searching for words] Uh... people should... um... be green. Very... green. Dattebayo.")],
 'shika': [(SHIKA, "[lazy, bored, long sigh, slow and unimpressed] What a drag... One topic a day. For all four of you.")],
 'exam':  [(EXAM, "[calm, friendly British examiner] So, how can people protect the environment?"),
           (NAR, "[confident, fluent, natural, relaxed] Well, I think we need more sustainable transport. And governments should invest in renewable energy.")],
}
req = [{'index': 0, 'params': {'model': 'elevenlabs_v4', 'prompt': 'Narration: what if Naruto prepared for IELTS', 'stability': 0.4, 'dialogue': [{'text': N, 'voice_type': 'preset', 'voice_id': A}]}}]
for i, (k, lines) in enumerate(D.items(), 1):
    req.append({'index': i, 'params': {'model': 'elevenlabs_v4', 'prompt': 'Dialogue line: ' + k, 'stability': 0.3 if k in ('jutsu', 'easy') else 0.45,
                'dialogue': [{'text': t, 'voice_type': 'preset', 'voice_id': v} for v, t in lines]}})
for r in req: r['params']['folder_id'] = 'abd74583-6d81-4494-b1aa-1af6d76451f5'
json.dump({'requests': req, 'keys': ['narr'] + list(D)}, open('audio/requests.json', 'w'), ensure_ascii=False, indent=1)
open('script.txt', 'w').write(N)
plain = re.sub(r'\[[^\]]*\]', '', N)
print(len(plain.split()), 'words,', len(plain), 'chars')
