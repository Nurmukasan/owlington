// UI for the Naruto episode (on top of ui9's grid/cards), inside the TikTok/IG safe zone:
// x 56-664, nothing above y 120, the right column (x > 610) free of text from y 600, captions centred at y 872.
import { C, Layer, popScale, popSlide } from './lib.jsx'
import { box, T as Tx } from './ui3.jsx'
import { SK, SKN, fit } from './ui9.jsx'

// the council's scroll: wooden rods, cream paper; the rule, then the two numbers pop on their words
export function Scroll({ at, dur, y = 392, tNeed, tMin }) {
  const x = 70, w = 580, h = 196
  const rod = (ry) => [<rect x={x} y={ry} width={w} height={16} fill={C.ink} />, <rect x={x + 4} y={ry + 3} width={w - 8} height={10} fill="#8a5a32" />, <rect x={x + 4} y={ry + 3} width={w - 8} height={3} fill="#b07a45" />]
  return (
    <Layer at={at} dur={dur} animate={popSlide(0.3)}>
      <rect x={x + 22} y={y + 16} width={w - 28} height={h - 18} fill="#05060f" opacity={0.35} />
      <rect x={x + 16} y={y + 8} width={w - 32} height={h - 16} fill={C.ink} />
      <rect x={x + 20} y={y + 12} width={w - 40} height={h - 24} fill="#f4ead2" />
      <rect x={x + 20} y={y + 12} width={w - 40} height={4} fill="#e4d6b4" />
      {rod(y)}{rod(y + h - 16)}
      {Tx(x, y + 28, w, 13, '#c8402e', 'НОВОЕ ПРАВИЛО КОНОХИ', 'center')}
      {Tx(x, y + 54, w, 20, C.ink, 'ХОКАГЕ ОБЯЗАН', 'center')}
      {Tx(x, y + 84, w, 20, C.ink, 'ЗНАТЬ АНГЛИЙСКИЙ', 'center')}
      <Layer {...fit(tNeed, dur, dur)} centre animate={popScale(0.2)}>{Tx(x, y + 120, w, 16, '#2e3a8a', 'IELTS: ОБЩИЙ 7.5', 'center')}</Layer>
      <Layer {...fit(tMin, dur, dur)} centre animate={popScale(0.2)}>{Tx(x, y + 150, w, 13, '#c8402e', 'КАЖДЫЙ НАВЫК: НЕ НИЖЕ 7', 'center')}</Layer>
    </Layer>
  )
}

// real universities ask the same thing: an overall band plus a minimum in every skill (a typical top-UK requirement)
export function UniCard({ at, dur, tMin, y = 300 }) {
  const x = 70, w = 580, h = 220, tab = 'ВУЗЫ ТРЕБУЮТ ТАК ЖЕ'
  return (
    <Layer at={at} dur={dur} animate={popSlide(0.3)}>
      <rect x={x + 14} y={y - 38} width={tab.length * 14 + 28} height={32} fill={C.ink} />
      <rect x={x + 16} y={y - 36} width={tab.length * 14 + 24} height={30} fill={C.gold} />
      {Tx(x + 28, y - 28, 320, 14, C.ink, tab)}
      {box(x, y, w, h, C.gold, C.navy1)}
      {Tx(x + 24, y + 34, 330, 16, C.white, 'ОБЩИЙ БАЛЛ')}
      {Tx(x + 380, y + 22, 176, 36, C.gold, '7.0', 'right')}
      <Layer {...fit(tMin, dur, dur)} centre animate={popScale(0.22)}>
        {Tx(x + 24, y + 84, 40, 24, C.mint, '+')}
        {Tx(x + 24, y + 120, 340, 16, C.white, 'МИНИМУМ')}
        {Tx(x + 24, y + 144, 340, 16, C.white, 'В КАЖДОМ НАВЫКЕ')}
        {Tx(x + 380, y + 116, 176, 36, C.mintL, '6.5', 'right')}
      </Layer>
      {Tx(x + 24, y + 190, w - 48, 11, C.grey3, 'ПРИМЕР: ТОП-ВУЗЫ ВЕЛИКОБРИТАНИИ')}
    </Layer>
  )
}

// the plan for a person without clones: one topic a day, four steps, each step trains one skill
export function Steps4({ at, dur, rows, tab = 'ЗАТО ЕСТЬ 1 ТЕМА В ДЕНЬ', y = 300 }) {
  const x = 70, w = 580, h = 40 + rows.length * 54
  return (
    <Layer at={at} dur={dur} animate={popSlide(0.3)}>
      <rect x={x + 14} y={y - 38} width={tab.length * 14 + 28} height={32} fill={C.ink} />
      <rect x={x + 16} y={y - 36} width={tab.length * 14 + 24} height={30} fill={C.mintL} />
      {Tx(x + 28, y - 28, 400, 14, C.ink, tab)}
      {box(x, y, w, h, C.mintL, C.navy1)}
      {rows.map(([k, text], i) => [
        <rect x={x + 20} y={y + 22 + i * 54} width={40} height={40} fill="#26264f" />,
        Tx(x + 20, y + 34 + i * 54, 40, 16, '#4a4a7e', String(i + 1), 'center'),
        <rect x={x + 76} y={y + 27 + i * 54} width={Math.min(380, text.length * 15)} height={10} fill="#22224a" />,
        <rect x={x + 76} y={y + 48 + i * 54} width={SKN[k].length * 11} height={7} fill="#1e1e44" />,
      ])}
      {rows.map(([k, text, t], i) => (
        <Layer {...fit(Math.max(0.05, t), dur, dur)} centre animate={popScale(0.18)}>
          <rect x={x + 20} y={y + 22 + i * 54} width={40} height={40} fill={SK[k]} />
          {Tx(x + 20, y + 34 + i * 54, 40, 16, C.ink, String(i + 1), 'center')}
          {Tx(x + 76, y + 24 + i * 54, 380, 15, C.white, text)}
          {Tx(x + 76, y + 46 + i * 54, 380, 11, SK[k], SKN[k])}
        </Layer>
      ))}
    </Layer>
  )
}

// the hook: the three failed tests on the academy board flash red one after another (plate coordinates -> pass as `world`)
const TESTS = [[215, 280], [330, 395], [450, 515]]
export const testFlash = (t0, dur, step = 0.2) => TESTS.map(([a, b], i) => {
  const f = fit(t0 + i * step, 0.5, dur)
  return (
    <Layer {...f} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 1 }, { at: 0.14, value: 1 }, { at: f.dur, value: 0 }] }]}>
      <rect x={a - 6} y={549} width={b - a + 12} height={87} fill="#ffffff" opacity={0.55} />
      <rect x={a - 12} y={543} width={b - a + 24} height={7} fill={C.red} />
      <rect x={a - 12} y={635} width={b - a + 24} height={7} fill={C.red} />
      <rect x={a - 12} y={543} width={7} height={99} fill={C.red} />
      <rect x={b + 5} y={543} width={7} height={99} fill={C.red} />
    </Layer>
  )
})
