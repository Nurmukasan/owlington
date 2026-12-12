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
// a park by the river at golden hour: low sun, clouds, a kite and birds, the city across the river (with ducks), trees, bushes with flowers,
// a winding path, a street lamp and a bin; the bench (back, seat, armrests, metal legs) is drawn BEHIND Timur, who sits on it
export function parkBench() {
  const o = [...bands(['#f6e2b8', '#f6d6a8', '#f6c08a', '#f2a07a'], 0, 108, -20, 190)]
  o.push(...disc(118, 82, 10, '#fff1c0'), ...disc(118, 82, 7, '#ffe7a8'))
  for (const [x, y, w] of [[-8, 18, 26], [56, 10, 32], [104, 30, 22]]) o.push([x, y, w, 4, '#fff7e8'], [x + 4, y - 3, w - 10, 3, '#fff7e8'], [x + 2, y + 4, w - 4, 2, '#f6e2c8'])
  // kite with its tail and string, three birds
  o.push([30, 30, 6, 6, '#d8323c'], [31, 29, 4, 1, '#d8323c'], [31, 36, 4, 1, '#d8323c'], [33, 31, 1, 4, '#ffd23f'], [32, 37, 1, 3, '#2e51a6'], [31, 40, 1, 3, '#ffd23f'], [32, 43, 1, 3, '#2e51a6'])
  for (let k = 0; k < 22; k++) o.push([36 + k, 36 + Math.round(k * 2.4), 1, 1, '#8a7a7a'])
  for (const [x, y] of [[70, 40], [80, 34], [88, 44]]) o.push([x, y, 2, 1, '#4a3a4a'], [x + 2, y + 1, 1, 1, '#4a3a4a'], [x + 3, y, 2, 1, '#4a3a4a'])
  o.push(...skyline(-20, 104, 190, 14, ['#b8889a', '#a87a8e', '#c898a8'], ['#ffe7a8']))
  // the river with sun glints and two ducks
  o.push([-20, 104, 190, 18, '#6a9ad8'], [-20, 104, 190, 2, '#8ab4e8'])
  for (const [x, y] of [[4, 108], [30, 113], [62, 109], [96, 115], [122, 110], [140, 116]]) o.push([x, y, 6, 1, '#cfe6f6'])
  for (const x of [44, 54]) o.push([x, 113, 5, 3, '#f4f0e8'], [x + 4, 111, 2, 2, '#3f7a5a'], [x + 6, 112, 1, 1, '#f2a541'])
  // grass, a winding sandy path
  o.push([-20, 122, 190, 140, '#6ea05a'], [-20, 122, 190, 2, '#8ac070'])
  for (let y = 126; y < 260; y += 6) for (let x = -18 + (y % 12); x < 170; x += 14) o.push([x, y, 1, 2, '#5e9050'])
  o.push([-20, 136, 70, 9, '#d8c8a8'], [-20, 136, 70, 1, '#e8dcc0'], [-20, 196, 190, 70, '#d8c8a8'], [-20, 196, 190, 2, '#c8b898'])
  for (let x = -16; x < 170; x += 18) o.push([x, 210, 3, 1, '#c8b898'], [x + 9, 226, 2, 1, '#c8b898'])
  // trees standing on the grass: a trunk from the ground up, the crown on top of it
  for (const [x, base, s] of [[-14, 150, 1.3], [122, 152, 1.4], [98, 132, 0.8], [70, 128, 0.6]]) {
    const h = Math.round(34 * s), cy = base - h - Math.round(8 * s)
    o.push([x, base - h, Math.round(4 * s), h, '#5a3a22'], [x, base - h, 1, h, '#7a5232'], ...disc(x + 2, cy, Math.round(15 * s), '#3f7a5a'), ...disc(x - 4, cy + 2, Math.round(10 * s), '#4a8a5a'), ...disc(x + 6, cy - 4, Math.round(10 * s), '#5a9a6a'))
  }
  for (const [x, w] of [[-20, 40], [118, 52]]) { o.push([x, 168, w, 16, '#3f7a5a'], [x + 2, 164, w - 4, 6, '#5a9a6a']); for (let k = 0; k < w; k += 6) o.push([x + k + 2, 166 + (k % 4), 2, 2, ['#f08a9a', '#ffd23f', '#f4f0e8'][(k / 6) % 3 | 0]]) }
  // a street lamp and a bin (right), a jogger with a dog far on the path (left)
  o.push([150, 96, 3, 100, '#2e2a3c'], [144, 92, 15, 5, '#2e2a3c'], [146, 97, 11, 3, '#fff1c0'], [148, 194, 7, 3, '#2e2a3c'])
  o.push([132, 182, 10, 14, '#3a6a4a'], [131, 180, 12, 3, '#2e5a3a'])
  return boxes(o)
}
export const benchBack = () => boxes([
  [26, 148, 92, 5, '#a86a3a'], [26, 148, 92, 1, '#c88a5a'], [26, 156, 92, 5, '#a86a3a'], [26, 156, 92, 1, '#c88a5a'], [26, 164, 92, 5, '#a86a3a'], [26, 164, 92, 1, '#c88a5a'],
  [28, 144, 4, 40, '#2e2a3c'], [112, 144, 4, 40, '#2e2a3c']])
