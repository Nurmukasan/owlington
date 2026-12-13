import { W, H, C, IMG, Layer, Scene, Plate, blinks, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { HookTitle } from './ui6.jsx'
import { SK, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если готовиться к IELTS по старинке — а бумажного экзамена больше нет?» (cbt-1). From mid-2026 IELTS is taken on
// computer only (the official IELTS announcement, timelines vary by country). Two Timurs in two universes on a split screen: the
// left one prepared on paper tests with a pencil, the right one on the computer; the same English, the same computer test. Four
// rounds like a fighting game (a HUD with round stars, a round banner), the differences that cost points: Listening — no 10
// minutes to transfer, only 2 minutes to check, then the test closes itself (Cinderella at midnight); Reading — no pencil on the
// screen, the highlighter is Ariadne's thread; Writing — typing speed, the word counter, cut and paste (the axe proverb), no
// spellcheck (the red squiggle on holiday), Writing on Paper in some countries; Speaking — the same live examiner. Results in two
// days: 7.0 against 6.5 — the same English, the habits made the difference; One Skill Retake; the free practice test.
// Illustrations (Higgsfield, no Timur, no robots): ill_museum, ill_cinder, ill_ariadne, ill_axe, ill_squig.

const rel = (at, k) => Math.max(0.05, T[k] - at)
const XL = 22, XR = 382, CW = 316            // the card column of each half
// --- the split screen ------------------------------------------------------------------------------------------------------
// each half shows the centre 360 px of its own plate, zoomed about the half's centre; the pan puts his face at y ~570-690, above
// the captions (the test room has Timur 50 px higher than the room at home)
const PAN = { home: -146, res: -146, room: -88 }
const panOf = (k) => (k.startsWith('home') || k.startsWith('res') ? PAN.home : PAN.room)
function Half({ x0, base, swaps = [], dur, z = [1.15, 1.18] }) {
  const pan = panOf(base)
  return (
    <frame width={360} height={H} layout="none" clip={true} animate={[{ property: 'offsetX', from: x0, to: x0, at: 0, duration: dur }]}>
      <frame width={W} height={H} layout="none" origin="center"
        animate={[{ property: 'offsetX', from: -180, to: -180, at: 0, duration: dur }, { property: 'offsetY', from: pan, to: pan, at: 0, duration: dur },
          { property: 'scale', from: z[0], to: z[1], at: 0, duration: dur, easing: 'linear' }]}>
        <Plate k={base} />
        {swaps.filter(([k, t]) => t < dur - 0.02).map(([k, t, d]) => <Layer at={t} dur={Math.min(d, dur - t)}><Plate k={k} /></Layer>)}
      </frame>
    </frame>
  )
}
// the rift between the universes: a violet glow, a bright core, sparks flickering along it
const rnd = (k, s) => { const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v) }
function Rift({ dur }) {
  const n = Math.max(1, Math.floor(dur / 0.12))
  return (
    <Layer at={0} dur={dur}>
      <rect x={348} y={0} width={24} height={H} fill="#b48cff" opacity={0.14} />
      <rect x={354} y={0} width={12} height={H} fill="#b48cff" opacity={0.4} />
      <rect x={358} y={0} width={4} height={H} fill="#f6efff" />
      {Array.from({ length: Math.min(n, 120) }, (_, k) => (
        <Layer at={k * 0.12} dur={0.12}>
          <rect x={352 + Math.round(rnd(k, 1) * 10)} y={Math.round(rnd(k, 2) * 1240)} width={6} height={6} fill="#e9dcff" />
          <rect x={350 + Math.round(rnd(k, 3) * 14)} y={Math.round(rnd(k, 4) * 1240)} width={4} height={4} fill="#b48cff" />
        </Layer>))}
    </Layer>
  )
}
// the fighting-game HUD: two name plates (a pencil / a keyboard), three round stars each; the keyboard wins rounds 1-3, the
// fourth is a draw. abs0 = the shot's absolute start, so the stars fill at the same moments whatever shot is on screen
const STAR_T = () => [T.R2 + 0.35, T.R3 + 0.35, T.R4 - 0.7]
const pencilIcon = (x, y) => [<rect x={x + 6} y={y + 26} width={8} height={8} fill="#2a1c18" />, <rect x={x + 10} y={y + 18} width={8} height={10} fill="#f2c27a" />,
  <rect x={x + 14} y={y + 6} width={10} height={14} fill="#ffd23f" />, <rect x={x + 20} y={y} width={10} height={8} fill="#f08a9a" />, <rect x={x + 18} y={y + 8} width={8} height={4} fill="#c8c6d6" />]
const keyIcon = (x, y) => [<rect x={x} y={y + 8} width={40} height={24} fill="#2e2a3c" />, <rect x={x + 2} y={y + 10} width={36} height={20} fill="#4a4a5e" />,
  ...[0, 1, 2, 3, 4, 5].map((i) => <rect x={x + 5 + i * 6} y={y + 13} width={4} height={4} fill="#d4cede" />), ...[0, 1, 2, 3, 4].map((i) => <rect x={x + 8 + i * 6} y={y + 19} width={4} height={4} fill="#d4cede" />),
  <rect x={x + 10} y={y + 25} width={20} height={3} fill="#e4dfec" />]
const star = (x, y, col) => [<rect x={x + 5} y={y} width={4} height={12} fill={col} />, <rect x={x} y={y + 4} width={14} height={4} fill={col} />, <rect x={x + 2} y={y + 2} width={10} height={8} fill={col} />]
function Hud({ dur, abs0, from = 0 }) {
  const hf = fit(from, dur, dur), st = STAR_T().map((t) => t - abs0 - hf.at)   // star times inside the HUD layer
  const plate = (x, label, icon, right) => [
    ...box(x, 128, 314, 62, right ? C.gold : '#7f93b4', C.navy1), ...icon(x + 12, 140), Tx(x + 62, 134, 240, 9, C.grey3, 'ГОТОВИЛСЯ:'), Tx(x + 62, 150, 250, 14, C.white, label),
    ...[0, 1, 2].map((i) => star(x + 64 + i * 26, 172, '#3a3a6e')).flat(),
    ...(right ? st.map((t, i) => (t < hf.dur - 0.1 ? <Layer {...fit(Math.max(0, t), hf.dur, hf.dur)} centre animate={t > 0 ? popScale(0.2) : undefined}>{star(x + 64 + i * 26, 172, C.gold)}</Layer> : null)) : []),
  ]
  return <Layer {...hf} animate={from > 0.05 ? popSlide() : undefined}>{plate(18, 'НА БУМАГЕ', pencilIcon, false)}{plate(388, 'НА КОМПЬЮТЕРЕ', keyIcon, true)}</Layer>
}
// the round banner: a dark band across both halves, the round and the skill, popping in and fading out
function Banner({ at = 0.05, n, skill, col }) {
  return (
    <Layer at={at} dur={1.9} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 1 }, { at: 1.6, value: 1 }, { at: 1.9, value: 0 }] }]}>
      <rect x={0} y={212} width={W} height={60} fill="#05060f" opacity={0.86} /><rect x={0} y={212} width={W} height={3} fill={C.gold} /><rect x={0} y={269} width={W} height={3} fill={C.gold} />
      <Layer at={0} dur={1.9} centre animate={popScale(0.25)}>{Tx(0, 228, W / 2 + 40, 24, C.gold, 'РАУНД ' + n, 'right')}{Tx(W / 2 + 64, 228, 300, 24, col, skill)}</Layer>
    </Layer>
  )
}
// a split shot: two halves, the rift, the HUD (from `hud` s into the shot, or none), then the shot's own overlays
const split = (fn, { hud = 0 } = {}) => ({ at, dur }) => {
  const s = fn({ at, dur, r: (k) => rel(at, k) })
  return (
    <frame at={at} duration={dur} width={W} height={H} layout="none" clip={true}>
      <Half x0={0} base={s.L} swaps={s.Ls || []} dur={dur} />
      <Half x0={360} base={s.R} swaps={s.Rs || []} dur={dur} />
      <Rift dur={dur} />
      {(s.hud !== undefined ? s.hud : hud) === null ? null : <Hud dur={dur} abs0={at} from={s.hud !== undefined ? s.hud : hud} />}
      {s.kids}
    </frame>
  )
}
const chipL = (at, dur, y, text, color = C.navy3, fg = C.white, size = 13) => <Chip at={at} dur={dur} x={XL + 6} y={y} text={text} color={color} fg={fg} size={size} />
const chipR = (at, dur, y, text, color = C.navy3, fg = C.white, size = 13) => <Chip at={at} dur={dur} x={XR + 6} y={y} text={text} color={color} fg={fg} size={size} />
const chipC = (at, dur, y, text, color = C.navy3, fg = C.white, size = 14) => <Chip at={at} dur={dur} x={Math.round((W - (text.length * size + 36)) / 2)} y={y} text={text} color={color} fg={fg} size={size} />
const cross = (x, y, s = 20) => [0, 1, 2, 3, 4].map((i) => [<rect x={x + i * s / 5} y={y + i * s / 5} width={s / 5} height={s / 5} fill={C.red} />, <rect x={x + s - (i + 1) * s / 5} y={y + i * s / 5} width={s / 5} height={s / 5} fill={C.red} />])
const frameR = (x, y, w, h, col, t = 4) => [<rect x={x} y={y} width={w} height={t} fill={col} />, <rect x={x} y={y + h - t} width={w} height={t} fill={col} />, <rect x={x} y={y} width={t} height={h} fill={col} />, <rect x={x + w - t} y={y} width={t} height={h} fill={col} />]

