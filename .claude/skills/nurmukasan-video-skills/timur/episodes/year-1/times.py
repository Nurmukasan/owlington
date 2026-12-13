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
A = [('q8', ['восьмерка']), ('n35', ['35']), ('q9', ['девятка', 'почти']), ('timur', ['это', 'тимур']), ('age', ['ему']), ('sep', ['сейчас']),
 ('six', ['у', 'него']), ('goal', ['цель']), ('m12', ['впереди']), ('today', ['и', 'сегодня']),
 ('ev', ['девятка', 'это']), ('base', ['шесть', 'базовый']), ('air', ['а', 'чем']),
 ('S1', ['сентябрь']), ('test', ['тимур', 'проходит']), ('ov6', ['общий']), ('weak', ['слабее']),
 ('tip1', ['совет', 'первый']), ('log', ['заведи']), ('each', ['каждую']), ('why', ['почему']), ('r1', ['не', 'услышал']), ('r2', ['не', 'знал']),
 ('r3', ['не', 'понял']), ('month', ['через', 'месяц']),
 ('O', ['октябрь']), ('secret', ['секрет']), ('qcheap', ['в', 'вопросе', 'cheap']), ('rec', ['а', 'в', 'записи']), ('echo', ['как', 'эхо']),
 ('back', ['ответ', 'возвращается']), ('syn', ['поэтому']),
 ('pairs', ['слова', 'тимур']), ('make', ['make']), ('doR', ['do', 'research']), ('puz', ['слово', 'как']), ('pyr', ['пирамида']),
 ('recall', ['и', 'списки']), ('close', ['закрыл']), ('said', ['назвал']), ('reread', ['перечитывать', 'это']), ('water', ['вспоминать']),
 ('N', [('ноябрь',)]), ('tfng', ['true']), ('tF', ['false']), ('tN', ['not', 'given']), ('txt', ['в', 'тексте']), ('stmt', ['утверждение']),
 ('ans', ['ответ', 'not']), ('nothing', ['об', 'этом']), ('false', ['а', 'false']), ('tip3', ['совет', 'для']), ('line', ['ищи']), ('nf', ['не', 'нашел']),
 ('D', ['декабрь']), ('rewrite', ['а', 'переписывает']), ('spk', ['а', 'для']), ('mirror', ['свет', 'мой']), ('voice', ['тимур', 'говорит']),
 ('think', ['говорит', 'i']), ('sink', ['а', 'телефон']), ('fix', ['значит']),
 ('mock', ['конец', 'декабря']), ('L', ['listening']), ('R', ['reading']), ('Wr', ['writing']), ('Sp', ['speaking']), ('avg', ['в', 'среднем']),
 ('round', ['а', 'ielts']), ('ov7', ['общий']), ('plus', ['плюс']), ('stuck', ['но', 'writing']), ('death', ['зона', 'смерти']),
 ('every', ['каждый', 'следующий']), ('next', ['а', 'что', 'будет']), ('watch', ['смотри'])]
T = {}; pos = 0
for key, seq in A:
    i = find(seq, pos); T[key] = round(W[i]['s'], 2); pos = i + 1
T['END'] = TL['dur']
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = {}\n')
print(json.dumps(T))
