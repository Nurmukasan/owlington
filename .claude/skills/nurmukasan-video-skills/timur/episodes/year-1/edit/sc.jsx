import { W, H, C, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip } from './ui.jsx'
import { box, T as Tx } from './ui3.jsx'
import { HookTitle } from './ui6.jsx'
import { SK, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если целый год готовиться к IELTS ради девятки?» — part 1 of 4 (the user: four parts by the seasons, ~2:00 each, the
// season never named — the window shows it): September to November. Timur, 17, 6.0 -> goal 9.0.
// The same room through the seasons (the window: a green tree in September, rain in October, snow in December; the 12-month plan on
// the cork board crossed off month by month), the library in November, the rainy street in October. Facts checked on ielts.org:
// Listening band 8 is on average 35/40 (the exact marks vary by test version), the overall band is the average of the four rounded
// to the nearest half band, .75 rounds up to the next whole band (6.75 -> 7.0). Tips: an error log; the recording says the answer in
// other words (paraphrase, the echo); words in pairs (collocations, the puzzle); recall instead of rereading (the beanstalk);
// True/False/Not Given with an evidence line (the three roads); rewrite the checked essay; voice typing as a pronunciation mirror.
// Illustrations (Higgsfield, in the style of these rooms, no people): everest, echo, puzzle, beanstalk, roads, mirror.
// Layout: cards in y 236-480 above Timur's face (y 740-810); the sill owl (x 490-570, y 500-590) stays free; captions at y 872.

const rel = (at, k) => Math.max(0.05, T[k] - at)
const MONTHS = ['СЕНТЯБРЬ', 'ОКТЯБРЬ', 'НОЯБРЬ', 'ДЕКАБРЬ', 'ЯНВАРЬ', 'ФЕВРАЛЬ', 'МАРТ', 'АПРЕЛЬ', 'МАЙ', 'ИЮНЬ', 'ИЮЛЬ', 'АВГУСТ']
const NAME = { L: 'LISTENING', R: 'READING', W: 'WRITING', S: 'SPEAKING' }

// --- the series HUD: month N of 12 with a pip per month (done mint, now gold); the band now and the goal -------------------------
const calIcon = (x, y) => [<rect x={x} y={y + 6} width={40} height={34} fill={C.white} />, <rect x={x} y={y + 6} width={40} height={10} fill={C.red} />,
  <rect x={x + 8} y={y} width={4} height={10} fill={C.grey2} />, <rect x={x + 28} y={y} width={4} height={10} fill={C.grey2} />,
  ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => <rect x={x + 4 + c * 9} y={y + 20 + r * 6} width={5} height={4} fill={C.grey3} />))]
function Hud({ dur, m, band = '6.0', band2 = null, t2 = 99, from = 0 }) {
  const hf = fit(from, dur, dur), t2r = t2 - hf.at
  return (
    <Layer {...hf} animate={from > 0.05 ? popSlide() : undefined}>
      {box(56, 128, 300, 62, C.gold, C.navy1)}
      {calIcon(66, 138)}
      {Tx(120, 136, 230, 9, C.grey3, 'МЕСЯЦ ' + (m + 1) + ' ИЗ 12')}
      {Tx(120, 152, 230, 14, C.white, MONTHS[m])}
      {Array.from({ length: 12 }, (_, i) => <rect x={120 + i * 19} y={174} width={13} height={8} fill={i < m ? C.mint : i === m ? C.gold : '#3a3a6e'} />)}
      {box(470, 128, 194, 62, C.mint, C.navy1)}
      {Tx(482, 136, 84, 9, C.grey3, 'СЕЙЧАС')}{Tx(578, 136, 80, 9, C.grey3, 'ЦЕЛЬ')}
      {Tx(482, 154, 90, 24, C.white, band)}{Tx(578, 154, 80, 24, C.gold, '9.0')}
      {band2 && t2r < hf.dur - 0.05 ? <Layer {...fit(Math.max(0, t2r), hf.dur, hf.dur)} centre animate={popScale(0.3)}><rect x={478} y={150} width={92} height={34} fill={C.navy1} />{Tx(482, 154, 90, 24, C.mintL, band2)}</Layer> : null}
    </Layer>
  )
}
// a small label that slides in (safe anywhere on the canvas, inside or outside the camera)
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
// a numbered tip across the top
function Tip({ at, dur, n, title, sub = null, y = 236 }) {
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.25)}>
      {box(56, y, 608, sub ? 112 : 78, C.gold, C.navy1)}
      <rect x={56} y={y} width={170} height={28} fill={C.gold} />{Tx(56, y + 9, 170, 11, C.ink, 'СОВЕТ №' + n, 'center')}
      {Tx(72, y + 42, 576, title.length > 26 ? 15 : 19, C.white, title)}
      {sub ? Tx(72, y + 80, 576, 13, C.yellow, sub) : null}
    </Layer>
  )
}

