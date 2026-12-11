# anchors for ai-30 (60 days only with AI, part 2: days 31-60): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
L_ = ('лиснинг', 'листнинг', 'listening')
S_ = ('спикинг', 'speaking', 'spiking')
R_ = ('ридинг', 'reading')
WR_ = ('райтинг', 'writing')
A = [('part2', ['часть', 'вторая'], 'x'), ('recap', ['в', 'прошлый'], 'x'), ('r75', [('7', 'семь')], 'x'), ('r6', [('6', 'шесть')], 'x'), ('why', ['почему'], 'x'),
 ('please', ['нейросети'], 'x'), ('praise', ['поэтому'], 'x'), ('two', ['тимур', 'делает'], 'x'), ('first', ['первое'], 'x'), ('open', ['они', 'есть'], 'x'),
 ('strict', ['будь'], 'x'), ('lower', ['сначала'], 'x'), ('second', ['второе'], 'x'), ('book', ['он', 'берет'], 'x'), ('known', ['известна'], 'x'),
 ('nocrit', ['ии', 'без'], 'x'), ('wcrit', ['с', 'критериями'], 'x'), ('hit', ['попал'], 'x'), ('trust', ['теперь', 'ии'], 'x'),
 ('d35', ['день', ('35', 'тридцать')], 'x'), ('daily', ['новое', 'правило'], 'x'), ('list', ['все', 'ошибки'], 'x'), ('art', ['артикли'], 'x'), ('l12', [('12', 'двенадцать')], 'x'),
 ('d45', ['день', ('45', 'сорок')], 'x'), ('timer', ['пробник'], 'x'), ('unfin', ['и', 'эссе'], 'x'), ('never', ['ии', 'никогда'], 'x'), ('m40', ['теперь'], 'x'),
 ('plan5', ['на', 'план'], 'x'), ('t30', ['на', 'текст'], 'x'), ('chk5', ['на', 'проверку'], 'x'), ('speak', [S_], 'x'), ('argue', ['а', 'почему'], 'x'),
 ('l5', ['в', 'списке'], 'x'), ('l3', ['потом'], 'x'), ('d58', ['день', ('58', 'пятьдесят')], 'x'), ('offline', ['интернет'], 'x'), ('noai', ['ни'], 'x'),
 ('writes', ['тимур', 'пишет'], 'x'), ('finds', ['и', 'сам'], 'x'), ('head', ['подсказки'], 'x'), ('d60', ['день', ('60', 'шестидесят')], 'x'), ('exam', ['экзамен'], 'x'),
 ('rW', [WR_], 'x'), ('rRL', [R_], 'x'), ('rS', [S_], 'x'), ('overall', ['общий'], 'x'), ('from', ['с', ('5', 'пяти')], 'x'),
 ('moral', ['ии', 'не', 'писал'], 'x'), ('one', ['он', 'каждый'], 'x'), ('next', ['а', 'что', 'будет'], 'x')]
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
