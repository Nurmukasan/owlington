// year-1 sets — prettier, calmer rooms for the year-long series (part 1: September to December, autumn behind the windows):
// warm harmonious palettes, light sources with soft glows, textures by small repeated marks, depth by layers, no empty walls.
import { C, boxes } from './lib.jsx'
import { disc } from './sets.jsx'

let _s = 7
const seed = (n) => { _s = n }
const rnd = () => { _s = (_s * 16807) % 2147483647; return _s / 2147483647 }
const SPINES = ['#a8443c', '#3d5a8a', '#6a8a4a', '#d8a040', '#8a4a7a', '#4a7a8a', '#c8703a', '#2e3a6a']
// a shelf row of books between x0 and x1 standing on y (seeded widths, heights, colours, a lean now and then)
const bookRow = (x0, x1, y, hmax, n) => {
  seed(n); const o = []; let x = x0
  while (x < x1 - 2) {
    const w = 2 + Math.floor(rnd() * 3), h = Math.floor(hmax * (0.7 + rnd() * 0.3)), c = SPINES[Math.floor(rnd() * SPINES.length)]
    if (x + w > x1) break
    o.push([x, y - h, w, h, c], [x, y - h + 2, w, 1, '#f4ecd8'], [x, y - h, 1, h, '#00000000'])
    x += w + (rnd() < 0.15 ? 2 : 0)
  }
  return o
}
const glowR = (cx, cy, r, col, a) => <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={{ kind: 'radial', stops: [{ offset: 0, color: col, opacity: a }, { offset: 0.65, color: col, opacity: 0 }] }} />

