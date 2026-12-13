// UI for universe #10 (the optimal 60-day plan), inside the TikTok/IG safe zone: x 56-664, nothing above y 120,
// the right column (x > 610) free of text from y 600, captions centred at y 872. Room plates: cards stay in the left column
// (x 70-450) so the owl on the sill stays visible; full-width cards only over darkened or faceless plates.
import { W, H, C, IMG, Layer, popScale, popSlide } from './lib.jsx'
import { box, T as Tx } from './ui3.jsx'
import { SK, SKN, fit, bigTick, cross } from './ui9.jsx'

const NAVY = '#26264f'
const tab = (x, y, text, col, fg = C.ink, size = 14) => [
  <rect x={x + 14} y={y - 38} width={text.length * size + 28} height={32} fill={C.ink} />,
  <rect x={x + 16} y={y - 36} width={text.length * size + 24} height={30} fill={col} />,
  Tx(x + 28, y - 28, 520, size, fg, text),
]
const pop = (t, dur, children, k = 0.18) => <Layer {...fit(Math.max(0.05, t), dur, dur)} centre animate={popScale(k)}>{children}</Layer>

// a chip that gets crossed out with a thick red bar (the hook: no clones, no 16 hours)
export function Crossed({ at, dur, x, y, text, size = 20, color = '#3a3a6e', tStrike = 0.22 }) {
  const w = text.length * size + 36, h = size + 28
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.22)}>
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} fill={C.ink} />
      <rect x={x} y={y} width={w} height={h} fill={color} />
      {Tx(x + 18, y + 14, w, size, C.white, text)}
      <Layer {...fit(tStrike, dur, dur)} centre animate={popScale(0.16)}>
        <rect x={x + 10} y={y + h / 2 - 2} width={w - 20} height={4} fill={C.red} />
        <rect x={x + w - 22} y={y - 14} width={46} height={46} fill={C.ink} />
        {cross(x + w - 17, y - 9, C.red, 7)}
      </Layer>
    </Layer>
  )
}

// how Writing and Speaking are marked: four criteria, 25 % each; vocabulary is only one of them
export function CriteriaCard({ at, dur, tVocab }) {
  const x = 70, y = 262, w = 580, h = 330
  const cols = [[90, 'ПИСЬМО', SK.W, ['ОТВЕТ НА ЗАДАНИЕ', 'СВЯЗНОСТЬ', 'СЛОВАРЬ', 'ГРАММАТИКА'], 2], [368, 'SPEAKING', SK.S, ['БЕГЛОСТЬ', 'СЛОВАРЬ', 'ГРАММАТИКА', 'ПРОИЗНОШЕНИЕ'], 1]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.gold, C.navy1)}
      {cols.map(([cx, title, col, rows]) => [
        Tx(cx, y + 20, 262, 15, col, title),
        ...rows.map((r, i) => [<rect x={cx} y={y + 54 + i * 66} width={262} height={54} fill={NAVY} />, Tx(cx + 12, y + 64 + i * 66, 240, 12, C.white, r), Tx(cx + 12, y + 86 + i * 66, 240, 11, C.grey3, '25%')]),
      ])}
      <Layer {...fit(tVocab, dur, dur)} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.08, value: 1 }] }]}>
        {cols.map(([cx, , , , vi]) => [
          <rect x={cx - 4} y={y + 50 + vi * 66} width={270} height={62} fill="#00000000" strokeColor={C.gold} strokeWidth={5} />,
          <rect x={cx} y={y + 54 + vi * 66} width={262} height={54} fill={C.gold} />,
          Tx(cx + 12, y + 64 + vi * 66, 240, 12, C.ink, 'СЛОВАРЬ'), Tx(cx + 12, y + 86 + vi * 66, 240, 11, C.ink, 'ТОЛЬКО 25%'),
        ])}
      </Layer>
    </Layer>
  )
}

