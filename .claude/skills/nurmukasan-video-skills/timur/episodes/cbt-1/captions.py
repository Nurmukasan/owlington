import json, re, difflib
TL = json.load(open('audio/timeline.json'))
W = TL['narr']
# whisper splits hyphenated words ("кошельку -легушке", "по -английски"): glue them back, and fix its spelling slips
_W = []
for w in W:
    if _W and w['w'].startswith('-'): _W[-1] = dict(_W[-1], w=_W[-1]['w'] + w['w'], e=w['e'])
    else: _W.append(dict(w))
W = [dict(w, w=w['w'].replace('легушке', 'лягушке')) for w in _W]
script = open('script.txt').read()
spoken = re.sub(r'\[[^\]]*\]', '', script).replace('́', '')
_M = {'листенинг': 'listening', 'райдинг': 'writing', 'лиснинг': 'listening', 'спикинг': 'speaking', 'spiking': 'speaking', 'ридинг': 'reading', 'райтинг': 'writing', 'мок': 'mock', 'листнинг': 'listening'}
norm = lambda s: _M.get(re.sub(r'[^0-9a-zа-яё]', '', s.lower()).replace('ё', 'е'), re.sub(r'[^0-9a-zа-яё]', '', s.lower()).replace('ё', 'е'))
toks = []
for t in spoken.split():   # a dash between words becomes a comma on the word before it (so «пропустил — отпусти» reads «пропустил, отпусти»)
    if norm(t): toks.append(t)
    elif t in ('—', '–') and toks and not re.search(r'[.,:;!?…»]$', toks[-1]): toks[-1] += ','
wn = [norm(x['w']) for x in W]; tn = [norm(t) for t in toks]
sm = difflib.SequenceMatcher(None, tn, wn, autojunk=False)
start = [None] * len(toks); end = [None] * len(toks)
for a, b, size in sm.get_matching_blocks():
    for k in range(size): start[a + k] = W[b + k]['s']; end[a + k] = W[b + k]['e']
known = [i for i in range(len(toks)) if start[i] is not None]
for i in range(len(toks)):
    if start[i] is None:
        lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
        if lo is None: start[i] = 0.15; end[i] = start[hi]
        elif hi is None: start[i] = end[lo]; end[i] = end[lo] + 0.4
        elif start[hi] - end[lo] > 2.0:
            start[i] = start[hi] - 0.5 * (hi - i); end[i] = start[i] + 0.4
        else:
            f = (i - lo) / (hi - lo); start[i] = end[lo] + (start[hi] - end[lo]) * f; end[i] = start[i] + 0.25
print('unmatched', len(toks) - len(known))
# merge number phrases into one display token BEFORE chunking (so "ридинг шесть с половиной" never splits)
REPT = [('пять с половиной', '5.5'), ('шесть с половиной', '6.5'), ('семь с половиной', '7.5'), ('семнадцать', '17'), ('нужна семь', 'нужна 7.0'),
  ('семь утра', '7 утра'), ('восемь сорок', '8:40'), ('пять минут', '5 минут'), ('встаёт в семь', 'встаёт в 7'), ('двадцать минут', '20 минут'), ('ещё три', 'ещё 3'),
  ('нужно семь', '«Нужно 7.0'), ('секрет первый', 'Секрет №1'), ('секрет второй', 'Секрет №2'), ('секрет третий', 'Секрет №3'), ('секрет четвёртый', 'Секрет №4'), ('секрет пятый', 'Секрет №5'),
  ('лиснинг семь с половиной', 'Listening 7.5'), ('ридинг семь', 'Reading 7.0'), ('райтинг шесть с половиной', 'Writing 6.5'), ('спикинг семь', 'Speaking 7.0'), ('общий семь', 'Общий 7.0'),
  ('шестьдесят дней', '60 дней'), ('айлтс', 'IELTS'), ('спикинг', 'Speaking'), ('райтинг', 'Writing'), ('ридинг', 'Reading'), ('ридинге', 'Reading'), ('лиснинг', 'Listening')]