// --- Timur's room, an autumn evening: beige wallpaper with a dot pattern, a crown moulding, a bookshelf, a cork board with the
// 12-month plan (the first four months in orange) and a photo of the dream university, a window between green curtains with an
// autumn tree, rain and the lit city at dusk, the sill for the owl, warm string lights
// season: 'sep' a golden evening, a green tree turning yellow, birds | 'oct' dusk, an orange tree, rain | 'nov' a grey dusk, bare
// branches with the last leaves, drizzle | 'dec' night, snow on the roofs and branches, the moon, snowflakes.
// done: months of the plan already crossed off on the cork board (green), the rest of part 1 still orange
export function roomAutumn({ season = 'oct', done = 0 } = {}) {
  const o = [], WALL = '#e9d6b8', WD = '#5c3b24', WM = '#7b5130', WL = '#a0703f'
  o.push([-20, -20, 190, 220, WALL])
  for (let y = 8; y < 182; y += 8) for (let x = -4 + ((y / 8) % 2) * 4; x < 150; x += 8) o.push([x, y, 1, 1, '#e0caa8'])
  o.push([-20, 0, 190, 4, WL], [-20, 4, 190, 1, WD], [-20, 5, 190, 1, '#d8c39f'])
  // the window: the sky of the season, the city, the tree, rain or snow, crossbars, the sill
  o.push([84, 36, 54, 86, WD])
  const SKY = { sep: ['#7c86bc', '#a59cc4', '#e2aa98', '#f2c48c', '#f8d8a0'], oct: ['#5f5a92', '#7e6a9e', '#b47a90', '#e09478', '#f3be88'],
    nov: ['#3c4064', '#4a4e72', '#5e5e80', '#76708e', '#8e849a'], dec: ['#10163a', '#151c44', '#1b234e', '#212b58', '#283362'] }[season]
  SKY.forEach((c, i) => o.push([86, 38 + i * 13, 50, 13, c]))
  o.push([86, 103, 50, 15, { sep: '#f8dca8', oct: '#f6cc96', nov: '#988ca0', dec: '#2e3a6a' }[season]])
  if (season === 'sep') o.push(...disc(126, 100, 5, '#fff1c0'), [100, 50, 1, 1, '#4a3a5e'], [101, 49, 1, 1, '#4a3a5e'], [102, 50, 1, 1, '#4a3a5e'], [118, 46, 1, 1, '#4a3a5e'], [119, 45, 1, 1, '#4a3a5e'], [120, 46, 1, 1, '#4a3a5e'])
  if (season === 'dec') { o.push(...disc(126, 48, 4, '#f4f0dc'), [125, 46, 2, 1, '#ffffff']); seed(29); for (let k = 0; k < 9; k++) o.push([88 + Math.floor(rnd() * 46), 40 + Math.floor(rnd() * 30), 1, 1, '#c8ccf0']) }
  const BLD = { sep: '#5a4a6e', oct: '#4a3a5e', nov: '#3a3a52', dec: '#0e1230' }[season], lit = season === 'dec' ? 0.8 : 0.6
  seed(3); for (let x = 86; x < 136;) {
    const w = 4 + Math.floor(rnd() * 6), h = 8 + Math.floor(rnd() * 16); o.push([x, 118 - h, w, h, BLD])
    for (let k = 0; k < 3; k++) if (rnd() < lit) o.push([x + 1 + Math.floor(rnd() * (w - 2)), 118 - h + 2 + Math.floor(rnd() * (h - 4)), 1, 1, '#ffd27a'])
    if (season === 'dec') o.push([x, 118 - h, w, 1, '#e8eeff'])
    x += w
  }
  o.push([97, 84, 3, 34, '#3e2a22'], [99, 92, 5, 2, '#3e2a22'])
  if (season === 'sep') o.push(...disc(98, 76, 10, '#4f8a46'), ...disc(106, 70, 8, '#6a9e4a'), ...disc(90, 70, 7, '#6a9e4a'), ...disc(100, 64, 7, '#8ab452'), ...disc(94, 80, 5, '#3e7a3e'),
    [92, 68, 1, 1, '#e8c84a'], [104, 74, 1, 1, '#e8c84a'], [99, 62, 1, 1, '#e8c84a'], [108, 69, 1, 1, '#e0a83a'], [95, 75, 1, 1, '#e8c84a'], [101, 79, 1, 1, '#e0a83a'])
  else if (season === 'oct') o.push(...disc(98, 76, 10, '#c2452f'), ...disc(106, 70, 8, '#e0782e'), ...disc(90, 70, 7, '#e0782e'), ...disc(100, 64, 7, '#f0b43c'), ...disc(94, 80, 5, '#a83a2a'))
  else {
    const BR = '#3e2a22'
    o.push([98, 62, 1, 22, BR], [91, 72, 7, 1, BR], [91, 67, 1, 5, BR], [99, 74, 8, 1, BR], [106, 68, 1, 6, BR], [94, 58, 1, 8, BR], [94, 58, 4, 1, BR], [99, 64, 5, 1, BR], [103, 60, 1, 4, BR], [88, 66, 3, 1, BR], [108, 67, 2, 1, BR])
    if (season === 'nov') o.push([92, 66, 1, 1, '#b0602e'], [107, 66, 1, 1, '#c27a2e'], [103, 59, 1, 1, '#b0602e'], [95, 71, 1, 1, '#9a5028'])
    else o.push([91, 71, 7, 1, '#f0f4ff'], [99, 73, 8, 1, '#f0f4ff'], [94, 57, 4, 1, '#f0f4ff'], [99, 63, 5, 1, '#f0f4ff'], [88, 65, 3, 1, '#f0f4ff'], [96, 83, 6, 1, '#f0f4ff'], [86, 116, 50, 2, '#e8eeff'])
  }
  if (season === 'oct') { seed(11); for (let k = 0; k < 26; k++) o.push([86 + Math.floor(rnd() * 48), 40 + Math.floor(rnd() * 74), 1, 3, '#e6dcef']) }
  if (season === 'nov') { seed(13); for (let k = 0; k < 14; k++) o.push([86 + Math.floor(rnd() * 48), 40 + Math.floor(rnd() * 74), 1, 2, '#b8b4cc']) }
  if (season === 'dec') { seed(19); for (let k = 0; k < 34; k++) o.push([86 + Math.floor(rnd() * 49), 39 + Math.floor(rnd() * 77), 1, 1, '#ffffff']) }
  o.push([110, 38, 2, 82, WD], [86, 78, 50, 2, WD], [84, 36, 54, 2, WM])
  o.push([80, 120, 62, 4, WL], [80, 123, 62, 2, WD])
  // curtains on a rod
  o.push([72, 28, 78, 2, '#8a6a3a'], [71, 27, 3, 4, '#c8a050'], [148, 27, 3, 4, '#c8a050'])
  for (const x0 of [74, 136]) { o.push([x0, 30, 12, 96, '#2f5b4b']); for (const dx of [2, 6, 9]) o.push([x0 + dx, 30, 1, 96, '#244639']); o.push([x0 + 4, 30, 1, 96, '#3f7560']) }
  // the bookshelf on the left wall
  o.push([4, 24, 36, 96, WD], [6, 26, 32, 92, '#4a2f1d'])
  for (const [y, n] of [[48, 1], [70, 2], [92, 3], [114, 4]]) { o.push(...bookRow(7, 37, y, 16, n)); o.push([6, y, 32, 3, WL], [6, y + 2, 32, 1, WD]) }
  o.push([28, 18, 6, 6, '#c8703a'], [27, 12, 3, 7, '#3f7a5a'], [30, 10, 3, 9, '#5a9a6a'])
  // the cork board: the 12-month plan, the dream university, a sticky note
  o.push([44, 30, 34, 50, WL], [46, 32, 30, 46, '#c89a5e'])
  for (let y = 34; y < 78; y += 4) for (let x = 47; x < 76; x += 4) o.push([x + (y % 8 ? 2 : 0), y, 1, 1, '#b8884e'])
  o.push([48, 36, 26, 22, '#f8f4ea'], [48, 36, 26, 3, '#2e3a8a'])
  // the year in four rows of three months (one row per season); the current row orange, the months already done green with a tick
  const row = { sep: 0, oct: 0, nov: 0, dec: 1 }[season] || 0
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const k = r * 3 + c; o.push([50 + c * 8, 41 + r * 4, 7, 3, k < done ? '#5aa060' : r === row ? '#e0782e' : '#d8d4cc']) }
  for (let k = 0; k < done; k++) { const x = 50 + (k % 3) * 8, y = 41 + Math.floor(k / 3) * 4; o.push([x + 2, y + 1, 1, 1, '#f8f4ea'], [x + 3, y + 2, 1, 1, '#f8f4ea'], [x + 4, y + 1, 1, 1, '#f8f4ea'], [x + 5, y, 1, 1, '#f8f4ea']) }
  o.push([60, 34, 2, 2, '#d8323c'], [49, 62, 14, 12, '#f8f4ea'], [50, 63, 12, 8, '#9fc4ec'], [52, 66, 2, 5, '#6a7aa0'], [55, 64, 3, 7, '#6a7aa0'], [59, 66, 2, 5, '#6a7aa0'], [50, 69, 12, 2, '#5a8a5a'], [55, 61, 2, 2, '#d8323c'])
  o.push([65, 62, 9, 9, '#ffe27a'], [66, 64, 6, 1, '#b8a040'], [66, 66, 5, 1, '#b8a040'])
  return boxes(o)
}
// warm string lights along the top of the wall (bulbs drawn as small glows)
export const stringLights = () => {
  const o = [], els = []
  for (let k = 0; k < 18; k++) { const x = 2 + k * 8, y = 10 + Math.round(3 * Math.sin(k * 0.9)); o.push([x, y, 1, 1, '#3a2a20'], [x + 4, y + 1, 1, 1, '#3a2a20'], [x + 2, y + 2, 2, 2, k % 3 === 0 ? '#ffd27a' : k % 3 === 1 ? '#ffb27a' : '#fff1c0']) }
  return [boxes(o)]
}
// the desk in front of him: warm wood with a grain, two drawers with brass knobs; a lamp with a warm shade, a red mug, books
export const deskFront2 = (DESK) => boxes([
  [-2, DESK, 150, 5, '#8a5a34'], [-2, DESK, 150, 1, '#b07a45'], [-2, DESK + 5, 150, 2, '#4a2e1c'], [-2, DESK + 7, 150, 74, '#6e4628'],
  ...Array.from({ length: 6 }, (_, i) => [-2, DESK + 14 + i * 9, 150, 1, '#5c3a20']),
  [10, DESK + 12, 50, 22, '#7b5130'], [10, DESK + 12, 50, 1, '#a0703f'], [33, DESK + 21, 4, 2, '#d8a840'], [84, DESK + 12, 50, 22, '#7b5130'], [84, DESK + 12, 50, 1, '#a0703f'], [107, DESK + 21, 4, 2, '#d8a840'],
  [12, DESK - 3, 12, 3, '#3a3020'], [17, DESK - 22, 2, 19, '#3a3020'], [17, DESK - 23, 7, 2, '#3a3020'], [10, DESK - 30, 18, 8, '#e8b84a'], [10, DESK - 30, 18, 1, '#f6d27a'], [10, DESK - 23, 18, 1, '#b8862e'],
  [30, DESK - 8, 7, 8, '#d8323c'], [31, DESK - 8, 5, 1, '#f08a8a'], [37, DESK - 6, 2, 4, '#d8323c'],
  [104, DESK - 4, 24, 4, '#3d5a8a'], [106, DESK - 8, 20, 4, '#6a8a4a'], [105, DESK - 11, 22, 3, '#d8a040'], [104, DESK - 4, 24, 1, '#f4ecd8'],
])
export const lampGlow2 = (a = 0.3) => glowR(95, 830, 330, '#ffd27a', a)
// part 1 props. The laptop and the phone face Timur, so we see their backs (a closed silver lid with a round logo; the phone's
// back with its camera on a little tripod). The notebook lies under his writing hand. nightShade darkens the room for the evenings.
export const laptopHome = (DESK) => {
  const x0 = 56, w = 32, h = 15, y0 = DESK - h
  return boxes([[x0 - 2, DESK - 1, w + 4, 2, '#6a6a7c'], [x0 - 2, DESK - 1, w + 4, 1, '#a9a8bb'],
    [x0, y0, w, h, '#14121c'], [x0 + 1, y0 + 1, w - 2, h - 2, '#b4b4c4'], [x0 + 1, y0 + 1, w - 2, 1, '#dcdce8'], [x0 + 1, y0 + h - 2, w - 2, 1, '#8e8ea0'],
    [x0 + 14, y0 + 5, 4, 4, '#dcdce8'], [x0 + 15, y0 + 6, 2, 2, '#c4c4d4']])
}
export const phoneStand = (DESK) => boxes([
  [93, DESK - 1, 9, 1, '#2e2a3c'], [97, DESK - 5, 1, 4, '#2e2a3c'], [95, DESK - 3, 1, 2, '#2e2a3c'], [99, DESK - 3, 1, 2, '#2e2a3c'],
  [94, DESK - 17, 7, 12, '#14121c'], [95, DESK - 16, 5, 10, '#3a3650'], [95, DESK - 16, 5, 1, '#5a5670'], [96, DESK - 15, 2, 2, '#14121c'], [96, DESK - 15, 1, 1, '#7a86b0']])