// Writing: Task 2 counts twice as much as Task 1 (and gets 40 of the 60 minutes)
export function TaskWeight({ at, dur, tTwo = 0.6 }) {
  const x = 70, y = 300, w = 580, h = 220
  const row = (i, label, mins, k, col) => [
    Tx(90, y + 60 + i * 80, 150, 14, C.white, label), Tx(90, y + 84 + i * 80, 150, 12, C.grey3, mins),
    <rect x={250} y={y + 56 + i * 80} width={120 * k} height={40} fill={col} />, <rect x={250} y={y + 56 + i * 80} width={120 * k} height={6} fill={C.white} opacity={0.35} />,
    Tx(260 + 120 * k, y + 66 + i * 80, 80, 20, col, '×' + k),
  ]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {tab(x, y, 'ПИСЬМО: ДВА ЗАДАНИЯ', SK.W)}
      {box(x, y, w, h, SK.W, C.navy1)}
      {row(0, 'ЗАДАНИЕ 1', '20 МИН', 1, C.grey2)}
      {pop(tTwo, dur, row(1, 'ЗАДАНИЕ 2', '40 МИН', 2, C.gold))}
    </Layer>
  )
}

// the day: 4 hours, every skill every day, the hardest first (left column)
const SCHED = [['09:00', 'ПИСЬМО', '60', SK.W], ['10:15', 'READING', '60', SK.R], ['11:30', 'LISTENING', '45', SK.L], ['17:00', 'SPEAKING', '45', SK.S], ['21:00', 'СЛОВА', '30', C.gold]]
export function Schedule({ at, dur, tRows, tMorning }) {
  const x = 70, y = 262, w = 380, h = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.mint, C.navy1)}
      {Tx(88, y + 18, 340, 15, C.white, '4 ЧАСА В ДЕНЬ')}
      {SCHED.map(([t, name, m], i) => [<rect x={88} y={y + 54 + i * 40} width={14} height={14} fill="#3a3a6e" />, Tx(110, y + 54 + i * 40, 80, 13, '#4a4a7e', t), <rect x={190} y={y + 57 + i * 40} width={name.length * 13} height={8} fill="#2a2a5a" />])}
      {SCHED.map(([t, name, m, col], i) => pop(tRows + i * 0.12, dur, [
        <rect x={88} y={y + 54 + i * 40} width={14} height={14} fill={col} />,
        Tx(110, y + 54 + i * 40, 80, 13, C.grey3, t), Tx(190, y + 54 + i * 40, 150, 13, col, name), Tx(330, y + 54 + i * 40, 100, 13, C.white, m + ' МИН', 'right'),
      ]))}
      <Layer {...fit(tMorning, dur, dur)} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.1, value: 1 }] }]}>
        <rect x={80} y={y + 44} width={362} height={34} fill="#00000000" strokeColor={C.yellow} strokeWidth={4} />
        <rect x={418} y={y + 52} width={16} height={16} fill={C.yellow} />
      </Layer>
    </Layer>
  )
}

// the week: five study days, a full mock on Saturday, Sunday off (left column)
export function WeekStrip({ at, dur, tSun }) {
  const x = 70, y = 262, w = 380, h = 196
  const D = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.mint, C.navy1)}
      {Tx(88, y + 18, 340, 15, C.white, 'НЕДЕЛЯ')}
      {D.map((d, i) => {
        const cx = 86 + i * 50, sat = i === 5, sun = i === 6
        const cell = [<rect x={cx} y={y + 50} width={44} height={70} fill={sat ? C.gold : sun ? '#3a3a6e' : NAVY} />, Tx(cx, y + 58, 44, 11, sat ? C.ink : C.grey3, d, 'center'),
          Tx(cx, y + 86, 44, sat || sun ? 9 : 11, sat ? C.ink : sun ? C.grey3 : C.mintL, sat ? 'ТЕСТ' : sun ? 'ОТДЫХ' : '4 Ч', 'center')]
        return sun ? pop(tSun, dur, [<rect x={cx} y={y + 50} width={44} height={70} fill={C.mint} />, Tx(cx, y + 58, 44, 11, C.ink, d, 'center'), Tx(cx, y + 88, 44, 9, C.ink, 'ОТДЫХ', 'center')]) : cell
      })}
      {Tx(88, y + 140, 340, 12, C.gold, 'СБ: ПОЛНЫЙ ПРОБНИК')}
      {Tx(88, y + 162, 340, 12, C.mintL, 'ВС: ОТДЫХ')}
    </Layer>
  )
}

