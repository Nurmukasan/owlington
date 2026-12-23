# anchors for essay-400 (an essay of 400 words instead of 250): key -> start time of a phrase in the voice track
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
A = [('timur', ['это', 'тимур']), ('sure', ['он', 'уверен']), ('w60', ['дают']), ('t1', ['в', 'первом']), ('t2', ['в', 'эссе']),
 ('both', ['и', 'выполнить']), ('writes', ['тимур', 'пишет']), ('left', ['на', 'первое']), ('short', ['если', 'ответ']), ('len', ['а', 'за']),
 ('more', ['больше', 'слов']), ('bag', ['как', 'чемодан']), ('res', ['итог']), ('tip', ['совет']), ('w40', [('сорок', '40')]),
 ('weight', ['эссе', 'весит']), ('aim', ['ориентир']), ('next', ['а', 'что', 'будет']), ('watch', ['смотри'])]
T = {}; pos = 0
for key, seq in A:
    i = find(seq, pos); T[key] = round(W[i]['s'], 2); pos = i + 1
T['END'] = TL['dur']
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = {}\n')
print(json.dumps(T))