export const notebook = (DESK) => boxes([[57, DESK - 2, 30, 2, '#f8f4ea'], [57, DESK - 2, 30, 1, '#ffffff'], [71, DESK - 2, 1, 2, '#c8c0b0'], [59, DESK - 1, 10, 1, '#9aa4c0'], [74, DESK - 1, 9, 1, '#9aa4c0']])
export const nightShade = (a = 0.24, col = '#0c1030') => <rect x={-60} y={-60} width={840} height={1400} fill={col} opacity={a} />
export const warmWindow = () => glowR(555, 420, 230, '#ffd8a0', 0.2)

// --- the school library, a golden autumn afternoon: tall dark shelves full of books, an arched window with a tree in the light,
// sun rays falling across the room, a rolling ladder, a long reading table with a green banker's lamp, open books and a globe
export function libraryV2() {
  const o = [], D = '#3a2416', S = '#6b4428'
  o.push([-20, -20, 190, 230, D])
  for (const [x0, x1] of [[-6, 50], [94, 150]]) {
    o.push([x0, 2, x1 - x0, 178, '#4a2f1d'])
    for (let y = 26; y < 180; y += 24) { o.push(...bookRow(x0 + 2, x1 - 2, y, 20, y + x0)); o.push([x0, y, x1 - x0, 3, S], [x0, y + 2, x1 - x0, 1, '#2a1a10']) }
    o.push([x0, 2, 3, 178, S], [x1 - 3, 2, 3, 178, S])
  }
  // the arched window
  o.push([52, 14, 40, 96, '#2a1a10'], [54, 30, 36, 78, '#f6d9a0'])
  for (let k = 0; k < 8; k++) { const w = Math.round(36 * Math.sqrt(1 - Math.pow((8 - k) / 8, 2))); o.push([72 - Math.floor(w / 2), 16 + k * 2, w, 2, '#f6d9a0']) }
  o.push([54, 76, 36, 32, '#f0c27c'], [62, 70, 3, 38, '#7a5232'], ...disc(64, 62, 9, '#e0782e'), ...disc(74, 58, 7, '#f0b43c'), ...disc(57, 66, 5, '#c2452f'))
  o.push([71, 16, 2, 92, '#2a1a10'], [54, 60, 36, 2, '#2a1a10'], [50, 108, 44, 4, S])
  // below the window: a low cabinet
  o.push([52, 112, 40, 68, '#4a2f1d'], [54, 116, 36, 28, '#5a3a22'], [54, 148, 36, 28, '#5a3a22'], [70, 128, 4, 2, '#c89a40'], [70, 160, 4, 2, '#c89a40'])
  // the rolling ladder on the left shelf
  o.push([30, 20, 2, 160, '#8a5a32'], [42, 20, 2, 160, '#8a5a32'])
  for (let y = 28; y < 180; y += 14) o.push([30, y, 14, 2, '#a0703f'])
  return boxes(o)
}
export const libraryRays = () => [
  <rect x={290} y={160} width={120} height={700} fill="#fff1c9" opacity={0.08} />, <rect x={320} y={160} width={60} height={700} fill="#fff1c9" opacity={0.08} />,
  glowR(360, 330, 260, '#ffe0a0', 0.25)]
