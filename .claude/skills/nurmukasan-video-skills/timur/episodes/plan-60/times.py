# anchors for the plan-60 episode (universe #10): key -> start time of a phrase in the assembled voice track (edit/times.jsx)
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
A = [('nomag1', [('клонов', 'склонов')], 'x'), ('nomag2', ['без', ('16', 'шестнадцати')], 'x'), ('works', ['только', 'то'], 'x'), ('checked', ['тимур', 'проверил'], 's'),
 ('day0', ['день', ('ноль', '0')], 's'), ('first', ['первым', 'делом'], 'x'), ('timer', ['с', 'таймером'], 'x'), ('overall0', ['общий'], 's'), ('weak', ['слабее'], 's'),
 ('crit', ['потом', 'разобраться'], 's'), ('crit4', [('четырем', 'четырём', '4'), 'критериям'], 'x'), ('vocab1', ['словарный'], 'x'), ('task2', ['а', 'второе'], 's'), ('double', ['вдвое'], 'x'),
 ('plan', ['план'], 's'), ('every', ['каждый', 'навык'], 's'), ('morning', ['утром'], 's'), ('hardest', ['самое', 'трудное'], 'x'),
 ('weekly', ['раз', 'в', 'неделю'], 's'), ('sunday', ['в', 'воскресенье'], 's'), ('sleep', ['и', ('восемь', '8'), 'часов'], 's'), ('memory', ['память'], 'x'),
 ('L', [L_], 'x'), ('again', ['и', 'сразу'], 'x'), ('traps', ['так', 'видно'], 'x'), ('first_ans', ['часто', 'сначала'], 'x'), ('fixed', ['исправляют'], 'x'),
 ('R', [R_], 'x'), ('notall', ['не', 'читать'], 'x'), ('qfirst', ['сначала', 'вопросы'], 'x'), ('meaning', ['тот', 'же', 'смысл'], 'x'), ('synon', ['другими', 'словами'], 'x'),
 ('W', ['письмо', 'одно'], 'x'), ('essay1', ['одно', 'эссе'], 'x'), ('plan4', ['по', 'плану'], 'x'),
 ('S', [S_, ('две', '2')], 'x'), ('dict', ['на', 'диктофон'], 'x'), ('relisten', ['обязательно'], 'x'),
 ('ums12', [('двенадцать', '12'), 'эм'], 'x'), ('fix', ['теперь', 'понятно'], 'x'),
 ('V', ['а', 'новые', 'слова'], 'x'), ('notlist', ['не', 'списком'], 'x'), ('phrases', ['фразами'], 'x'), ('cards', [('карточк',)], 'x'),
 ('d30', ['день', ('тридцат', '30')], 'x'), ('L30', [L_], 'x'), ('R30', [R_], 'x'), ('S30', [S_], 'x'), ('W30', ['а', 'письмо', 'снова'], 'x'),
 ('zero', [('тридцать', '30'), 'эссе'], 'x'), ('why', ['почему'], 'x'), ('nobody', ['их', 'никто'], 'x'), ('repeat', ['тимур', 'повторял'], 'x'),
 ('teacher', ['он', ('нашел', 'нашёл')], 'x'), ('two_w', [('два', '2'), 'эссе'], 'x'),
 ('transport', ['спрашивали'], 'x'), ('eco', ['экологию'], 'x'), ('rewrite', ['теперь', 'каждое'], 'x'), ('fb', [('связи',), 'практика'], 's'),
 ('weekmock', ['пробник', 'каждую'], 'x'), ('w55', [('пять', '5'), 'с', 'половиной'], 'x'), ('w60', [('шесть', '6')], 'x'), ('w65', [('шесть', '6'), 'с', 'половиной'], 'x'),
 ('last10', ['последние'], 'x'), ('nine', [('девять', '9'), 'утра'], 'x'), ('nonew', ['а', 'за', ('два', '2')], 'x'), ('walk', ['прогулка'], 'x'),
 ('result', ['результат'], 'x'), ('rL', [L_], 'x'), ('rR', [R_], 'x'), ('rS', [S_], 'x'), ('rW', ['письмо'], 'x'), ('overall', ['общий'], 'x'), ('o7', [('семь', '7')], 'x'),
 ('plus15', ['полтора'], 'x'), ('more', ['обещают'], 'x'), ('magic', ['магия'], 'x'),
 ('recipe', ['рецепт'], 'x'), ('r_mock', ['пробник'], 'x'), ('r_crit', ['критерии'], 'x'), ('r_every', ['каждый', 'навык'], 'x'), ('r_check', ['проверка'], 'x'), ('r_sleep', ['сон'], 'x'),
 ('cta', ['а', 'какой'], 'x'), ('comments', ['пиши'], 'x'), ('owl', ['сова'], 'x')]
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