// the listening trap: the answer first heard, then corrected (left column, under the recording bubble)
export function AnswerCard({ at, dur, tWrong, tRight, y = 472 }) {
  const x = 70, w = 380, h = 118
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={w} height={h} fill={C.ink} /><rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="#f4ead2" />
      {Tx(x + 22, y + 22, 340, 13, '#5a4a3a', 'WORKSHOP DAY:')}
      <rect x={x + 22} y={y + 80} width={300} height={3} fill="#9a8c70" />
      {pop(tWrong, dur, Tx(x + 30, y + 52, 300, 18, '#2e51a6', 'TUESDAY'))}
      <Layer {...fit(tRight, dur, dur)} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.05, value: 1 }] }]}>
        <rect x={x + 24} y={y + 58} width={136} height={6} fill={C.red} />
      </Layer>
      {pop(tRight + 0.25, dur, [Tx(x + 180, y + 52, 200, 18, '#2f8a4a', 'WEDNESDAY')])}
    </Layer>
  )
}

// reading: the question and the text say the same thing in other words (left column)
export function Paraphrase({ at, dur, tMatch }) {
  const x = 70, y = 330, w = 380, h = 190
  const line = (yy, words, size = 15) => { let cx = 90; return words.map(([s, col]) => { const t = Tx(cx, yy, s.length * size + 4, size, col, s); cx += (s.length + 1) * size; return t }) }
  const hl = (yy, x0, n, col, size = 15) => <rect x={x0 - 4} y={yy - 6} width={n * size + 8} height={size + 12} fill={col} />
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, SK.R, C.navy1)}
      {Tx(90, y + 18, 340, 11, C.grey3, 'ВОПРОС:')}
      {Tx(90, y + 98, 340, 11, C.grey3, 'ТЕКСТ:')}
      <Layer {...fit(tMatch, dur, dur)} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.12, value: 1 }] }]}>
        {hl(y + 44, 90, 6, '#7a2e4a')}{hl(y + 44, 90 + 7 * 15, 7, '#1d3a80')}
        {hl(y + 124, 90 + 4 * 15, 4, '#7a2e4a')}{hl(y + 124, 90 + 9 * 15, 9, '#1d3a80')}
      </Layer>
      {line(y + 44, [['PRICES', C.white], ['WENT UP', C.white]])}
      {line(y + 124, [['THE', C.white], ['COST', C.white], ['INCREASED', C.white]])}
      {pop(tMatch + 0.5, dur, [<rect x={300} y={y + 70} width={130} height={26} fill={C.gold} />, Tx(300, y + 77, 130, 11, C.ink, '= СИНОНИМЫ', 'center')])}
    </Layer>
  )
}

// writing: one essay a day on a four-paragraph plan (left column)
export function EssayPlan({ at, dur, tRows }) {
  const x = 70, y = 262, w = 380, h = 238
  const rows = ['1. ВСТУПЛЕНИЕ', '2. АРГУМЕНТ', '3. АРГУМЕНТ', '4. ВЫВОД']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, SK.W, C.navy1)}
      {Tx(88, y + 18, 340, 13, C.white, '1 ЭССЕ В ДЕНЬ · 40 МИН')}
      {rows.map((r, i) => [<rect x={88} y={y + 50 + i * 44} width={344} height={36} fill="#1e1e44" />, <rect x={108} y={y + 63 + i * 44} width={r.length * 13} height={8} fill="#2a2a5a" />])}
      {rows.map((r, i) => pop(tRows + i * 0.18, dur, [<rect x={88} y={y + 50 + i * 44} width={344} height={36} fill={i === 0 || i === 3 ? '#2a4a46' : NAVY} />, <rect x={88} y={y + 50 + i * 44} width={8} height={36} fill={SK.W} />, Tx(108, y + 61 + i * 44, 300, 13, C.white, r)]))}
    </Layer>
  )
}

