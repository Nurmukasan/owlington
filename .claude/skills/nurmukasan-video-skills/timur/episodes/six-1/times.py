# anchors for phone-60 (60 days with the phone in English): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
TT_ = ('тикток', 'tiktok')
A = [('timur', ['это', 'тимур'], 'x'), ('school', ['днем'], 'x'), ('months', ['а', 'до'], 'x'), ('mock0', ['пробный', 'тест'], 'x'), ('rule', ['правило'], 'x'),
 ('apps', ['язык', 'системы'], 'x'), ('tt', [TT_], 'x'), ('games', ['игры'], 'x'), ('music', ['музыка'], 'x'), ('maps', ['карты'], 'x'),
 ('d1', ['день', ('1', 'первый')], 'x'), ('alarm', ['будильник'], 'x'), ('snooze', [('snooze', 'снуз')], 'x'), ('dismiss', [('dismiss', 'дисмис')], 'x'),
 ('three', ['тимур', ('три', '3')], 'x'), ('late', ['и', 'опаздывает'], 'x'),
 ('w1', ['неделя'], 'x'), ('v100', [('100', 'сто'), 'видео'], 'x'), ('tip1', ['совет'], 'x'), ('subs', ['включай'], 'x'), ('brain', ['мозг'], 'x'), ('faster', ['и', 'слово'], 'x'),
 ('d10', ['день', ('10', 'десятый')], 'x'), ('game', ['вечером'], 'x'), ('understand', ['тимур', 'понимает'], 'x'), ('mute', ['и', 'не', 'может'], 'x'),
 ('passive', ['это', 'пассивный'], 'x'), ('easy', ['узнать'], 'x'), ('skill', ['а', 'достать'], 'x'), ('active', ['активный'], 'x'),
 ('tip2', ['совет'], 'x'), ('comment', ['каждый', 'день'], 'x'), ('phrase', ['хотя'], 'x'),
 ('d20', ['день', ('20', 'двадцатый')], 'x'), ('district', ['незнакомый'], 'x'), ('nav', ['навигатор'], 'x'), ('uturn', ['make'], 'x'),
 ('lost', ['тимур', 'не'], 'x'), ('away', ['и', 'уезжает'], 'x'), ('tip3', ['совет'], 'x'), ('screenshot', ['незнакомое'], 'x'), ('card', ['вечером'], 'x'),
 ('d30', ['день', ('30', 'тридцатый')], 'x'), ('mock30', ['пробник'], 'x'), ('l65', [L_], 'x'), ('r6', [R_], 'x'), ('sw', ['а', S_], 'x'), ('feeds', ['телефон', 'кормит'], 'x'),
 ('newrule', ['тимур', 'меняет'], 'x'), ('listen', ['слушать'], 'x'), ('tip4', ['совет'], 'x'), ('voice', ['каждый', 'вечер'], 'x'), ('relisten', ['и', 'переслушать'], 'x'),
 ('mom', ['а', 'маме'], 'x'), ('momno', ['мама', 'не'], 'x'), ('tip5', ['совет'], 'x'), ('news', ['в', 'автобусе'], 'x'), ('wlang', ['это', 'язык'], 'x'),
 ('d60', ['день', ('60', 'шестидесят')], 'x'), ('exam', ['экзамен'], 'x'), ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rS', [S_], 'x'), ('rW', [WR_], 'x'),
 ('overall', ['общий'], 'x'), ('moral', ['телефон', 'лучший'], 'x'), ('self', ['но', 'говорить'], 'x'), ('next', ['а', 'что', 'будет'], 'x')]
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