export const benchSeat = () => boxes([
  [22, 182, 100, 5, '#b8783e'], [22, 182, 100, 1, '#d89a5e'], [22, 187, 100, 2, '#8a5a32'],
  [20, 174, 6, 3, '#2e2a3c'], [20, 174, 3, 14, '#2e2a3c'], [118, 174, 6, 3, '#2e2a3c'], [121, 174, 3, 14, '#2e2a3c'],
  [26, 189, 4, 16, '#2e2a3c'], [114, 189, 4, 16, '#2e2a3c'], [24, 204, 8, 2, '#2e2a3c'], [112, 204, 8, 2, '#2e2a3c']])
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

// a cosy café by day: brick wall, a chalkboard menu (lines only), shelves with cups, an espresso machine on the counter,
// pendant lamps, a big window with the street, a plant; the front table (desk height) is drawn over Timur's legs
export function cafe() {
  const o = [[-20, 0, 190, 200, '#b8644a']]
  for (let y = 0; y < 200; y += 6) for (let x = -20 + ((y / 6) % 2) * 6; x < 170; x += 12) o.push([x, y, 11, 5, '#c87458'], [x, y + 5, 12, 1, '#9a5440'])
  // window with the street (left)
  o.push([-14, 40, 50, 80, '#3a2620'], ...bands(['#a6c6f2', '#c3d1ef'], 44, 96, -10, 42), [-10, 96, 42, 20, '#c9c3d1'], [-10, 106, 42, 10, '#8a8a9a'])
  o.push([-6, 60, 10, 36, '#d8c8a8'], [6, 70, 14, 26, '#c8b8d8'], [22, 56, 10, 40, '#a89cb8'], [10, 40, 2, 76, '#3a2620'], [-10, 78, 42, 2, '#3a2620'])
  // chalkboard menu
  o.push([46, 30, 46, 40, '#5a3a22'], [48, 32, 42, 36, '#2e3a34'])
  for (let k = 0; k < 5; k++) o.push([52, 38 + k * 6, 20 + (k * 7) % 12, 2, '#e8e4d8'], [80, 38 + k * 6, 6, 2, '#ffd23f'])
  // shelves with cups and jars (right)
  o.push([100, 34, 50, 3, '#5a3a22'], [100, 56, 50, 3, '#5a3a22'])
  for (let k = 0; k < 6; k++) o.push([102 + k * 8, 28, 6, 6, ['#f4f0e8', '#5d99ea', '#f2a541'][k % 3]], [102 + k * 8, 50, 6, 6, ['#7bc188', '#f4f0e8', '#d8323c'][k % 3]])
  // pendant lamps
  for (const x of [30, 70, 116]) o.push([x + 3, 0, 1, 18, '#2e2a3c'], [x, 18, 8, 4, '#2e2a3c'], [x + 1, 22, 6, 2, '#fff1c0'])
  // the counter with an espresso machine and a till
  o.push([60, 124, 90, 4, '#e8e0d0'], [60, 128, 90, 40, '#6e4628'], [60, 128, 90, 2, '#8a5a32'])
  o.push([112, 104, 24, 20, '#b8b8c8'], [114, 106, 20, 6, '#8d8b9c'], [118, 116, 4, 6, '#2e2a3c'], [126, 116, 4, 6, '#2e2a3c'], [117, 121, 6, 3, '#f4f0e8'], [125, 121, 6, 3, '#f4f0e8'])
  o.push([70, 114, 16, 10, '#2e2a3c'], [72, 116, 12, 4, '#7bc188'])
  // plant in the corner
  o.push([140, 150, 16, 18, '#c8402e'], [138, 124, 10, 26, '#3f7a5a'], [146, 118, 10, 32, '#5a9a6a'], [152, 130, 8, 20, '#3f7a5a'])
  o.push([-20, 168, 190, 40, '#8a5a32'])
  return boxes(o)
}
// the front café table with a coffee cup and a croissant (drawn over Timur)
export const cafeTable = () => boxes([[-20, 182, 190, 6, '#d8a870'], [-20, 182, 190, 1, '#f0c890'], [-20, 188, 190, 80, '#8a5a32'],
  [96, 172, 12, 10, '#f4f0e8'], [97, 172, 10, 2, '#6a3a22'], [108, 175, 3, 4, '#f4f0e8'], [92, 181, 20, 2, '#e8e4ee'],
  [20, 176, 16, 6, '#e0a040'], [22, 175, 12, 2, '#f2c060'], [24, 179, 2, 2, '#b07020'], [30, 179, 2, 2, '#b07020']])

