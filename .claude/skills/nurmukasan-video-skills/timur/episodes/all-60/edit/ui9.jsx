// UI for universe #9 (all four skills at once), inside the TikTok/IG safe zone:
// x 56-664, nothing above y 128, the right column (x > 610) free of text from y 600, captions centred at y 872.
import { W, H, C, FONT, IMG, Layer, popScale, popSlide, PText } from './lib.jsx'
import { box, T as Tx } from './ui3.jsx'

// skill colours (Listening, Reading, Writing, Speaking) — the same everywhere in the episode
export const SK = { L: C.blue3, R: C.gold, W: C.mintL, S: '#f08a9a' }
export const SKN = { L: 'LISTENING', R: 'READING', W: 'WRITING', S: 'SPEAKING' }

// top-right panel: the four skills, a bar and a band each (v = [L, R, W, S] strings, '-' = not measured yet)
export function Skills4({ at = 0, dur, v, flash = [] }) {
  const x = 404, y = 128, w = 236, h = 116
  return (
    <Layer at={at} dur={dur}>
      {box(x, y, w, h, C.mint, C.navy1)}
      {['L', 'R', 'W', 'S'].map((k, i) => {
        const y0 = y + 10 + i * 26, val = parseFloat(v[i])
        return [
          Tx(x + 12, y0 + 2, 30, 14, SK[k], k),
          <rect x={x + 38} y={y0 + 2} width={124} height={12} fill="#26264f" />,
          isNaN(val) ? null : <rect x={x + 38} y={y0 + 2} width={Math.round((124 * val) / 9)} height={12} fill={SK[k]} />,
          Tx(x + 166, y0 + 1, 58, 14, C.white, v[i], 'right'),
        ]
      })}
      {flash.map(([i, ft]) => (
        <Layer at={ft} dur={0.5} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0.9 }, { at: 0.5, value: 0 }] }]}>
          <rect x={x} y={y + 7 + i * 26} width={w} height={22} fill={C.white} />
        </Layer>
      ))}
    </Layer>
  )
}

// small skill chip (fixed width, coloured) — used in the hook, the grid labels and the IO card
export const skillTile = (x, y, k, w = 250, size = 16) => [
  <rect x={x - 4} y={y - 4} width={w + 8} height={size + 32} fill={C.ink} />,
  <rect x={x} y={y} width={w} height={size + 24} fill={SK[k]} />,
  Tx(x, y + 12, w, size, C.ink, SKN[k], 'center'),
]

// the 2x2 clone grid: each cell is a square crop of a plate (crop = [x, y, size] in plate px), with its own swaps,
// a coloured frame and a label. Cells: {k, crop, swaps, label, col, x, y, at}. Optional dim [[cellIdx, t, d, opacity]] and glow [[cellIdx, t, d]].
export const CELL = 285
export const GX = [70, 365], GY = [256, 551]
export function Grid({ at, dur, cells, dim = [], glow = [], bg = true }) {
  const S = CELL
  return (
    <Layer at={at} dur={dur}>
      {bg ? <rect x={0} y={0} width={W} height={H} fill={C.navy0} /> : null}
      {bg ? Array.from({ length: 18 }, (_, i) => <rect x={0} y={i * 72} width={W} height={2} fill="#141a40" />) : null}
      {cells.map((c, i) => {
        const s = S / c.crop[2], ox = -c.crop[0] * s, oy = -c.crop[1] * s, a = c.at || 0
        const med = (k) => <media file={IMG[k]} x={ox} y={oy} width={W * s} height={H * s} fit="fill" />
        return (
          <Layer at={a} dur={Math.max(0.05, dur - a)} animate={popSlide(0.22)}>
            <rect x={c.x - 6} y={c.y - 6} width={S + 12} height={S + 12} fill={C.ink} />
            <rect x={c.x - 3} y={c.y - 3} width={S + 6} height={S + 6} fill={c.col} />
            <frame x={c.x} y={c.y} width={S} height={S} layout="none" clip={true}>
              {med(c.k)}
              {(c.swaps || []).filter(([k, t]) => t - a < dur - a - 0.02).map(([k, t, d]) => (
                <Layer at={Math.max(0, t - a)} dur={Math.max(0.04, Math.min(d, dur - t))}>{med(k)}</Layer>
              ))}
            </frame>
            <rect x={c.x} y={c.y + S - 30} width={c.label.length * 12 + 20} height={30} fill={c.col} />
            {Tx(c.x + 10, c.y + S - 22, 260, 12, C.ink, c.label)}
          </Layer>
        )
      })}
      {dim.map(([i, t, d = 99, op = 0.62]) => {
        const c = cells[i]
        return (
          <Layer at={t} dur={Math.max(0.05, Math.min(d, dur - t))} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.2, value: 1 }] }]}>
            <rect x={c.x - 3} y={c.y - 3} width={S + 6} height={S + 6} fill="#05060f" opacity={op} />
          </Layer>
        )
      })}
      {glow.map(([i, t, d = 0.6]) => {
        const c = cells[i]
        return (
          <Layer at={t} dur={Math.min(d, Math.max(0.05, dur - t))} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 1 }, { at: d, value: 0 }] }]}>
            <rect x={c.x - 10} y={c.y - 10} width={S + 20} height={S + 20} fill="#00000000" strokeColor={C.white} strokeWidth={6} />
          </Layer>
        )
      })}
    </Layer>
  )
}

