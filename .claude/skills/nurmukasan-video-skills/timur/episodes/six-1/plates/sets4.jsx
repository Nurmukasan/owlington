// new locations for «60 дней с телефоном на английском»: the kitchen (morning / evening), the bus inside, an unfamiliar crossroad at dusk
import { C, boxes } from './lib.jsx'
import { bands, skyline, disc } from './sets.jsx'

// the family kitchen: a window (morning sky or evening sunset), upper cabinets, a hood over the stove, a counter at waist height, a fridge, a tiled floor
export function kitchen({ evening = false } = {}) {
  const o = [[-20, 0, 190, 214, '#f2e2c4']]
  for (let y = 120; y < 176; y += 8) o.push([-20, y, 190, 1, '#e2cfa8'])
  for (let x = -20; x < 170; x += 8) o.push([x, 120, 1, 56, '#e2cfa8'])
  // window
  o.push([6, 34, 46, 58, '#5a3a22'])
  o.push(...bands(evening ? ['#f6c08a', '#f2a07a', '#d8806e', '#a86a7e'] : ['#7fb0f0', '#a6c6f2', '#c3d1ef', '#dceaf6'], 37, 89, 9, 40))
  o.push(...skyline(9, 89, 40, evening ? 6 : 4, evening ? ['#6a4a70', '#7a5a7e', '#5a3a60'] : ['#9aa8c8', '#8a98b8', '#aab4cc'], evening ? ['#ffe7a8'] : ['#dceaf6']))
  o.push([28, 37, 2, 52, '#5a3a22'], [9, 62, 40, 2, '#5a3a22'], [4, 92, 50, 4, '#8a5a32'])
  if (evening) o.push(...disc(18, 50, 4, '#fff1c0'))
  o.push([40, 84, 8, 8, '#c8402e'], [40, 84, 8, 2, '#e05a46'], [38, 74, 5, 10, '#3f7a5a'], [43, 72, 5, 12, '#5a9a6a'], [47, 77, 4, 7, '#3f7a5a'])
  // upper cabinets and the hood
  o.push([60, 40, 80, 3, '#9a6a3a'], [62, 43, 76, 40, '#c8905a'], [88, 43, 1, 40, '#9a6a3a'], [113, 43, 1, 40, '#9a6a3a'], [62, 82, 76, 2, '#9a6a3a'])
  for (const x of [84, 92, 109, 117]) o.push([x, 72, 2, 6, '#f2e2c4'])
  o.push([94, 100, 32, 10, '#b8b8c8'], [98, 110, 24, 3, '#9a9aaa'], [106, 84, 8, 16, '#b8b8c8'])
  // counter, cabinets, the stove and a pan, a red kettle, a fruit bowl
  o.push([56, 174, 88, 5, '#e8e4ee'], [56, 179, 88, 35, '#c8905a'], [84, 179, 1, 35, '#9a6a3a'], [114, 179, 1, 35, '#9a6a3a'])
  for (const x of [80, 88, 110, 118]) o.push([x, 190, 2, 6, '#f2e2c4'])
  o.push([96, 170, 28, 4, '#2e2a3c'], [100, 164, 16, 6, '#3a3848'], [100, 164, 16, 1, '#5a5868'], [116, 166, 9, 2, '#2e2a3c'])
  o.push([66, 160, 12, 14, '#d8323c'], [66, 160, 12, 2, '#f05a5a'], [78, 163, 4, 2, '#d8323c'], [69, 157, 6, 3, '#2e2a3c'])
  o.push([128, 168, 14, 6, '#f4f0e8'], [129, 164, 4, 4, '#f2a541'], [133, 163, 4, 5, '#d8323c'], [137, 165, 4, 3, '#7bc188'])
  // the fridge at the right edge, with a magnet note
  o.push([142, 90, 30, 124, '#eef2f6'], [142, 140, 30, 2, '#c8ccd6'], [145, 120, 2, 16, '#a8acb8'], [145, 146, 2, 16, '#a8acb8'], [152, 100, 10, 8, '#fff3b0'], [156, 99, 2, 2, '#d8323c'])
  // tiled floor
  o.push([-20, 214, 190, 50, '#d8c8b0'])
  for (let y = 214; y < 264; y += 10) for (let x = -20 + ((y / 10) % 2) * 10; x < 170; x += 20) o.push([x, y, 10, 10, '#c8b49a'])
  return boxes(o)
}

