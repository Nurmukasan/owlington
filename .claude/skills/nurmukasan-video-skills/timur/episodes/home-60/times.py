# anchors for home-60 v2 (60 days speaking only English at home): key -> start time of a phrase in the voice track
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
# v2 (the clearer script: for each day a problem, a tip, an example with its translation, why it helps)
A = [('timur', ['это', 'тимур']), ('age', ['ему']), ('cant', ['английский', 'он']), ('band', ['на', ('спи', 'спе', 'spe', 'spi')]),
 ('five', [('пять', '5')]), ('need', ['а', 'нужно']), ('noone', ['говорить', 'ему']), ('rule', ['поэтому']), ('mom', ['мама', 'немного']),
 ('d1', ['день', 'первый']), ('ladle', ['тимур', 'ищет']), ('where', [('where', 'вер', 'уэр')]), ('stops', ['и', 'замолкает']), ('dunno', ['он', 'не', 'знает']),
 ('tip1', ['совет', 'первый']), ('big', ['например']), ('bigru', ['большая']), ('got', ['мама', 'сразу']), ('exam1', ['на', 'экзамене']),
 ('w1', ['первая', 'неделя']), ('work', ['днем']), ('tip2', ['совет', 'второй']), ('tea', [('im', 'i'), ('making', 'мейкинг')]), ('socks', [('im', 'i'), ('looking', 'лукинг')]),
 ('alone', ['так', 'ты']),
 ('d15', ['день', ('пятнадцат', '15')]), ('lack', ['каждый', 'день']), ('tip3', ['совет', 'третий']), ('first', ['сначала']), ('eve', ['вечером']),
 ('stove', ['плита']), ('pan', ['сковородка']), ('tmrw', ['а', 'завтра']),
 ('d25', ['день', ('двадцат', '25')]), ('short', ['короткие']), ('part2', ['но', 'во']), ('tip4', ['совет', 'четвертый']), ('prep', ['минута']),
 ('two', ['потом']), ('topic', ['тема']), ('desc', [('describe', 'дискрайб', 'describ')]), ('descru', ['опиши', 'вещь']), ('mirror', ['говори', 'перед']),
 ('d40', ['день', ('сороков', '40')]), ('conf', ['тимур', 'говорит']), ('uhh', ['тянет']), ('tip5', ['совет', 'пятый']), ('phr', ['говори', 'английские']),
 ('well', [('well', 'уэл', 'вэл', 'вел')]), ('think', [('let', 'лет')]), ('goodq', [('that', 'зэт', 'зат')]), ('time', ['так', 'у']),
 ('d60', ['день', ('шестидесят', '60')]), ('mock', ['пробный']), ('was', ['было']), ('now', ['стало']), ('main', ['главное']),
 ('next', ['а', 'что', 'будет']), ('watch', ['смотри'])]
T = {}; pos = 0
for key, seq in A:
    i = find(seq, pos); T[key] = round(W[i]['s'], 2); pos = i + 1
T['END'] = TL['dur']
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = {}\n')
print(json.dumps(T))