// a list card on the left column: rows appear on their words (one-man band: ears / hands / pen / mouth)
export function List4({ at, dur, title, rows, y = 262, w = 380, col = C.gold }) {
  const h = 52 + rows.length * 40
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, y, w, h, col, C.navy1)}
      {Tx(88, y + 16, w - 36, 14, C.grey3, title)}
      {rows.map(([k, label, text, t], i) => (
        <Layer at={Math.max(0.05, t)} dur={Math.max(0.05, dur - t)} centre animate={popScale(0.18)}>
          <rect x={88} y={y + 46 + i * 40} width={14} height={14} fill={SK[k]} />
          {Tx(112, y + 46 + i * 40, 120, 14, C.white, label)}
          {Tx(232, y + 46 + i * 40, w - 170, 14, SK[k], text)}
        </Layer>
      ))}
    </Layer>
  )
}

// the brain cannot listen to one thing and read another at once: a cursor jumps between the two tiles, -40 % lands at the end
export function SwitchCard({ at, dur, tJump, t40 }) {
  const x = 70, y = 262, w = 580, h = 360
  const tiles = [[110, 'L', 'СЛУШАТЬ'], [380, 'R', 'ЧИТАТЬ']]
  const jumps = []
  for (let t = tJump, i = 0; t < t40 - 0.1; t += 0.22, i++) jumps.push([t, i % 2])
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.red, C.navy1)}
      {Tx(x, y + 18, w, 16, C.white, 'ОДНОВРЕМЕННО?', 'center')}
      {tiles.map(([tx, k, s]) => [<rect x={tx} y={y + 64} width={230} height={86} fill="#26264f" />, <rect x={tx} y={y + 64} width={10} height={86} fill={SK[k]} />, Tx(tx + 10, y + 98, 220, 18, SK[k], s, 'center')])}
      <Layer at={0.25} dur={Math.max(0.05, tJump - 0.25)}>
        <rect x={104} y={y + 58} width={242} height={98} fill="#00000000" strokeColor={C.white} strokeWidth={5} />
        <rect x={374} y={y + 58} width={242} height={98} fill="#00000000" strokeColor={C.white} strokeWidth={5} />
        {Tx(x, y + 172, w, 13, C.grey3, 'ДВЕ ВЕЩИ СРАЗУ', 'center')}
      </Layer>
      {jumps.map(([t, i], n) => (
        <Layer at={t} dur={Math.min(0.22, Math.max(0.05, dur - t))}>
          <rect x={i ? 374 : 104} y={y + 58} width={242} height={98} fill="#00000000" strokeColor={C.yellow} strokeWidth={6} />
          <rect x={i ? 104 : 374} y={y + 58} width={242} height={98} fill="#05060f" opacity={0.55} />
          {Tx(x, y + 172, w, 13, C.yellow, n % 2 ? 'ПРЫГ →' : '← ПРЫГ', 'center')}
        </Layer>
      ))}
      <Layer at={t40} dur={Math.max(0.05, dur - t40)} centre animate={[{ property: 'scale', keyframes: [{ at: 0, value: 1.6 }, { at: 0.16, value: 0.95 }, { at: 0.26, value: 1 }] }, { property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.05, value: 1 }] }]}>
        {Tx(x, y + 210, w, 64, C.red, '-40%', 'center')}
        {Tx(x, y + 300, w, 14, C.white, 'ВРЕМЕНИ УХОДИТ НА ПРЫЖКИ', 'center')}
      </Layer>
    </Layer>
  )
}

