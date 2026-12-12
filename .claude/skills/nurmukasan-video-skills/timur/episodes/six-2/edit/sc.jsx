import { W, H, C, IMG, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Как сдать IELTS с 5.0 на 7.5-8.0 за 6 месяцев», part 2 (months 4-6). The classic Timur pixel format and the first-three formula.
// Every technique is SHOWN on its own card (the Task 2 question with its keywords, the four essay types, ielts-simon.com and the
// Franklin method, the word count, HelloTalk, answer-reason-example, the examiner's follow-up, the Saturday mock, the 40/20 split,
// the last week, the 5-step plan); a new code location: the café with a barista. Four generated concept illustrations (no Timur, no
// robots, no brains): ill_burger (paragraph structure), ill_puzzle (Franklin method), ill_rocket (extending answers), ill_scale (Task 2 x2).
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ПЛАН 7.5' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const logo = (k, x, y, s = 28) => <media file={IMG['logo_' + k]} x={x} y={y} width={s} height={s} fit="fill" />

const FB = { hook: 815, q4: 815, write: 815, lib: 815, pit: 815, cafe: 815, sat: 815, twist: 815, end: 815, hallw: 815, sleep: 880 }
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
function Status({ at, dur, tW, tLeft }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 430, 380, 170, C.gold, C.navy1)}
      {Tx(90, 450, 340, 11, C.grey3, 'ПОСЛЕ 3 МЕСЯЦЕВ')}
      {Tx(90, 480, 200, 16, C.white, 'ОБЩИЙ')}{Tx(300, 474, 130, 26, C.gold, '6.5', 'right')}
      <Layer {...fit(tW, dur, dur)} animate={popSlide(0.12)}>{Tx(90, 522, 200, 16, SK.W, 'WRITING')}{Tx(300, 516, 130, 26, C.red, '5.5', 'right')}</Layer>
      <Layer {...fit(tLeft, dur, dur)} animate={popSlide(0.12)}>{Tx(90, 566, 340, 12, C.mintL, 'ДО ЭКЗАМЕНА: 3 МЕСЯЦА')}</Layer>
    </Layer>
  )
}
function QCard({ at, dur, tHi }) {
  const x = 70, y = 262, c = fit(tHi, dur, dur)
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={380} height={210} fill={C.ink} /><rect x={x + 6} y={y + 6} width={368} height={198} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 340, 11, '#6a6070', 'WRITING TASK 2')}
      {['Some people think cities', 'should ban cars. Discuss', 'both views and give', 'your own opinion.'].map((l, i) => Tx(x + 20, y + 52 + i * 30, 340, 13, '#2e3a6a', l))}
      <Layer {...c}>{[[x + 18, y + 120, 130, 4], [x + 18, y + 150, 200, 4], [x + 18, y + 180, 160, 4]].map(([a, b, w, h]) => <rect x={a} y={b} width={w} height={h} fill={C.red} />)}</Layer>
    </Layer>
  )
}
function Types({ at, dur, t, tPlan }) {
  const rows = [['OPINION', 'МНЕНИЕ'], ['DISCUSS BOTH', '2 ТОЧКИ ЗРЕНИЯ'], ['PROBLEM / SOLUTION', 'ПРОБЛЕМА + РЕШЕНИЕ'], ['ADV / DISADV', 'ПЛЮСЫ И МИНУСЫ']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 4 * 46, C.blue3, C.navy1)}
      {Tx(90, 280, 340, 11, C.grey3, '4 ТИПА ЭССЕ')}
      {rows.map(([a, b], i) => <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}>{Tx(90, 312 + i * 46, 340, 13, C.white, a)}{Tx(90, 330 + i * 46, 340, 10, C.grey3, b)}</Layer>)}
      <Layer {...fit(tPlan, dur, dur)} centre animate={popScale(0.2)}>{box(70, 530, 380, 56, C.mint, C.navy1)}{Tx(70, 549, 380, 13, C.mintL, 'ПЛАН: 5 МИНУТ', 'center')}</Layer>
    </Layer>
  )
}
function Franklin({ at, dur, t }) {
  const y = 262, steps = ['1 ЧИТАЙ ЭССЕ НА 9', '2 ЗАКРОЙ', '3 НАПИШИ САМ', '4 СРАВНИ']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {browser(y, 270, 'ielts-simon.com')}
      {Tx(90, y + 50, 340, 11, '#6a6070', 'МЕТОД ФРАНКЛИНА')}
      {steps.map((s, i) => <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}><rect x={90} y={y + 78 + i * 44} width={340} height={34} fill={i === 3 ? '#fff3b0' : '#eeeaf4'} />{Tx(102, y + 88 + i * 44, 320, 12, '#2e3a6a', s)}</Layer>)}
    </Layer>
  )
}
function Count({ at, dur }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 150, C.red, C.navy1)}
      {Tx(90, 282, 340, 11, C.grey3, 'TASK 2 · СЛОВ:')}
      {Tx(90, 316, 200, 36, C.red, '231')}{Tx(250, 330, 180, 12, C.white, '/ 250 МИН.', 'right')}
      <rect x={90} y={372} width={340} height={12} fill="#26264f" /><rect x={90} y={372} width={314} height={12} fill={C.red} />
    </Layer>
  )
}
function Talk({ at, dur, tDaily, tScheme, t3 }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {phone(y, 200, '#1d2340')}
      {Tx(96, y + 30, 330, 11, C.grey3, 'HELLOTALK · ЗВОНОК')}
      <rect x={100} y={y + 60} width={48} height={48} fill="#f08a9a" />{Tx(160, y + 66, 260, 13, C.white, 'SARAH · UK')}{Tx(160, y + 90, 260, 11, C.mintL, 'NATIVE SPEAKER')}
      <Layer {...fit(tDaily, dur, dur)} centre animate={popScale(0.2)}>{Tx(96, y + 136, 330, 18, C.gold, '20:00 / ДЕНЬ', 'center')}</Layer>
      <Layer {...fit(tScheme, dur, dur)} animate={popSlide(0.15)}>
        {box(70, 480, 380, 120, C.gold, C.navy1)}
        {[['ОТВЕТ', C.red], ['ПРИЧИНА', C.gold], ['ПРИМЕР', C.mint]].map(([n, c], i) => <Layer {...fit(t3[i], dur - tScheme, dur - tScheme)} animate={popSlide(0.1)}><rect x={90 + i * 118} y={500} width={104} height={80} fill={c} />{Tx(90 + i * 118, 532, 104, 11, C.ink, n, 'center')}</Layer>)}
      </Layer>
    </Layer>
  )
}
function Split({ at, dur }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(64, 334, 592, 120, C.gold, C.navy1)}
      <rect x={72} y={350} width={384} height={50} fill={C.mint} />{Tx(72, 366, 384, 14, C.ink, 'TASK 2 · 40 МИН', 'center')}
      <rect x={460} y={350} width={188} height={50} fill={C.blue3} />{Tx(460, 366, 188, 12, C.ink, 'TASK 1 · 20', 'center')}
      {Tx(72, 418, 576, 11, C.gold, 'СНАЧАЛА ВТОРОЕ: ОНО ВЕСИТ ×2', 'center')}
    </Layer>
  )
}
function Recap({ at, dur, t }) {
  const rows = ['ДИАГНОЗ', 'КРИТЕРИИ', 'ПОВТОРЕНИЕ', 'ОБРАТНАЯ СВЯЗЬ', 'ПРОБНИКИ']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 5 * 40, C.mint, C.navy1)}
      {Tx(90, 280, 340, 11, C.mintL, 'ПЛАН НА 6 МЕСЯЦЕВ')}
      {rows.map((r, i) => <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.1)}><rect x={90} y={310 + i * 40} width={26} height={26} fill={C.mint} />{Tx(90, 317 + i * 40, 26, 11, C.ink, String(i + 1), 'center')}{Tx(130, 317 + i * 40, 300, 13, C.white, r)}</Layer>)}
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0, «part 2», where he stands: 6.5 overall, writing 5.5, three months left
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.16, 1.05]} swaps={blinks('hook_b', [2.4])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 214, text: 'ГОТОВИТЬСЯ ПРАВИЛЬНО?', size: 26, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={Math.min(rel(at, 'part2'), 1.0)} dur={dur - Math.min(rel(at, 'part2'), 1.0)} x={70} y={300} text="ЧАСТЬ 2: МЕСЯЦЫ 4-6" color={C.red} size={16} />
    <Status at={rel(at, 'after3') - 0.1} dur={dur - rel(at, 'after3') + 0.1} tW={rel(at, 'w55') - rel(at, 'after3') + 0.1} tLeft={rel(at, 'left3') - rel(at, 'after3') + 0.1} />
  </Sc>
))
// 02 month 4: the reason — he answers a different question (the Task 2 question with its keywords underlined)
shot(T.m4, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="q4" zoom={[1.0, 1.06]} swaps={[['q4_w', rel(at, 'wrongq'), dur]]}>
    {hud('МЕСЯЦ 4', 4)}
    <BigTitle at={0.05} dur={rel(at, 'crit') - 0.05} y={262} text="МЕСЯЦ 4" size={48} />
    <QCard at={rel(at, 'crit')} dur={dur - rel(at, 'crit')} tHi={rel(at, 'wrongq') - rel(at, 'crit') + 0.4} />
    <Chip at={rel(at, 'wrongq') + 0.3} dur={dur - rel(at, 'wrongq') - 0.3} x={70} y={496} text="ОТВЕЧАЛ НЕ НА ТОТ ВОПРОС" color={C.red} size={13} />
  </Sc>
))
// 03 four essay types; find the type, underline the keywords, five minutes to plan
shot(T.types, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="write" zoom={[1.0, 1.06]} swaps={blinks('write_b', [1.6])}>
    {hud('МЕСЯЦ 4', 4)}
    <Types at={0.05} dur={dur - 0.05} t={[rel(at, 't1'), rel(at, 't2'), rel(at, 't3'), rel(at, 't4')]} tPlan={rel(at, 'plan5')} />
  </Sc>
))
// 04 every paragraph is a burger: point, explanation, example, link (concept illustration)
shot(T.burger, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_burger" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={150} text="АБЗАЦ = БУРГЕР" color={C.gold} fg={C.ink} size={16} />
    <Chip at={0.9} dur={dur - 0.9} x={70} y={210} text="МЫСЛЬ · ОБЪЯСНЕНИЕ" color={C.navy3} size={13} />
    <Chip at={1.5} dur={dur - 1.5} x={70} y={262} text="ПРИМЕР · ВЫВОД" color={C.navy3} size={13} />
  </Scene>
))
// 05 the Benjamin Franklin method with a band-9 essay from the ex-examiner's site
shot(T.franklin, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="lib" zoom={[1.0, 1.06]} swaps={[['lib_h', rel(at, 'compare'), dur]]}>
    {hud('МЕСЯЦ 4', 4)}
    <Franklin at={0.05} dur={dur - 0.05} t={[rel(at, 'simon'), rel(at, 'reads') + 0.4, rel(at, 'reads') + 1.2, rel(at, 'compare')]} />
  </Sc>
))
// 06 compare and see what is missing (concept illustration)
shot(T.compare + 0.8, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_puzzle" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="СРАВНИ С ОРИГИНАЛОМ" color={C.gold} fg={C.ink} size={14} />
    <Chip at={0.7} dur={dur - 0.7} x={70} y={222} text="НАЙДИ, ЧЕГО НЕ ХВАТАЕТ" color={C.mint} fg={C.ink} size={13} />
  </Scene>
))
// 07 the pitfall: fewer than 250 words
shot(T.pit, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="pit" zoom={[1.04, 1.12]}>
    {hud('МЕСЯЦ 4', 4)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="ПОДВОДНЫЙ КАМЕНЬ" color={C.red} size={15} />
    <Count at={0.3} dur={dur - 0.3} />
  </Sc>
))
// 08 month 5: speaking with native speakers on HelloTalk, twenty minutes a day; answer - reason - example
shot(T.m5, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="cafe" zoom={[1.0, 1.06]} swaps={talk('cafe_t', rel(at, 'hellotalk'), dur)}>
    {hud('МЕСЯЦ 5', 5)}
    <BigTitle at={0.05} dur={rel(at, 'hellotalk') - 0.05} y={262} text="МЕСЯЦ 5" size={48} />
    <Talk at={rel(at, 'hellotalk')} dur={dur - rel(at, 'hellotalk')} tDaily={rel(at, 'daily') - rel(at, 'hellotalk')} tScheme={rel(at, 'scheme') - rel(at, 'hellotalk')} t3={[0.6, 1.2, 1.8]} />
  </Sc>
))
// 09 like a rocket: every stage takes the answer further (concept illustration)
shot(T.rocket, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_rocket" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={130} text="1 ОТВЕТ" color={C.red} size={14} />
    <Chip at={0.5} dur={dur - 0.5} x={70} y={186} text="2 ПРИЧИНА" color={C.gold} fg={C.ink} size={14} />
    <Chip at={0.9} dur={dur - 0.9} x={70} y={242} text="3 ПРИМЕР" color={C.mint} fg={C.ink} size={14} />
  </Scene>
))
// 10 the mistake: memorised answers — the examiner hears them in five seconds and asks an awkward question
shot(T.memo, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="examA" zoom={[1.0, 1.06]} swaps={talk('examA_t', rel(at, 'examiner') + 1.0, dur)}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="ЗАУЧЕННЫЕ ОТВЕТЫ" color={C.red} size={15} />
    <Layer at={rel(at, 'examiner') + 1.0} dur={dur - rel(at, 'examiner') - 1.0} animate={popSlide()}>{box(70, 262, 380, 90, C.blue3, C.navy1)}{Tx(90, 282, 340, 11, C.grey3, 'ЭКЗАМЕНАТОР:')}{Tx(90, 310, 340, 14, C.white, '«Why do you think so?»')}</Layer>
  </Scene>
))
// 11 month 6: every Saturday at nine — a full mock, like the real exam
shot(T.m6, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="sat" zoom={[1.0, 1.06]}>
    {hud('МЕСЯЦ 6', 5)}
    <BigTitle at={0.05} dur={rel(at, 'sat') - 0.05} y={262} text="МЕСЯЦ 6" size={48} />
    <Chip at={rel(at, 'sat')} dur={dur - rel(at, 'sat')} x={70} y={262} text="СУББОТА 9:00" color={C.gold} fg={C.ink} size={18} />
    <Chip at={rel(at, 'sat') + 0.8} dur={dur - rel(at, 'sat') - 0.8} x={70} y={326} text="ПОЛНЫЙ ПРОБНИК" color={C.navy3} size={16} />
  </Sc>
))
// 12 the twist: writing 6.5 again — half an hour on Task 1
shot(T.twist, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="twist" zoom={[1.04, 1.12]}>
    {hud('МЕСЯЦ 6', 5)}
    <BigTitle at={0.05} dur={rel(at, 'w65') - 0.05} y={262} text="ПОВОРОТ!" size={48} />
    <Chip at={rel(at, 'w65')} dur={dur - rel(at, 'w65')} x={70} y={262} text="WRITING 6.5" color={C.red} size={18} />
    <Chip at={rel(at, 'half')} dur={dur - rel(at, 'half')} x={70} y={326} text="TASK 1: 30 МИН" color={C.navy3} size={16} />
  </Sc>
))
// 13 Task 2 weighs twice as much (concept illustration)
shot(T.double, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_scale" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="TASK 1 = ×1" color={C.blue3} fg={C.ink} size={15} />
    <Chip at={0.6} dur={dur - 0.6} x={70} y={222} text="TASK 2 = ×2" color={C.gold} fg={C.ink} size={15} />
  </Scene>
))
// 14 the new rule: Task 2 first, 40 minutes, then Task 1, 20
shot(T.rule, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="write" zoom={[1.0, 1.06]} swaps={blinks('write_b', [1.4])}>
    {hud('МЕСЯЦ 6', 5)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="НОВОЕ ПРАВИЛО" color={C.mint} fg={C.ink} size={16} />
    <Split at={0.4} dur={dur - 0.4} />
  </Sc>
))
// 15 the last week: nothing new — sleep, his own error list, one light mock
shot(T.week, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="sleep" zoom={[1.0, 1.06]}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ПОСЛЕДНЯЯ НЕДЕЛЯ" color={C.navy3} size={15} />
    <Chip at={0.6} dur={dur - 0.6} x={70} y={326} text="НИЧЕГО НОВОГО" color={C.red} size={16} />
    <Chip at={1.4} dur={dur - 1.4} x={70} y={390} text="СОН · ОШИБКИ · 1 ПРОБНИК" color={C.mint} fg={C.ink} size={12} />
  </Sc>
))
// 16 exam day
shot(T.exam, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hallw" zoom={[1.0, 1.08]} swaps={blinks('hallw_b', [0.9])}>
    <BigTitle at={0.05} dur={dur - 0.05} y={400} text="ДЕНЬ ЭКЗАМЕНА" size={36} />
  </Sc>
))
// 17 the result: L 8.5, R 8.0, W 7.5, S 7.0 -> 7.75 -> 8.0
shot(T.rL - 0.15, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['LISTENING', 5.5, 8.5, SK.L], ['READING', 5.0, 8.0, SK.R], ['WRITING', 4.5, 7.5, SK.W], ['SPEAKING', 5.0, 7.0, SK.S]]}
      times={[rel(at, 'rL') - 0.2, rel(at, 'rR') - 0.2, rel(at, 'rW') - 0.2, rel(at, 'rS') - 0.2]} />
    <Layer at={rel(at, 'overall') - 0.05} dur={dur - rel(at, 'overall') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '8.0', 'right')}</Layer>
  </Scene>
))
// 18 no magic: the 5-step plan; save it
shot(T.moral, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.08]} swaps={blinks('end_b', [1.2])}>
    <Recap at={0.05} dur={dur - 0.05} t={[0.5, 0.9, 1.3, 1.8, 2.4]} />
    <Chip at={rel(at, 'save')} dur={dur - rel(at, 'save')} x={70} y={540} text="СОХРАНИ ПЛАН" color={C.gold} fg={C.ink} size={18} />
  </Sc>
))
// 19 the next episode over the night city
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 300, text: '60 ДНЕЙ ГОВОРИТЬ', size: 28 })}{HookTitle({ y: 352, text: 'ПО-АНГЛИЙСКИ ДОМА?', size: 28, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={0.8} dur={dur - 0.8} x={110} y={440} text="СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