export const libTable = (DESK) => boxes([
  [-2, DESK, 150, 6, '#5a3820'], [-2, DESK, 150, 1, '#8a5a34'], [-2, DESK + 6, 150, 74, '#4a2e1a'], ...Array.from({ length: 6 }, (_, i) => [-2, DESK + 12 + i * 10, 150, 1, '#3a2414']),
  [38, DESK - 3, 22, 3, '#f4ecd8'], [48, DESK - 4, 2, 4, '#c8b89a'], [40, DESK - 2, 7, 1, '#a9a8bb'], [51, DESK - 2, 7, 1, '#a9a8bb'],
  [96, DESK - 3, 16, 3, '#c89a40'], [103, DESK - 12, 2, 9, '#c89a40'], [94, DESK - 19, 20, 7, '#2e7a4a'], [94, DESK - 19, 20, 1, '#4aa06a'], [94, DESK - 13, 20, 1, '#1e5a34'],
  ...disc(124, DESK - 12, 7, '#3d6aa8'), [120, DESK - 15, 5, 3, '#6a9a4a'], [125, DESK - 10, 4, 3, '#6a9a4a'], [123, DESK - 4, 3, 4, '#8a5a32'], [119, DESK - 1, 11, 1, '#5a3820'],
])
export const libLampGlow = () => glowR(520, 830, 220, '#c8f0a0', 0.18)

