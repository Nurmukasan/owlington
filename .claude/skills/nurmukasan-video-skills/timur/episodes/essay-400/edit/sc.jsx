import { W, H, C, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip } from './ui.jsx'
import { box, T as Tx } from './ui3.jsx'
import { HookTitle } from './ui6.jsx'
import { fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если написать эссе на 400 слов вместо 250?» (essay-400, a short episode). Facts from ielts.org (Academic Writing):
// 60 minutes, two tasks, BOTH must be completed; Task 1 at least 150 words in about 20 minutes, Task 2 at least 250 words in about
// 40 minutes; Task 2 contributes twice as much to the Writing score; if an answer is too short there may not be enough evidence to
// award higher bands; writing more is not penalised but leaves less time. Timur writes the essay for 50 minutes (400 words), has 10
// minutes for Task 1 and stops at 96 words -> Writing 5.5 instead of 6.5 (the suitcase line and picture were cut: the user asked for no clever asides). The tip: 20 + 40 minutes,
// the essay counts double but Task 1 must be finished, ~270-300 words is a common target (said as a guide, not a rule).
// Layout: cards at y 236-480 above the face (y 690-760 in the test room); captions at y 872.

const rel = (at, k) => Math.max(0.05, T[k] - at)
const fitAt = (t, dur) => fit(t, dur, dur)
function Tag({ at, dur, x, y, text, col = C.gold, fg = C.ink, size = 14 }) {
  const w = text.length * size + 24
  return (
    <Layer at={at} dur={dur} animate={popSlide(0.18)}>
      <rect x={x + 3} y={y + 3} width={w + 6} height={size + 22} fill="#05060f" opacity={0.4} />
      <rect x={x - 3} y={y - 3} width={w + 6} height={size + 22} fill={C.ink} />
      <rect x={x} y={y} width={w} height={size + 16} fill={col} />
      {Tx(x + 12, y + 8, w, size, fg, text)}
    </Layer>
  )
}
// a rolling counter: the value climbs in twelve steps until t1, then holds (red when warn)
function Counter({ at, dur, x, y, label, from, to, t1, col = C.white, warn = null, suffix = '' }) {
  const n = 12, o = []
  for (let k = 0; k <= n; k++) {
    const v = Math.round(from + (to - from) * k / n), t = Math.max(0.05, t1) * k / n
    if (t < dur - 0.05) o.push(<Layer {...fit(t, k === n ? dur - t : Math.max(0.05, t1) / n + 0.01, dur)}>{Tx(x + 14, y + 30, 210, 26, k === n && warn ? warn : col, String(v) + suffix)}</Layer>)
  }
  return <Layer at={at} dur={dur} animate={popSlide()}>{box(x, y, 230, 74, C.gold, C.navy1)}{Tx(x + 14, y + 10, 210, 9, C.grey3, label)}{o}</Layer>
}
// a countdown in minutes (MM:00), twelve steps until t1
function Clock({ at, dur, x, y, label, from, to, t1, col = C.white, warn = null }) {
  const n = 12, o = []
  for (let k = 0; k <= n; k++) {
    const m = Math.round(from + (to - from) * k / n), t = Math.max(0.05, t1) * k / n
    if (t < dur - 0.05) o.push(<Layer {...fit(t, k === n ? dur - t : Math.max(0.05, t1) / n + 0.01, dur)}>{Tx(x + 14, y + 30, 210, 26, k === n && warn ? warn : col, String(m).padStart(2, '0') + ':00')}</Layer>)
  }
  return <Layer at={at} dur={dur} animate={popSlide()}>{box(x, y, 200, 74, '#7f93b4', C.navy1)}{Tx(x + 14, y + 10, 180, 9, C.grey3, label)}{o}</Layer>
}
// the Writing paper: 60 minutes, two tasks, the minimum words, both required
function Structure({ at, dur, t1, t2, tBoth }) {
  const row = (y, a, b, c) => [<rect x={72} y={y} width={576} height={50} fill="#22224e" />, Tx(86, y + 9, 320, 12, C.white, a), Tx(86, y + 30, 320, 10, C.grey3, b), Tx(380, y + 16, 254, 14, C.mintL, c, 'right')]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 226, C.gold, C.navy1)}
      {Tx(72, 250, 580, 11, C.gold, 'WRITING (ПИСЬМЕННАЯ ЧАСТЬ) · 60 МИН · 2 ЗАДАНИЯ')}
      {t1 < dur - 0.05 ? <Layer {...fit(t1, dur, dur)} animate={popSlide(0.12)}>{row(278, 'ЗАДАНИЕ 1', '~20 МИНУТ', 'МИН. 150 СЛОВ')}</Layer> : null}
      {t2 < dur - 0.05 ? <Layer {...fit(t2, dur, dur)} animate={popSlide(0.12)}>{row(338, 'ЗАДАНИЕ 2 · ЭССЕ', '~40 МИНУТ', 'МИН. 250 СЛОВ')}</Layer> : null}
      {tBoth < dur - 0.05 ? <Layer {...fit(tBoth, dur, dur)} centre animate={popScale(0.2)}><rect x={72} y={402} width={576} height={44} fill={C.gold} />{Tx(72, 416, 576, 13, C.ink, 'ОБА ЗАДАНИЯ ОБЯЗАТЕЛЬНЫ', 'center')}</Layer> : null}
    </Layer>
  )
}
// why: too short — not enough material for a high band; length earns nothing; more words, more mistakes
function Why({ at, dur, times }) {
  const rows = [['КОРОТКО → МАЛО МАТЕРИАЛА ДЛЯ ВЫСОКОГО БАЛЛА', '#ff8a8a'], ['ДЛИННО → ЗА ДЛИНУ БАЛЛЫ НЕ ДАЮТ', C.gold], ['БОЛЬШЕ СЛОВ → БОЛЬШЕ ОШИБОК', C.grey4]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 170, C.gold, C.navy1)}
      {Tx(72, 250, 580, 10, C.grey3, 'ЭКЗАМЕНАТОР ОЦЕНИВАЕТ КАК, А НЕ СКОЛЬКО')}
      {rows.map(([t, col], i) => (times[i] < dur - 0.05 ? <Layer {...fit(times[i], dur, dur)} animate={popSlide(0.12)}><rect x={72} y={276 + i * 42} width={576} height={34} fill="#22224e" />{Tx(86, 287 + i * 42, 560, 11, col, t)}</Layer> : null))}
    </Layer>
  )
}
// the result: Task 1 unfinished — Writing 5.5 instead of 6.5
function Result({ at, dur }) {
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.25)}>
      {box(110, 250, 500, 170, '#ff8a8a', C.navy1)}
      {Tx(110, 266, 500, 11, C.grey3, 'WRITING', 'center')}
      {Tx(130, 296, 460, 11, C.white, 'ЗАДАНИЕ 1: 96 ИЗ 150 СЛОВ')}
      {Tx(130, 322, 460, 11, C.white, 'ЭССЕ: 400 СЛОВ, НО С ОШИБКАМИ')}
      {Tx(130, 360, 200, 30, '#ff6a6a', '5.5')}{Tx(250, 368, 340, 12, C.grey3, 'ВМЕСТО 6.5')}
    </Layer>
  )
}
// the tip: 20 + 40 minutes on a 60-minute bar, the essay counts double, the guide 270-300 words
function Plan({ at, dur, t40, tW, tAim }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 214, C.gold, C.navy1)}
      <rect x={56} y={236} width={170} height={28} fill={C.gold} />{Tx(56, 245, 170, 11, C.ink, 'СОВЕТ', 'center')}
      <rect x={72} y={284} width={192} height={52} fill={C.mint} />{Tx(72, 294, 192, 12, C.ink, 'ЗАДАНИЕ 1', 'center')}{Tx(72, 314, 192, 12, C.ink, '20 МИН', 'center')}
      {t40 < dur - 0.05 ? <Layer {...fit(t40, dur, dur)} animate={popSlide(0.12)}><rect x={268} y={284} width={380} height={52} fill={C.gold} />{Tx(268, 294, 380, 12, C.ink, 'ЭССЕ', 'center')}{Tx(268, 314, 380, 12, C.ink, '40 МИН', 'center')}</Layer> : null}
      {tW < dur - 0.05 ? <Layer {...fit(tW, dur, dur)} animate={popSlide(0.12)}>{Tx(72, 352, 580, 11, C.white, 'ЭССЕ ВЕСИТ ×2, НО ЗАДАНИЕ 1 — ДОПИСАТЬ')}</Layer> : null}
      {tAim < dur - 0.05 ? <Layer {...fit(tAim, dur, dur)} animate={popSlide(0.12)}><rect x={72} y={384} width={576} height={44} fill="#22224e" />{Tx(72, 398, 576, 13, C.mintL, 'ОРИЕНТИР ДЛЯ ЭССЕ: 270-300 СЛОВ', 'center')}</Layer> : null}
    </Layer>
  )
}