// inside a city bus by day: ceiling rail with hand straps, the windows with the city passing by, yellow poles, blue seats, a ribbed floor
export function busInside() {
  const o = [[-20, 0, 190, 264, '#e6e0d0'], [-20, 0, 190, 22, '#cfc8b8'], [-20, 22, 190, 2, '#b8b0a0']]
  o.push(...bands(['#7fb0f0', '#a6c6f2', '#c3d1ef'], 48, 116, -20, 190))
  o.push(...skyline(-20, 116, 190, 5, ['#c8a888', '#b89878', '#a8988c'], ['#dceaf6']))
  for (const x of [-20, 26, 72, 118, 164]) o.push([x - 2, 44, 8, 76, '#e6e0d0'], [x - 2, 44, 8, 2, '#cfc8b8'])
  o.push([-20, 44, 190, 6, '#e6e0d0'], [-20, 114, 190, 8, '#e6e0d0'], [-20, 120, 190, 2, '#cfc8b8'])
  o.push([-20, 30, 190, 2, '#a8a8b4'])
  for (let x = -12; x < 170; x += 18) o.push([x, 32, 2, 7, '#2e2a3c'], [x - 2, 39, 6, 1, '#2e2a3c'], [x - 2, 39, 1, 5, '#2e2a3c'], [x + 3, 39, 1, 5, '#2e2a3c'], [x - 2, 44, 6, 1, '#2e2a3c'])
  o.push([22, 22, 3, 192, '#ffd23f'], [22, 22, 1, 192, '#fff1a0'], [124, 22, 3, 192, '#ffd23f'], [124, 22, 1, 192, '#fff1a0'])
  o.push([-20, 200, 190, 64, '#5a5a6a'])
  for (let x = -20; x < 170; x += 4) o.push([x, 200, 1, 64, '#4e4e5e'])
  o.push([-20, 200, 190, 2, '#3a3a4a'])
  return boxes(o)
}
// the seat backs in front of the seated passengers (drawn over them, so only heads, shoulders and arms show)
export const busSeats = () => boxes([
  [-6, 188, 46, 18, '#2e51a6'], [-6, 188, 46, 3, '#5d7ec8'], [-6, 182, 6, 8, '#2e51a6'], [34, 182, 6, 8, '#2e51a6'], [-6, 204, 46, 4, '#1d3a80'],
  [104, 188, 46, 18, '#2e51a6'], [104, 188, 46, 3, '#5d7ec8'], [104, 182, 6, 8, '#2e51a6'], [144, 182, 6, 8, '#2e51a6'], [104, 204, 46, 4, '#1d3a80'],
])

