# anchors for home-60 (60 days speaking English even at home): key -> start time of a phrase in the voice track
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
A = [('mom', ['даже', 'с', 'мамой']), ('owl', ['даже', 'с', 'совой']), ('timur', ['это', 'тимур']), ('age', ['ему']), ('quiet', ['он', 'все']),
 ('band', ['молчит']), ('noone', ['говорить', 'не']), ('rule', ['новое', 'правило']),
 ('d1', ['день', 'первый']), ('soup', ['тимур', 'хочет']), ('where', ['where']), ('stops', ['и', 'замолкает']), ('ladle', ['как', 'будет']),
 ('tip1', ['совет', 'первый']), ('big', ['the', 'big']), ('crit', ['умение']),
 ('w1', ['первая', 'неделя']), ('tip2', ['совет', 'второй']), ('comm', ['комментируй']), ('fb', ['как', 'футбольный']), ('tea', ['im', 'making']), ('socks', ['im', 'looking']),
 ('loud', ['каждое']), ('brain', ['так', 'мозг']),
 ('d15', ['день', 'пятнадцатый']), ('tip3', ['совет', 'третий']), ('write', ['записываешь']), ('eve', ['вечером']), ('stove', ['плита']),
 ('pan', ['сковородка']), ('dict', ['это', 'твой']),
 ('d25', ['день', 'двадцать']), ('mirror', ['каждый', 'вечер']), ('svet', ['свет', 'мой']), ('tip4', ['совет', 'четвертый']), ('prep', ['минута']),
 ('two', ['и', 'две']), ('topic', ['тема']), ('desc', ['describe']),
 ('d40', ['день', 'сороковой']), ('okay', ['мама', 'уже']), ('owl2', ['а', 'сова']), ('tip5', ['совет', 'пятый']), ('links', ['английские']),
 ('well', ['well']), ('think', ['let']), ('goodq', ['thats']), ('pause', ['пауза']),
 ('d60', ['день', 'шестидесятый']), ('mock', ['пробный']), ('was', ['было']), ('now', ['стало']), ('few', ['новых']), ('stop', ['он', 'просто']),
 ('next', ['а', 'что', 'будет']), ('watch', ['смотри'])]
T = {}; pos = 0
for key, seq in A:
    i = find(seq, pos); T[key] = round(W[i]['s'], 2); pos = i + 1
T['END'] = TL['dur']
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = {}\n')
print(json.dumps(T))
