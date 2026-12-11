# anchors for ai-30 (60 days only with AI, part 1: days 1-30): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
A = [('deep', ['deepseek'], 'x'), ('claude', ['claude'], 'x'), ('gpt', ['chatgpt'], 'x'), ('timur', ['это', 'тимур'], 'x'), ('school', ['днем'], 'x'), ('months', ['а', 'до'], 'x'),
 ('mock0', ['пробный', 'тест'], 'x'), ('rule', ['правило'], 'x'), ('onlyai', ['только', 'ии'], 'x'), ('first30', ['это', 'первые'], 'x'),
 ('d1', ['день', ('1', 'первый')], 'x'), ('ask', ['напиши'], 'x'), ('ten', [('10', 'десять'), 'секунд'], 'x'), ('copy', ['он', 'переписывает'], 'x'), ('owl', ['сова'], 'x'),
 ('d7', ['день', ('7', 'седьмой')], 'x'), ('paper', ['пробник'], 'x'), ('blank', [('40', 'сорок'), 'минут'], 'x'), ('w5', [WR_], 'x'),
 ('err1', ['это', 'ошибка'], 'x'), ('gym', ['это', 'как'], 'x'), ('muscles', ['мышцы'], 'x'),
 ('prompt', ['тимур', 'меняет'], 'x'), ('examiner', ['ты'], 'x'), ('norew', ['не', 'переписывай'], 'x'), ('crit', ['оцени'], 'x'), ('three', ['покажи'], 'x'), ('quest', ['и', 'задай'], 'x'),
 ('self', ['теперь', 'пишет'], 'x'), ('rewrite', ['и', 'каждое'], 'x'), ('speak', ['вечером'], 'x'), ('spq', ['задавай'], 'x'), ('one', ['после'], 'x'),
 ('disc', ['первое', 'открытие'], 'x'), ('vg', ['very'], 'x'), ('t20', [('20', 'двадцать'), 'раз'], 'x'), ('read', ['для'], 'x'), ('foot', ['футбол'], 'x'), ('level', ['на', 'его'], 'x'),
 ('cards', ['новые', 'слова'], 'x'), ('glitch', ['а', 'потом'], 'x'), ('fake', ['ии', 'уверенно'], 'x'), ('notexist', ['которого'], 'x'), ('check', ['тимур', 'проверяет'], 'x'),
 ('wrong', ['ии', 'ошибся'], 'x'), ('lesson2', ['урок'], 'x'), ('helper', ['ии', 'помощник'], 'x'), ('verify', ['проверяй'], 'x'),
 ('d30', ['день', ('30', 'тридцат')], 'x'), ('ai75', ['ии', 'оценивает'], 'x'), ('s75', [('7', 'семь')], 'x'), ('live', ['тимур', 'ид'], 'x'), ('w6', [WR_], 'x'),
 ('why', ['почему'], 'x'), ('next', ['и', 'что', 'тимур'], 'x'), ('see', ['смотри'], 'x')]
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
