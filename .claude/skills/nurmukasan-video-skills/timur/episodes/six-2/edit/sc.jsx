import { W, H, C, IMG, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Как сдать IELTS с 5.0 на 7.5-8.0 за 6 месяцев», part 1 (months 1-3). The classic Timur pixel format and the first-three formula.
// Every technique and every site is SHOWN on its own card (the mock, ielts.org band descriptors, Anki, elllo, the answer sheet,
// the reading steps, True/False/Not Given, Write & Improve, the Part 2 plan); new code locations: the bus, a park bench at golden hour,
// the library, a balcony at dusk, the exam hall. Four generated concept illustrations (no Timur, no robots, no brains):
// ill_garden (spaced repetition), ill_parrot (shadowing), ill_eagle (scanning), ill_factory (memorised templates).
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ПЛАН 7.5' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const logo = (k, x, y, s = 28) => <media file={IMG['logo_' + k]} x={x} y={y} width={s} height={s} fit="fill" />

const FB = { hook: 815, mock0: 815, crit: 815, pit: 815, write: 815, lib: 815, hallw: 815, school: 865, listen: 850, speak: 840, anki: 850 }
const Sc = ({ base, zoom = [1, 1.06], ...o }) => {
  const fb = FB[base] || FB[base.split('_')[0]]
  if (!fb) return Scene({ base, zoom, ...o })
  const z = zoom.map((v) => Math.max(v, 480 / (1280 - fb) + 0.005))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}

// a phone frame (left column)
const phone = (y, h, scr = '#f4f2fa') => [<rect x={70} y={y} width={380} height={h} fill={C.ink} />, <rect x={78} y={y + 8} width={364} height={h - 16} fill="#2e2a3c" />,
  <rect x={86} y={y + 16} width={348} height={h - 32} fill={scr} />, <rect x={230} y={y + 10} width={60} height={4} fill="#605f71" />]
// a browser window with the site's address in the title bar (left column)
const browser = (y, h, url, w = 380) => [<rect x={70} y={y} width={w} height={h} fill={C.ink} />, <rect x={76} y={y + 6} width={w - 12} height={30} fill="#d8d4e0" />,
  <rect x={84} y={y + 15} width={8} height={8} fill="#d8323c" />, <rect x={96} y={y + 15} width={8} height={8} fill="#ffd23f" />, <rect x={108} y={y + 15} width={8} height={8} fill="#7bc188" />,
  <rect x={124} y={y + 11} width={w - 68} height={20} fill={C.white} />, Tx(132, y + 16, w - 84, 11, '#2e3a6a', url), <rect x={76} y={y + 36} width={w - 12} height={h - 42} fill="#fbf8f0" />]
const cross = (x, y, s = 20) => [0, 1, 2, 3, 4].map((i) => [<rect x={x + i * s / 5} y={y + i * s / 5} width={s / 5} height={s / 5} fill={C.red} />, <rect x={x + s - (i + 1) * s / 5} y={y + i * s / 5} width={s / 5} height={s / 5} fill={C.red} />])
function ScoreRoll({ at, dur }) {
  const steps = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0'], t0 = 0.5, dt = 0.2
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(110, 430, 500, 150, C.gold, C.navy1)}
      {Tx(130, 452, 200, 14, C.grey3, 'IELTS')}
      {steps.map((v, i) => { const a = i === 0 ? 0 : t0 + i * dt, e = i + 1 < steps.length ? t0 + (i + 1) * dt : dur; return (
        <Layer {...fit(a, e - a, dur)}>{Tx(110, 480, 500, 64, i === steps.length - 1 ? C.mintL : i === 0 ? C.red : C.white, v, 'center')}</Layer>) })}
      <Layer {...fit(t0 + steps.length * dt + 0.1, dur, dur)} centre animate={popScale(0.2)}>{Tx(380, 452, 210, 14, C.gold, 'ЗА 6 МЕС.', 'right')}</Layer>
    </Layer>
  )
}
function DescCard({ at, dur, t7, tYou }) {
  const y = 262, rows = [['BAND 7', 'ЧЁТКАЯ ПОЗИЦИЯ', SK.W], ['BAND 6', 'ЕСТЬ ОШИБКИ', C.gold], ['BAND 5', 'НЕ ПО ТЕМЕ', C.red]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {browser(y, 250, 'ielts.org')}
      {Tx(90, y + 50, 340, 11, '#6a6070', 'BAND DESCRIPTORS · WRITING')}
      {rows.map(([b, d, c], i) => [<rect x={90} y={y + 78 + i * 52} width={88} height={36} fill={c} />, Tx(90, y + 90 + i * 52, 88, 11, C.ink, b, 'center'), Tx(190, y + 90 + i * 52, 240, 11, '#2e3a6a', d)])}
      <Layer {...fit(t7, dur, dur)}>{[[86, y + 74, 348, 3], [86, y + 115, 348, 3], [86, y + 74, 3, 44], [431, y + 74, 3, 44]].map(([a, b, w, h]) => <rect x={a} y={b} width={w} height={h} fill={C.mint} />)}</Layer>
      <Layer {...fit(tYou, dur, dur)} centre animate={popScale(0.2)}>{box(300, y + 196, 150, 40, C.red, C.navy1)}{Tx(300, y + 208, 150, 11, C.white, 'ТЫ ЗДЕСЬ', 'center')}</Layer>
    </Layer>
  )
}
function AnkiCard({ at, dur, t }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {phone(y, 300, '#1d2340')}
      {Tx(96, y + 30, 330, 11, C.grey3, 'ANKI · AWL 570')}
      {Tx(86, y + 90, 348, 18, C.white, 'SIGNIFICANT', 'center')}{Tx(86, y + 126, 348, 11, C.grey3, 'значительный', 'center')}
      {[['AGAIN', C.red], ['1 Д', '#3a62b8'], ['3 Д', '#2f8a6a'], ['7 Д', C.gold]].map(([n, c], i) => (
        <Layer {...fit(t[i], dur, dur)} centre animate={popScale(0.15)}><rect x={96 + i * 84} y={y + 200} width={74} height={44} fill={c} />{Tx(96 + i * 84, y + 216, 74, 11, C.white, n, 'center')}</Layer>
      ))}
    </Layer>
  )
}
function ElloCard({ at, dur }) {
  const y = 262, acc = [['UK', '#2e51a6'], ['USA', C.red], ['AUS', '#2f8a6a'], ['IRL', C.gold]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {browser(y, 220, 'elllo.org')}
      {Tx(90, y + 52, 340, 11, '#6a6070', 'СОТНИ ЗАПИСЕЙ · АКЦЕНТЫ:')}
      {acc.map(([n, c], i) => <Layer {...fit(0.3 + i * 0.25, dur, dur)} centre animate={popScale(0.15)}><rect x={90 + i * 84} y={y + 80} width={74} height={40} fill={c} />{Tx(90 + i * 84, y + 94, 74, 12, C.white, n, 'center')}</Layer>)}
      <Layer {...fit(1.4, dur, dur)} animate={popSlide(0.15)}>{[300, 280, 310].map((w, i) => <rect x={90} y={y + 140 + i * 14} width={w} height={6} fill="#b8b4c4" />)}{Tx(90, y + 190, 340, 11, '#2f8a6a', '+ ТЕКСТ ЗАПИСИ')}</Layer>
    </Layer>
  )
}
function SheetCard({ at, dur, tFix }) {
  const x = 70, y = 262, c = fit(tFix, dur, dur)
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={380} height={200} fill={C.ink} /><rect x={x + 6} y={y + 6} width={368} height={188} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 340, 11, '#6a6070', 'LISTENING · ANSWER SHEET')}
      {Tx(x + 20, y + 60, 60, 14, '#2e3a6a', 'Q7')}{Tx(x + 90, y + 60, 200, 14, '#2e3a6a', 'two week')}{cross(x + 300, y + 56, 24)}
      <Layer {...c} animate={popSlide(0.15)}>{Tx(x + 20, y + 110, 60, 14, '#2e3a6a', 'Q7')}{Tx(x + 90, y + 110, 200, 14, '#2f8a6a', 'two weeks')}<rect x={x + 90 + 8 * 14} y={y + 130} width={14} height={4} fill="#2f8a6a" />{Tx(x + 20, y + 156, 340, 11, '#9e1f2c', '1 БУКВА = НЕТ БАЛЛА')}</Layer>
    </Layer>
  )
}
function Steps({ at, dur, t }) {
  const rows = [['1', 'СНАЧАЛА ВОПРОСЫ'], ['2', 'КЛЮЧЕВЫЕ СЛОВА'], ['3', 'НАЙТИ ГЛАЗАМИ']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 3 * 44, C.mint, C.navy1)}
      {Tx(90, 280, 340, 11, C.mintL, 'READING: КАК ИСКАТЬ')}
      {rows.map(([n, s], i) => <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}><rect x={90} y={312 + i * 44} width={30} height={30} fill={C.mint} />{Tx(90, 320 + i * 44, 30, 13, C.ink, n, 'center')}{Tx(134, 320 + i * 44, 300, 13, C.white, s)}</Layer>)}
    </Layer>
  )
}
function NGCard({ at, dur, tHi }) {
  const rows = [['TRUE', 'В ТЕКСТЕ ТАК', C.mint], ['FALSE', 'ТЕКСТ ПРОТИВ', C.red], ['NOT GIVEN', 'В ТЕКСТЕ НЕТ', C.gold]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 3 * 44, C.gold, C.navy1)}
      {rows.map(([a, b, c], i) => [Tx(90, 290 + i * 44, 140, 13, c, a), Tx(240, 290 + i * 44, 200, 11, C.white, b)])}
      <Layer {...fit(tHi, dur, dur)}>{[[84, 368, 352, 3], [84, 402, 352, 3], [84, 368, 3, 37], [433, 368, 3, 37]].map(([a, b, w, h]) => <rect x={a} y={b} width={w} height={h} fill={C.gold} />)}</Layer>
      <Layer {...fit(tHi + 0.3, dur, dur)} centre animate={popScale(0.2)}>{box(70, 470, 380, 50, C.red, C.navy1)}{Tx(70, 486, 380, 12, C.white, 'ТОЛЬКО ПО ТЕКСТУ!', 'center')}</Layer>
    </Layer>
  )
}
function WICard({ at, dur }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {browser(y, 250, 'writeandimprove.com')}
      {Tx(90, y + 50, 340, 11, '#6a6070', 'CAMBRIDGE · БЕСПЛАТНО')}
      {[[310, 0], [280, 1], [320, 0], [260, 2], [300, 0], [240, 1]].map(([w, k], i) => [<rect x={90} y={y + 80 + i * 22} width={w} height={8} fill="#b8b4c4" />,
        k ? <Layer {...fit(0.6 + i * 0.2, dur, dur)}><rect x={90 + (i * 37) % 120} y={y + 76 + i * 22} width={70} height={16} fill={k === 1 ? '#f05a5a' : '#ffd23f'} opacity={0.6} /></Layer> : null])}
    </Layer>
  )
}
function PlanCard({ at, dur }) {
  const words = ['CHILDHOOD', 'PARK', 'FRIEND', 'SUMMER', 'WHY?']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 220, C.blue3, C.navy1)}
      <rect x={90} y={282} width={14} height={14} fill={C.red} />{Tx(112, 284, 300, 11, C.grey3, 'REC · PART 2 · 1 МИН ПЛАН')}
      {words.map((w, i) => <Layer {...fit(0.3 + i * 0.3, dur, dur)} centre animate={popScale(0.15)}><rect x={90 + (i % 2) * 176} y={318 + Math.floor(i / 2) * 52} width={160} height={40} fill="#26264f" />{Tx(90 + (i % 2) * 176, 332 + Math.floor(i / 2) * 52, 160, 11, C.white, w, 'center')}</Layer>)}
    </Layer>
  )
}
function Mock3({ at, dur, t, tW }) {
  const rows = [['LISTENING', '7.0', SK.L], ['READING', '6.5', SK.R], ['SPEAKING', '6.0', SK.S]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 580, 290, C.gold, C.navy1)}
      {Tx(90, 280, 540, 12, C.gold, 'ПРОБНИК · МЕСЯЦ 3')}
      {rows.map(([n, v, c], i) => <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}>{Tx(90, 318 + i * 40, 300, 14, c, n)}{Tx(450, 318 + i * 40, 180, 14, C.white, v, 'right')}</Layer>)}
      <Layer {...fit(t[3], dur, dur)} animate={popSlide(0.12)}><rect x={90} y={438} width={540} height={3} fill="#3a3a6e" />{Tx(90, 452, 300, 14, C.white, 'ОБЩИЙ')}{Tx(450, 446, 180, 24, C.gold, '6.5', 'right')}</Layer>
      <Layer {...fit(tW, dur, dur)} centre animate={popScale(0.25)}>{box(70, 570, 580, 70, C.red, C.navy1)}{Tx(90, 594, 300, 16, SK.W, 'WRITING')}{Tx(330, 590, 120, 22, C.red, '5.5', 'right')}{Tx(470, 596, 160, 12, C.grey3, 'ЦЕЛЬ 7.5', 'right')}</Layer>
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0; the score rolls from 5.0 to 8.0
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.16, 1.05]} swaps={blinks('hook_b', [2.4])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 214, text: 'ГОТОВИТЬСЯ ПРАВИЛЬНО?', size: 26, color: C.white, under: C.blue2 })}</Layer>
    <ScoreRoll at={0.2} dur={dur - 0.2} />
  </Sc>
))
// 02 this is Timur: 17, the exam in six months, he needs 7.5, the mock says 5.0
shot(T.timur, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="school" zoom={[1.0, 1.06]} swaps={blinks('school_b', [1.2])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ТИМУР, 17" color={C.red} size={22} />
    <Chip at={rel(at, 'months')} dur={dur - rel(at, 'months')} x={70} y={336} text="ЭКЗАМЕН ЧЕРЕЗ 6 МЕС." color={C.navy3} size={15} />
    <Chip at={rel(at, 'need')} dur={dur - rel(at, 'need')} x={70} y={398} text="НУЖНО: 7.5" color={C.mint} fg={C.ink} size={18} />
    <Chip at={rel(at, 'mock0')} dur={dur - rel(at, 'mock0')} x={70} y={460} text="ПРОБНИК: 5.0" color={C.gold} fg={C.ink} size={18} />
  </Sc>
))
// 03 month 1: the mistake of almost everyone; Timur starts with a diagnosis — a full Cambridge mock with a timer
shot(T.m1, ({ at, dur }) => {
  const d = rel(at, 'diag')
  return (
    <Sc at={at} dur={dur} base="mock0" zoom={[1.02, 1.1]} swaps={[['mock0_r', rel(at, 'sL'), dur]]}>
      {hud('МЕСЯЦ 1', 1)}
      <BigTitle at={0.05} dur={rel(at, 'err') - 0.05} y={262} text="МЕСЯЦ 1" size={48} />
      <Chip at={rel(at, 'err')} dur={d - rel(at, 'err')} x={70} y={262} text="ОШИБКА: НАЧАТЬ С УЧЕБНИКА" color={C.red} size={13} />
      <Chip at={d} dur={rel(at, 'sL') - d} x={70} y={262} text="ДИАГНОЗ: ПОЛНЫЙ ПРОБНИК" color={C.navy3} size={13} />
      <MockCard at={rel(at, 'sL') - 0.3} dur={dur - rel(at, 'sL') + 0.3} title="CAMBRIDGE IELTS" rows={[['L', '5.5', 0.3], ['R', '5.0', rel(at, 'sR') - rel(at, 'sL') + 0.3], ['W', '4.5', rel(at, 'sW') - rel(at, 'sL') + 0.3], ['S', '5.0', rel(at, 'sS') - rel(at, 'sL') + 0.3]]} mark={['5.0', rel(at, 'sS') - rel(at, 'sL') + 0.8]} />
    </Sc>
  )
})
// 04 the official band descriptors on ielts.org: what band 7 needs, and where he is
shot(T.crit, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="crit" zoom={[1.0, 1.06]} swaps={[['crit_w', rel(at, 'cut'), dur]]}>
    {hud('МЕСЯЦ 1', 1)}
    <DescCard at={rel(at, 'site') - 0.1} dur={dur - rel(at, 'site') + 0.1} t7={rel(at, 'seven') - rel(at, 'site') + 0.4} tYou={rel(at, 'cut') - rel(at, 'site') + 0.1} />
  </Sc>
))
// 05 words in Anki: 570 academic word families, shown when you start to forget
shot(T.anki, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="anki" zoom={[1.0, 1.06]} swaps={blinks('anki_b', [1.6])}>
    {hud('МЕСЯЦ 1', 1)}
    <AnkiCard at={0.05} dur={dur - 0.05} t={[rel(at, 'forget'), rel(at, 'd1'), rel(at, 'd1') + 0.7, rel(at, 'd1') + 1.4]} />
    <Chip at={rel(at, 'awl')} dur={dur - rel(at, 'awl')} x={70} y={586} text="570 ГРУПП СЛОВ" color={C.gold} fg={C.ink} size={15} />
  </Scene>
))
// 06 spaced repetition: water the plant on days 1, 3, 7, 14 and it becomes a tree (concept illustration)
shot(T.interval, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_garden" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="ИНТЕРВАЛЬНОЕ ПОВТОРЕНИЕ" color={C.mint} fg={C.ink} size={13} />
    <Chip at={Math.min(1.0, dur * 0.4)} dur={dur - Math.min(1.0, dur * 0.4)} x={70} y={222} text="1 → 3 → 7 → 14 ДНЕЙ" color={C.gold} fg={C.ink} size={15} />
  </Scene>
))
// 07 month 2, listening: elllo — hundreds of recordings with different accents and the transcript; shadowing
shot(T.m2, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="listen" zoom={[1.0, 1.06]} swaps={talk('listen_t', rel(at, 'shadow'), dur)}>
    {hud('МЕСЯЦ 2', 2)}
    <BigTitle at={0.05} dur={rel(at, 'elllo') - 0.05} y={262} text="МЕСЯЦ 2" size={48} />
    <ElloCard at={rel(at, 'elllo')} dur={dur - rel(at, 'elllo')} />
  </Scene>
))
// 08 shadowing: hear a phrase and repeat it at once, like an echo (concept illustration)
shot(T.shadow, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_parrot" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="ШЭДОУИНГ" color={C.mint} fg={C.ink} size={18} />
    <Chip at={rel(at, 'echo')} dur={dur - rel(at, 'echo')} x={70} y={226} text="ПОВТОРЯЙ КАК ЭХО" color={C.gold} fg={C.ink} size={15} />
  </Scene>
))
// 09 the pitfall: he hears the right answer and still loses the mark — «week» instead of «weeks»
shot(T.pit, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="pit" zoom={[1.04, 1.12]}>
    {hud('МЕСЯЦ 2', 2)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="ПОДВОДНЫЙ КАМЕНЬ" color={C.red} size={15} />
    <SheetCard at={rel(at, 'week') - 0.2} dur={dur - rel(at, 'week') + 0.2} tFix={rel(at, 'letter') - rel(at, 'week') + 0.2} />
  </Sc>
))
// 10 reading stuck at 5: he reads every word; the solution — questions first, then scan for keywords
shot(T.rstuck, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="lib" zoom={[1.0, 1.06]} swaps={[['lib_w', 0.3, rel(at, 'sol') - 0.3]]}>
    {hud('МЕСЯЦ 2', 2)}
    <Chip at={0.05} dur={rel(at, 'sol') - 0.05} x={70} y={262} text="READING: 5.0 ЗАСТРЯЛ" color={C.red} size={15} />
    <Chip at={rel(at, 'every')} dur={rel(at, 'sol') - rel(at, 'every')} x={70} y={326} text="ЧИТАЕТ КАЖДОЕ СЛОВО" color={C.navy3} size={14} />
    <Steps at={rel(at, 'sol')} dur={dur - rel(at, 'sol')} t={[0.2, 0.9, 1.6]} />
  </Sc>
))
// 11 like an eagle over a field (concept illustration); 20 minutes per text
shot(T.eagle, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_eagle" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={130} text="ИЩИ ГЛАЗАМИ" color={C.gold} fg={C.ink} size={16} />
    <Chip at={rel(at, 't20')} dur={dur - rel(at, 't20')} x={70} y={190} text="20 МИН НА ТЕКСТ" color={C.red} size={16} />
  </Scene>
))
// 12 the Not Given trap: answer only from the text
shot(T.ng, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="lib" zoom={[1.0, 1.06]} swaps={[['lib_h', rel(at, 'textonly'), dur]]}>
    {hud('МЕСЯЦ 2', 2)}
    <NGCard at={0.05} dur={dur - 0.05} tHi={rel(at, 'textonly')} />
  </Sc>
))
// 13 month 3, writing: an essay every other day, checked on Cambridge's free Write & Improve
shot(T.m3, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="write" zoom={[1.0, 1.06]} swaps={blinks('write_b', [1.6])}>
    {hud('МЕСЯЦ 3', 3)}
    <BigTitle at={0.05} dur={rel(at, 'wday') - 0.05} y={262} text="МЕСЯЦ 3" size={48} />
    <Chip at={rel(at, 'wday')} dur={rel(at, 'wi') - rel(at, 'wday')} x={70} y={262} text="ЭССЕ ЧЕРЕЗ ДЕНЬ" color={C.navy3} size={16} />
    <WICard at={rel(at, 'wi')} dur={dur - rel(at, 'wi')} />
  </Sc>
))
// 14 the main mistake: memorised phrases — the factory of identical essays (concept illustration)
shot(T.tmpl, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_factory" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="«IN THIS DAY AND AGE»" color={C.red} size={14} />
    <Layer at={0.6} dur={dur - 0.6} centre animate={popScale(0.2)}>{box(408, 150, 52, 52, C.red, C.navy1)}{cross(422, 164, 24)}</Layer>
    <Chip at={rel(at, 'caught')} dur={dur - rel(at, 'caught')} x={70} y={226} text="ЭКЗАМЕНАТОР УЗНАЕТ" color={C.gold} fg={C.ink} size={15} />
  </Scene>
))
// 15 speaking on the balcony: record yourself; Part 2 — a one-minute plan of five keywords
shot(T.speak, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="speak" zoom={[1.0, 1.06]} swaps={talk('speak_t', 0.2, dur)}>
    {hud('МЕСЯЦ 3', 3)}
    <PlanCard at={rel(at, 'rec') - 0.1} dur={dur - rel(at, 'rec') + 0.1} />
  </Scene>
))
// 16 the mock after three months: L 7.0, R 6.5, S 6.0, overall 6.5 — but writing 5.5
shot(T.mock3, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hallw" zoom={[1.0, 1.06]} swaps={blinks('hallw_b', [1.2])}>
    <Mock3 at={0.05} dur={dur - 0.05} t={[rel(at, 'rL'), rel(at, 'rR'), rel(at, 'rS'), rel(at, 'overall')]} tW={rel(at, 'rW')} />
  </Sc>
))
// 17 the cliffhanger over the night city
shot(T.left, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 280, text: 'WRITING 5.5 → 7.5', size: 28 })}{HookTitle({ y: 334, text: 'ЗА 3 МЕСЯЦА?', size: 32, color: C.white, under: C.red })}</Layer>
    <Chip at={rel(at, 'see')} dur={dur - rel(at, 'see')} x={170} y={430} text="СМОТРИ ЧАСТЬ 2" color={C.mint} fg={C.ink} size={18} />
  </Scene>
))
