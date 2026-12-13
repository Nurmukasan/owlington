import { W, H, C, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip } from './ui.jsx'
import { box, T as Tx } from './ui3.jsx'
import { HookTitle } from './ui6.jsx'
import { SK, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если целый год готовиться к IELTS ради девятки?» — part 1 of 3 (September to December). Timur, 17, 6.0 -> goal 9.0.
// The same room through the seasons (the window: a green tree in September, rain in October, snow in December; the 12-month plan on
// the cork board crossed off month by month), the library in November, the rainy street in October. Facts checked on ielts.org:
// Listening band 8 is on average 35/40 (the exact marks vary by test version), the overall band is the average of the four rounded
// to the nearest half band, .75 rounds up to the next whole band (6.75 -> 7.0). Tips: an error log; the recording says the answer in
// other words (paraphrase, the echo); words in pairs (collocations, the puzzle); recall instead of rereading (the beanstalk);
// True/False/Not Given with an evidence line (the three roads); rewrite the checked essay; voice typing as a pronunciation mirror.
// Illustrations (Higgsfield, in the style of these rooms, no people): everest, echo, puzzle, beanstalk, roads, mirror.
// Layout: cards in y 236-480 above Timur's face (y 740-810); the sill owl (x 490-570, y 500-590) stays free; captions at y 872.

const rel = (at, k) => Math.max(0.05, T[k] - at)
const MONTHS = ['СЕНТЯБРЬ', 'ОКТЯБРЬ', 'НОЯБРЬ', 'ДЕКАБРЬ']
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

// --- the hook: Listening's 40 answers — 35 right is on average a band 8, a 9 is almost all of them ------------------------------
function HookGrid({ at, dur, t35, t39 }) {
  const x0 = 72, y0 = 336, s = 26, g = 5, cells = []
  for (let i = 0; i < 40; i++) {
    const x = x0 + (i % 8) * (s + g), y = y0 + Math.floor(i / 8) * (s + g)
    cells.push(<rect x={x} y={y} width={s} height={s} fill="#2a2a58" />)
    const tg = i < 35 ? 0.25 + Math.max(0.3, t35 - 0.45) * i / 34 : t39 + (i - 35) * 0.14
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
      {sc(t35 - 0.2, t39 - t35 + 0.2, '35/40', '8.0', C.mintL)}
      {sc(t39 + 0.5, dur, '39-40', '9.0', C.gold)}
    </Layer>
  )
}
// the twelve months, the first four lit (today: part 1)
const MON = ['СЕН', 'ОКТ', 'НОЯ', 'ДЕК', 'ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ']
function MonthStrip({ at, dur, tHi }) {
  const cw = 58, gap = 5, x0 = 69, y0 = 330
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 300, 400, 170, C.gold, C.navy1)}
      {Tx(56, 310, 400, 10, C.grey3, '12 МЕСЯЦЕВ ДО ЭКЗАМЕНА', 'center')}
      {MON.map((m, i) => { const x = x0 + (i % 6) * (cw + gap), y = y0 + Math.floor(i / 6) * 56; return [<rect x={x} y={y} width={cw} height={46} fill="#2a2a58" />, Tx(x, y + 17, cw, 11, C.grey4, m, 'center')] })}
      {tHi < dur - 0.05 ? <Layer {...fit(tHi, dur, dur)}>{MON.slice(0, 4).map((m, i) => { const x = x0 + i * (cw + gap); return [<rect x={x} y={y0} width={cw} height={46} fill={C.gold} />, Tx(x, y0 + 17, cw, 11, C.ink, m, 'center')] })}
        {Tx(56, 444, 400, 11, C.gold, 'СЕГОДНЯ — ЧАСТЬ 1', 'center')}</Layer> : null}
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
function ErrLog({ at, dur, tWhy, rows, tMonth }) {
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
        {g.dur > 0.6 ? <Layer {...fit(0.5, g.dur, g.dur)} animate={popSlide(0.15)}><rect x={72} y={440} width={268} height={22} fill="#ff6a6a" />{Tx(72, 445, 268, 10, C.ink, 'ЧИНИТЬ В ПЕРВУЮ ОЧЕРЕДЬ', 'center')}</Layer> : null}
      </Layer>) })() : null}
    </Layer>
  )
}
// October: the question says one word, the recording says it in other words
function Para({ at, dur, tRec, y = 296 }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, y, 608, 130, C.gold, C.navy1)}
      {Tx(72, y + 18, 220, 10, C.grey3, 'В ВОПРОСЕ:')}{Tx(250, y + 12, 400, 22, C.white, 'cheap')}
      {tRec < dur - 0.05 ? <Layer {...fit(tRec, dur, dur)} animate={popSlide(0.15)}>{Tx(72, y + 76, 220, 10, C.grey3, 'В ЗАПИСИ:')}{Tx(250, y + 70, 400, 20, C.mintL, "doesn't cost much")}</Layer> : null}
    </Layer>
  )
}
// words in pairs: MAKE a decision, DO research — and the pair that does not exist
function Colloc({ at, dur, tDo, tBad }) {
  const row = (y, a, b, col, bad) => [<rect x={70} y={y} width={150} height={44} fill={col} />, Tx(70, y + 14, 150, 16, C.ink, a, 'center'), Tx(236, y + 14, 300, 16, bad ? '#ff8a8a' : C.white, b),
    bad ? <rect x={66} y={y + 20} width={420} height={4} fill="#ff4a4a" /> : null, bad ? Tx(560, y + 10, 80, 24, '#ff4a4a', '×') : null]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 196, C.gold, C.navy1)}
      {row(250, 'MAKE', 'a decision', C.mint, false)}
      {tDo < dur - 0.05 ? <Layer {...fit(tDo, dur, dur)} animate={popSlide(0.12)}>{row(310, 'DO', 'research', C.mint, false)}</Layer> : null}
      {tBad < dur - 0.05 ? <Layer {...fit(tBad, dur, dur)} animate={popSlide(0.12)}>{row(370, 'MAKE', 'research', '#ff8a8a', true)}</Layer> : null}
    </Layer>
  )
}
// recall instead of rereading: the translation is hidden, he names it himself
function Recall({ at, dur, tSay }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 340, 608, 120, C.gold, C.navy1)}
      {Tx(72, 352, 300, 9, C.grey3, 'ПЕРЕВОД ЗАКРЫТ')}
      {Tx(72, 386, 260, 20, C.white, 'DECISION')}{Tx(300, 386, 40, 20, C.grey3, '=')}
      <rect x={350} y={376} width={290} height={46} fill="#3a3a6e" />{Tx(350, 390, 290, 18, C.grey3, '? ? ?', 'center')}
      {tSay < dur - 0.05 ? <Layer {...fit(tSay, dur, dur)} centre animate={popScale(0.2)}><rect x={350} y={376} width={290} height={46} fill={C.mint} />{Tx(350, 390, 290, 16, C.ink, 'РЕШЕНИЕ', 'center')}{Tx(72, 432, 400, 9, C.mintL, 'ВСПОМНИЛ САМ')}</Layer> : null}
    </Layer>
  )
}
// reading: the text says one thing, the statement asks another — the answer is NOT GIVEN
function Quiz({ at, dur, tStmt, tAns, tNo }) {
  const btn = (x, w, t, on) => [<rect x={x} y={402} width={w} height={44} fill={on ? C.gold : '#2a2a58'} />, Tx(x, 416, w, 13, on ? C.ink : C.grey3, t, 'center')]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 264, C.gold, C.navy1)}
      {Tx(72, 250, 300, 10, C.grey3, 'В ТЕКСТЕ:')}{Tx(72, 272, 580, 14, C.white, 'The museum opened in 1990.')}
      {tStmt < dur - 0.05 ? <Layer {...fit(tStmt, dur, dur)} animate={popSlide(0.12)}>{Tx(72, 316, 300, 10, C.grey3, 'УТВЕРЖДЕНИЕ:')}{Tx(72, 338, 580, 14, C.yellow, 'The museum was popular.')}</Layer> : null}
      {tAns < dur - 0.05 ? <Layer {...fit(tAns, dur, dur)} animate={popSlide(0.12)}>{btn(72, 150, 'TRUE', false)}{btn(234, 150, 'FALSE', false)}{btn(396, 252, 'NOT GIVEN', true)}</Layer> : null}
      {tNo < dur - 0.05 ? <Layer {...fit(tNo, dur, dur)} animate={popSlide(0.12)}>{Tx(72, 468, 580, 11, C.mintL, 'ОБ ЭТОМ В ТЕКСТЕ НИ СЛОВА')}</Layer> : null}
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
// December writing: the checked essay with red marks -> rewritten clean
const sheet = (x, y, marks) => [<rect x={x} y={y} width={190} height={130} fill={C.ink} />, <rect x={x + 3} y={y + 3} width={184} height={124} fill="#fbf8f0" />,
  ...[0, 1, 2, 3, 4, 5].map((i) => <rect x={x + 14} y={y + 16 + i * 18} width={[150, 130, 160, 120, 150, 90][i]} height={6} fill="#7f8aa8" />),
  ...(marks ? [<rect x={x + 44} y={y + 14} width={40} height={10} fill="#d8323c" opacity={0.7} />, <rect x={x + 90} y={y + 50} width={50} height={10} fill="#d8323c" opacity={0.7} />, <rect x={x + 30} y={y + 86} width={34} height={10} fill="#d8323c" opacity={0.7} />, <rect x={x + 160} y={y + 8} width={18} height={18} fill="#d8323c" />] : [])]