bare = lambda t: re.sub(r'[^0-9a-zа-яё]', '', t.lower().replace('ё', 'е'))
nt, ns, ne, i = [], [], [], 0
while i < len(toks):
    for pat, rep in REPT:
        p = pat.split()
        if [bare(x) for x in toks[i:i + len(p)]] == [bare(x) for x in p]:
            last = toks[i + len(p) - 1]; punct = re.search(r'[^0-9A-Za-zА-Яа-яЁё]*$', last).group(0)
            r = rep[0].upper() + rep[1:] if toks[i][0].isupper() and rep[0].isalpha() else rep
            nt.append(r + punct); ns.append(start[i]); ne.append(end[i + len(p) - 1]); i += len(p); break
    else:
        nt.append(toks[i]); ns.append(start[i]); ne.append(end[i]); i += 1
toks, start, end = nt, ns, ne
chunks, cur = [], []
for i, t in enumerate(toks):
    cur.append(i)
    gap_next = (start[i + 1] - end[i]) if i + 1 < len(toks) else 9
    L = len(' '.join(toks[k] for k in cur)); nx = toks[i + 1] if i + 1 < len(toks) else ''
    ends_next = bool(re.search(r'[.?!…»]$', nx)) and L + 1 + len(nx) <= 34
    if re.search(r'[.?!…»]$', t) or (re.search(r'[,:]$', t) and len(cur) >= 3 and L >= 14) or (L >= 22 and not ends_next) or L >= 32 or gap_next > 1.5:
        chunks.append(cur); cur = []
if cur: chunks.append(cur)
REP = [('комментах сова', 'комментах, сова')]
HI = re.compile(r'\d|Speaking|Reading|Writing|Listening|IELTS|шанс|Первый|Второй|Третий|Четвёртый|Пятый|Шестой|Седьмой|Секрет|№|Тимур|семёрку|закрыта|снова|отпусти|придумай|завтра|сова|каждому|университета')
out = []
for c in chunks:
    text = ' '.join(toks[i] for i in c)
    for a, b in REP: text = text.replace(a, b)
    text = text.replace(' — ', ' ').replace('— ', '').replace(' —', '')
    out.append({'t0': start[c[0]], 't1': end[c[-1]], 'words': text.split()})
caps = []
for k, c in enumerate(out):
    at = max(0, c['t0'] - 0.08)
    nxt = out[k + 1]['t0'] - 0.08 if k + 1 < len(out) else c['t1'] + 1.0
    end_ = nxt if nxt - c['t1'] < 0.8 else c['t1'] + 0.5
    n = len(c['words'])
    words = [[w, round(c['t0'] + (c['t1'] - c['t0']) * j / n - at, 2), bool(HI.search(w))] for j, w in enumerate(c['words'])]
    caps.append({'at': round(at, 2), 'dur': round(end_ - at, 2), 'words': words})
starts = sorted(v[0] for v in TL['clips'].values())
for cp in caps:
    for st_ in starts:
        if cp['at'] < st_ < cp['at'] + cp['dur']: cp['dur'] = round(st_ - cp['at'] - 0.05, 2)
# the jumps between chances (sc.jsx starts them GAP + 0.08 s before «N-й шанс»): the last caption before a jump ends with the
# voice (0.1 s into the jump) instead of hanging over the rewind
_T = json.loads(re.search(r'export const T = (\{.*?\})\n', open('edit/times.jsx').read()).group(1))
for j in [_T[k] - 1.55 - 0.08 for k in ('L2', 'L3', 'L4', 'L5', 'L6')]:
    for cp in caps:
        if cp['at'] < j < cp['at'] + cp['dur'] - 0.1: cp['dur'] = round(j + 0.1 - cp['at'], 2)
# the twist ending: no caption for «To be continued» (the arrow says it), and nothing runs over the freeze frame
caps = [cp for cp in caps if not any(re.search(r'continued', w[0], re.I) for w in cp['words'])]
if 'freeze' in _T:
    caps = [cp for cp in caps if cp['at'] < _T['freeze'] - 0.1]
    for cp in caps: cp['dur'] = round(min(cp['dur'], _T['freeze'] - cp['at']), 2)
for cp in caps: cp['words'] = [[w, round(min(t, max(0.0, cp['dur'] - 0.03)), 2), h] for w, t, h in cp['words']]
open('edit/captions.jsx', 'w').write('export const CAPTIONS = ' + json.dumps(caps, ensure_ascii=False) + '\n')
print(len(caps))
for c in caps: print(c['at'], c['dur'], ' '.join(w[0] for w in c['words']))