// input vs output: Listening + Reading in, Speaking + Writing out; new words come in and stop at a wall before the output
export function IOCard({ at, dur, tOut, tWords, tBlock }) {
  const x = 70, y = 262, w = 580, h = 400
  const words = [['SUSTAINABLE', 0], ['RENEWABLE', 0.35], ['POLLUTION', 0.7]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.gold, C.navy1)}
      {Tx(x + 20, y + 18, 250, 16, C.mintL, 'ВХОД')}
      {skillTile(x + 20, y + 52, 'L', 230, 14)}{skillTile(x + 20, y + 106, 'R', 230, 14)}
      <Layer at={tOut} dur={Math.max(0.05, dur - tOut)} centre animate={popScale(0.2)}>
        {Tx(x + 330, y + 18, 230, 16, '#f08a9a', 'ВЫХОД', 'right')}
        {skillTile(x + 330, y + 52, 'S', 230, 14)}{skillTile(x + 330, y + 106, 'W', 230, 14)}
      </Layer>
      <rect x={x + 20} y={y + 172} width={540} height={4} fill={C.grey2} />
      {words.map(([s, d], i) => (
        <Layer at={tWords + d} dur={Math.max(0.05, dur - tWords - d)}
          animate={[{ property: 'offsetX', keyframes: [{ at: 0, value: -260 }, { at: Math.max(0.2, tBlock - tWords - d), value: 0, easing: 'ease-out' }] }, { property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.1, value: 1 }] }]}>
          <rect x={x + 40} y={y + 196 + i * 56} width={s.length * 15 + 24} height={40} fill={C.ink} />
          <rect x={x + 43} y={y + 199 + i * 56} width={s.length * 15 + 18} height={34} fill="#fff3b0" />
          {Tx(x + 52, y + 209 + i * 56, 300, 14, C.ink, s)}
        </Layer>
      ))}
      <Layer at={tBlock} dur={Math.max(0.05, dur - tBlock)} centre animate={popScale(0.2)}>
        <rect x={x + 326} y={y + 186} width={16} height={180} fill={C.red} />
        {[0, 1, 2, 3, 4].map((i) => <rect x={x + 326} y={y + 196 + i * 36} width={16} height={8} fill="#9e1f2c" />)}
        {Tx(x + 360, y + 230, 200, 14, C.red, 'ДО ВЫХОДА', 'left')}
        {Tx(x + 360, y + 256, 200, 14, C.red, 'НЕ ДОШЛИ', 'left')}
      </Layer>
    </Layer>
  )
}

// the word card in the middle of the grid: four pips fill as the word is read, heard, written and said; then it turns gold: "ТВОЁ!"
export function WordHub({ at, dur, word = 'SUSTAINABLE', ru = 'устойчивый', marks, gold }) {
  const w = 300, h = 96, x = 360 - w / 2, y = 546 - h / 2
  const keys = ['R', 'L', 'W', 'S']
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.22)}>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill={C.ink} />
      <rect x={x} y={y} width={w} height={h} fill="#fff3b0" />
      {Tx(x, y + 14, w, 20, C.ink, word, 'center')}
      {Tx(x, y + 42, w, 11, '#6a6070', ru, 'center')}
      {keys.map((k, i) => <rect x={x + 42 + i * 56} y={y + 64} width={44} height={16} fill="#d8cfb0" />)}
      {marks.map((t, i) => (
        <Layer at={Math.max(0.05, t)} dur={Math.max(0.05, dur - t)} centre animate={popScale(0.18)}>
          <rect x={x + 42 + i * 56} y={y + 64} width={44} height={16} fill={SK[keys[i]]} />
          <rect x={x + 42 + i * 56} y={y + 64} width={44} height={4} fill={C.white} opacity={0.5} />
        </Layer>
      ))}
      {gold != null ? (
        <Layer at={gold} dur={Math.max(0.05, dur - gold)} centre animate={[{ property: 'scale', keyframes: [{ at: 0, value: 1 }, { at: 0.18, value: 1.25 }, { at: 0.32, value: 1.12 }] }]}>
          <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill={C.ink} />
          <rect x={x} y={y} width={w} height={h} fill={C.yellow} />
          {Tx(x, y + 14, w, 20, C.ink, word, 'center')}
          {Tx(x, y + 50, w, 22, C.red, 'ТВОЁ! ×4', 'center')}
        </Layer>
      ) : null}
    </Layer>
  )
}