function Essay({ at, dur, tNew }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 330, 484, 150, C.gold, C.navy1)}
      {sheet(70, 340, true)}{Tx(70, 476 - 8, 190, 9, '#ff8a8a', 'ПОСЛЕ ПРОВЕРКИ', 'center')}
      {tNew < dur - 0.05 ? <Layer {...fit(tNew, dur, dur)} animate={popSlide(0.15)}>{Tx(268, 392, 50, 26, C.gold, '→')}{sheet(334, 340, false)}
        <rect x={500} y={344} width={22} height={22} fill={C.mint} />{Tx(334, 468, 190, 9, C.mintL, 'ПЕРЕПИСАЛ', 'center')}</Layer> : null}
    </Layer>
  )
}
// the phone's voice typing as a pronunciation mirror: «I think» comes out as «I sink»
function PhoneType({ at, dur, tThink, tSink }) {
  const typed = (s, t0, d, col) => [...s].map((ch, k) => (t0 + k * 0.07 < dur - 0.05 ? <Layer {...fit(t0 + k * 0.07, Math.max(0.05, d - k * 0.07), dur)}>{Tx(96 + k * 22, 352, 22, 22, col, ch)}</Layer> : null))
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={70} y={236} width={276} height={240} fill={C.ink} /><rect x={78} y={244} width={260} height={224} fill="#eef0f6" />
      <rect x={78} y={244} width={260} height={30} fill="#2e51a6" />{Tx(88, 254, 240, 9, C.white, 'ГОЛОСОВОЙ ВВОД')}
      <rect x={302} y={250} width={10} height={14} fill={C.white} /><rect x={299} y={262} width={16} height={3} fill={C.white} />
      <rect x={88} y={340} width={240} height={46} fill={C.white} /><rect x={88} y={386} width={240} height={3} fill="#5d99ea" />
      {tThink > 0.1 ? <Layer {...fit(0, tThink, dur)}>{Tx(96, 358, 230, 12, '#8a8aa0', 'СЛУШАЮ...')}<rect x={302} y={250} width={10} height={14} fill="#ff6a6a" /></Layer> : null}
      {typed('I think', tThink, tSink - tThink, '#1d1a28')}
      {tSink < dur - 0.05 ? <Layer {...fit(tSink, dur, dur)}><rect x={88} y={340} width={240} height={46} fill={C.white} />{Tx(96, 352, 230, 22, '#1d1a28', 'I sink')}
        <rect x={140} y={378} width={88} height={4} fill="#ff4a4a" />{Tx(88, 404, 250, 9, '#c8402e', 'ТЕЛЕФОН ПОНЯЛ ТАК')}{Tx(88, 426, 250, 9, '#5a6a9a', 'А ГОВОРИЛ: I THINK')}</Layer> : null}
    </Layer>
  )
}
// December mock: four skills, the average 6.75, rounded up to 7.0
function MockRes({ at, dur, times, tAvg, tRound, tOv }) {
  const rows = [['L', '7.5'], ['R', '7.0'], ['W', '6.0'], ['S', '6.5']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 384, 310, C.gold, C.navy1)}
      {Tx(70, 248, 356, 10, C.gold, 'ПРОБНЫЙ ЭКЗАМЕН · ДЕКАБРЬ')}
      {rows.map(([k, v], i) => (times[i] < dur - 0.05 ? <Layer {...fit(times[i], dur, dur)} animate={popSlide(0.12)}>{Tx(70, 276 + i * 32, 220, 14, k === 'W' ? '#ff8a8a' : SK[k], NAME[k])}{Tx(300, 276 + i * 32, 124, 16, k === 'W' ? '#ff8a8a' : C.white, v, 'right')}</Layer> : null))}
      {tAvg < dur - 0.05 ? <Layer {...fit(tAvg, dur, dur)} animate={popSlide(0.12)}><rect x={66} y={404} width={364} height={2} fill="#3a3a6e" />{Tx(70, 418, 220, 12, C.white, 'СРЕДНЕЕ')}{Tx(300, 414, 124, 18, C.white, '6.75', 'right')}</Layer> : null}
      {tRound < dur - 0.05 ? <Layer {...fit(tRound, dur, dur)} animate={popSlide(0.12)}>{Tx(70, 450, 356, 10, C.mintL, 'IELTS ОКРУГЛЯЕТ ВВЕРХ')}</Layer> : null}
      {tOv < dur - 0.05 ? <Layer {...fit(tOv, dur, dur)} centre animate={popScale(0.3)}><rect x={66} y={478} width={364} height={56} fill="#3a2e10" />{Tx(78, 498, 200, 14, C.white, 'ОБЩИЙ')}{Tx(280, 490, 144, 30, C.gold, '7.0', 'right')}</Layer> : null}
    </Layer>
  )
}
// the dashed line of the death zone across the mountain (8.0 and above)
const dashes = (y, col) => Array.from({ length: 20 }, (_, i) => <rect x={40 + i * 33} y={y} width={20} height={4} fill={col} />)

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the hook on frame 0: Timur at his desk on a September evening; the question; Listening's 40 answers: 35 = band 8, a 9 = almost all
shot(0, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_sep_w" zoom={[1.0, 1.04]}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 136, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 190, text: 'ГОД ГОТОВИТЬСЯ К IELTS', size: 24, color: C.white, under: C.blue2 })}{HookTitle({ y: 232, text: 'РАДИ 9.0?', size: 34, color: C.gold })}</Layer>
    <HookGrid {...fit(rel(at, 'q8') - 0.1, dur, dur)} t35={T.n35 + 0.5 - (T.q8 - 0.1)} t39={T.q9 + 0.3 - (T.q8 - 0.1)} />
  </Scene>
))
// 02 this is Timur, 17; September; 6.0 -> 9.0; twelve months, today the first four
shot(T.timur, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_sep_hi" swaps={blinks('room_sep_hi_b', [1.5, 4.8])} zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={0} from={0.05} />
    <Tag {...fit(rel(at, 'age'), dur, dur)} x={70} y={236} text="17 ЛЕТ" col={C.navy3} fg={C.white} size={16} />
    {(() => { const g = fit(rel(at, 'six'), rel(at, 'm12') - rel(at, 'six'), dur); return (
      <Layer {...g} animate={popSlide()}>{box(56, 300, 400, 80, C.gold, C.navy1)}{Tx(80, 322, 120, 30, C.white, '6.0')}
        <Layer {...fit(rel(at, 'goal') - rel(at, 'six'), g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(196, 322, 240, 30, C.gold, '→ 9.0')}</Layer></Layer>) })()}
    <MonthStrip {...fit(rel(at, 'm12'), dur, dur)} tHi={rel(at, 'today') + 0.3 - rel(at, 'm12')} />
  </Scene>
))
// 03 a 9.0 is Everest: 6.0 at base camp, the camps on the way up, 9.0 on the summit; the higher, the less air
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
// 05 tip 1: the error log — the question, why it went wrong; a month later the biggest reason is fixed first
shot(T.tip1, ({ at, dur }) => {
  const e0 = rel(at, 'each') - 0.05
  return (
    <Scene at={at} dur={dur} base="room_sep_w" zoom={[1.02, 1.06]}>
      <Hud dur={dur} m={0} />
      <Tip {...fit(0.05, e0 - 0.05, dur)} n={1} title="ЖУРНАЛ ОШИБОК" sub="КАЖДАЯ ОШИБКА — С ПРИЧИНОЙ" />
      <ErrLog {...fit(e0, dur, dur)} tWhy={rel(at, 'why') - e0} rows={[rel(at, 'r1') - e0, rel(at, 'r2') - e0, rel(at, 'r3') - e0]} tMonth={rel(at, 'month') - e0} />
    </Scene>
  )
})
// 06 October in the rain, headphones on: the question says «cheap», the recording says «doesn't cost much»
shot(T.O, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="street_a" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={1} />
    <Tag {...fit(rel(at, 'secret'), dur, dur)} x={70} y={236} text="СЕКРЕТ LISTENING" col={C.gold} size={14} />
    <Para {...fit(rel(at, 'qcheap') - 0.05, dur, dur)} tRec={rel(at, 'rec') - rel(at, 'qcheap') + 0.3} />
  </Scene>
))
// 07 like an echo in the mountains: the answer comes back in other words; tip 2 — synonyms for the key words in advance
shot(T.echo, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_echo3" zoom={[1.0, 1.05]}>
    <Para {...fit(0.1, rel(at, 'syn') - 0.1, dur)} tRec={rel(at, 'back') + 0.1} y={150} />
    <Tip {...fit(rel(at, 'syn'), dur, dur)} n={2} title="СИНОНИМЫ ЗАРАНЕЕ" sub="cheap = inexpensive = low-cost" y={150} />
  </Scene>
))
// 08 words in pairs: MAKE a decision, but DO research (MAKE research does not exist)
shot(T.pairs, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_oct_cards" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={1} />
    <Tip {...fit(0.05, rel(at, 'make') - 0.15, dur)} n={3} title="СЛОВА — ПАРАМИ" sub="СЛОВО + ЕГО СОСЕД" />
    <Colloc {...fit(rel(at, 'make') - 0.1, dur, dur)} tDo={rel(at, 'doR') - rel(at, 'make') + 0.1} tBad={rel(at, 'doR') - rel(at, 'make') + 0.75} />
  </Scene>
))
// 09 a word is a puzzle piece: it fits its own neighbours only — the pyramid will not fit London
shot(T.puz, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_puzzle3" zoom={[1.0, 1.05]} world={[
    <Tag {...fit(0.5, dur, dur)} x={70} y={536} text="DO RESEARCH" col={C.mint} size={14} />,
    <Tag {...fit(rel(at, 'pyr'), dur, dur)} x={110} y={972} text="MAKE RESEARCH ×" col="#ff8a8a" size={14} />]} />
))
// 10 tip 4: no rereading, recall — the translation closed, he says it himself (eyes closed)
shot(T.recall, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_oct_cards" swaps={[['room_oct_recall', rel(at, 'close'), dur]]} zoom={[1.02, 1.06]}>
    <Hud dur={dur} m={1} />
    <Tip {...fit(0.05, dur, dur)} n={4} title="НЕ ПЕРЕЧИТЫВАЙ — ВСПОМИНАЙ" />
    <Recall {...fit(rel(at, 'close') - 0.1, dur, dur)} tSay={rel(at, 'said') - rel(at, 'close') + 0.3} />
  </Scene>
))
// 11 the beanstalk: rereading is looking at the watering can, recalling is watering — the stalk grows past its markers
shot(T.reread, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_beanstalk3" zoom={[1.0, 1.05]} world={[
    <Tag {...fit(rel(at, 'water') + 0.3, dur, dur)} x={462} y={812} text="+" col={C.mint} size={16} />,
    <Tag {...fit(rel(at, 'water') + 0.6, dur, dur)} x={452} y={448} text="+" col={C.mint} size={16} />,
    <Tag {...fit(rel(at, 'water') + 0.9, dur, dur)} x={462} y={230} text="+" col={C.mint} size={16} />]}>
    <Layer {...fit(0.1, dur, dur)} animate={popSlide()}>{box(452, 300, 212, 104, C.grey3, C.navy1)}{Tx(464, 314, 196, 13, C.grey4, 'ПЕРЕЧИТЫВАТЬ')}{Tx(464, 342, 196, 11, C.grey3, '= СМОТРЕТЬ')}{Tx(464, 366, 196, 11, C.grey3, 'НА ЛЕЙКУ')}</Layer>
    <Layer {...fit(rel(at, 'water'), dur, dur)} animate={popSlide()}>{box(452, 440, 212, 80, C.mint, C.navy1)}{Tx(464, 454, 196, 13, C.mintL, 'ВСПОМИНАТЬ')}{Tx(464, 484, 196, 11, C.mint, '= ПОЛИВАТЬ')}</Layer>
  </Scene>
))
// 12 November: the library, Reading and the main trap
shot(T.N, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="lib_n" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={2} />
    <Tag {...fit(0.3, dur, dur)} x={70} y={236} text="READING · ГЛАВНАЯ ЛОВУШКА" col={C.gold} size={13} />
  </Scene>
))
// 13 the three roads: TRUE the open sunny path, FALSE the barrier, NOT GIVEN the fog
shot(T.tfng, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_roads3" zoom={[1.0, 1.04]} world={[
    <Tag {...fit(0.05, dur, dur)} x={60} y={560} text="TRUE" col={C.mint} size={16} />,
    <Tag {...fit(rel(at, 'tF'), dur, dur)} x={470} y={700} text="FALSE" col="#ff8a8a" size={16} />,
    <Tag {...fit(rel(at, 'tN'), dur, dur)} x={420} y={330} text="NOT GIVEN" col={C.grey4} size={16} />]} />
))
// 14 the example: the text says when it opened, the statement asks whether it was popular -> NOT GIVEN
shot(Math.max(T.txt, T.tN + 1.0), ({ at, dur }) => (
  <Scene at={at} dur={dur} base="lib_think" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={2} />
    <Quiz {...fit(0.05, dur, dur)} tStmt={rel(at, 'stmt') - 0.05} tAns={rel(at, 'ans') + 0.5} tNo={rel(at, 'nothing')} />
  </Scene>
))
// 15 FALSE is when the text says the opposite: the barrier
shot(T.false, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_roads3" zoom={[1.04, 1.08]} world={[<Tag {...fit(0.1, dur, dur)} x={470} y={700} text="FALSE" col="#ff8a8a" size={18} />]}>
    <Layer {...fit(0.2, dur, dur)} animate={popSlide()}>{box(56, 140, 608, 150, '#ff8a8a', C.navy1)}
      {Tx(72, 156, 580, 12, C.white, 'ТЕКСТ: opened in 1990')}{Tx(72, 188, 580, 12, C.yellow, 'УТВЕРЖДЕНИЕ: opened in 2005')}{Tx(72, 230, 580, 12, '#ff8a8a', 'ТЕКСТ ГОВОРИТ ОБРАТНОЕ → FALSE')}</Layer>
  </Scene>
))
// 16 tip 5: for TRUE and FALSE find the evidence line; no line — most likely NOT GIVEN
shot(T.tip3, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="lib_n" zoom={[1.02, 1.06]}>
    <Hud dur={dur} m={2} />
    <Tip {...fit(0.05, dur, dur)} n={5} title="ИЩИ СТРОЧКУ-ДОКАЗАТЕЛЬСТВО" />
    <Evidence {...fit(0.4, dur, dur)} tLine={rel(at, 'line') - 0.4} tNo={rel(at, 'nf') - 0.4} />
  </Scene>
))
// 17 December, snow behind the window: tip 6 — after the check, rewrite the old essay instead of writing a new one
shot(T.D, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_dec_w" zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={3} />
    <Tip {...fit(rel(at, 'rewrite') - 0.1, dur, dur)} n={6} title="ПЕРЕПИШИ СТАРОЕ ЭССЕ" />
    <Essay {...fit(0.6, dur, dur)} tNew={rel(at, 'rewrite') + 0.4 - 0.6} />
  </Scene>
))
// 18 Speaking: «свет мой, зеркальце»
shot(T.spk, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_mirror3" zoom={[1.0, 1.05]}>
    <Chip at={0.15} dur={dur - 0.15} x={56} y={130} text="SPEAKING" color={C.navy3} size={16} />
  </Scene>
))
// 19 tip 7: he talks to the phone's voice typing — «I think» comes out as «I sink»: the «th» needs fixing
shot(T.voice, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_dec_talk_c" swaps={every('room_dec_talk', dur, 0.34, 0.17, 0.15)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} m={3} />
    <PhoneType {...fit(0.15, dur, dur)} tThink={rel(at, 'think') + 0.35 - 0.15} tSink={rel(at, 'sink') + 0.5 - 0.15} />
    <Chip at={rel(at, 'fix')} dur={dur - rel(at, 'fix')} x={56} y={500} text="СОВЕТ №7: TH — ЯЗЫК МЕЖДУ ЗУБАМИ" color={C.gold} fg={C.ink} size={11} />
  </Scene>
))
// 20 the December mock on the laptop: 7.5, 7.0, 6.0, 6.5 -> average 6.75 -> IELTS rounds it up -> overall 7.0 (he beams)
shot(T.mock, ({ at, dur }) => {
  const m0 = rel(at, 'L') - 0.1
  return (
    <Scene at={at} dur={dur} base="room_dec_lap" swaps={[['room_dec_happy', rel(at, 'ov7'), dur]]} zoom={[1.0, 1.04]}>
      <Hud dur={dur} m={3} band2="7.0" t2={rel(at, 'ov7') + 0.3} />
      <Tag {...fit(0.1, m0 - 0.1, dur)} x={70} y={236} text="ПРОБНЫЙ ЭКЗАМЕН" col={C.navy3} fg={C.white} size={14} />
      <MockRes {...fit(m0, dur, dur)} times={[0.1, rel(at, 'R') - m0, rel(at, 'Wr') - m0, rel(at, 'Sp') - m0]} tAvg={rel(at, 'avg') - m0} tRound={rel(at, 'round') - m0 + 0.6} tOv={rel(at, 'ov7') - m0} />
    </Scene>
  )
})
// 21 back on the mountain: Timur at camp 7.0; Writing stuck at 6.0; above 8.0 the death zone — every next half band is harder
shot(T.plus, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_everest3" zoom={[1.03, 1.08]} world={[
    <Tag {...fit(0.1, dur, dur)} x={420} y={985} text="6.0" col={C.grey3} size={16} />,
    <Tag {...fit(0.4, dur, dur)} x={330} y={756} text="ТИМУР 7.0" col={C.gold} size={14} />,
    <Layer {...fit(rel(at, 'death'), dur, dur)} animate={popSlide(0.2)}>{dashes(600, '#ff4a4a')}<rect x={56} y={548} width={300} height={40} fill={C.ink} /><rect x={60} y={552} width={292} height={32} fill="#4a1420" />{Tx(60, 562, 292, 12, '#ff8a8a', 'ЗОНА СМЕРТИ · 8.0+', 'center')}</Layer>]}>
    <Chip at={rel(at, 'stuck')} dur={dur - rel(at, 'stuck')} x={56} y={130} text="WRITING: 6.0" color={C.red} size={14} />
    <Chip at={rel(at, 'every')} dur={dur - rel(at, 'every')} x={56} y={200} text="КАЖДЫЕ +0.5 — ТЯЖЕЛЕЕ" color={C.navy3} size={12} />
  </Scene>
))
// 22 the tease: «А что будет, если Тимур полезет выше?» — part 2, January to April
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="room_dec_end" swaps={blinks('room_dec_end_b', [1.2])} zoom={[1.0, 1.05]}>
    <Hud dur={dur} m={3} band="7.0" />
    {(() => { const g = fit(0.2, dur, dur); return (
      <Layer {...g} centre animate={popScale(0.3)}>{box(110, 250, 500, 150, C.gold, C.navy1)}{Tx(110, 268, 500, 11, C.grey3, 'ЧАСТЬ 2 · ЯНВАРЬ — АПРЕЛЬ', 'center')}{Tx(110, 300, 500, 34, C.gold, '7.0 → 8.0?', 'center')}
        <Layer {...fit(rel(at, 'watch') - 0.2, g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(110, 362, 500, 11, C.mintL, 'СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ', 'center')}</Layer></Layer>) })()}
  </Scene>
))
