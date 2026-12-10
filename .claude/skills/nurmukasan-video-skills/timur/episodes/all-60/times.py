# anchors for the all-at-once episode: key -> start time of a phrase in the assembled voice track (edit/times.jsx)
import json, re
TL = json.load(open('audio/timeline.json'))
W = [w for w in TL['narr'] if re.sub(r'[^0-9a-zа-яё]', '', w['w'].lower().replace('ё', 'е'))]
# whisper sometimes returns a zero-length word (e.g. "writing" at 14.88-14.88): start it right after the previous word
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
A = [('four', [('четыре', '4')], 'x'), ('spoiler', ['спойлер'], 's'), ('clonesw', ['клоны'], 'x'),
 ('u9', ['вселенн'], 's'), ('same', ['тот', 'же'], 's'), ('day0', ['день', ('ноль', '0')], 's'), ('mock0', ['пробный'], 's'), ('all5', ['по', 'всем'], 'x'), ('five0', [('пять', '5')], 'x'),
 ('plan', ['план'], 's'), ('understood', ['и', 'тимур', 'понял'], 's'), ('lit', ['буквально'], 'x'),
 ('ears', ['в', 'ушах'], 's'), ('hands', ['в', 'руках'], 's'), ('pen', ['ручка'], 's'), ('aloud', ['а', 'вслух'], 's'),
 ('d10', ['день', 'десят'], 's'), ('mock10', ['пробный'], 'x'), ('five10', ['снова'], 'x'), ('nothing', ['тимур', 'не', 'запомнил'], 's'),
 ('twist', ['поворот'], 's'), ('brain', ['мозг'], 's'), ('listen1', ['слушать'], 'x'), ('read1', ['читать'], 'x'), ('jumps', ['он', 'прыгает'], 's'),
 ('lose', ['и', 'теряет'], 's'), ('p40', [('сорока', '40')], 'x'),
 ('then', ['тогда'], 's'), ('remem', ['вспомнил'], 'x'), ('naruto', ['наруто'], 'x'),
 ('four4', [('четыре', '4'), 'навыка'], 's'), ('fourT', [('четыре', '4'), 'тимура'], 'x'),
 ('one', ['один', 'читает'], 's'), ('two', ['второй'], 'x'), ('three', ['третий'], 'x'), ('fourth', ['четвертый'], 'x'),
 ('xp', ['а', 'опыт'], 's'), ('orig', ['оригиналу'], 'x'),
 ('d30', ['день', 'тридцат'], 's'), ('L30', [L_], 'x'), ('l65', [('шесть', '6')], 'x'), ('R30', [R_], 'x'), ('too', ['тоже'], 'x'),
 ('then2', ['а', 'потом'], 's'), ('mockS', [S_], 'x'),
 ('knew', [R_, 'клон'], 's'), ('sust1', ['sustainable'], 'x'), ('noone', ['но', 'вслух'], 'x'),
 ('input', ['слушать', 'и', 'читать'], 's'), ('output', ['говорить'], 's'), ('wordsin', ['новые', 'слова'], 's'), ('blocked', ['но', 'до', 'выхода'], 'x'),
 ('rule', ['новое', 'правило'], 's'), ('topic', ['одна', 'тема'], 's'), ('all4', ['для', 'всех'], 's'), ('eco', ['сегодня'], 's'),
 ('r1', ['первый', 'читает'], 's'), ('find', ['находит'], 'x'), ('sust2', ['sustainable'], 'x'),
 ('r2', ['второй', 'слышит'], 's'), ('pod', ['подкасте'], 'x'), ('r3', ['третий', 'вставляет'], 's'), ('essay', ['эссе'], 'x'),
 ('r4', ['четвертый', 'говорит'], 's'), ('aloud4', ['вслух'], 'x'),
 ('meet4', [('четыре', '4'), 'встречи'], 's'), ('yours', ['уже'], 'x'),
 ('d40', ['день', 'сороков'], 's'), ('all65', [('шесть', '6')], 'x'), ('d50', ['день', 'пятидесят'], 's'), ('seven50', [('семь', '7')], 'x'),
 ('d60', ['день', 'шестидесят'], 's'), ('noclones', ['на', 'экзамен'], 's'), ('poof', ['пуф'], 's'), ('allxp', ['и', 'весь'], 's'),
 ('result', ['результат'], 's'), ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rS', [S_], 'x'), ('rW', [WR_], 'x'), ('overall', ['общий'], 's'), ('o75', [('семь', '7')], 'x'),
 ('u4', ['в', 'четвертой'], 's'), ('onlyL', ['только', L_], 'x'), ('u4o', ['и', 'общий'], 's'), ('u4w', ['но', WR_], 's'), ('six', [('шесть', '6')], 'x'),
 ('unis', ['а', 'вузы'], 's'), ('notbelow', ['ни', 'один'], 's'), ('enter', ['поступит'], 's'),
 ('moral', ['так', 'что'], 's'), ('notsim', ['только', 'не'], 's'), ('together', ['вместе'], 'x'),
 ('noclones2', ['клонов', 'у'], 's'), ('onetopic', ['зато'], 's'), ('m20', ['по', ('двадцать', '20')], 's'),
 ('a_read', ['читаешь'], 'x'), ('a_listen', ['слушаешь'], 'x'), ('a_write', ['пишешь'], 'x'), ('a_speak', ['говоришь'], 'x'), ('same1', ['про', 'одно'], 's'),
 ('cta', ['а', 'какой'], 's'), ('comments', ['пиши'], 's'), ('check', ['сова', 'провер'], 's')]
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