// a mock result on a paper card: rows of skill bands appear on their words, coloured rows grow, grey rows stay
export function MockCard({ at, dur, title, rows, y = 292, mark = null }) {
  return (
    <Layer at={at} dur={dur} animate={[{ property: 'offsetY', keyframes: [{ at: 0, value: 700 }, { at: 0.35, value: 0, easing: 'ease-out' }] }]}>
      <rect x={70} y={y} width={380} height={56 + rows.length * 34} fill={C.ink} />
      <rect x={76} y={y + 6} width={368} height={44 + rows.length * 34} fill="#f4ead2" />
      {Tx(94, y + 22, 340, 14, C.ink, title)}
      {rows.map(([k, val, t, col], i) => (
        <Layer at={Math.max(0.05, t)} dur={Math.max(0.05, dur - t)}>
          <rect x={94} y={y + 56 + i * 34} width={12} height={12} fill={SK[k]} />
          {Tx(116, y + 54 + i * 34, 200, 13, '#5a4a3a', SKN[k])}
          {Tx(300, y + 52 + i * 34, 120, 16, col || '#5a4a3a', val, 'right')}
        </Layer>
      ))}
      {mark ? (
        <Layer at={mark[1]} dur={Math.max(0.05, dur - mark[1])} centre animate={[{ property: 'scale', keyframes: [{ at: 0, value: 2.4 }, { at: 0.15, value: 0.95 }, { at: 0.25, value: 1 }] }, { property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.05, value: 1 }] }]}>
          <rect x={318} y={y + 14} width={112} height={34} fill="#00000000" strokeColor={mark[2] || C.red} strokeWidth={5} />
          {Tx(318, y + 22, 112, 16, mark[2] || C.red, mark[0], 'center')}
        </Layer>
      ) : null}
    </Layer>
  )
}

// monospace word wrap: how many lines a string takes at cpl characters per line
const wrapN = (s, cpl) => { let n = 1, cur = 0; for (const w of s.split(' ')) { if (cur === 0) cur = w.length; else if (cur + 1 + w.length <= cpl) cur += 1 + w.length; else { n++; cur = w.length } } return n }
// a speech bubble whose English words are a row (so some can be highlighted), a small Russian translation under it
export function SayHi({ at, dur, x = 60, y, w = 600, en, hi = [], ru, name, tab = C.blue2, tail = 'left', size = 20 }) {
  const lines = wrapN(en, Math.floor((w - 36) / (size + 1))), rlines = ru ? wrapN(ru, Math.floor((w - 36) / 15)) : 0
  const lh = size * 1.5, h = lines * lh + rlines * 15 * 1.5 + (ru ? 46 : 32)
  const tx = tail === 'left' ? x + 40 : tail === 'right' ? x + w - 70 : x + w / 2 - 15
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.22)}>
      <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} fill={C.ink} />
      <rect x={x} y={y} width={w} height={h} fill={C.white} />
      <rect x={tx - 5} y={y + h} width={40} height={22} fill={C.ink} />
      <rect x={tx} y={y + h} width={30} height={14} fill={C.white} />
      {name ? [<rect x={x + 14} y={y - 30} width={name.length * 15 + 22} height={30} fill={tab} />, Tx(x + 25, y - 23, 400, 14, C.white, name)] : null}
      <row x={x + 18} y={y + 16} width={w - 36} gap={size} rowGap={lh - size} wrap={true} justify="start">
        {en.split(' ').map((wd) => {
          const on = hi.some((hw) => wd.toLowerCase().startsWith(hw))
          return <text fontFamily={FONT} fontWeight={400} fontSize={size} color={on ? '#c8202a' : C.ink} lineHeight={1}>{wd}</text>
        })}
      </row>
      {ru ? Tx(x + 18, y + 28 + lines * lh, w - 36, 15, '#6a6070', ru, 'left', 1.5) : null}
    </Layer>
  )
}