// an unfamiliar district at dusk: warehouses with roll-up doors, a factory chimney, a street lamp just switching on,
// a blue road sign with arrows (no words), the pavement and a zebra crossing
export function crossroad() {
  const o = [...bands(['#f6c08a', '#f2a07a', '#d8806e', '#a86a7e', '#6a4a70'], 0, 130, -20, 190)]
  o.push(...disc(30, 104, 9, '#ffe7a8'))
  o.push(...skyline(-20, 130, 190, 12, ['#5a4468', '#4a3a58', '#6a4a70'], ['#ffd23f']), [-20, 126, 190, 18, '#4a3a58'])
  o.push([-20, 92, 64, 50, '#6a6478'], [-20, 92, 64, 3, '#8a8498'])
  for (let y = 104; y < 140; y += 3) o.push([-12, y, 26, 1, '#5a5468'], [20, y, 18, 1, '#5a5468'])
  o.push([50, 84, 44, 58, '#7a6e7e'], [50, 84, 44, 3, '#9a8e9e'], [58, 100, 28, 42, '#5a5468'])
  for (let y = 102; y < 140; y += 3) o.push([58, y, 28, 1, '#4a4458'])
  o.push([100, 40, 12, 102, '#4a4458'], [98, 38, 16, 4, '#3a3448'], [102, 30, 8, 8, '#9a8ea8'], [100, 22, 6, 8, '#b8aec4'], [104, 14, 5, 8, '#cfc6d8'])
  o.push([116, 96, 50, 46, '#5a5468'], [122, 104, 10, 10, '#ffd23f'], [138, 104, 10, 10, '#3a3448'], [152, 104, 10, 10, '#ffd23f'])
  o.push([-20, 142, 190, 6, '#3a3448'])
  // street lamp + glow, road sign with arrows
  o.push([132, 70, 3, 112, '#2e2a3c'], [124, 66, 18, 4, '#2e2a3c'], [126, 70, 12, 3, '#fff1c0'])
  o.push([12, 110, 2, 72, '#605f71'], [0, 96, 28, 18, '#2e51a6'], [1, 97, 26, 16, '#3a62b8'], [4, 103, 12, 3, C.white], [15, 100, 3, 9, C.white], [18, 103, 6, 3, C.white], [21, 101, 2, 7, C.white])
  // pavement, kerb, road, zebra crossing
  o.push([-20, 148, 190, 60, '#a8a2b4'], [-20, 148, 190, 2, '#c8c2d4'])
  for (let x = -20; x < 170; x += 16) o.push([x, 150, 1, 58, '#98929f'])
  o.push([-20, 208, 190, 4, '#6a6478'], [-20, 212, 190, 52, '#3a3a4a'])
  for (let x = 30; x < 120; x += 12) o.push([x, 218, 7, 40, '#d8d4e0'])
  return boxes(o)
}
// a city bus driving away on the road (seen from the side, bottom right)
export const busAway = () => boxes([
  [96, 196, 74, 34, '#1d1a28'], [97, 197, 72, 32, '#d8323c'], [97, 197, 72, 3, '#f05a5a'], [101, 202, 12, 10, '#bfe3ff'], [117, 202, 12, 10, '#bfe3ff'], [133, 202, 12, 10, '#bfe3ff'], [149, 202, 12, 10, '#bfe3ff'],
  [97, 220, 72, 2, '#9e1f2c'], ...disc(110, 230, 5, '#1d1a28'), ...disc(110, 230, 2, '#8d8b9c'), ...disc(154, 230, 5, '#1d1a28'), ...disc(154, 230, 2, '#8d8b9c'),
  [86, 214, 6, 1, '#c8c2d4'], [82, 218, 8, 1, '#c8c2d4'], [88, 222, 5, 1, '#c8c2d4'],
])