// --- the cards (each half has a 316-px column from y 230) --------------------------------------------------------------------
// a screen card: a dark bezel, a blue title bar
const screen = (x, y, w, h, title) => [...box(x, y, w, h, '#5a6a9a', '#f4f7fc'), <rect x={x} y={y} width={w} height={26} fill={C.blue2} />, Tx(x + 10, y + 8, w - 20, 10, C.white, title)]
// listening, left: answers scribbled on a scrap sheet (half = what never got typed in)
function ScrapCard({ at, dur, t0 = 0.2, half = -1, step = 0.35 }) {
  const rows = ['1  TUESDAY', '2  45 MIN', '3  BRIDGE ST', '4  7:30', '5  PARKING', '6  ...']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(XL, 236, CW, 236, '#c8b88a', '#fbf8f0')}
      {Tx(XL + 14, 248, 280, 11, '#8a7a5a', 'ЧЕРНОВИК · КАРАНДАШ')}
      {rows.map((r, i) => <Layer {...fit(t0 + i * step, dur, dur)}>{Tx(XL + 18, 276 + i * 30, 280, 14, '#3a4a8a', r)}</Layer>)}
      {half >= 0 ? <Layer {...fit(half, dur, dur)} centre animate={popScale(0.2)}>{[2, 3, 4, 5].map((i) => <rect x={XL + 14} y={282 + i * 30} width={250} height={3} fill={C.red} />)}{box(XL + 56, 410, 200, 40, C.red, '#2a0f14')}{Tx(XL + 56, 424, 200, 11, '#ff8a8a', 'НЕ ВВЕДЕНО: 4', 'center')}</Layer> : null}
    </Layer>
  )
}
// listening, right: the answers typed straight into the boxes on the screen; the sticky note with the numbers to re-check
function BoxesCard({ at, dur, t0 = 0.2, note = -1, done = -1, step = 0.3 }) {
  const rows = ['TUESDAY', '45 MIN', 'BRIDGE ST', '7:30', 'PARKING', 'MAP']
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {screen(XR, 236, CW, 236, 'LISTENING · PART 1')}
      {rows.map((r, i) => <Layer {...fit(t0 + i * step, dur, dur)}>{Tx(XR + 12, 278 + i * 30, 30, 12, '#2e3a6a', String(i + 1))}<rect x={XR + 40} y={272 + i * 30} width={180} height={24} fill="#ffffff" /><rect x={XR + 40} y={294 + i * 30} width={180} height={2} fill="#5d99ea" />{Tx(XR + 48, 278 + i * 30, 170, 11, '#1d1a28', r)}</Layer>)}
      {done >= 0 ? <Layer {...fit(done, dur, dur)} centre animate={popScale(0.2)}><rect x={XR + 232} y={276} width={72} height={30} fill={C.mint} />{Tx(XR + 232, 286, 72, 10, C.ink, '6 / 6', 'center')}</Layer> : null}
      {note >= 0 ? <Layer {...fit(note, dur, dur)} animate={popSlide(0.18)}><rect x={XR + 228} y={360} width={84} height={70} fill="#ffe27a" /><rect x={XR + 228} y={360} width={84} height={10} fill="#f2c040" />{Tx(XR + 234, 376, 76, 9, '#5a4a20', 'ПРОВЕРИТЬ')}{Tx(XR + 234, 398, 76, 16, '#c8402e', '№ 4')}</Layer> : null}
    </Layer>
  )
}
// the two-minute check, counting down to zero, then «ТЕСТ ЗАКРЫТ» on the left
function Countdown({ at, dur, run }) {
  const n = 16, st = run / n
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(256, 482, 208, 58, C.red, '#05060f')}
      {Array.from({ length: n + 1 }, (_, k) => { const s = Math.round(120 * (1 - k / n)); const txt = '0' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); return (
        <Layer {...fit(k * st, k === n ? dur : st + 0.01, dur)}>{Tx(256, 496, 208, 30, k === n ? '#ff4a4a' : C.white, txt, 'center')}</Layer>) })}
    </Layer>
  )
}
// a tip card across both halves
function TipCard({ at, dur, n, lines, t = [], note = -1 }) {
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.25)}>
      {box(54, 236, 612, 54 + lines.length * 44, C.gold, C.navy1)}
      {note >= 0 ? <Layer {...fit(note, dur, dur)} animate={popSlide(0.18)}><rect x={560} y={300} width={92} height={80} fill="#ffe27a" /><rect x={560} y={300} width={92} height={12} fill="#f2c040" />{Tx(566, 320, 84, 9, '#5a4a20', 'ПРОВЕРИТЬ')}{Tx(566, 344, 84, 18, '#c8402e', '№ 4')}</Layer> : null}
      <rect x={54} y={236} width={150} height={30} fill={C.gold} />{Tx(54, 245, 150, 12, C.ink, 'СОВЕТ №' + n, 'center')}
      {lines.map((l, i) => <Layer {...fit(t[i] || 0, dur, dur)} animate={popSlide(0.15)}>{Tx(74, 284 + i * 44, 572, l.length > 30 ? 14 : 17, i === 0 ? C.white : C.yellow, l)}</Layer>)}
    </Layer>
  )
}
// reading: the test screen — the text on the left, the questions on the right. Left half: a pencil taps the glass («тук-тук»),
// then the text scrolls away («ГДЕ Я?!»); right half: three key words light up yellow
function ReadCard({ x, at, dur, pencil = -1, lost = -1, hl = [] }) {
  const tl = [92, 120, 84, 128, 100, 116, 76, 124, 96]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {screen(x, 236, CW, 236, 'READING · PASSAGE 2')}
      <rect x={x + 160} y={268} width={2} height={196} fill="#c3d1ef" />
      {tl.map((w, i) => <rect x={x + 12} y={276 + i * 20} width={w + 12} height={6} fill="#a9a8bb" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => [<rect x={x + 172} y={278 + i * 30} width={14} height={14} fill="#c3d1ef" />, <rect x={x + 192} y={282 + i * 30} width={[90, 70, 100, 60, 84, 76][i]} height={6} fill="#5d99ea" />])}
      {hl.map((t, i) => <Layer {...fit(t, dur, dur)}><rect x={x + 12 + [20, 50, 8][i]} y={[294, 354, 414][i]} width={[60, 46, 72][i]} height={10} fill="#ffd23f" opacity={0.85} /></Layer>)}
      {hl.length ? <Layer {...fit(hl[0], dur, dur)}><rect x={x + 90} y={300} width={4} height={14} fill="#1d1a28" /><rect x={x + 94} y={310} width={4} height={4} fill="#1d1a28" /></Layer> : null}
      {pencil >= 0 ? <Layer {...fit(pencil, dur, dur)} animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: 0 }, { at: 0.15, value: 8 }, { at: 0.3, value: 0 }, { at: 0.45, value: 8 }, { at: 0.6, value: 0 }] }]}>
        <rect x={x + 120} y={300} width={10} height={60} fill="#ffd23f" /><rect x={x + 120} y={360} width={10} height={8} fill="#f2c27a" /><rect x={x + 123} y={368} width={4} height={6} fill="#2a1c18" /><rect x={x + 120} y={292} width={10} height={8} fill="#f08a9a" />
        {Tx(x + 140, 330, 120, 12, C.red, 'ТУК-ТУК')}</Layer> : null}
      {lost >= 0 ? <Layer {...fit(lost, dur, dur)}><rect x={x + 152} y={268} width={6} height={196} fill="#e4e8f2" /><rect x={x + 152} y={268} width={6} height={40} fill="#5a6a9a" animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: 0 }, { at: 0.5, value: 150 }, { at: 1.0, value: 20 }, { at: 1.5, value: 130 }] }]} />{box(x + 70, 420, 150, 34, C.red, '#2a0f14')}{Tx(x + 70, 432, 150, 12, '#ff8a8a', 'ГДЕ Я?!', 'center')}</Layer> : null}
    </Layer>
  )
}
// writing: the editor with the word counter. Left: a few lines, 87 words (red), and the keyboard strip where one finger hunts for
// a key; right: line after line, 254 words (green), and a paragraph cut and pasted higher up (Ctrl+X, Ctrl+V)
function WriteCard({ x, at, dur, words, ok, hunt = -1, move = -1, t0 = 0.2 }) {
  const lines = ok ? [270, 250, 280, 236, 262, 220, 270, 160] : [210, 120]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {screen(x, 236, CW, 236, 'WRITING · TASK 2')}
      {lines.map((w, i) => <Layer {...fit(t0 + i * (ok ? 0.22 : 0.9), dur, dur)}><rect x={x + 14} y={276 + i * 18} width={Math.min(w, 284)} height={6} fill="#7f8aa8" /></Layer>)}
      <rect x={x + 186} y={440} width={122} height={24} fill={ok ? '#1f4a34' : '#4a1420'} />{Tx(x + 190, 447, 116, 10, ok ? C.mintL : '#ff8a8a', 'СЛОВ: ' + words, 'center')}
      {hunt >= 0 ? <Layer {...fit(hunt, dur, dur)}>{[0, 1, 2].map((r) => Array.from({ length: 9 - r }, (_, c) => <rect x={x + 14 + r * 8 + c * 18} y={396 + r * 18} width={14} height={14} fill={r === 0 && c === 1 ? C.gold : '#d4cede'} />))}
        <rect x={x + 36} y={366} width={10} height={26} fill="#f2c29b" animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: -10 }, { at: 0.4, value: 0 }, { at: 0.8, value: -10 }], loop: true }]} />
        {Tx(x + 66, 368, 120, 12, C.red, 'ГДЕ «W»?')}</Layer> : null}
      {move >= 0 ? <Layer {...fit(move, dur, dur)}><rect x={x + 10} y={384} width={292} height={42} fill="#5d99ea" opacity={0.35} animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: 0 }, { at: 0.5, value: 0 }, { at: 1.1, value: -96, easing: 'ease-in-out' }] }]} />
        <rect x={x + 196} y={404} width={110} height={24} fill={C.navy1} />{Tx(x + 196, 411, 110, 9, C.mintL, 'CTRL+X / V', 'center')}</Layer> : null}
    </Layer>
  )
}
// a misspelled word that nobody underlines
function SpellCard({ at, dur }) {
  const w = 'ENVIROMENT'
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {screen(XR, 236, CW, 150, 'WRITING · TASK 2')}
      {Tx(XR + 14, 280, 290, 13, '#1d1a28', 'THE ' + w)}{Tx(XR + 14, 306, 290, 13, '#1d1a28', 'IS CHANGING...')}
      <rect x={XR + 66} y={296} width={w.length * 13} height={2} fill="#dde3ee" />
      {Tx(XR + 14, 340, 290, 10, C.red, 'НИКТО НЕ ПОДЧЕРКНЁТ')}
    </Layer>
  )
}
// the words to learn by heart: the tricky letters in gold, letter by letter (the font is monospaced)
function WordsCard({ at, dur }) {
  const words = [['ENVIRONMENT', [6]], ['NECESSARY', [2, 4, 5]], ['ACCOMMODATION', [1, 2, 4, 5]], ['GOVERNMENT', [5]]], s = 24
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.25)}>
      {box(70, 236, 580, 248, C.gold, C.navy1)}
      {Tx(70, 252, 580, 13, C.gold, 'ВЫУЧИ НАИЗУСТЬ', 'center')}
      {words.map(([wd, hi], i) => { const x0 = Math.round((W - wd.length * s) / 2); return (
        <Layer {...fit(0.15 + i * 0.25, dur, dur)}>{[...wd].map((ch, k) => Tx(x0 + k * s, 292 + i * 46, s, s, hi.includes(k) ? C.yellow : C.white, ch))}</Layer>) })}
    </Layer>
  )
}
// the result card of one half
function ResultCard({ x, at, dur, rows, times, overall, tOv, good }) {
  const name = { L: 'LISTENING', R: 'READING', W: 'WRITING', S: 'SPEAKING' }
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, 236, CW, 244, good ? C.gold : '#7f93b4', C.navy1)}
      {Tx(x + 14, 250, 290, 10, good ? C.gold : '#c3d1ef', good ? 'ГОТОВИЛСЯ НА КОМПЬЮТЕРЕ' : 'ГОТОВИЛСЯ НА БУМАГЕ')}
      {rows.map(([k, v], i) => <Layer {...fit(times[i], dur, dur)} animate={popSlide(0.12)}>{Tx(x + 14, 280 + i * 34, 200, 13, SK[k], name[k])}{Tx(x + 200, 280 + i * 34, 100, 15, C.white, v, 'right')}</Layer>)}
      <Layer {...fit(tOv, dur, dur)} centre animate={popScale(0.3)}><rect x={x + 10} y={422} width={CW - 20} height={46} fill={good ? '#3a2e10' : '#3a1018'} />{Tx(x + 20, 436, 160, 13, C.white, 'ОБЩИЙ')}{Tx(x + 160, 432, 136, 22, good ? C.gold : '#ff7a7a', overall, 'right')}</Layer>
    </Layer>
  )
}
// the browser with the free computer-format practice test
function SiteCard({ at, dur }) {
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.25)}>
      <rect x={60} y={236} width={600} height={210} fill={C.ink} /><rect x={66} y={242} width={588} height={30} fill="#d8d4e0" />
      <rect x={74} y={251} width={8} height={8} fill="#d8323c" /><rect x={86} y={251} width={8} height={8} fill="#ffd23f" /><rect x={98} y={251} width={8} height={8} fill="#7bc188" />
      <rect x={114} y={247} width={530} height={20} fill={C.white} />{Tx(122, 252, 520, 11, '#2e3a6a', 'takeielts.britishcouncil.org')}
      <rect x={66} y={272} width={588} height={168} fill="#fbf8f0" /><rect x={66} y={272} width={588} height={36} fill="#23085a" />{Tx(80, 284, 560, 12, C.white, 'IELTS ON COMPUTER')}
      {Tx(80, 324, 560, 15, '#23085a', 'FAMILIARISATION TEST')}{Tx(80, 356, 560, 12, '#5a6a9a', 'LISTENING · READING · WRITING')}
      <rect x={80} y={390} width={180} height={36} fill={C.mint} />{Tx(80, 402, 180, 13, C.ink, 'БЕСПЛАТНО', 'center')}
    </Layer>
  )
}
// JoJo-free this time: the museum plaque for the paper exam
const plaque = (at, dur) => <Layer at={at} dur={dur} centre animate={popScale(0.25)}>{box(196, 404, 328, 70, '#c8a050', '#2a2012')}{Tx(196, 416, 328, 11, '#e8c878', 'ЭКСПОНАТ', 'center')}{Tx(196, 440, 328, 15, '#fff1c9', 'БУМАЖНЫЙ IELTS', 'center')}</Layer>

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the hook on frame 0: the two universes side by side at night (a pencil over paper tests / a laptop), the question, VS on the
// rift; «а бумажного экзамена больше нет» — the red stamp over the paper universe
shot(0, split(({ dur }) => ({
  L: 'home_p', Ls: blinks('home_p_b', [1.6]), R: 'home_c', Rs: blinks('home_c_b', [2.4]),
  kids: [
    <Layer at={0} dur={dur}>{HookTitle({ y: 140, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 204, text: 'ГОТОВИТЬСЯ ПО-СТАРОМУ?', size: 26, color: C.white, under: C.blue2 })}</Layer>,
    chipL(0.3, dur - 0.3, 286, 'ПО СТАРИНКЕ: БУМАГА', C.navy3, C.white, 13), chipR(0.3, dur - 0.3, 286, 'НА КОМПЬЮТЕРЕ', C.navy3, C.white, 13),
    <Layer at={0.15} dur={dur - 0.15} centre animate={popScale(0.3)}>{box(316, 470, 88, 64, C.gold, C.red)}{Tx(316, 488, 88, 28, C.white, 'VS', 'center')}</Layer>,
    <Layer {...fit(2.7, dur, dur)} centre animate={popScale(0.2)}>{box(34, 368, 292, 84, C.red, '#2a0f14')}{Tx(34, 382, 292, 14, '#ff8a8a', 'БУМАЖНЫЙ IELTS', 'center')}{Tx(34, 410, 292, 22, '#ff4a4a', 'ОТМЕНЁН', 'center')}</Layer>,
    <Glitch at={2.7} dur={0.25} />,
  ],
}), { hud: null }))
// 02 the news: the paper exam is a museum piece now — IELTS on computer from mid-2026 (timelines vary by country)
shot(T.s1, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_museum" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="С СЕРЕДИНЫ 2026" color={C.gold} fg={C.ink} size={18} />
    <Chip at={1.3} dur={dur - 1.3} x={70} y={226} text="IELTS — ТОЛЬКО НА КОМПЬЮТЕРЕ" color={C.navy3} size={13} />
    <Chip at={2.0} dur={dur - 2.0} x={70} y={284} text="СРОКИ ЗАВИСЯТ ОТ СТРАНЫ" color="#3a3a5a" fg={C.grey4} size={10} />
    {plaque(0.6, dur - 0.6)}
  </Scene>
))
// 03 this is Timur, 17, he needs a 7 — and today there are two of him: the paper habit and the computer habit; the same English
shot(T.timur, split(({ dur, r }) => ({
  hud: r('two'), L: 'home_p', Ls: blinks('home_p_b', [1.2, 4.6]), R: 'home_c', Rs: blinks('home_c_b', [2.2, 6.1]),
  kids: [
    chipC(0.05, r('two') - 0.1, 262, 'ТИМУР, 17', C.red, C.white, 20),
    chipC(r('need'), r('two') - r('need') - 0.05, 326, 'НУЖНО: 7.0', C.mint, C.ink, 18),
    <Layer {...fit(r('two'), dur, dur)} centre animate={popScale(0.25)}>{box(298, 232, 124, 56, C.gold, C.navy1)}{Tx(298, 248, 124, 24, C.gold, '×2', 'center')}</Layer>,
    <Layer {...fit(r('one'), r('other') - r('one'), dur)}>{frameR(4, 210, 352, 670, C.gold)}</Layer>,
    chipL(r('one') + 0.1, r('same') - r('one') - 0.1, 320, 'ГОТОВИЛСЯ НА БУМАГЕ', C.gold, C.ink, 11),
    <Layer {...fit(r('other'), r('same') - r('other'), dur)}>{frameR(364, 210, 352, 670, C.gold)}</Layer>,
    chipR(r('other') + 0.1, r('same') - r('other') - 0.1, 320, 'ГОТОВИЛСЯ НА КОМПЬЮТЕРЕ', C.gold, C.ink, 11),
    chipC(r('same'), dur - r('same'), 410, 'АНГЛИЙСКИЙ: ОДИНАКОВЫЙ', C.navy3, C.white, 13),
  ],
})))
// 04 the exam is the same for both: the computer room
shot(T.exam, split(({ dur }) => ({ L: 'rc', R: 'rc', kids: [
  <Layer at={0.05} dur={dur - 0.05} centre animate={popScale(0.25)}>{box(60, 236, 600, 124, C.gold, C.navy1)}{Tx(60, 256, 600, 18, '#ff6a6a', 'БУМАЖНОГО IELTS НЕТ', 'center')}{Tx(60, 300, 600, 14, C.white, 'ЭКЗАМЕН У ОБОИХ —', 'center')}{Tx(60, 328, 600, 14, C.yellow, 'НА КОМПЬЮТЕРЕ', 'center')}</Layer>] })))