// the exam screen overlays on the scr_* plates (plate units x5 = px): the top bar (IELTS · WRITING, the minutes left), the Part 1 /
// Part 2 tab names, the word counter in the bottom bar, and a white mask over the answer panel that slides down as the text grows
function ScreenUI({ dur, part = 2, words = null, minutes = null, t1 = 1, of = null, warn = false, lines = null }) {
  const n = 12, o = [], T1 = Math.max(0.3, Math.min(t1, dur - 0.1))
  const step = (k) => (T1 * k) / n, len = (k) => (k === n ? dur - step(k) : T1 / n + 0.01)
  for (let k = 0; k <= n; k++) {
    if (step(k) >= dur - 0.05) continue
    const last = k === n && warn, f = k / n
    const kids = []
    if (lines) { const L = Math.round(lines[0] + (lines[1] - lines[0]) * f); kids.push(<rect x={338} y={372 + L * 20} width={378} height={Math.max(0, 798 - (372 + L * 20))} fill="#ffffff" />) }
    if (words) { const v = Math.round(words[0] + (words[1] - words[0]) * f), t = 'СЛОВ: ' + v + (of ? ' / ' + of : ''); const w = t.length * 14 + 20
      kids.push(<rect x={704 - w} y={802} width={w} height={34} fill={last ? '#ff6a6a' : C.gold} />, Tx(704 - w + 10, 812, w, 14, C.ink, t)) }
    if (minutes) { const m = Math.round(minutes[0] + (minutes[1] - minutes[0]) * f); kids.push(Tx(380, 318, 320, 12, last ? '#ff8a8a' : C.white, 'ОСТАЛОСЬ ' + m + ' МИН', 'right')) }
    o.push(<Layer {...fit(step(k), len(k), dur)}>{kids}</Layer>)
  }
  return (
    <Layer at={0} dur={dur}>
      {Tx(16, 318, 300, 12, C.white, 'IELTS · WRITING')}
      {Tx(20, 821, 150, 11, part === 1 ? C.white : '#1d2a4a', 'PART 1', 'center')}{Tx(190, 821, 150, 11, part === 2 ? C.white : '#1d2a4a', 'PART 2', 'center')}
      {o}
    </Layer>
  )
}
// the camera on Timur in the test room: his face (y 650-770 on the plate) big, its bottom at y ~780, above the captions
const FACE = { zoom: [1.55, 1.6], panY: [-62, -68] }

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])
const blink = (k, dur) => every(k, dur, 2.2, 0.12, 1.2)

