# anchors for year-1 part 1 (a year of IELTS for a 9.0, September to December): key -> start time of a phrase in the voice track
import json, re
TL = json.load(open('audio/timeline.json'))
W = [w for w in TL['narr'] if re.sub(r'[^0-9a-zа-яё%]', '', w['w'].lower().replace('ё', 'е'))]
for k in range(1, len(W)):
    if W[k]['e'] - W[k]['s'] < 0.05: W[k] = dict(W[k], s=max(W[k - 1]['e'] + 0.05, W[k]['s'] - 0.35))
_M = {'лиснинг': 'listening', 'листнинг': 'listening', 'спикинг': 'speaking', 'spiking': 'speaking', 'ридинг': 'reading', 'риддинг': 'reading',
      'райтинг': 'writing', 'наябрь': 'ноябрь'}
def norm(s):
    k = re.sub(r'[^0-9a-zа-яё]', '', s.lower()).replace('ё', 'е')
    return _M.get(k, k)
tk = [norm(w['w']) for w in W]
def hit(t, alt): return any(t.startswith(a) for a in (alt if isinstance(alt, tuple) else (alt,)))
def find(seq, after=0):
    for i in range(after, len(tk) - len(seq) + 1):
        if all(hit(tk[i + k], seq[k]) for k in range(len(seq))): return i
    raise SystemExit(f'not found {seq} after {after}: ' + ' '.join(tk[after:after + 30]))
A = [('max', [('девять', '9'), 'это']), ('q40', ['например']), ('q8', ['для', 'восьмерки']), ('n35', [('35', 'тридцать')]), ('q9', ['а', 'для', 'девятки']),
 ('timur', ['это', 'тимур']), ('age', ['ему']), ('sep', ['сейчас']), ('six', ['у', 'него']), ('goal', ['цель']), ('m12', ['впереди']),
 ('ev', ['девятка', 'это']), ('base', [('6', 'шесть'), 'базовый']), ('air', ['и', 'чем']),
 ('S1', ['сентябрь']), ('test', ['тимур', 'проходит']), ('ov6', ['общий']), ('weak', ['слабее']),
 ('tip1', ['совет', 'первый']), ('each', ['выписывай']), ('why', ['почему']), ('r1', ['не', 'услышал']), ('r2', ['не', 'знал']), ('r3', ['не', 'понял']),
 ('month', ['через', 'месяц']), ('start', ['с', 'нее']),
 ('O', ['октябрь']), ('secret', ['главный']), ('qcheap', ['в', 'вопросе']), ('rec', ['а', 'диктор']), ('same', ['смысл']), ('missed', ['тимур', 'ждал']),
 ('echo', ['как', 'будто']), ('echoAns', ['а', 'эхо']), ('syn', ['совет']),
 ('N', [('ноябрь',)]), ('tfng', ['true']), ('tF', ['false']), ('tN', ['not', 'given']), ('txt', ['в', 'тексте']), ('stmt', ['утверждение']),
 ('pop', ['про', 'популярность']), ('ans', ['значит']), ('false', ['а', 'false']), ('ex2', ['например']), ('tip3', ['совет', 'для']), ('line', ['находи']),
 ('nf', ['не', 'нашел']),
 ('mock', ['конец', 'ноября']), ('L', ['listening']), ('R', ['reading']), ('Wr', ['writing']), ('Sp', ['speaking']), ('avg', ['в', 'среднем']),
 ('round', ['округляет']), ('ov65', ['общий']), ('stuck', ['но', 'writing']), ('next', ['а', 'что', 'будет']), ('watch', ['смотри'])]
T = {}; pos = 0
for key, seq in A:
    i = find(seq, pos); T[key] = round(W[i]['s'], 2); pos = i + 1
T['END'] = TL['dur']
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = {}\n')
print(json.dumps(T))