// --- the hook: «Девять — максимальный балл»; Listening has 40 questions: a band 8 is 35 right on average, a 9 almost all 40 -------
function HookGrid({ at, dur, tF0, t35, t39 }) {
  const x0 = 72, y0 = 336, s = 26, g = 5, cells = []
  for (let i = 0; i < 40; i++) {
    const x = x0 + (i % 8) * (s + g), y = y0 + Math.floor(i / 8) * (s + g)
    cells.push(<rect x={x} y={y} width={s} height={s} fill="#2a2a58" />)
    const tg = i < 35 ? tF0 + Math.max(0.3, t35 - tF0 - 0.2) * i / 34 : t39 + (i - 35) * 0.14
    if (i < 39 && tg < dur - 0.05) cells.push(<Layer {...fit(tg, dur, dur)}><rect x={x} y={y} width={s} height={s} fill={i < 35 ? C.mint : C.gold} /></Layer>)
    if (i === 39) for (let k = 0; k < 6; k++) { const tb = t39 + 0.75 + k * 0.36; if (tb < dur - 0.1) cells.push(<Layer {...fit(tb, 0.18, dur)}><rect x={x} y={y} width={s} height={s} fill={C.gold} /></Layer>) }
  }
  const sc = (t, d, n, b, col) => <Layer {...fit(t, d, dur)} animate={popSlide(0.15)}><rect x={326} y={338} width={124} height={150} fill={C.navy1} />
    {Tx(330, 344, 120, 9, C.grey3, 'ВЕРНО', 'center')}{Tx(330, 362, 120, 18, C.white, n, 'center')}{Tx(330, 404, 120, 9, C.grey3, 'БАЛЛ', 'center')}{Tx(330, 422, 120, 30, col, b, 'center')}</Layer>
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 300, 400, 196, C.gold, C.navy1)}
      {Tx(72, 312, 380, 10, C.gold, 'LISTENING · 40 ВОПРОСОВ')}
      {cells}
      {sc(t35 - 0.1, t39 - t35 + 0.1, '35/40', '8.0', C.mintL)}
      {sc(t39 + 0.5, dur, '39-40', '9.0', C.gold)}
    </Layer>
  )
}
// the twelve months in four groups of three, each group with its own colour (the seasons, never named); the first group lights up
const MON = ['СЕН', 'ОКТ', 'НОЯ', 'ДЕК', 'ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ']
const SEAS = ['#e0782e', '#8fb4e8', '#7bc188', '#ffd23f']
function MonthStrip({ at, dur, tHi }) {
  const cw = 42, X = (i) => 68 + i * 46 + Math.floor(i / 3) * 8, y0 = 346
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 300, 596, 120, C.gold, C.navy1)}
      {Tx(56, 312, 596, 10, C.grey3, '12 МЕСЯЦЕВ ДО ЭКЗАМЕНА', 'center')}
      {[0, 1, 2, 3].map((g) => <rect x={X(g * 3)} y={334} width={X(g * 3 + 2) + cw - X(g * 3)} height={6} fill={SEAS[g]} />)}
      {MON.map((m, i) => [<rect x={X(i)} y={y0} width={cw} height={40} fill="#2a2a58" />, Tx(X(i), y0 + 15, cw, 10, C.grey4, m, 'center')])}
      {tHi < dur - 0.05 ? <Layer {...fit(tHi, dur, dur)}>{MON.slice(0, 3).map((m, i) => [<rect x={X(i)} y={y0} width={cw} height={40} fill={C.gold} />, Tx(X(i), y0 + 15, cw, 10, C.ink, m, 'center')])}
        {Tx(56, 396, 596, 10, C.gold, 'СЕГОДНЯ — ЧАСТЬ 1', 'center')}</Layer> : null}
    </Layer>
  )
}
// September diagnosis: the official practice test, the weakest skill flashes red
function Diag({ at, dur, tW }) {
  const rows = [['L', '6.5'], ['R', '6.0'], ['W', '5.5'], ['S', '6.0']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 384, 236, C.gold, C.navy1)}
      {Tx(70, 248, 356, 10, C.gold, 'ДИАГНОСТИКА · СЕНТЯБРЬ')}
      {rows.map(([k, v], i) => [Tx(70, 278 + i * 34, 220, 14, SK[k], NAME[k]), Tx(300, 278 + i * 34, 124, 16, C.white, v, 'right')])}
      {tW < dur - 0.05 ? <Layer {...fit(tW, dur, dur)}><rect x={62} y={338} width={372} height={30} fill="#4a1420" />{Tx(70, 346, 220, 14, '#ff8a8a', 'WRITING')}{Tx(300, 346, 124, 16, '#ff6a6a', '5.5', 'right')}</Layer> : null}
      <rect x={66} y={414} width={364} height={46} fill="#3a2e10" />{Tx(78, 430, 200, 14, C.white, 'ОБЩИЙ')}{Tx(300, 426, 124, 24, C.gold, '6.0', 'right')}
    </Layer>
  )
}
// tip 1: the error log — every mistake with its reason; a month later the biggest reason is what to fix first
function ErrLog({ at, dur, tWhy, rows, tMonth, tStart }) {
  const R = [['LISTENING 14', 'НЕ УСЛЫШАЛ', SK.L], ['READING 22', 'НЕ ЗНАЛ СЛОВО', SK.R], ['READING 31', 'НЕ ПОНЯЛ ЗАДАНИЕ', SK.R]]
  const B = [['НЕ УСЛЫШАЛ', 12, '#ff6a6a'], ['НЕ ЗНАЛ СЛОВО', 7, C.gold], ['НЕ ПОНЯЛ ЗАДАНИЕ', 4, C.grey3]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 236, C.gold, C.navy1)}
      <rect x={56} y={236} width={250} height={28} fill={C.gold} />{Tx(56, 245, 250, 11, C.ink, 'ЖУРНАЛ ОШИБОК', 'center')}
      {Tx(72, 280, 220, 9, C.grey3, 'ВОПРОС')}{Tx(300, 280, 340, 9, C.grey3, 'ПОЧЕМУ ОШИБСЯ')}
      {[0, 1, 2].map((i) => [<rect x={66} y={304 + i * 44} width={588} height={36} fill="#1a1a40" />, <rect x={290} y={308 + i * 44} width={2} height={28} fill="#2e2e5a" />])}
      {tWhy < dur - 0.05 ? <Layer {...fit(tWhy, dur, dur)}><rect x={296} y={276} width={150} height={18} fill={C.gold} />{Tx(300, 280, 340, 9, C.ink, 'ПОЧЕМУ ОШИБСЯ')}</Layer> : null}
      {R.map(([q, why, col], i) => (rows[i] < dur - 0.05 ? <Layer {...fit(rows[i], dur, dur)} animate={popSlide(0.12)}><rect x={66} y={304 + i * 44} width={588} height={36} fill="#22224e" />{Tx(76, 316 + i * 44, 210, 12, col, q)}{Tx(300, 315 + i * 44, 350, 14, C.white, why)}</Layer> : null))}
      {tMonth < dur - 0.05 ? (() => { const g = fit(tMonth, dur, dur); return (<Layer {...g}>
        <rect x={60} y={268} width={600} height={200} fill={C.navy1} />
        {Tx(72, 280, 300, 10, C.gold, 'ЧЕРЕЗ МЕСЯЦ:')}
        {B.map(([k, n, col], i) => [Tx(72, 314 + i * 46, 250, 12, C.white, k), <rect x={330} y={310 + i * 46} width={n * 20} height={20} fill={col} />, Tx(334 + n * 20, 314 + i * 46, 60, 12, col, String(n))])}
        {tStart - tMonth < g.dur - 0.1 ? <Layer {...fit(Math.max(0.3, tStart - tMonth), g.dur, g.dur)} animate={popSlide(0.15)}><rect x={72} y={440} width={268} height={22} fill="#ff6a6a" />{Tx(72, 445, 268, 10, C.ink, 'С НЕЁ И НАЧИНАЙ', 'center')}</Layer> : null}
      </Layer>) })() : null}
    </Layer>
  )
}
// October: the question says «cheap», the speaker says «doesn't cost much» — the same meaning in other words (with the translations)
function Para({ at, dur, tRec, tSame = 99, y = 296 }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, y, 608, 170, C.gold, C.navy1)}
      {Tx(72, y + 16, 170, 10, C.grey3, 'В ВОПРОСЕ:')}{Tx(250, y + 10, 400, 22, C.white, 'cheap')}{Tx(250, y + 40, 400, 11, C.grey3, '= дешёвый')}
      {tRec < dur - 0.05 ? <Layer {...fit(tRec, dur, dur)} animate={popSlide(0.15)}>{Tx(72, y + 78, 170, 10, C.grey3, 'ДИКТОР:')}{Tx(250, y + 72, 400, 18, C.mintL, "doesn't cost much")}{Tx(250, y + 100, 400, 11, C.grey3, '= стоит недорого')}</Layer> : null}
      {tSame < dur - 0.05 ? <Layer {...fit(tSame, dur, dur)} animate={popSlide(0.15)}><rect x={66} y={y + 130} width={588} height={30} fill={C.gold} />{Tx(66, y + 139, 588, 11, C.ink, 'СМЫСЛ ТОТ ЖЕ — СЛОВА ДРУГИЕ', 'center')}</Layer> : null}
    </Layer>
  )
}
// the echo: you shout «cheap», the mountains answer «doesn't cost much»
function EchoCard({ at, dur, tAns }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 150, 608, 130, C.gold, C.navy1)}
      {Tx(72, 168, 200, 10, C.grey3, 'ТЫ КРИЧИШЬ:')}{Tx(300, 162, 340, 22, C.white, 'cheap!')}
      {tAns < dur - 0.05 ? <Layer {...fit(tAns, dur, dur)} animate={popSlide(0.15)}>{Tx(72, 230, 200, 10, C.grey3, 'ЭХО ОТВЕЧАЕТ:')}{Tx(300, 224, 340, 16, C.mintL, "doesn't cost much")}</Layer> : null}
    </Layer>
  )
}
// reading: the text says when the museum opened, the statement says it was popular — nothing about it in the text: NOT GIVEN
function Quiz({ at, dur, tStmt, tPop, tAns }) {
  const btn = (x, w, t, on) => [<rect x={x} y={440} width={w} height={44} fill={on ? C.gold : '#2a2a58'} />, Tx(x, 454, w, 13, on ? C.ink : C.grey3, t, 'center')]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 262, C.gold, C.navy1)}
      {Tx(72, 250, 300, 10, C.grey3, 'В ТЕКСТЕ:')}{Tx(72, 270, 580, 14, C.white, 'The museum opened in 1990.')}{Tx(72, 292, 580, 10, C.grey3, 'музей открылся в 1990 году')}
      {tStmt < dur - 0.05 ? <Layer {...fit(tStmt, dur, dur)} animate={popSlide(0.12)}>{Tx(72, 322, 300, 10, C.grey3, 'УТВЕРЖДЕНИЕ:')}{Tx(72, 342, 580, 14, C.yellow, 'The museum was popular.')}{Tx(72, 364, 580, 10, C.grey3, 'музей был популярным')}</Layer> : null}
      {tPop < dur - 0.05 ? <Layer {...fit(tPop, dur, dur)} animate={popSlide(0.12)}><rect x={66} y={392} width={588} height={30} fill="#3a3a6e" />{Tx(66, 401, 588, 11, C.mintL, 'ПРО ПОПУЛЯРНОСТЬ — НИ СЛОВА', 'center')}</Layer> : null}
      {tAns < dur - 0.05 ? <Layer {...fit(tAns, dur, dur)} animate={popSlide(0.12)}>{btn(72, 150, 'TRUE', false)}{btn(234, 150, 'FALSE', false)}{btn(396, 252, 'NOT GIVEN', true)}</Layer> : null}
    </Layer>
  )
}
// the mock at the end of November: four skills, the average 6.25, rounded up to 6.5
function MockRes({ at, dur, times, tAvg, tRound, tOv }) {
  const rows = [['L', '7.0'], ['R', '6.5'], ['W', '5.5'], ['S', '6.0']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 384, 316, C.gold, C.navy1)}
      {Tx(70, 248, 356, 10, C.gold, 'ПРОБНЫЙ ЭКЗАМЕН · НОЯБРЬ')}
      {rows.map(([k, v], i) => (times[i] < dur - 0.05 ? <Layer {...fit(times[i], dur, dur)} animate={popSlide(0.12)}>{Tx(70, 276 + i * 32, 220, 14, k === 'W' ? '#ff8a8a' : SK[k], NAME[k])}{Tx(300, 276 + i * 32, 124, 16, k === 'W' ? '#ff8a8a' : C.white, v, 'right')}</Layer> : null))}
      {tAvg < dur - 0.05 ? <Layer {...fit(tAvg, dur, dur)} animate={popSlide(0.12)}><rect x={66} y={404} width={364} height={2} fill="#3a3a6e" />{Tx(70, 418, 230, 11, C.white, '25 : 4 = СРЕДНЕЕ')}{Tx(300, 414, 124, 18, C.white, '6.25', 'right')}</Layer> : null}
      {tRound < dur - 0.05 ? <Layer {...fit(tRound, dur, dur)} animate={popSlide(0.12)}>{Tx(70, 452, 356, 10, C.mintL, 'IELTS ОКРУГЛЯЕТ ВВЕРХ')}</Layer> : null}
      {tOv < dur - 0.05 ? <Layer {...fit(tOv, dur, dur)} centre animate={popScale(0.3)}><rect x={66} y={482} width={364} height={56} fill="#3a2e10" />{Tx(78, 502, 200, 14, C.white, 'ОБЩИЙ')}{Tx(280, 494, 144, 30, C.gold, '6.5', 'right')}</Layer> : null}
    </Layer>
  )
}
// the evidence line: for TRUE/FALSE one line of the text proves it; no line — most likely NOT GIVEN
function Evidence({ at, dur, tLine, tNo }) {
  const L = [560, 520, 548, 500, 556, 430]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 340, 608, 190, C.gold, '#fbf8f0')}
      {L.map((w, i) => <rect x={76} y={360 + i * 26} width={w} height={8} fill="#a9a8bb" />)}
      {tLine < dur - 0.05 ? (() => { const g = fit(tLine, Math.max(0.1, tNo - tLine), dur); return (<Layer {...g}><rect x={70} y={406} width={562} height={20} fill="#ffd23f" opacity={0.85} /><rect x={76} y={412} width={548} height={8} fill="#5a4a20" />
        {g.dur > 0.35 ? <Layer {...fit(0.25, g.dur, g.dur)} animate={popSlide(0.15)}><rect x={430} y={436} width={220} height={26} fill={C.ink} />{Tx(430, 443, 220, 10, C.yellow, 'ДОКАЗАТЕЛЬСТВО', 'center')}</Layer> : null}</Layer>) })() : null}
      {tNo < dur - 0.05 ? <Layer {...fit(tNo, dur, dur)} centre animate={popScale(0.2)}><rect x={150} y={410} width={420} height={50} fill={C.ink} /><rect x={154} y={414} width={412} height={42} fill="#4a1420" />{Tx(154, 428, 412, 13, '#ff8a8a', 'НЕТ СТРОЧКИ = NOT GIVEN', 'center')}</Layer> : null}
    </Layer>
  )
}
// the dashed line of the death zone across the mountain (8.0 and above)
const dashes = (y, col) => Array.from({ length: 20 }, (_, i) => <rect x={40 + i * 33} y={y} width={20} height={4} fill={col} />)

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the hook on frame 0: Timur at his desk on a September evening; 9 is the maximum; Listening's 40 questions: 35 = 8, a 9 = almost all
shot(0, ({ at, dur }) => {
  const g0 = rel(at, 'q40') - 0.1
  return (
    <Scene at={at} dur={dur} base="room_sep_w" zoom={[1.0, 1.04]}>
      <Layer at={0} dur={dur}>{HookTitle({ y: 136, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 190, text: 'ГОД ГОТОВИТЬСЯ К IELTS', size: 24, color: C.white, under: C.blue2 })}{HookTitle({ y: 232, text: 'РАДИ 9.0?', size: 34, color: C.gold })}</Layer>
      <Tag {...fit(rel(at, 'max'), g0 - rel(at, 'max'), dur)} x={70} y={312} text="9.0 — МАКСИМУМ" col={C.gold} size={16} />
      <HookGrid {...fit(g0, dur, dur)} tF0={rel(at, 'q8') - g0} t35={rel(at, 'n35') + 0.5 - g0} t39={rel(at, 'q9') + 0.3 - g0} />
    </Scene>
  )
})
// 02 this is Timur, 17; September; 6.0 -> 9.0; twelve months in four coloured groups, the first one lights up
shot(T.timur, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_sep_hi" swaps={blinks('room_sep_hi_b', [1.5, 4.8])} zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={0} from={0.05} />
    <Tag {...fit(rel(at, 'age'), dur, dur)} x={70} y={236} text="17 ЛЕТ" col={C.navy3} fg={C.white} size={16} />
    {(() => { const g = fit(rel(at, 'six'), rel(at, 'm12') - rel(at, 'six'), dur); return (
      <Layer {...g} animate={popSlide()}>{box(56, 300, 400, 80, C.gold, C.navy1)}{Tx(80, 322, 120, 30, C.white, '6.0')}
        <Layer {...fit(rel(at, 'goal') - rel(at, 'six'), g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(196, 322, 240, 30, C.gold, '→ 9.0')}</Layer></Layer>) })()}
    <MonthStrip {...fit(rel(at, 'm12'), dur, dur)} tHi={1.1} />
  </Scene>
))
// 03 a 9.0 is like Everest: 6.0 at base camp, the camps on the way up, 9.0 on the summit; the higher, the less air
shot(T.ev, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_everest3" zoom={[1.0, 1.05]} world={[
    <Tag {...fit(0.3, dur, dur)} x={500} y={188} text="9.0" col={C.gold} size={18} />,
    <Tag {...fit(rel(at, 'base'), dur, dur)} x={420} y={985} text="6.0" col={C.white} size={18} />,
    <Tag {...fit(rel(at, 'base') + 0.45, dur, dur)} x={360} y={760} text="7.0" col={C.mintL} size={14} />,
    <Tag {...fit(rel(at, 'base') + 0.75, dur, dur)} x={140} y={620} text="8.0" col={C.mintL} size={14} />,
    <Tag {...fit(rel(at, 'base') + 1.05, dur, dur)} x={566} y={430} text="8.5" col={C.mintL} size={14} />]}>
    <Chip at={rel(at, 'air')} dur={dur - rel(at, 'air')} x={56} y={130} text="ВЫШЕ — МЕНЬШЕ ВОЗДУХА" color={C.navy3} size={14} />
  </Scene>
))
// 04 September: the official practice test on the laptop — overall 6.0, Writing 5.5 the weakest (his face drops)
shot(T.S1, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_sep_lap" swaps={[['room_sep_lap2', rel(at, 'weak'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={0} />
    <Tag {...fit(rel(at, 'test') + 0.3, rel(at, 'ov6') - rel(at, 'test') - 0.3, dur)} x={70} y={236} text="ОФИЦИАЛЬНЫЙ ПРОБНИК" col={C.navy3} fg={C.white} size={13} />
    <Diag {...fit(rel(at, 'ov6') - 0.1, dur, dur)} tW={rel(at, 'weak') + 0.5 - (rel(at, 'ov6') - 0.1)} />
  </Scene>
))
// 05 tip 1: the error log — every mistake with its reason; a month later the most frequent reason is where to start
shot(T.tip1, ({ at, dur }) => {
  const e0 = rel(at, 'each') - 0.05
  return (
    <Scene at={at} dur={dur} base="room_sep_w" zoom={[1.02, 1.06]}>
      <Hud dur={dur} m={0} />
      <Tip {...fit(0.05, e0 - 0.05, dur)} n={1} title="ЖУРНАЛ ОШИБОК" sub="КАЖДАЯ ОШИБКА — С ПРИЧИНОЙ" />
      <ErrLog {...fit(e0, dur, dur)} tWhy={rel(at, 'why') - e0} rows={[rel(at, 'r1') - e0, rel(at, 'r2') - e0, rel(at, 'r3') - e0]} tMonth={rel(at, 'month') - e0} tStart={rel(at, 'start') - e0} />
    </Scene>
  )
})
// 06 October in the rain, headphones on: the question says «cheap», the speaker «doesn't cost much» — he waited for «cheap» and missed it
shot(T.O, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="street_a" swaps={[['street_b', rel(at, 'missed') + 0.3, dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={1} />
    <Tag {...fit(rel(at, 'secret'), dur, dur)} x={70} y={236} text="СЕКРЕТ LISTENING" col={C.gold} size={14} />
    <Para {...fit(rel(at, 'qcheap') - 0.05, dur, dur)} tRec={rel(at, 'rec') - rel(at, 'qcheap') + 0.3} tSame={rel(at, 'same') - rel(at, 'qcheap') + 0.05} />
    <Chip at={rel(at, 'missed') + 0.9} dur={dur - rel(at, 'missed') - 0.9} x={56} y={560} text="ПРОПУСТИЛ!" color={C.red} size={16} />
  </Scene>
))
// 07 as if you shout «cheap» into the mountains and the echo answers «doesn't cost much»; tip 2 — think of the other words
shot(T.echo, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_echo3" zoom={[1.0, 1.05]}>
    <EchoCard {...fit(0.1, rel(at, 'syn') - 0.1, dur)} tAns={rel(at, 'echoAns') - 0.1 + 0.1} />
    <Tip {...fit(rel(at, 'syn'), dur, dur)} n={2} title="ДУМАЙ ДРУГИМИ СЛОВАМИ" sub="cheap = inexpensive = doesn't cost much" y={150} />
  </Scene>
))
// 08 November: the library, Reading and True / False / Not Given
shot(T.N, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="lib_n" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={2} />
    <Tag {...fit(0.3, dur, dur)} x={70} y={236} text="READING" col={C.gold} size={14} />
  </Scene>
))
// 09 the three roads: TRUE the open sunny path, FALSE the barrier, NOT GIVEN the fog
shot(T.tfng, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_roads3" zoom={[1.0, 1.04]} world={[
    <Tag {...fit(0.05, dur, dur)} x={60} y={560} text="TRUE" col={C.mint} size={16} />,
    <Tag {...fit(rel(at, 'tF'), dur, dur)} x={470} y={700} text="FALSE" col="#ff8a8a" size={16} />,
    <Tag {...fit(rel(at, 'tN'), dur, dur)} x={420} y={330} text="NOT GIVEN" col={C.grey4} size={16} />]} />
))
// 10 the example: the text says when it opened, the statement says it was popular — nothing about that in the text -> NOT GIVEN
shot(Math.max(T.txt, T.tN + 1.0), ({ at, dur }) => (
  <Scene at={at} dur={dur} base="lib_think" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={2} />
    <Quiz {...fit(0.05, dur, dur)} tStmt={rel(at, 'stmt') - 0.05} tPop={rel(at, 'pop') - 0.05} tAns={rel(at, 'ans') + 0.3} />
  </Scene>
))
// 11 FALSE is when the text says the opposite: «opened in 2000» — the barrier
shot(T.false, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_roads3" zoom={[1.04, 1.08]} world={[<Tag {...fit(0.1, dur, dur)} x={470} y={700} text="FALSE" col="#ff8a8a" size={18} />]}>
    {(() => { const g = fit(0.2, dur, dur); return (<Layer {...g} animate={popSlide()}>{box(56, 140, 608, 150, '#ff8a8a', C.navy1)}
      {Tx(72, 156, 580, 12, C.white, 'ТЕКСТ: opened in 1990')}
      <Layer {...fit(rel(at, 'ex2') - 0.2, g.dur, g.dur)} animate={popSlide(0.12)}>{Tx(72, 188, 580, 12, C.yellow, 'УТВЕРЖДЕНИЕ: opened in 2000')}{Tx(72, 230, 580, 12, '#ff8a8a', 'ТЕКСТ ГОВОРИТ ОБРАТНОЕ → FALSE')}</Layer></Layer>) })()}
  </Scene>
))
// 12 tip 3: for TRUE and FALSE find the evidence line; no line — most likely NOT GIVEN
shot(T.tip3, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="lib_n" zoom={[1.02, 1.06]}>
    <Hud dur={dur} m={2} />
    <Tip {...fit(0.05, dur, dur)} n={3} title="ИЩИ СТРОЧКУ-ДОКАЗАТЕЛЬСТВО" />
    <Evidence {...fit(0.4, dur, dur)} tLine={rel(at, 'line') - 0.4} tNo={rel(at, 'nf') - 0.4} />
  </Scene>
))
// 13 the end of November, the mock on the laptop: 7.0, 6.5, 5.5, 6.0 -> average 6.25 -> IELTS rounds it up -> 6.5 (he smiles)
shot(T.mock, ({ at, dur }) => {
  const m0 = rel(at, 'L') - 0.1
  return (
    <Scene at={at} dur={dur} base="room_nov_lap" swaps={[['room_nov_happy', rel(at, 'ov65'), dur]]} zoom={[1.0, 1.04]}>
      <Hud dur={dur} m={2} band2="6.5" t2={rel(at, 'ov65') + 0.3} />
      <Tag {...fit(0.1, m0 - 0.1, dur)} x={70} y={236} text="ПРОБНЫЙ ЭКЗАМЕН" col={C.navy3} fg={C.white} size={14} />
      <MockRes {...fit(m0, dur, dur)} times={[0.1, rel(at, 'R') - m0, rel(at, 'Wr') - m0, rel(at, 'Sp') - m0]} tAvg={rel(at, 'avg') - m0} tRound={rel(at, 'round') - m0} tOv={rel(at, 'ov65') - m0} />
    </Scene>
  )
})
// 14 back on the mountain: Timur between base camp and camp 7.0; Writing still 5.5
shot(T.stuck, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_everest3" zoom={[1.03, 1.08]} world={[
    <Tag {...fit(0.1, dur, dur)} x={420} y={985} text="6.0" col={C.grey3} size={16} />,
    <Tag {...fit(0.1, dur, dur)} x={360} y={760} text="7.0" col={C.grey3} size={14} />,
    <Tag {...fit(0.4, dur, dur)} x={470} y={822} text="ТИМУР 6.5" col={C.gold} size={14} />]}>
    <Chip at={0.3} dur={dur - 0.3} x={56} y={130} text="WRITING: 5.5" color={C.red} size={14} />
  </Scene>
))
// 15 the tease: «А что будет, если Тимур возьмётся за райтинг всерьёз?» — part 2
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_nov_end" swaps={blinks('room_nov_end_b', [1.2])} zoom={[1.0, 1.05]}>
    <Hud dur={dur} m={2} band="6.5" />
    {(() => { const g = fit(0.2, dur, dur); return (
      <Layer {...g} centre animate={popScale(0.3)}>{box(110, 250, 500, 150, C.gold, C.navy1)}{Tx(110, 268, 500, 11, C.grey3, 'ЧАСТЬ 2', 'center')}{Tx(110, 300, 500, 30, C.gold, 'WRITING 5.5 → ?', 'center')}
        <Layer {...fit(rel(at, 'watch') - 0.2, g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(110, 362, 500, 11, C.mintL, 'СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ', 'center')}</Layer></Layer>) })()}
  </Scene>
))
