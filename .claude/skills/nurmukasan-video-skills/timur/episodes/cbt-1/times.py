# anchors for cbt-1 (paper habits vs the computer IELTS): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
import json, re
TL = json.load(open('audio/timeline.json'))
W = [w for w in TL['narr'] if re.sub(r'[^0-9a-zа-яё%]', '', w['w'].lower().replace('ё', 'е'))]
for k in range(1, len(W)):
    if W[k]['e'] - W[k]['s'] < 0.05: W[k] = dict(W[k], s=max(W[k - 1]['e'] + 0.05, W[k]['s'] - 0.35))
_M = {'лиснинг': 'listening', 'листнинг': 'listening', 'спикинг': 'speaking', 'spiking': 'speaking', 'ридинг': 'reading', 'райтинг': 'writing'}
def norm(s):
    k = re.sub(r'[^0-9a-zа-яё]', '', s.lower()).replace('ё', 'е')
    return _M.get(k, k)
tk = [norm(w['w']) for w in W]
def hit(t, alt): return any(t.startswith(a) for a in (alt if isinstance(alt, tuple) else (alt,)))
def find(seq, after=0):
    for i in range(after, len(tk) - len(seq) + 1):
        if all(hit(tk[i + k], seq[k]) for k in range(len(seq))): return i
    raise SystemExit(f'not found {seq} after {after}: ' + ' '.join(tk[after:after + 30]))
def sstart(i):
    while i > 0 and not re.search(r'[.?!:»]$', W[i - 1]['w']): i -= 1
    return i
L_ = ('лиснинг', 'листнинг', 'листенинг', 'листинг', 'listening')
S_ = ('спикинг', 'спикин', 'speaking', 'spiking')
R_ = ('ридинг', 'рединг', 'ридин', 'reading')
WR_ = ('райтинг', 'райдинг', 'райтин', 'writing')
A = [('s1', ['с', 'середины'], 'x'), ('timur', ['это', 'тимур'], 'x'), ('need', ['нужна'], 'x'), ('two', ['и', 'сегодня'], 'x'),
 ('one', ['один', 'готовился'], 'x'), ('other', ['другой'], 'x'), ('same', ['английский', 'у', 'них'], 'x'), ('exam', ['экзамен'], 'x'),
 ('R1', ['раунд', 'первый'], 'x'), ('scrib', ['тимур', 'с', 'карандашом'], 'x'), ('ten', ['на', 'бумажном'], 'x'), ('two_m', ['а', 'здесь'], 'x'),
 ('closed', ['и', 'тест'], 'x'), ('cind', ['как', 'карета'], 'x'), ('half', ['половина'], 'x'), ('tip1', ['совет'], 'x'), ('note', ['на', 'листок'], 'x'),
 ('R2', ['раунд', 'второй'], 'x'), ('poke', ['тимур', 'тянется'], 'x'), ('lost', ['листает'], 'x'), ('hl', ['а', 'второй'], 'x'), ('ari', ['подсветка'], 'x'),
 ('R3', ['раунд', 'третий'], 'x'), ('hand', ['от', 'руки'], 'x'), ('hunt', ['а', 'на', 'английской'], 'x'), ('kb', ['второй', 'печатает'], 'x'),
 ('count', ['следит'], 'x'), ('move', ['и', 'переставляет'], 'x'), ('axe', ['что', 'написано'], 'x'), ('ctrl', ['а', 'что', 'напечатано'], 'x'),
 ('spell', ['только', 'проверки'], 'x'), ('squig', ['красная'], 'x'), ('words', [('environment', 'энвайр', 'инвайр', 'environ', 'энвир')], 'x'),
 ('wop', ['а', 'если', 'печатать'], 'x'), ('R4', ['раунд', 'четвертый'], 'x'), ('merge', ['тут', 'вселенные'], 'x'), ('live', ['живой'], 'x'),
 ('res', ['результаты'], 'x'), ('rB', ['тимур', 'с', 'клавиатурой'], 'x'), ('ovB', ['общий'], 'x'), ('rA', ['тимур', 'с', 'карандашом'], 'x'),
 ('same2', ['английский', 'одинаковый'], 'x'), ('habits', ['разницу'], 'x'), ('osr', ['хорошо'], 'x'), ('tipF', ['совет', 'напоследок'], 'x'),
 ('site', ['на', 'сайте'], 'x'), ('pass', ['пройди'], 'x'), ('next', ['а', 'что', 'будет'], 'x')]
T = {}; pos = 0
for key, seq, mode in A:
    i = find(seq, pos)
    j = sstart(i) if mode == 's' else i
    T[key] = round(W[j]['s'], 2); pos = i + 1
for k, (a, b) in TL['clips'].items(): T[k] = round(a, 2); T[k + '_end'] = round(b, 2)
# «Второй шанс» … «Шестой шанс» follow the jump's silence: their exact onsets come from the splice (audio/jumps.json, narr_f
# time, shifted like mk_timeline.py) — whisper tends to start the first word after a long pause too early, and the jump shot,
# its sound and the music cut all hang on these times
import os
if os.path.exists('audio/jumps.json'):
    t0 = max(0.0, json.load(open('audio/words.json'))['narr_f'][0]['s'] - 0.04)
    for k, v in json.load(open('audio/jumps.json')).items():
        print(k, 'whisper', T[k], '-> splice', round(v + 0.02 - t0, 2)); T[k] = round(v + 0.02 - t0, 2)
# the twist ending (loop-1 v3): its lines, the alarm, the freeze frame and the «To Be Continued» sound, exact from audio/splice2.py
if os.path.exists('audio/end.json'):
    t0 = max(0.0, json.load(open('audio/words.json'))['narr_f'][0]['s'] - 0.04)
    for k, v in json.load(open('audio/end.json')).items():
        if k not in ('DROP', 'MLEN'): T[k] = round(v + 0.02 - t0, 3)
    print('end', {k: T[k] for k in ('tw', 'w65', 'ring2', 'bud', 'cend', 'freeze', 'tbc', 'meme', 'mend')})
T['END'] = TL['dur']
D = {k: [[w['w'], w['s'], w['e']] for w in v] for k, v in TL['dwords'].items()}
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = ' + json.dumps(D, ensure_ascii=False) + '\n')
print(json.dumps(T))