// the IELTS test centre in the morning: a stone facade, a row of windows, a blue sign with «IELTS» in pixel letters, a facade clock
// (its hands set to the scene's time), glass double doors (closed with a no-entry sign, or slid open onto a warm lobby), steps, planters
const GLYPH = { I: ['111', '010', '010', '010', '111'], E: ['111', '100', '111', '100', '111'], L: ['100', '100', '100', '100', '111'], T: ['111', '010', '010', '010', '010'], S: ['111', '100', '111', '001', '111'] }
const word = (s, x, y, k, col) => { const o = []; let cx = x; for (const ch of s) { GLYPH[ch].forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') o.push([cx + rx * k, y + ry * k, k, k, col]) })); cx += 3 * k + k } return o }
const hand = (cx, cy, deg, len, col) => { const o = [], a = deg * Math.PI / 180; for (let k = 1; k <= len; k++) o.push([cx + Math.round(k * Math.sin(a)), cy - Math.round(k * Math.cos(a)), 1, 1, col]); return o }
export function testCentre({ open = false, h = 9, m = 10 } = {}) {
  const o = [...bands(['#7fb0f0', '#a6c6f2', '#c3d1ef', '#dceaf6'], 0, 60, -20, 190)]
  for (const [x, y, w] of [[-6, 14, 24], [92, 8, 30]]) o.push([x, y, w, 4, '#ffffff'], [x + 4, y - 3, w - 10, 3, '#ffffff'])
  o.push(...skyline(-20, 46, 190, 3, ['#b8c4dc', '#a8b4cc', '#c8d0e4'], ['#dceaf6']))
  // facade
  o.push([-20, 40, 190, 168, '#d8d4cc'], [-20, 40, 190, 6, '#b8b4ac'], [-20, 46, 190, 2, '#a8a49c'])
  for (let y = 54; y < 208; y += 10) o.push([-20, y, 190, 1, '#c8c4bc'])
  for (let x = -14; x < 170; x += 22) o.push([x, 54, 16, 24, '#4a5a7a'], [x + 1, 55, 14, 22, '#9ab4e0'], [x + 1, 55, 14, 5, '#c3d1ef'], [x + 7, 55, 2, 22, '#4a5a7a'], [x - 1, 78, 18, 2, '#b8b4ac'])
  // the sign with IELTS, the facade clock
  o.push([44, 92, 56, 22, '#1d2a5a'], [46, 94, 52, 18, '#2e51a6'], [46, 94, 52, 2, '#5d7ec8'], ...word('IELTS', 52, 98, 2, '#ffffff'))
  o.push(...disc(128, 103, 9, '#2e2a3c'), ...disc(128, 103, 7, '#fffaf0'), ...hand(128, 103, ((h % 12) + m / 60) * 30, 4, '#1d1a28'), ...hand(128, 103, m * 6, 6, '#c8402e'), [128, 103, 1, 1, '#1d1a28'])
  // doors
  o.push([44, 120, 56, 70, '#3a3848'])
  if (open) {
    o.push([48, 124, 48, 66, '#fff1c0'], [48, 160, 48, 30, '#e8d8b0'], [52, 128, 10, 10, '#f2a541'], [82, 128, 10, 10, '#f2a541'])
    o.push([36, 124, 12, 64, '#3a3848'], [37, 125, 10, 62, '#bfe3ff'], [96, 124, 12, 64, '#3a3848'], [97, 125, 10, 62, '#bfe3ff'])
  } else {
    o.push([48, 124, 48, 66, '#7a8aa8'])
  }
  // steps, planters, pavement
  o.push([30, 190, 84, 6, '#b8b4ac'], [30, 190, 84, 1, '#d8d4cc'], [24, 196, 96, 6, '#a8a49c'], [24, 196, 96, 1, '#c8c4bc'], [18, 202, 108, 6, '#989490'])
  for (const x of [-20, 132]) o.push([x, 180, 26, 26, '#8a8a9a'], [x, 180, 26, 3, '#a8a8b8'], ...disc(x + 13, 170, 12, '#3f7a5a'), ...disc(x + 9, 166, 8, '#5a9a6a'))
  o.push([-20, 208, 190, 60, '#c9c3d1'], [-20, 208, 190, 2, '#e4e0ea'])
  for (let x = -20; x < 170; x += 16) o.push([x, 210, 1, 58, '#b4aec0'])
  return boxes(o)
}
// the closed doors' glass with a no-entry sign, drawn over the person standing behind it
export const closedGlass = () => boxes([[48, 124, 24, 66, '#bfe3ff99'], [72, 124, 24, 66, '#bfe3ff99'], [71, 124, 2, 66, '#3a3848'], [66, 150, 2, 10, '#605f71'], [76, 150, 2, 10, '#605f71'],
  [50, 128, 4, 30, '#ffffff66'], [74, 128, 4, 30, '#ffffff66'], ...disc(72, 140, 6, '#d8323c'), [68, 139, 9, 3, '#ffffff']])
