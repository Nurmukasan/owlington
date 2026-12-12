import { W, H, C, IMG, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если застрять в дне экзамена?» — the classic Timur pixel format, the first-three formula and a time loop:
// every loop starts with a rewind (dark flash, scanlines, the alarm clock at 07:00, «ПЕТЛЯ N»), shows one exam-day mistake
// on its own card (the alarm, the closed door, the answer sheet, the 60-minute bar, the Task 1 chart, the cue card) and one secret
// (the kit card, four generated concept illustrations: ill_train, ill_clock, ill_balloon, ill_book — no Timur, no robots, no brains).
// The sixth loop is a checklist montage over all the places; the loop breaks on a calendar page; the owl winks at the end.
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ЭКЗАМЕН' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const logo = (k, x, y, s = 28) => <media file={IMG['logo_' + k]} x={x} y={y} width={s} height={s} fit="fill" />

const FB = { wake: 860, intro: 815, pack: 815, hl: 815, hr: 815, hw: 815, late: 850, early: 850 }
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
// a filled pixel disc and a stepped line, in edit coordinates
const discR = (cx, cy, r, col, st = 4) => { const o = []; for (let y = -r; y < r; y += st) { const hw = Math.floor(Math.sqrt(Math.max(0, r * r - (y + st / 2) * (y + st / 2)))); if (hw > 0) o.push(<rect x={cx - hw} y={cy + y} width={hw * 2} height={st} fill={col} />) } return o }
const lineR = (cx, cy, deg, len, w, col) => { const a = deg * Math.PI / 180, o = []; for (let k = 0; k <= len; k += w * 0.7) o.push(<rect x={Math.round(cx + k * Math.sin(a) - w / 2)} y={Math.round(cy - k * Math.cos(a) - w / 2)} width={w} height={w} fill={col} />); return o }
// a red twin-bell alarm clock with its hands at h:m
function bellClock(cx, cy, r, h, m) {
  return [...discR(cx - r * 0.7, cy - r * 0.9, r * 0.42 + 4, C.ink), ...discR(cx + r * 0.7, cy - r * 0.9, r * 0.42 + 4, C.ink),
    ...discR(cx - r * 0.7, cy - r * 0.9, r * 0.42, '#d8323c'), ...discR(cx + r * 0.7, cy - r * 0.9, r * 0.42, '#d8323c'),
    <rect x={cx - 6} y={cy - r - 18} width={12} height={10} fill={C.ink} />,
    <rect x={cx - r * 0.75} y={cy + r * 0.7} width={10} height={r * 0.45} fill={C.ink} />, <rect x={cx + r * 0.75 - 10} y={cy + r * 0.7} width={10} height={r * 0.45} fill={C.ink} />,
    ...discR(cx, cy, r + 6, C.ink), ...discR(cx, cy, r, '#d8323c'), ...discR(cx, cy, r * 0.78, '#fffaf0'),
    ...lineR(cx, cy, ((h % 12) + m / 60) * 30, r * 0.42, 8, C.ink), ...lineR(cx, cy, m * 6, r * 0.62, 6, C.ink), <rect x={cx - 5} y={cy - 5} width={10} height={10} fill="#d8323c" />]
}
// the rewind between loops: a dark flash, rolling scanlines, a rewind icon, the alarm clock at 07:00 and «ПЕТЛЯ N»
function Rewind({ at = 0, n, dur = 0.85 }) {
  const tri = (x0, cy) => Array.from({ length: 12 }, (_, k) => <rect x={x0 + k * 4} y={cy - k * 3} width={4} height={k * 6 + 2} fill={C.white} />)
  return (
    <Layer at={at} dur={dur}>
      <rect x={0} y={0} width={W} height={H} fill="#05060f" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.1, value: 0.94 }, { at: dur - 0.15, value: 0.94 }, { at: dur, value: 0 }] }]} />
      <Layer at={0.05} dur={dur - 0.1}>
        {Array.from({ length: 14 }, (_, k) => <rect x={0} y={k * 96} width={W} height={4} fill={C.white} opacity={0.12} animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: 0 }, { at: dur - 0.1, value: 96 }] }]} />)}
        {tri(250, 330)}{tri(300, 330)}
        {bellClock(360, 520, 70, 7, 0)}
        {Tx(0, 660, W, 46, C.gold, 'ПЕТЛЯ ' + n, 'center')}
      </Layer>
    </Layer>
  )
}
// the alarm on the headboard ringing: the two shaken plates swapped every 0.06 s between from and to
const ring = (from, to) => { const o = []; for (let t = from, k = 0; t < to - 0.06; t += 0.06, k++) o.push([k % 2 ? 'wake_c_r2' : 'wake_c_r1', t, 0.06]); return o }
const secretTab = (at, dur, n, y = 130) => <Chip at={at} dur={dur} x={70} y={y} text={'СЕКРЕТ №' + n} color={C.gold} fg={C.ink} size={16} />
function AlarmCard({ at, dur, steps }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 250, C.red, C.navy1)}
      <Layer at={0} dur={dur} animate={[{ property: 'offsetX', keyframes: [{ at: 0, value: -4 }, { at: 0.06, value: 4 }, { at: 0.12, value: -4 }], loop: true }]}>{bellClock(170, 400, 62, 7, 0)}</Layer>
      {steps.map(([t, txt, col], i) => { const e = i + 1 < steps.length ? steps[i + 1][0] : dur; const f = fit(t, e - t, dur); return (
        <Layer {...f}><rect x={262} y={360} width={172} height={66} fill="#05060f" />{Tx(262, 380, 172, txt.length > 5 ? 18 : 26, col, txt, 'center')}</Layer>) })}
      {Tx(262, 446, 172, 11, C.grey3, 'БУДИЛЬНИК', 'center')}
    </Layer>
  )
}
function KitCard({ at, dur, t }) {
  const rows = [['ЗА 30 МИНУТ', 'clock'], ['ПАСПОРТ', 'pass'], ['ВОДА · ПРОЗРАЧНАЯ', 'water'], ['ТЕЛЕФОН, ЧАСЫ — СДАТЬ', 'phone']]
  const icon = (k, x, y) => k === 'clock' ? bellClock(x + 18, y + 20, 13, 7, 30) : k === 'pass' ? [<rect x={x + 6} y={y + 2} width={26} height={34} fill="#7a1f2a" />, <rect x={x + 14} y={y + 12} width={10} height={10} fill={C.gold} />]
    : k === 'water' ? [<rect x={x + 12} y={y} width={14} height={6} fill="#2e51a6" />, <rect x={x + 10} y={y + 6} width={18} height={30} fill="#dceaf6" />, <rect x={x + 10} y={y + 18} width={18} height={18} fill="#9cc4f0" />]
    : [<rect x={x + 4} y={y + 2} width={18} height={32} fill="#1a1424" />, <rect x={x + 6} y={y + 5} width={14} height={24} fill="#3a62b8" />, <rect x={x + 24} y={y + 12} width={12} height={12} fill="#605f71" />, ...[0, 1, 2, 3, 4, 5].map((i) => [<rect x={x + 2 + i * 6} y={y + 2 + i * 6} width={6} height={6} fill={C.red} />, <rect x={x + 32 - i * 6} y={y + 2 + i * 6} width={6} height={6} fill={C.red} />])]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 4 * 52, C.gold, C.navy1)}
      {Tx(90, 280, 340, 11, C.gold, 'В ДЕНЬ ЭКЗАМЕНА')}
      {rows.map(([txt, k], i) => <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}>{icon(k, 90, 306 + i * 52)}{Tx(140, 320 + i * 52, 300, 12, C.white, txt)}</Layer>)}
    </Layer>
  )
}
function Sheet2({ at, dur, tMiss, tLose, tScore }) {
  const x = 70, y = 262, rows = ['Q7', 'Q8', 'Q9', 'Q10']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={380} height={250} fill={C.ink} /><rect x={x + 6} y={y + 6} width={368} height={238} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 340, 11, '#6a6070', 'LISTENING · ANSWER SHEET')}
      {rows.map((q, i) => [Tx(x + 20, y + 56 + i * 44, 60, 14, '#2e3a6a', q), <rect x={x + 90} y={y + 72 + i * 44} width={200} height={3} fill="#b8b4c4" />])}
      <Layer {...fit(tMiss, dur, dur)} centre animate={popScale(0.15)}>{Tx(x + 100, y + 50, 100, 20, C.red, '?')}</Layer>
      {[1, 2, 3].map((i) => <Layer {...fit(tLose + (i - 1) * 0.3, dur, dur)} centre animate={popScale(0.15)}>{cross(x + 310, y + 50 + i * 44, 24)}</Layer>)}
      <Layer {...fit(tScore, dur, dur)} centre animate={popScale(0.25)}>{box(x + 220, y + 196, 150, 56, C.red, C.navy1)}{Tx(x + 220, y + 212, 150, 22, C.red, '5.5', 'center')}</Layer>
    </Layer>
  )
}
function QPaper({ at, dur }) {
  const x = 70, y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={380} height={220} fill={C.ink} /><rect x={x + 6} y={y + 6} width={368} height={208} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 340, 11, '#6a6070', 'QUESTIONS 11-14')}
      {[[270, 70], [240, 110], [300, 60], [220, 90]].map(([w, k], i) => [<rect x={x + 20} y={y + 56 + i * 38} width={w} height={8} fill="#b8b4c4" />, <Layer {...fit(0.4 + i * 0.35, dur, dur)}><rect x={x + 20 + (i * 53) % 120} y={y + 68 + i * 38} width={k} height={4} fill={C.red} /></Layer>])}
      <Layer {...fit(0.3, dur, dur)} centre animate={popScale(0.2)}>{box(x, y + 236, 380, 50, C.mint, C.navy1)}{Tx(x, y + 252, 380, 13, C.mintL, 'ЧИТАЙ ВОПРОСЫ ВПЕРЁД', 'center')}</Layer>
    </Layer>
  )
}
function TimeBar({ at, dur, t, tZero }) {
  const segs = [['ТЕКСТ 1', 30, C.red], ['ТЕКСТ 2', 25, C.gold], ['3', 5, C.red]]
  let cx = 76
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 580, 160, C.gold, C.navy1)}
      {Tx(90, 280, 540, 11, C.grey3, 'READING · 60 МИНУТ')}
      {segs.map(([n, m, c], i) => { const w = 568 * m / 60, ox = cx; cx += w; return (
        <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}><rect x={ox + 2} y={310} width={w - 4} height={50} fill={c} />{Tx(ox, 318, w, 11, C.ink, n, 'center')}{Tx(ox, 336, w, 11, C.ink, m + ' МИН', 'center')}</Layer>) })}
      <Layer {...fit(tZero, dur, dur)} centre animate={popScale(0.2)}>{Tx(90, 384, 540, 13, C.red, 'НА ПЕРЕНОС ОТВЕТОВ: 0 МИН', 'center')}</Layer>
    </Layer>
  )
}
function Chart({ at, dur, tForget }) {
  const x = 70, y = 262, v = [30, 42, 38, 55, 70]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={380} height={300} fill={C.ink} /><rect x={x + 6} y={y + 6} width={368} height={288} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 340, 11, '#6a6070', 'TASK 1 · SALES 2015-2019')}
      <rect x={x + 30} y={y + 50} width={3} height={120} fill="#2e3a6a" /><rect x={x + 30} y={y + 168} width={180} height={3} fill="#2e3a6a" />
      {v.map((h, i) => <rect x={x + 42 + i * 32} y={y + 168 - h * 1.5} width={22} height={h * 1.5} fill={['#5d99ea', '#5d99ea', '#5d99ea', '#5d99ea', '#2f8a6a'][i]} />)}
      {['2015: 30%', '2016: 42%', '2017: 38%', '2018: 55%'].map((l, i) => <Layer {...fit(0.3 + i * 0.25, dur, dur)}>{Tx(x + 228, y + 60 + i * 26, 140, 11, '#2e3a6a', l)}</Layer>)}
      <Layer {...fit(tForget, dur, dur)} centre animate={popScale(0.2)}>
        {[[x + 20, y + 196, 340, 4], [x + 20, y + 260, 340, 4], [x + 20, y + 196, 4, 68], [x + 356, y + 196, 4, 68]].map(([a, b, w, h]) => <rect x={a} y={b} width={w} height={h} fill={C.red} />)}
        {Tx(x + 20, y + 220, 340, 14, C.red, 'OVERVIEW?', 'center')}
      </Layer>
    </Layer>
  )
}
function Cue({ at, dur, tSilent }) {
  const x = 70, y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={380} height={230} fill={C.ink} /><rect x={x + 6} y={y + 6} width={368} height={218} fill="#fff3b0" />
      {Tx(x + 20, y + 20, 340, 11, '#6a6070', 'SPEAKING · PART 2')}
      {['Describe a time when', 'you waited for', 'something.'].map((l, i) => Tx(x + 20, y + 52 + i * 28, 340, 14, C.ink, l))}
      {['- what it was', '- how long you waited'].map((l, i) => Tx(x + 20, y + 146 + i * 22, 340, 11, '#6a6070', l))}
      <Layer {...fit(tSilent, dur, dur)} centre animate={popScale(0.2)}>{box(x + 220, y + 250, 160, 56, C.red, C.navy1)}{Tx(x + 220, y + 266, 160, 22, C.white, '...', 'center')}</Layer>
    </Layer>
  )
}
function Checklist({ at, dur, t }) {
  const rows = ['07:00 ПОДЪЁМ', 'ЗА 30 МИНУТ', 'ОТПУСТИЛ ОТВЕТ', '20 МИН НА ТЕКСТ', 'ОБЩИЙ ВЫВОД', 'ПРИДУМАЛ ИСТОРИЮ']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 6 * 42, C.mint, C.navy1)}
      {Tx(90, 280, 340, 11, C.mintL, 'ПЕТЛЯ 6 · ВСЁ ПО ПЛАНУ')}
      {rows.map((r, i) => [<rect x={90} y={308 + i * 42} width={30} height={30} fill="#3a3a6e" />, Tx(134, 316 + i * 42, 300, 12, C.white, r),
        <Layer {...fit(t[i], dur, dur)} centre animate={popScale(0.15)}><rect x={90} y={308 + i * 42} width={30} height={30} fill={C.mint} />{Tx(90, 317 + i * 42, 30, 10, C.ink, 'OK', 'center')}</Layer>])}
    </Layer>
  )
}
function Calendar({ at, dur, tFlip }) {
  const c = fit(tFlip, dur, dur)
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={110} y={262} width={300} height={250} fill={C.ink} /><rect x={116} y={268} width={288} height={238} fill="#fbf8f0" /><rect x={116} y={268} width={288} height={50} fill="#d8323c" />
      {Tx(116, 284, 288, 14, C.white, 'IELTS', 'center')}{Tx(116, 370, 288, 24, C.ink, 'СЕГОДНЯ', 'center')}
      <Layer {...c} animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: -260 }, { at: 0.3, value: 0, easing: 'ease-out' }] }]}>
        <rect x={110} y={262} width={300} height={250} fill={C.ink} /><rect x={116} y={268} width={288} height={238} fill="#fbf8f0" /><rect x={116} y={268} width={288} height={50} fill="#2f8a6a" />
        {Tx(116, 284, 288, 14, C.white, 'НОВЫЙ ДЕНЬ', 'center')}{Tx(116, 370, 288, 24, C.ink, 'ЗАВТРА', 'center')}
      </Layer>
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0: Timur asleep, the loop counter racing, the alarm clock
shot(0, ({ at, dur }) => {
  const ns = [1, 2, 3, 4, 5, 6]
  return (
    <Sc at={at} dur={dur} base="wake_c" zoom={[1.14, 1.04]} swaps={ring(0, Math.min(3.0, dur))}>
      <Layer at={0} dur={dur}>{HookTitle({ y: 140, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 204, text: 'ЗАСТРЯТЬ В ДНЕ ЭКЗАМЕНА?', size: 24, color: C.white, under: C.blue2 })}</Layer>
      {ns.map((n, i) => { const a = 0.4 + i * 0.32, e = i + 1 < ns.length ? 0.4 + (i + 1) * 0.32 : dur; return (
        <Layer {...fit(a, e - a, dur)} centre animate={popScale(0.12)}>{box(230, 404, 260, 90, i === ns.length - 1 ? C.gold : C.red, C.navy1)}{Tx(230, 432, 260, 26, C.white, 'ПЕТЛЯ ' + n, 'center')}</Layer>) })}
      <Glitch at={0.4} dur={0.2} /><Glitch at={1.36} dur={0.2} />
    </Sc>
  )
})
// 02 this is Timur: 17, the exam today, he needs a 7, the alarm at seven
shot(T.timur, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="intro" zoom={[1.0, 1.06]} swaps={blinks('intro_b', [1.2])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ТИМУР, 17" color={C.red} size={22} />
    <Chip at={rel(at, 'today')} dur={dur - rel(at, 'today')} x={70} y={336} text="СЕГОДНЯ: IELTS" color={C.navy3} size={16} />
    <Chip at={rel(at, 'today') + 0.9} dur={dur - rel(at, 'today') - 0.9} x={70} y={398} text="НУЖНО: 7.0" color={C.mint} fg={C.ink} size={18} />
    <Chip at={rel(at, 'alarm')} dur={dur - rel(at, 'alarm')} x={70} y={460} text="БУДИЛЬНИК 07:00" color={C.gold} fg={C.ink} size={16} />
  </Sc>
))
// 03 loop 1: «five more minutes» — he opens his eyes at 8:40
shot(T.L1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="wake_c" zoom={[1.02, 1.1]} swaps={[...ring(0, rel(at, 'snooze')), ['wake_w', rel(at, 'eyes'), dur]]}>
    {hud('ПЕТЛЯ 1', 1)}
    <AlarmCard at={0.05} dur={dur - 0.05} steps={[[0, '07:00', C.white], [rel(at, 'snooze'), '+5 МИН', C.gold], [rel(at, 'eyes'), '08:40', C.red]]} />
  </Sc>
))
// 04 he rushes to the test centre — the door is closed; latecomers are not let in
shot(T.centre, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="late" zoom={[1.0, 1.05]} swaps={blinks('late_b', [1.2])}>
    {hud('ПЕТЛЯ 1', 1)}
    <Chip at={rel(at, 'door')} dur={dur - rel(at, 'door')} x={70} y={262} text="ДВЕРЬ ЗАКРЫТА" color={C.red} size={18} />
    <Chip at={rel(at, 'door') + 0.8} dur={dur - rel(at, 'door') - 0.8} x={70} y={326} text="ОПОЗДАВШИХ НЕ ПУСКАЮТ" color={C.navy3} size={14} />
  </Sc>
))
// 05 rewind: seven a.m. again — Timur wakes up in shock (the owl winks for a split second)
shot(T.again - 0.1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="wake_w" zoom={[1.02, 1.08]} swaps={[['wake_wink', 1.4, 0.25]]}>
    {hud('ПЕТЛЯ 2', 2)}
    <Rewind at={0} n={2} />
    <Chip at={0.9} dur={dur - 0.9} x={70} y={262} text="СНОВА 07:00?!" color={C.red} size={20} />
  </Sc>
))
// 06 secret 1: come half an hour early; a passport and water in a clear bottle; phones and watches are handed in
shot(T.s1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="pack" zoom={[1.0, 1.06]} swaps={blinks('pack_b', [1.6])}>
    {hud('ПЕТЛЯ 2', 2)}
    {secretTab(0.05, dur - 0.05, 1, 218)}
    <KitCard at={0.05} dur={dur - 0.05} t={[0.3, rel(at, 'pass') + 0.4, rel(at, 'pass') + 1.3, rel(at, 'phone')]} />
  </Sc>
))
// 07 loop 2, listening: he misses one answer, keeps thinking about it and loses three more — 5.5
shot(T.L2, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hl" zoom={[1.0, 1.06]}>
    {hud('ПЕТЛЯ 2', 2)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="LISTENING" color={SK.L} fg={C.ink} size={16} />
    <Sheet2 at={0.3} dur={dur - 0.3} tMiss={rel(at, 'miss') + 0.6 - 0.3} tLose={rel(at, 'three') - 0.3} tScore={rel(at, 'l55') - 0.3} />
  </Sc>
))
// 08 secret 2: missed it — let it go and catch the next one (concept illustration: the missed train, the next train)
shot(T.s2, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_train" zoom={[1.0, 1.05]}>
    {secretTab(0.05, dur - 0.05, 2)}
    <Chip at={0.4} dur={dur - 0.4} x={70} y={200} text="ПРОПУСТИЛ — ОТПУСТИ" color={C.red} size={14} />
    <Chip at={rel(at, 'next1')} dur={dur - rel(at, 'next1')} x={70} y={260} text="ЛОВИ СЛЕДУЮЩИЙ" color={C.mint} fg={C.ink} size={15} />
  </Scene>
))
// 09 in the pauses before the recording — read the questions ahead
shot(T.pauses, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hl_ok" zoom={[1.0, 1.05]}>
    {hud('ПЕТЛЯ 2', 2)}
    <QPaper at={0.05} dur={dur - 0.05} />
  </Sc>
))
// 10 loop 3, reading: half an hour on text one, no time for text three; no extra minutes to transfer answers
shot(T.L3 - 0.5, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hr" zoom={[1.0, 1.06]}>
    {hud('ПЕТЛЯ 3', 3)}
    <Rewind at={0} n={3} />
    <Chip at={0.9} dur={dur - 0.9} x={70} y={200} text="READING" color={SK.R} fg={C.ink} size={16} />
    <TimeBar at={0.95} dur={dur - 0.95} t={[rel(at, 'half') - 0.95, rel(at, 'nothird') - 0.95, rel(at, 'nothird') - 0.6]} tZero={rel(at, 'nomin') - 0.95} />
  </Sc>
))
// 11 secret 3: twenty minutes a text, answers straight onto the sheet (concept illustration: an hour split in three)
shot(T.s3, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_clock" zoom={[1.0, 1.05]}>
    {secretTab(0.05, dur - 0.05, 3)}
    <Chip at={0.4} dur={dur - 0.4} x={70} y={200} text="20 МИН НА ТЕКСТ" color={C.gold} fg={C.ink} size={16} />
    <Chip at={rel(at, 'sheet')} dur={dur - rel(at, 'sheet')} x={70} y={260} text="ОТВЕТЫ СРАЗУ В БЛАНК" color={C.mint} fg={C.ink} size={14} />
  </Scene>
))
// 12 loop 4, writing: Task 1 is a chart; he describes every number and forgets the overview
shot(T.L4 - 0.5, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hw" zoom={[1.0, 1.06]}>
    {hud('ПЕТЛЯ 4', 4)}
    <Rewind at={0} n={4} />
    <Chip at={0.9} dur={dur - 0.9} x={70} y={200} text="WRITING" color={SK.W} fg={C.ink} size={16} />
    <Chart at={rel(at, 'graph')} dur={dur - rel(at, 'graph')} tForget={rel(at, 'forget') - rel(at, 'graph')} />
    <Chip at={rel(at, 'five')} dur={dur - rel(at, 'five')} x={70} y={586} text="ВЫШЕ 5 НЕ ДАДУТ" color={C.red} size={15} />
  </Sc>
))
// 13 secret 4: one sentence about the main trend (concept illustration: the zigzag road and the arrow to the top)
shot(T.s4, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_balloon" zoom={[1.0, 1.05]}>
    {secretTab(0.05, dur - 0.05, 4)}
    <Chip at={0.4} dur={dur - 0.4} x={70} y={200} text="ГЛАВНЫЙ ТРЕНД" color={C.gold} fg={C.ink} size={16} />
    <Chip at={1.2} dur={dur - 1.2} x={70} y={260} text="«OVERALL, SALES ROSE.»" color={C.navy3} size={13} />
  </Scene>
))
// 14 loop 5, speaking: the cue card — Timur is silent
shot(T.L5 - 0.5, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="exa" zoom={[1.0, 1.05]} swaps={[...talk('exa_t', 0.9, rel(at, 'silent') - 0.1), ['exb_f', rel(at, 'silent'), dur]]}>
    {hud('ПЕТЛЯ 5', 5)}
    <Rewind at={0} n={5} />
    <Cue at={rel(at, 'card')} dur={dur - rel(at, 'card')} tSilent={rel(at, 'silent') - rel(at, 'card')} />
  </Scene>
))
// 15 secret 5: don't know — make it up; the examiner marks English, not the truth (concept illustration: a book of stories)
shot(T.s5, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_book" zoom={[1.0, 1.05]}>
    {secretTab(0.05, dur - 0.05, 5)}
    <Chip at={0.4} dur={dur - 0.4} x={70} y={200} text="НЕ ЗНАЕШЬ — ПРИДУМАЙ" color={C.gold} fg={C.ink} size={14} />
    <Chip at={rel(at, 'truth')} dur={dur - rel(at, 'truth')} x={70} y={260} text="ОЦЕНИВАЮТ АНГЛИЙСКИЙ" color={C.mint} fg={C.ink} size={14} />
  </Scene>
))
// 16 loop 6: everything right — the checklist ticks over every place of the day
shot(T.L6 - 0.5, ({ at, dur }) => {
  const f = (k) => rel(at, k)
  return (
    <Scene at={at} dur={dur} base="wake_h" zoom={[1.0, 1.03]} swaps={[['early', f('f2'), f('f3') - f('f2')], ['hl_ok', f('f3'), f('f4') - f('f3')], ['hr_ok', f('f4'), f('f5') - f('f4')], ['hw_ok', f('f5'), f('f6') - f('f5')], ['exb_t', f('f6'), dur - f('f6')], ...talk('exb_t2', f('f6'), dur)]}>
      {hud('ПЕТЛЯ 6', 6)}
      <Rewind at={0} n={6} />
      <Checklist at={0.9} dur={dur - 0.9} t={[f('f1') - 0.9, f('f2') - 0.9, f('f3') - 0.9, f('f4') - 0.9, f('f5') - 0.9, f('f6') - 0.9]} />
    </Scene>
  )
})
// 17 the result: L 7.5, R 7.0, W 6.5, S 7.0 -> 7.0
shot(T.rL - 0.15, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['LISTENING', 5.5, 7.5, SK.L], ['READING', 5.0, 7.0, SK.R], ['WRITING', 5.0, 6.5, SK.W], ['SPEAKING', 5.0, 7.0, SK.S]]}
      times={[rel(at, 'rL') - 0.2, rel(at, 'rR') - 0.2, rel(at, 'rW') - 0.2, rel(at, 'rS') - 0.2]} />
    <Layer at={rel(at, 'overall') - 0.05} dur={dur - rel(at, 'overall') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '7.0', 'right')}</Layer>
  </Scene>
))
// 18 morning: the alarm, he opens his eyes — the calendar says tomorrow; the loop is broken
shot(T.morning, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="wake_c" zoom={[1.0, 1.06]} swaps={[...ring(0.4, rel(at, 'open2')), ['wake_end', rel(at, 'open2'), rel(at, 'broken') - rel(at, 'open2')], ['wake_h', rel(at, 'broken'), dur]]}>
    <Calendar at={rel(at, 'open2')} dur={dur - rel(at, 'open2')} tFlip={rel(at, 'cal') - rel(at, 'open2') + 0.3} />
    <Chip at={rel(at, 'broken')} dur={dur - rel(at, 'broken')} x={130} y={540} text="ПЕТЛЯ РАЗОРВАНА" color={C.mint} fg={C.ink} size={18} />
  </Sc>
))
// 19 the owl on the sill winks: it seems she knew all along
shot(T.owl, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="owl_dawn" zoom={[1.0, 1.08]} swaps={[['owl_dawn_w', Math.min(1.4, dur * 0.5), 0.5]]} />
))
// 20 the next episode over the night city
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 300, text: '60 ДНЕЙ ГОВОРИТЬ', size: 28 })}{HookTitle({ y: 352, text: 'ПО-АНГЛИЙСКИ ДОМА?', size: 28, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={0.8} dur={dur - 0.8} x={110} y={440} text="СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