// 01 the hook on frame 0: the exam screen, the essay growing, the word counter running up to 400
shot(0, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="scr_t2" zoom={[1.0, 1.03]}>
    <ScreenUI dur={dur} part={2} words={[0, 400]} lines={[0, 21]} t1={dur - 0.7} />
    <Layer at={0} dur={dur}>{HookTitle({ y: 120, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 172, text: 'ЭССЕ НА 400 СЛОВ', size: 26, color: C.white, under: C.blue2 })}{HookTitle({ y: 212, text: 'ВМЕСТО 250?', size: 30, color: C.gold })}</Layer>
  </Scene>
))
// 02 this is Timur at the computer test; he is sure the longer, the higher the band
shot(T.timur, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="cbt_conf" {...FACE}>
    <Tag {...fitAt(0.15, dur)} x={56} y={250} text="ТИМУР СДАЁТ IELTS" col={C.white} size={14} />
    <Tag {...fitAt(rel(at, 'sure'), dur)} x={56} y={306} text="ЧЕМ ДЛИННЕЕ — ТЕМ ВЫШЕ БАЛЛ?" col={C.gold} size={13} />
  </Scene>
))
// 03 the Writing paper: 60 minutes, Task 1 min 150 words, the essay min 250, both required
shot(T.w60, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="cbt_type" swaps={blink('cbt_type_b', dur)} {...FACE}>
    <Structure {...fitAt(0.1, dur)} t1={rel(at, 't1') - 0.1} t2={rel(at, 't2') - 0.1} tBoth={rel(at, 'both') - 0.1} />
  </Scene>
))
// 04 he writes the essay for 50 minutes — 400 words (the screen: Part 2 open, the counter and the minutes running)
shot(T.writes, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="scr_t2" zoom={[1.0, 1.03]}>
    <ScreenUI dur={dur} part={2} words={[0, 400]} lines={[0, 21]} minutes={[60, 10]} t1={dur - 0.6} />
    <Tag {...fitAt(0.1, dur)} x={56} y={222} text="ЗАДАНИЕ 2 — ЭССЕ" col={C.gold} size={14} />
  </Scene>
))
// 05 ten minutes left for Task 1 (a chart to describe) — he stops at 96 of 150 words, time is up
shot(T.left, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="scr_t1" zoom={[1.0, 1.03]}>
    <ScreenUI dur={dur} part={1} words={[0, 96]} of={150} lines={[0, 6]} minutes={[10, 0]} t1={dur - 1.1} warn />
    <Tag {...fitAt(0.1, dur)} x={56} y={222} text="ЗАДАНИЕ 1 — ОПИСАТЬ ГРАФИК" col={C.mint} size={14} />
    {dur > 1.2 ? <Layer at={dur - 1.0} dur={0.95} centre animate={popScale(0.15)}><rect x={150} y={500} width={420} height={64} fill={C.red} /><rect x={150} y={500} width={420} height={6} fill="#ff8a8a" />{Tx(150, 522, 420, 20, C.white, 'ВРЕМЯ ВЫШЛО', 'center')}</Layer> : null}
  </Scene>
))
// 06 why: a short answer gives too little material; length earns nothing; more words, more mistakes
shot(T.short, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="cbt_panic" {...FACE}>
    <Why {...fitAt(0.05, dur)} times={[0.1, rel(at, 'len'), rel(at, 'more')]} />
  </Scene>
))
// 07 the result: Writing 5.5 instead of 6.5
shot(T.res, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_sad" swaps={blinks('room_sad_b', [1.2])} zoom={[1.0, 1.04]}>
    <Result {...fitAt(0.2, dur)} />
  </Scene>
))
// 08 the tip: 20 minutes on Task 1, 40 on the essay; the essay counts double but finish Task 1; ~270-300 words
shot(T.tip, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_tip" swaps={blinks('room_tip_b', [1.6, 4.4])} zoom={[1.0, 1.04]}>
    <Plan {...fitAt(0.05, dur)} t40={rel(at, 'w40') - 0.05} tW={rel(at, 'weight') - 0.05} tAim={rel(at, 'aim') - 0.05} />
  </Scene>
))
// 09 the tease: Timur as the examiner (the card stays to the last frame)
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_end" zoom={[1.0, 1.05]}>
    {(() => { const g = fitAt(0.2, dur); return (
      <Layer {...g} centre animate={popScale(0.3, false)}>{box(110, 250, 500, 150, C.gold, C.navy1)}{Tx(110, 268, 500, 11, C.grey3, 'СЛЕДУЮЩАЯ СЕРИЯ', 'center')}{Tx(110, 300, 500, 20, C.gold, 'ТИМУР —', 'center')}{Tx(110, 328, 500, 20, C.gold, 'ЭКЗАМЕНАТОР?', 'center')}
        <Layer {...fit(rel(at, 'watch') - 0.2, g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(110, 368, 500, 10, C.mintL, 'СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ', 'center')}</Layer></Layer>) })()}
  </Scene>
))
