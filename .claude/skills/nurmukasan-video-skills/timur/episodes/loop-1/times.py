# anchors for loop-1 (stuck in the exam day, told as chances; L2-L6 = «N-й шанс», the jump plays in the GAP before each): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
A = [('timur', ['это', 'тимур'], 'x'), ('today', ['сегодня'], 'x'), ('alarm', ['будильник'], 'x'),
 ('L1', [('первый', '1'), 'шанс'], 'x'), ('snooze', ['тимур', 'жмет'], 'x'), ('eyes', ['и', 'открывает'], 'x'), ('centre', ['он', 'влетает'], 'x'), ('door', ['а', 'дверь'], 'x'),
 ('L2', [('второй', '2'), 'шанс'], 'x'), ('again', ['и', 'снова'], 'x'), ('s1', ['секрет', ('первый', '1')], 'x'), ('pass', ['с', 'собой'], 'x'), ('phone', ['телефон'], 'x'),
 ('lis', [L_], 'x'), ('miss', ['тимур', 'пропускает'], 'x'), ('three', ['что', 'теряет'], 'x'), ('l55', [('пять', '5')], 'x'),
 ('s2', ['секрет', ('второй', '2')], 'x'), ('next1', ['и', 'лови'], 'x'), ('pauses', ['а', 'в', 'паузах'], 'x'),
 ('L3', [('третий', '3'), 'шанс'], 'x'), ('rd', [R_], 'x'), ('half', ['полчаса'], 'x'), ('nothird', ['и', 'на', 'третий'], 'x'), ('transfer', ['а', 'перенести'], 'x'), ('nomin', ['лишних'], 'x'),
 ('s3', ['секрет', ('третий', '3')], 'x'), ('sheet', ['ответы'], 'x'),
 ('L4', [('четвертый', '4'), 'шанс'], 'x'), ('wr', [WR_], 'x'), ('graph', ['первое', 'задание'], 'x'), ('each', ['тимур', 'описывает'], 'x'), ('forget', ['и', 'забывает'], 'x'), ('five', ['без', 'него'], 'x'),
 ('s4', ['секрет', ('четвертый', '4')], 'x'),
 ('L5', [('пятый', '5'), 'шанс'], 'x'), ('sp', [S_], 'x'), ('card', ['карточка'], 'x'), ('silent', ['тимур', 'молчит'], 'x'), ('s5', ['секрет', ('пятый', '5')], 'x'), ('truth', ['экза'], 'x'),
 ('L6', [('шестой', '6'), 'шанс'], 'x'), ('f1', ['тимур', 'встает'], 'x'), ('f2', ['приходит'], 'x'), ('f3', ['отпускает'], 'x'), ('f4', ['держит'], 'x'), ('f5', ['пишет'], 'x'), ('f6', ['и', 'рассказывает'], 'x'),
 ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rW', [WR_], 'x'), ('rS', [S_], 'x'), ('overall', ['общий'], 'x'),
 ('morning', ['утро'], 'x'), ('open2', ['тимур', 'открывает'], 'x'), ('cal', ['а', 'на', 'календаре'], 'x'), ('broken', [('седьмой', '7'), 'шанс'], 'x'),
 ('owl', ['и', 'только'], 'x'), ('wink', ['подмиг'], 'x'), ('knew', ['кажется'], 'x')]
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
    print('end', {k: T[k] for k in ('tw', 'w65', 'ring2', 'alarm', 'cend', 'freeze', 'tbc', 'meme', 'mend')})
T['END'] = TL['dur']
D = {k: [[w['w'], w['s'], w['e']] for w in v] for k, v in TL['dwords'].items()}
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = ' + json.dumps(D, ensure_ascii=False) + '\n')
print(json.dumps(T))