// the "um" counter: the number goes up on every "um" in his recording (left column)
export function UmCounter({ at, dur, times, y = 500 }) {
  const x = 70, w = 380, h = 96
  const seg = [0, ...times]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.red, C.navy1)}
      {Tx(92, y + 38, 200, 18, C.white, '«ЭМ»:')}
      {seg.map((t, i) => {
        const e = i + 1 < seg.length ? seg[i + 1] : dur
        return (
          <Layer {...fit(t, e - t, dur)} centre animate={i ? [{ property: 'scale', keyframes: [{ at: 0, value: 1.5 }, { at: 0.12, value: 0.95 }, { at: 0.2, value: 1 }] }] : []}>
            {Tx(260, y + 24, 160, 44, i ? C.red : C.grey3, String(i), 'right')}
          </Layer>
        )
      })}
    </Layer>
  )
}

// words: a phrase from today's text on a flashcard, repeated after 1, 3, 7 and 14 days (left column)
export function FlashCard({ at, dur, tRepeat, y = 336 }) {
  const x = 70, w = 380
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x + 8} y={y + 8} width={w} height={150} fill="#05060f" opacity={0.45} />
      <rect x={x} y={y} width={w} height={150} fill={C.ink} /><rect x={x + 6} y={y + 6} width={w - 12} height={138} fill="#fff3b0" />
      {Tx(x + 22, y + 22, 340, 11, '#6a6070', 'ФРАЗА ИЗ ТЕКСТА')}
      {Tx(x + 22, y + 52, 340, 22, C.ink, 'a sharp rise')}
      {Tx(x + 22, y + 94, 340, 14, '#6a6070', 'резкий рост')}
      <Layer {...fit(tRepeat, dur, dur)} animate={popSlide(0.2)}>
        {box(x, y + 170, w, 84, C.gold, C.navy1)}
        {Tx(x + 18, y + 186, 340, 11, C.grey3, 'ПОВТОР ЧЕРЕЗ (ДНЕЙ):')}
        {['1', '3', '7', '14'].map((d, i) => [<rect x={x + 18 + i * 88} y={y + 210} width={72} height={30} fill={C.gold} />, Tx(x + 18 + i * 88, y + 218, 72, 14, C.ink, d, 'center')])}
      </Layer>
    </Layer>
  )
}

// the essay question vs what he wrote: off topic (full width over the paper close-up)
export function PromptCard({ at, dur, tStamp }) {
  const x = 70, y = 262, w = 580
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 120, C.gold, C.navy1)}
      {Tx(90, y + 18, 540, 11, C.gold, 'ЗАДАНИЕ:')}
      {Tx(90, y + 42, 540, 15, C.white, 'Should cities spend more on public', 'left', 1.5)}
      {Tx(90, y + 66, 540, 15, C.white, 'TRANSPORT than on roads?', 'left', 1.5)}
      <rect x={x} y={y + 150} width={w} height={150} fill={C.ink} /><rect x={x + 6} y={y + 156} width={w - 12} height={138} fill="#fbf8f0" />
      {Tx(90, y + 172, 540, 11, '#6a6070', 'ЭССЕ ТИМУРА:')}
      {Tx(90, y + 198, 540, 15, '#2e3a6a', 'Pollution is a big problem in')}
      {Tx(90, y + 224, 540, 15, '#2e3a6a', 'our world. Factories, plastic,')}
      {Tx(90, y + 250, 540, 15, '#2e3a6a', 'climate change...')}
      <Layer {...fit(tStamp, dur, dur)} centre animate={[{ property: 'scale', keyframes: [{ at: 0, value: 2.2 }, { at: 0.14, value: 0.95 }, { at: 0.24, value: 1 }] }, { property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.05, value: 1 }] }]}>
        <rect x={330} y={y + 226} width={290} height={60} fill="#00000000" strokeColor={C.red} strokeWidth={6} />
        {Tx(330, y + 246, 290, 20, C.red, 'НЕ ПО ТЕМЕ', 'center')}
      </Layer>
    </Layer>
  )
}