// --- an autumn street at dusk in the rain: a violet-to-peach sky, the lit city, a street lamp with its glow, a tree in orange,
// a bus stop shelter with a glass panel and a round sign, the wet road with long reflections, leaves on the pavement, rain
export function streetRain() {
  const o = []
  const sky = ['#232650', '#33305e', '#4c3d70', '#74507e', '#a8628a', '#d8807e', '#eea47c']
  sky.forEach((c, i) => o.push([-20, -20 + i * 20, 190, 20, c]))
  seed(21); for (let x = -20; x < 170;) { const w = 8 + Math.floor(rnd() * 14), h = 30 + Math.floor(rnd() * 50); o.push([x, 148 - h, w, h, rnd() < 0.5 ? '#2a2440' : '#332c4c']); for (let k = 0; k < 6; k++) if (rnd() < 0.55) o.push([x + 2 + Math.floor(rnd() * (w - 4)), 148 - h + 4 + Math.floor(rnd() * (h - 10)), 2, 2, rnd() < 0.5 ? '#ffd27a' : '#f2a541']); x += w }
  // the tree
  o.push([128, 86, 4, 62, '#3e2a22'], ...disc(130, 76, 14, '#c2452f'), ...disc(120, 84, 9, '#e0782e'), ...disc(140, 82, 9, '#e0782e'), ...disc(130, 66, 8, '#f0b43c'))
  // the pavement with leaves, the curb, the wet road with reflections and lane marks
  o.push([-20, 148, 190, 28, '#4a4560'], [-20, 148, 190, 1, '#5e5878'], [-20, 175, 190, 2, '#6a6488'])
  seed(5); for (let k = 0; k < 40; k++) o.push([Math.floor(rnd() * 144), 150 + Math.floor(rnd() * 24), 1 + Math.floor(rnd() * 2), 1, ['#e0782e', '#c2452f', '#f0b43c'][k % 3]])
  o.push([-20, 177, 190, 90, '#272437'])
  for (let x = -10; x < 150; x += 24) o.push([x, 214, 12, 2, '#5e5878'])
  seed(9); for (let k = 0; k < 18; k++) { const x = Math.floor(rnd() * 144); o.push([x, 180 + Math.floor(rnd() * 20), 1, 6 + Math.floor(rnd() * 22), rnd() < 0.5 ? '#c8803e' : '#8a6a5a']) }
  o.push([113, 180, 3, 60, '#e0b060'], [112, 182, 1, 40, '#f6d27a'])
  // the bus stop shelter and its sign
  o.push([6, 100, 2, 76, '#3a3850'], [40, 100, 2, 76, '#3a3850'], [2, 96, 44, 4, '#5a6a8a'], [2, 96, 44, 1, '#7a8aaa'], [9, 106, 30, 50, '#5a6e96'], [9, 106, 30, 1, '#8fa6cc'])
  for (let k = 0; k < 4; k++) o.push([12 + k * 7, 110 + k * 2, 1, 14, '#7f96c0'])
  o.push([10, 158, 28, 3, '#3a3850'], [48, 92, 2, 84, '#3a3850'], ...disc(49, 92, 6, '#2e51a6'), [45, 91, 9, 2, '#f4f0e8'])
  // the street lamp
  o.push([116, 56, 3, 120, '#2e2a3c'], [106, 54, 14, 2, '#2e2a3c'], [104, 56, 8, 3, '#3a3850'], [105, 59, 6, 2, '#fff1c0'])
  // rain
  seed(17); for (let k = 0; k < 90; k++) o.push([Math.floor(rnd() * 150) - 4, Math.floor(rnd() * 250), 1, 4, '#9a96c8'])
  return boxes(o)
}
export const streetGlow = () => [glowR(540, 300, 230, '#fff1c0', 0.32), glowR(560, 900, 160, '#f2a541', 0.12)]
// a neutral backdrop for the character sheet
export const sheetBg = () => boxes([[-20, -20, 190, 300, '#2a2850'], [-20, 150, 190, 120, '#24224a'], [-20, 150, 190, 1, '#3a3868']])