// the city library reading room: tall shelves of coloured book spines, an arched window, warm hanging lamps, a long oak table in front
export function library() {
  const o = [[-20, 0, 190, 200, '#5a3e36'], [-20, 0, 190, 10, '#4a302a']]
  const spines = ['#c8402e', '#2e51a6', '#3f7a5a', '#d8a040', '#7a4a8a', '#e8e0d0', '#5d99ea', '#9e1f2c']
  let k = 0
  for (const [x0, w] of [[-20, 46], [104, 66]]) {
    o.push([x0, 14, w, 168, '#3a2620'])
    for (let y = 20; y < 180; y += 26) {
      o.push([x0, y + 22, w, 3, '#6a4a3a'])
      for (let x = x0 + 2; x < x0 + w - 3; x += 4) { const c = spines[(k++ * 7) % spines.length]; const h = 16 + ((k * 5) % 6); o.push([x, y + 22 - h, 3, h, c], [x, y + 22 - h + 3, 3, 1, '#00000033']) }
    }
  }
  // arched window with daylight between the shelves
  o.push([30, 24, 70, 96, '#3a2620'], ...bands(['#a6c6f2', '#c3d1ef', '#dceaf6'], 30, 116, 34, 62), [64, 30, 2, 86, '#3a2620'], [34, 70, 62, 2, '#3a2620'])
  for (let i = 0; i < 8; i++) o.push([34 + i * 2, 30 - Math.round(Math.sqrt(64 - (i - 8) ** 2)) + 8, 62 - i * 4, 1, '#5a3e36'])
  // hanging lamps
  for (const x of [20, 120]) o.push([x + 4, 0, 1, 30, '#2e2a3c'], [x, 30, 10, 5, '#d8a040'], [x + 2, 35, 6, 2, '#fff1c0'])
  // a reading table (front, at desk height), a green banker's lamp, a pile of books
  o.push([-20, 182, 190, 6, '#8a5a32'], [-20, 182, 190, 1, '#b07a45'], [-20, 188, 190, 80, '#6e4628'])
  o.push([112, 160, 3, 22, '#2e2a3c'], [104, 156, 20, 6, '#2f8a6a'], [106, 162, 16, 2, '#fff1c0'], [108, 180, 12, 2, '#d8a040'])
  o.push([8, 172, 24, 4, '#2e51a6'], [10, 168, 22, 4, '#c8402e'], [7, 164, 23, 4, '#d8a040'])
  return boxes(o)
}
// a park by the river at golden hour: trees, a path, the city behind, a wooden bench (seat and back drawn separately)
export function parkBench() {
  const o = [...bands(['#f6d6a8', '#f6c08a', '#f2a07a'], 0, 110, -20, 190)]
  o.push(...skyline(-20, 112, 190, 14, ['#b8889a', '#a87a8e', '#c898a8'], ['#ffe7a8']))
  o.push([-20, 110, 190, 100, '#6ea05a'], [-20, 110, 190, 3, '#8ac070'])
  for (const [x, s] of [[-12, 1], [130, 1.2], [96, 0.8]]) o.push([x + 6, 70, 5 * s, 44, '#5a3a22'], ...disc(x + 8, 62, Math.round(18 * s), '#3f7a5a'), ...disc(x + 4, 56, Math.round(12 * s), '#5a9a6a'))
  o.push([40, 150, 70, 60, '#d8c8a8'], [30, 170, 90, 40, '#d8c8a8'], [-20, 196, 190, 70, '#d8c8a8'])
  for (let x = -16; x < 170; x += 22) o.push([x, 208, 2, 1, '#c8b898'], [x + 10, 220, 3, 1, '#c8b898'])
  o.push([-6, 150, 4, 4, '#e05a46'], [6, 160, 3, 3, '#ffd23f'], [130, 156, 4, 4, '#f08a9a'])
  return boxes(o)
}
export const benchBack = () => boxes([[38, 158, 70, 4, '#8a5a32'], [38, 166, 70, 4, '#8a5a32'], [40, 158, 3, 30, '#4a2e1c'], [103, 158, 3, 30, '#4a2e1c']])
export const benchSeat = () => boxes([[34, 186, 78, 5, '#a86a3a'], [34, 186, 78, 1, '#c88a5a'], [38, 191, 3, 16, '#2e2a3c'], [105, 191, 3, 16, '#2e2a3c']])
// a balcony at dusk: the city lights coming on, string lights, plant pots, a metal railing at waist height (drawn over Timur)
export function balcony() {
  const o = [...bands(['#2e2a5c', '#5a3a70', '#a86a7e', '#f2a07a', '#f6c08a'], 0, 150, -20, 190)]
  o.push(...skyline(-20, 150, 190, 21, ['#3a3458', '#2e2a4a', '#4a3a60'], ['#ffd23f', '#fff1c0', '#f2a541']))
  o.push([-20, 0, 18, 210, '#d8c8b8'], [-4, 0, 3, 210, '#b8a898'], [146, 0, 24, 210, '#d8c8b8'], [146, 0, 3, 210, '#b8a898'])
  for (let x = -2; x < 146; x += 10) o.push([x, 18 + Math.round(4 * Math.sin(x / 12)), 2, 2, ['#ffd23f', '#f05a8a', '#7bc188', '#5d99ea'][(x / 10 | 0) % 4]])
  o.push([-20, 150, 190, 60, '#8a7a8a'], [-20, 206, 190, 60, '#6a5a6a'])
  return boxes(o)
}
export const railing = () => boxes([[-20, 188, 190, 4, '#2e2a3c'], ...Array.from({ length: 24 }, (_, i) => [-18 + i * 8, 192, 2, 18, '#2e2a3c']), [-20, 208, 190, 3, '#2e2a3c'],
  [6, 176, 14, 12, '#c8402e'], [6, 176, 14, 2, '#e05a46'], [4, 164, 8, 12, '#3f7a5a'], [10, 160, 8, 16, '#5a9a6a'], [126, 178, 12, 10, '#c8402e'], [124, 168, 16, 10, '#3f7a5a']])
