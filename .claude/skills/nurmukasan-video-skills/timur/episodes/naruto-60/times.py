# anchors for the Naruto episode: key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
A = [('thrice', ['трижды'], 'x'), ('now', ['а', 'теперь'], 'x'), ('d60w', [('60', 'шестьдесят'), 'дней'], 'x'),
 ('rule0', ['новое', 'правило'], 's'), ('hokage', ['хокаге'], 'x'), ('need75', ['общий', 'балл'], 's'), ('min7', ['и', 'ни', 'одного'], 'x'),
 ('day0', ['день', ('ноль', '0')], 's'), ('mock0', ['пробный'], 'x'), ('m45', [('четыре', '4')], 'x'),
 ('plan', ['план'], 's'), ('understood', ['и', 'он', 'понял'], 's'), ('lit', ['буквально'], 'x'),
 ('ears', ['в', 'ушах'], 's'), ('hands', ['в', 'руках'], 'x'), ('pen', ['ручка'], 's'), ('aloud', ['а', 'вслух'], 'x'), ('frog', ['кошельк'], 'x'),
 ('d10', ['день', ('десят', '10')], 's'), ('again', ['снова'], 'x'), ('nothing', ['наруто', 'не', 'запомнил'], 's'),
 ('twist', ['поворот'], 's'), ('brain', ['мозг'], 's'), ('jumps', ['он', 'прыгает'], 's'), ('lose', ['и', 'теряет'], 'x'), ('p40', [('40', 'сорока')], 'x'),
 ('then', ['тогда'], 's'), ('best', ['лучше', 'всех'], 'x'),
 ('four4', [('четыре', '4'), 'навыка'], 'x'), ('fourN', [('четыре', '4'), 'наруто'], 'x'),
 ('one', ['первый', 'читает'], 'x'), ('two', ['второй', 'слушает'], 'x'), ('three', ['третий', 'пишет'], 'x'), ('fourth', ['четвертый', 'болтает'], 'x'), ('iruka', [('ирук', 'сенсе')], 'x'),
 ('xp', ['а', 'опыт'], 'x'), ('orig', ['оригиналу'], 'x'),
 ('d30', ['день', ('тридцат', '30')], 's'), ('L30', [L_], 'x'), ('R30', [R_], 'x'), ('too', ['тоже'], 'x'),
 ('then2', ['а', 'потом'], 's'), ('mockS', [S_], 'x'),
 ('knew', [R_], 'x'), ('sust1', ['sustainable'], 'x'), ('noone', ['но', 'вслух'], 'x'),
 ('input', ['слушать', 'и', 'читать'], 's'), ('output', ['говорить'], 's'), ('wordsin', ['новые', 'слова'], 's'), ('blocked', ['но', 'до', 'выхода'], 'x'),
 ('shika_n', ['и', 'тут'], 's'), ('iq', [('iq', 'ай', 'айкью', 'ia')], 'x'), ('clouds', ['облаков'], 'x'),
 ('eco', ['сегодня'], 's'), ('r1', ['первый', 'находит'], 's'), ('sust2', ['sustainable'], 'x'), ('r2', ['второй', 'слышит'], 's'), ('pod', ['подкасте'], 'x'),
 ('r3', ['третий', 'вставляет'], 's'), ('essay', ['эссе'], 'x'), ('r4', ['четвертый', 'говорит'], 's'), ('aloud4', ['вслух'], 'x'),
 ('meet4', [('четыре', '4'), 'встречи'], 's'), ('yours', ['уже'], 'x'),
 ('d40', ['день', ('сороков', '40')], 's'), ('all65', [('шесть', '6')], 'x'), ('d50', ['день', ('пятидесят', '50')], 's'), ('seven50', [('семь', '7')], 'x'),
 ('d60', ['день', ('шестидесят', '60')], 's'), ('noclones', ['на', 'экзамен'], 'x'), ('poof', ['пуф'], 's'), ('allxp', ['и', 'весь'], 'x'),
 ('result', ['результат'], 's'), ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rS', [S_], 'x'), ('rW', [WR_], 'x'), ('overall', ['общий'], 's'), ('o75', [('семь', '7')], 'x'), ('none7', ['и', 'ни', 'одного'], 's'),
 ('unis', ['кстати'], 's'), ('plusmin', ['плюс'], 'x'),
 ('moral', ['так', 'что'], 's'), ('notsim', ['только', 'не'], 's'), ('together', ['вместе'], 'x'),
 ('noclones2', ['клонов', 'у'], 's'), ('onetopic', ['зато'], 's'), ('a_read', ['прочитай'], 'x'), ('five', [('пять', '5'), 'слов'], 'x'),
 ('a_listen', ['найди'], 's'), ('a_write', ['напиши'], 's'), ('a_speak', ['и', ('две', '2')], 'x'),
 ('cta', ['а', 'какая'], 's'), ('comments', ['пиши'], 's'), ('check', ['сова', 'провер'], 's')]
T = {}; pos = 0
for key, seq, mode in A:
    i = find(seq, pos)
    j = sstart(i) if mode == 's' else i
    T[key] = round(W[j]['s'], 2); pos = i + 1
for k, (a, b) in TL['clips'].items(): T[k] = round(a, 2); T[k + '_end'] = round(b, 2)
T['END'] = TL['dur']
# the closing "Dattebayo!" (the user's meme sound) right after "Сова проверит." — the episode runs on for it
T['tail'] = round(TL['narr'][-1]['e'] + 0.25, 2)
T['END'] = round(max(TL['dur'], T['tail'] + 1.95), 2)
D = {k: [[w['w'], w['s'], w['e']] for w in v] for k, v in TL['dwords'].items()}
open('edit/times.jsx', 'w').write('export const T = ' + json.dumps(T) + '\nexport const D = ' + json.dumps(D, ensure_ascii=False) + '\n')
print(json.dumps(T))