// writing mock bands week by week: flat at 5.0 for a month, then up once the essays are checked (left column)
export function WeekChart({ at, dur, times }) {
  const x = 70, y = 262, w = 380, h = 262
  const V = [5.0, 5.0, 5.0, 5.0, 5.5, 6.0, 6.5]
  const bar = (i, v, col) => {
    const bh = Math.round((v - 4) / 3 * 140), bx = 92 + i * 50, by = y + 210 - bh
    return [<rect x={bx} y={by} width={34} height={bh} fill={col} />, <rect x={bx} y={by} width={34} height={5} fill={C.white} opacity={0.35} />, Tx(bx - 8, by - 22, 50, 11, C.white, v.toFixed(1), 'center')]
  }
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, SK.W, C.navy1)}
      {Tx(88, y + 18, 340, 13, C.white, 'ПИСЬМО ПО НЕДЕЛЯМ')}
      <rect x={84} y={y + 210} width={352} height={3} fill={C.grey2} />
      {V.map((v, i) => [Tx(92 + i * 50, y + 222, 34, 11, C.grey3, String(i + 1), 'center'), i < 4 ? bar(i, v, '#a05a3a') : pop(times[i - 4], dur, bar(i, v, SK.W))])}
    </Layer>
  )
}

// the recipe without magic: five ticks on their words (left column)
export function Recipe({ at, dur, times }) {
  const x = 70, y = 262, w = 380
  const rows = ['ПРОБНИК', 'КРИТЕРИИ', 'КАЖДЫЙ НАВЫК КАЖДЫЙ ДЕНЬ', 'ПРОВЕРКА ПИСЬМА', 'СОН 8 ЧАСОВ']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {tab(x, y, 'РЕЦЕПТ БЕЗ МАГИИ', C.gold)}
      {box(x, y, w, 40 + rows.length * 46, C.gold, C.navy1)}
      {rows.map((r, i) => [<rect x={88} y={y + 22 + i * 46} width={30} height={30} fill={NAVY} />, Tx(132, y + 30 + i * 46, 300, 13, C.grey3, r),
        pop(times[i], dur, [<rect x={88} y={y + 22 + i * 46} width={30} height={30} fill={C.mintL} />, ...bigTick(92, y + 20 + i * 46, C.ink, 4), Tx(132, y + 30 + i * 46, 300, 13, C.white, r)])])}
    </Layer>
  )
}

// the video call frame: a top bar and Timur's self-view (a crop of a plate), all images right, text left
export function CallFrame({ at, dur, self = 'write', crop = [210, 620, 300] }) {
  const S = 150, s = S / crop[2]
  return (
    <Layer at={at} dur={dur}>
      <rect x={56} y={128} width={608} height={40} fill="#05060f" opacity={0.6} />
      <rect x={72} y={142} width={12} height={12} fill={C.red} />
      {Tx(96, 141, 400, 13, C.white, 'ВИДЕОЗВОНОК · EDINBURGH')}
      <rect x={494} y={186} width={S + 12} height={S + 12} fill={C.ink} />
      <frame x={500} y={192} width={S} height={S} layout="none" clip={true}>
        <media file={IMG[self]} x={-crop[0] * s} y={-crop[1] * s} width={W * s} height={H * s} fit="fill" />
      </frame>
    </Layer>
  )
}
