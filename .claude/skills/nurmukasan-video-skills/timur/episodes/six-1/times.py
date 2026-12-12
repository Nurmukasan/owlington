# anchors for six-1 (IELTS 5.0 -> 7.5-8.0 in six months, part 1: months 1-3): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
A = [('timur', ['это', 'тимур'], 'x'), ('months', ['через'], 'x'), ('need', ['а', 'нужна'], 'x'), ('mock0', ['пробный', 'тест'], 'x'),
 ('m1', ['месяц', ('первый', '1')], 'x'), ('err', ['ошибка', 'почти'], 'x'), ('diag', ['тимур', 'начинает'], 'x'), ('sL', [L_], 'x'), ('sR', [R_], 'x'), ('sW', [WR_], 'x'), ('sS', [S_], 'x'),
 ('crit', ['второй', 'шаг'], 'x'), ('site', ['на', 'официальном'], 'x'), ('seven', ['тимур', 'читает'], 'x'), ('cut', ['и', 'понимает'], 'x'),
 ('anki', ['слова', 'не'], 'x'), ('awl', [('570', 'пятьсот')], 'x'), ('forget', ['приложение', 'показывает'], 'x'), ('d1', ['через', 'день'], 'x'), ('interval', ['это', 'интервальное'], 'x'),
 ('m2', ['месяц', ('второй', '2')], 'x'), ('elllo', ['сайт'], 'x'), ('shadow', ['техника'], 'x'), ('echo', ['как', 'эхо'], 'x'),
 ('pit', ['подводный'], 'x'), ('week', ['пишет'], 'x'), ('letter', ['одна', 'буква'], 'x'),
 ('rstuck', [R_], 'x'), ('every', ['тимур', 'читает'], 'x'), ('sol', ['решение'], 'x'), ('eagle', ['как', 'орел'], 'x'), ('t20', [('20', 'двадцать'), 'минут'], 'x'),
 ('ng', ['и', 'ловушка'], 'x'), ('textonly', ['отвечай'], 'x'),
 ('m3', ['месяц', ('третий', '3')], 'x'), ('wday', ['эссе', 'через'], 'x'), ('wi', ['проверка'], 'x'), ('tmpl', ['главная', 'ошибка'], 'x'), ('caught', ['экза'], 'x'),
 ('speak', [S_], 'x'), ('rec', ['запись'], 'x'),
 ('mock3', ['пробник', 'после'], 'x'), ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rS', [S_], 'x'), ('overall', ['общий'], 'x'), ('rW', ['но', WR_], 'x'),
 ('left', ['до', ('7', 'семи')], 'x'), ('how', ['как', 'тимур', 'поднял'], 'x'), ('see', ['смотри'], 'x')]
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