// 05 round 1, listening: scribbling on paper (the paper exam gave 10 minutes to transfer) vs typing straight into the boxes;
// here only 2 minutes to check — the countdown — and the test closes itself
shot(T.R1, split(({ dur, r }) => ({
  L: 'lp', Ls: [['lp_w', r('closed'), dur]], R: 'lc', Rs: [['lc_h', r('closed') + 0.3, dur]],
  kids: [
    <Banner n={1} skill="LISTENING" col={SK.L} />,
    chipC(0.05, Math.min(3.8, r('ten') - 0.2), 486, 'ОБА НА КОМПЬЮТЕРЕ · ПРИВЫЧКИ РАЗНЫЕ', '#5a3aa0', C.white, 12),
    <ScrapCard at={r('scrib')} dur={dur - r('scrib')} />, <BoxesCard at={r('scrib') + 0.2} dur={dur - r('scrib') - 0.2} done={r('closed') + 0.3 - r('scrib') - 0.2} />,
    chipL(r('ten'), r('two_m') - r('ten'), 486, 'БУМАГА: +10 МИН', '#3a3a5a', C.grey4, 12),
    <Layer {...fit(r('ten') + 0.9, r('two_m') - r('ten') - 0.9, dur)}><rect x={XL + 10} y={510} width={252} height={4} fill={C.red} /></Layer>,
    <Countdown at={r('two_m') + 0.2} dur={dur - r('two_m') - 0.2} run={r('closed') - r('two_m') + 0.1} />,
    <Layer {...fit(r('closed') + 0.3, dur, dur)} centre animate={popScale(0.2)}>{box(XL + 30, 330, 256, 66, C.red, '#2a0f14')}{Tx(XL + 30, 352, 256, 18, '#ff4a4a', 'ТЕСТ ЗАКРЫТ', 'center')}</Layer>,
  ],
})))
// 06 like Cinderella's carriage at midnight
shot(T.cind, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_cinder" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={34} y={262} text="2 МИНУТЫ — И ТЫКВА" color={C.gold} fg={C.ink} size={16} />
  </Scene>
))
// 07 half the answers stay on the scrap sheet; tip 1: type each answer at once, put only the doubtful numbers on paper
shot(T.half, split(({ dur, r }) => ({
  L: 'lp_w', R: 'lc_h',
  kids: [
    <ScrapCard at={0.05} dur={r('tip1') - 0.1} t0={0} step={0} half={0.5} />, <BoxesCard at={0.05} dur={r('tip1') - 0.1} t0={0} step={0} done={0} />,
    <TipCard at={r('tip1')} dur={dur - r('tip1')} n={1} lines={['ПЕЧАТАЙ ОТВЕТ СРАЗУ', 'НА ЛИСТОК — ТОЛЬКО НОМЕРА,', 'В КОТОРЫХ СОМНЕВАЕШЬСЯ']}
      t={[0.1, r('note') - r('tip1'), r('note') - r('tip1') + 0.25]} note={r('note') - r('tip1') + 0.9} />,
  ],
})))
// 08 round 2, reading: a pencil tapping the screen, then lost in the long text; the other highlights the key words
shot(T.R2, split(({ dur, r }) => ({
  L: 'rp_pen', Ls: [['rp_lost', r('lost'), dur]], R: 'rc', Rs: [['rc_h', r('hl') + 1.0, dur]],
  kids: [
    <Banner n={2} skill="READING" col={SK.R} />,
    <ReadCard x={XL} at={r('poke')} dur={dur - r('poke')} pencil={0.4} lost={r('lost') - r('poke')} />,
    <ReadCard x={XR} at={r('poke') + 0.2} dur={dur - r('poke') - 0.2} hl={[r('hl') + 0.3, r('hl') + 0.8, r('hl') + 1.3].map((t) => t - r('poke') - 0.2)} />,
    chipR(r('hl') + 2.0, dur - r('hl') - 2.0, 486, 'ЗА СЕКУНДУ', C.mint, C.ink, 13),
  ],
})))
// 09 the highlighter is your Ariadne's thread
shot(T.ari, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_ariadne" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="ПОДСВЕТКА = НИТЬ АРИАДНЫ" color={C.gold} fg={C.ink} size={14} />
  </Scene>
))
// 10 round 3, writing: hunting for every letter vs typing; the word counter; a paragraph cut and pasted
shot(T.R3, split(({ dur, r }) => ({
  L: 'wp', R: 'wc', Rs: [['wc_h', r('move') + 0.8, dur]],
  kids: [
    <Banner n={3} skill="WRITING" col={SK.W} />,
    <WriteCard x={XL} at={r('hand')} dur={dur - r('hand')} words={87} ok={false} hunt={r('hunt') - r('hand')} />,
    <WriteCard x={XR} at={r('kb')} dur={dur - r('kb')} words={254} ok={true} move={r('move') - r('kb')} />,
  ],
})))
// 11 what is written with a pen can't be cut out with an axe; what is typed — Ctrl+X
shot(T.axe, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_axe" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={150} text="НАПИСАНО ПЕРОМ — НАВСЕГДА" color={C.navy3} size={13} />
    <Chip at={rel(at, 'ctrl')} dur={dur - rel(at, 'ctrl')} x={70} y={212} text="НАПЕЧАТАНО — CTRL+X" color={C.mint} fg={C.ink} size={15} />
  </Scene>
))
// 12 but no spellcheck: a misspelled word nobody underlines
shot(T.spell, split(({ dur }) => ({ L: 'wp', R: 'wc', kids: [<SpellCard at={0.1} dur={dur - 0.1} />, chipC(0.3, dur - 0.3, 410, 'ОРФОГРАФИЮ НЕ ПРОВЕРЯЮТ', C.red, C.white, 13)] })))
// 13 the red squiggle has gone on holiday
shot(T.squig, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_squig" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="ПРОВЕРКА ОРФОГРАФИИ: ОТПУСК" color={C.red} size={13} />
  </Scene>
))
// 14 the words by heart; if typing is not yours at all — Writing on Paper in some countries
shot(T.words, split(({ dur, r }) => ({
  L: 'wp', Ls: [['wop', r('wop'), dur]], R: 'wc',
  kids: [
    <WordsCard at={0.05} dur={r('wop') - 0.1} />,
    <Layer {...fit(r('wop') + 0.1, dur, dur)} animate={popSlide()}>{box(XL, 300, CW, 110, C.mint, C.navy1)}{Tx(XL + 14, 318, 290, 14, C.mintL, 'WRITING ON PAPER')}{Tx(XL + 14, 350, 290, 11, C.white, 'РАЙТИНГ ОТ РУКИ')}{Tx(XL + 14, 374, 290, 10, C.grey3, 'В НЕКОТОРЫХ СТРАНАХ')}</Layer>,
  ],
})))
// 15 round 4, speaking: the universes coincide — the same live examiner; a draw
shot(T.R4, ({ at, dur }) => {
  const r = (k) => rel(at, k), talk = []
  for (let t = r('merge'); t < dur - 0.1; t += 0.28) talk.push(['exb_t2', t, 0.14])
  return (
    <Scene at={at} dur={dur} base="exb_t" zoom={[1.0, 1.05]} swaps={talk}>
      <Layer at={0} dur={0.35}><rect x={0} y={0} width={W} height={H} fill="#f6efff" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0.9 }, { at: 0.35, value: 0 }] }]} /></Layer>
      <Banner n={4} skill="SPEAKING" col={SK.S} />
      <Chip at={r('merge')} dur={dur - r('merge')} x={70} y={300} text="ВСЕЛЕННЫЕ СОВПАЛИ" color="#5a3aa0" size={16} />
      <Chip at={r('live')} dur={dur - r('live')} x={70} y={364} text="ЖИВОЙ ЭКЗАМЕНАТОР" color={C.navy3} size={14} />
      <Chip at={r('live') + 0.8} dur={dur - r('live') - 0.8} x={70} y={424} text="НИЧЬЯ: 7.0 = 7.0" color={C.gold} fg={C.ink} size={16} />
    </Scene>
  )
})
// 16 results two days later: the keyboard 7.5 / 7 / 7 / 7 → 7.0; the pencil → 6.5. The same English, the habits made the
// difference; One Skill Retake
shot(T.res, split(({ dur, r }) => ({
  L: 'res_n', Ls: [['res_p', r('rA') + 1.0, dur]], R: 'res_c',
  kids: [
    chipC(0.1, r('rB') - 0.15, 262, 'ЧЕРЕЗ 2 ДНЯ', C.navy3, C.white, 18),
    <ResultCard x={XR} at={r('rB')} dur={dur - r('rB')} good={true} rows={[['L', '7.5'], ['R', '7.0'], ['W', '7.0'], ['S', '7.0']]} times={[0.95, 2.2, 2.45, 3.2]} overall="7.0" tOv={r('ovB') - r('rB')} />,
    <ResultCard x={XL} at={r('rA')} dur={dur - r('rA')} good={false} rows={[['L', '6.0'], ['R', '6.5'], ['W', '6.5'], ['S', '7.0']]} times={[0.2, 0.35, 0.5, 0.65]} overall="6.5" tOv={1.0} />,
    chipC(r('same2'), r('osr') - r('same2'), 486, 'АНГЛИЙСКИЙ ОДИНАКОВЫЙ', C.navy3, C.white, 13),
    chipC(r('habits'), r('osr') - r('habits'), 530, 'РАЗНИЦУ СДЕЛАЛИ ПРИВЫЧКИ', C.gold, C.ink, 13),
    chipL(r('osr'), dur - r('osr'), 500, 'ONE SKILL RETAKE', C.mint, C.ink, 12),
  ],
})))
// 17 the last tip: the free practice test in the computer format on the British Council site — take it before the exam
shot(T.tipF, split(({ dur, r }) => ({
  L: 'res_p', R: 'res_c',
  kids: [<SiteCard at={r('site')} dur={dur - r('site')} />, chipC(r('pass'), dur - r('pass'), 470, 'ПРОЙДИ ДО ЭКЗАМЕНА', C.gold, C.ink, 16)],
})))
// 18 the next episode over the night city
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 300, text: '7.0 С ШЕСТЁРКОЙ', size: 30 })}{HookTitle({ y: 356, text: 'ПО WRITING?', size: 30, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={0.8} dur={dur - 0.8} x={110} y={440} text="СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
