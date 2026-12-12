# anchors for six-1 (IELTS 5.0 -> 7.5-8.0 in six months, part 2: months 4-6): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
L_ = ('лиснинг', 'листнинг', 'листенинг', 'listening')
S_ = ('спикинг', 'speaking', 'spiking')
R_ = ('ридинг', 'reading')
WR_ = ('райтинг', 'райдинг', 'writing')
A = [('part2', ['часть', 'вторая'], 'x'), ('after3', ['после'], 'x'), ('w55', [WR_], 'x'), ('left3', ['а', 'до'], 'x'),
 ('m4', ['месяц', ('четвертый', '4')], 'x'), ('crit', ['тимур', 'открывает'], 'x'), ('wrongq', ['он', 'отвечает'], 'x'), ('types', ['эссе', 'бывают'], 'x'),
 ('t1', ['мнение'], 'x'), ('t2', ['две', 'точки'], 'x'), ('t3', ['проблем'], 'x'), ('t4', ['плюсы'], 'x'), ('first', ['сначала'], 'x'), ('plan5', [('пять', '5'), 'минут'], 'x'),
 ('burger', ['каждый', 'абзац'], 'x'), ('mush', ['без', 'этой'], 'x'), ('franklin', ['дальше'], 'x'), ('simon', ['тимур', 'берет'], 'x'), ('reads', ['читает'], 'x'),
 ('compare', ['потом', 'сравнивает'], 'x'), ('pit', ['подводный'], 'x'),
 ('m5', ['месяц', ('пятый', '5')], 'x'), ('hellotalk', ['тимур', 'находит'], 'x'), ('daily', [('20', 'двадцать')], 'x'), ('scheme', ['ответы'], 'x'), ('rocket', ['как', 'ракета'], 'x'),
 ('memo', ['ошибка'], 'x'), ('examiner', ['экза'], 'x'),
 ('m6', ['месяц', ('шестой', '6')], 'x'), ('sat', ['каждую'], 'x'), ('twist', ['и', 'поворот'], 'x'), ('w65', [WR_], 'x'), ('half', ['тимур', 'тратит'], 'x'),
 ('double', ['а', 'второе'], 'x'), ('rule', ['новое', 'правило'], 'x'), ('week', ['последняя'], 'x'), ('exam', ['день', 'экза'], 'x'),
 ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rW', [WR_], 'x'), ('rS', [S_], 'x'), ('overall', ['общий'], 'x'), ('moral', ['никакой'], 'x'), ('save', ['сохрани'], 'x'),
 ('next', ['а', 'что', 'будет'], 'x')]
T = {}; pos = 0
for key, seq, mode in A:
    i = find(seq, pos)
    j = sstart(i) if mode == 's' else i
    T[key] = round(W[j]['s'], 2); pos = i + 1
for k, (a, b) in TL['clips'].items(): T[k] = round(a, 2); T[k + '_end'] = round(b, 2)
T['END'] = TL['dur']
D = {k: [[w['w'], w['s'], w['e']] for w in v] for k, v in TL['dwords'].items()}
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = ' + json.dumps(D, ensure_ascii=False) + '\n')
print(json.dumps(T))