// a pixel tick (no ✓ glyph in Press Start 2P)
export const bigTick = (x, y, col = C.mintL, k = 10) => [[0, 2], [1, 3], [2, 2], [3, 1], [4, 0]].map(([i, j]) => <rect x={x + i * k} y={y + j * k + k} width={k} height={k * 1.4} fill={col} />)
// a pixel cross (no ✗ glyph in Press Start 2P)
export const cross = (x, y, col = C.red, k = 8) => [0, 1, 2, 3, 4].flatMap((i) => [<rect x={x + i * k} y={y + i * k} width={k} height={k} fill={col} />, <rect x={x + (4 - i) * k} y={y + i * k} width={k} height={k} fill={col} />])

// two score profiles side by side: universe #4 (Listening only) and #9 (all at once); then the "no band below 6.5" line and the stamps
export function Profiles({ at, dur, tRight, tOverall, tW6, tLine, tStamp }) {
  const cards = [
    { x: 70, title: '#4 ТОЛЬКО', sub: 'LISTENING', v: [9.0, 6.5, 6.0, 8.0], col: C.blue3, t: 0.05 },
    { x: 370, title: '#9 ВСЁ', sub: 'СРАЗУ', v: [8.0, 7.5, 7.0, 7.0], col: C.yellow, t: tRight },
  ]
  const by = 600, bh = 200, sc = (v) => (bh * (v - 4)) / 5   // the bars start at band 4 so the differences show
  return (
    <Layer at={at} dur={dur}>
      {cards.map((c, ci) => (
        <Layer at={c.t} dur={Math.max(0.05, dur - c.t)} animate={popSlide()}>
          {box(c.x, 262, 280, 440, c.col, C.navy1)}
          {Tx(c.x, 278, 280, 14, c.col, c.title, 'center')}{Tx(c.x, 302, 280, 14, c.col, c.sub, 'center')}
          {['L', 'R', 'W', 'S'].map((k, i) => {
            const bx = c.x + 30 + i * 60, hgt = sc(c.v[i])
            return [
              <rect x={bx} y={by - hgt} width={40} height={hgt} fill={SK[k]} />,
              Tx(bx - 10, by - hgt - 22, 60, 12, C.white, c.v[i].toFixed(1), 'center'),
              Tx(bx, by + 10, 40, 14, SK[k], k, 'center'),
              ci === 0 && k === 'W' ? (
                <Layer at={Math.max(0.05, tW6 - c.t)} dur={Math.max(0.05, dur - tW6)} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.1, value: 1 }, { at: 0.25, value: 0.3 }, { at: 0.4, value: 1 }] }]}>
                  <rect x={bx} y={by - hgt} width={40} height={hgt} fill={C.red} />
                  {Tx(bx - 10, by - hgt - 22, 60, 12, C.red, '6.0', 'center')}
                </Layer>
              ) : null,
            ]
          })}
          <Layer at={Math.max(0.05, (ci === 0 ? tOverall : tRight + 0.3) - c.t)} dur={Math.max(0.05, dur - (ci === 0 ? tOverall : tRight + 0.3))} centre animate={popScale(0.2)}>
            {Tx(c.x, 648, 280, 14, C.grey3, 'ОБЩИЙ', 'center')}{Tx(c.x, 670, 280, 20, C.white, '7.5', 'center')}
          </Layer>
        </Layer>
      ))}
      <Layer at={tLine} dur={Math.max(0.05, dur - tLine)} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.2, value: 1 }] }]}>
        {Array.from({ length: 29 }, (_, i) => <rect x={76 + i * 20} y={by - sc(6.5) - 2} width={12} height={4} fill={C.white} />)}
        <rect x={110} y={720} width={500} height={44} fill={C.ink} /><rect x={114} y={724} width={492} height={36} fill={C.white} />
        {Tx(110, 736, 500, 13, C.ink, 'ВУЗ: НЕ НИЖЕ 6.5 В КАЖДОМ', 'center')}
      </Layer>
      <Layer at={tStamp} dur={Math.max(0.05, dur - tStamp)} centre animate={[{ property: 'scale', keyframes: [{ at: 0, value: 2.2 }, { at: 0.15, value: 0.95 }, { at: 0.25, value: 1 }] }, { property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.05, value: 1 }] }]}>
        {cross(180, 330, C.red, 12)}
        {Tx(70, 400, 280, 14, C.red, 'НЕ ПРОШЁЛ', 'center')}
        {bigTick(478, 326, C.mintL, 12)}
        {Tx(370, 400, 280, 14, C.mintL, 'ПОСТУПИЛ', 'center')}
      </Layer>
    </Layer>
  )
}
