// cbt-1 sets: the computer room of an IELTS test centre (from mid-2026 every IELTS is on computer). A bright modern room:
// ceiling light panels, pale blue-grey walls with seams, a navy IELTS sign in pixel letters, a digital wall clock, a CCTV camera,
// a back row of cubicles with other candidates in headphones, Timur's own cubicle (side partitions), and in the foreground his
// desk: a keyboard, a monitor angled towards him (we see its screen at three quarters), scrap paper and a pencil.
// Made for the split screen: everything that matters sits between art x 36 and 108 (the half shows plate x 180-540 px).
import { C, boxes, outlined } from './lib.jsx'
import { disc } from './sets.jsx'

const GLYPH = { I: ['111', '010', '010', '010', '111'], E: ['111', '100', '111', '100', '111'], L: ['100', '100', '100', '100', '111'], T: ['111', '010', '010', '010', '010'], S: ['111', '100', '111', '001', '111'] }
const word = (s, x, y, k, col) => { const o = []; let cx = x; for (const ch of s) { GLYPH[ch].forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') o.push([cx + rx * k, y + ry * k, k, k, col]) })); cx += 3 * k + k } return o }
const DIG = { '0': ['111', '101', '101', '101', '111'], '9': ['111', '101', '111', '001', '111'], ':': ['0', '1', '0', '1', '0'] }
const digits = (s, x, y, col) => { const o = []; let cx = x; for (const ch of s) { const g = DIG[ch]; g.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') o.push([cx + rx, y + ry, 1, 1, col]) })); cx += g[0].length + 1 } return o }

// the room behind Timur's seat — no people in the background (the user: «что за челики на спине тимура»): a soft wall, a wide
// window with half-open blinds and the city behind them, the navy IELTS sign, a digital clock at nine, a CCTV camera; his seat is
// a cubicle between two tall fabric dividers (frames, a dotted texture) that stand on the floor at the sides of the desk
export function cbtRoom() {
  const o = []
  // ceiling with light panels
  o.push([-20, -20, 190, 30, '#eef1f7'], [-20, 9, 190, 2, '#c9d0de'])
  for (const x of [-6, 38, 82, 126]) o.push([x, -1, 30, 5, '#ffffff'], [x + 1, 3, 28, 1, '#dde5f3'])
  // the wall, lighter near the ceiling, a darker band below
  o.push([-20, 11, 190, 108, '#d6dbe6'], [-20, 11, 190, 16, '#dde2ec'], [-20, 98, 190, 22, '#bcc4d4'], [-20, 98, 190, 1, '#a9b2c6'])
  // a window with half-open blinds right behind his seat (the city in daylight between the slats), all of it inside the half view
  o.push([50, 44, 46, 46, '#8a94aa'], [52, 46, 42, 42, '#9fc4ec'])
  for (const [x, w, h] of [[52, 8, 18], [61, 7, 28], [69, 10, 14], [80, 6, 24], [87, 7, 20]]) o.push([x, 88 - h, w, h, '#b9cbe3'], [x + 2, 88 - h + 3, 2, 2, '#e8f0fb'])
  for (let y = 46; y < 88; y += 4) o.push([52, y, 42, 2, '#eef3fb'], [52, y + 2, 42, 1, '#cbd6e8'])
  o.push([50, 88, 46, 3, '#a9b2c6'], [72, 44, 2, 46, '#8a94aa'])
  // the IELTS sign over the window, the clock at its left, the camera in the right corner
  o.push([56, 18, 40, 20, '#141b4a'], [57, 19, 38, 18, '#2e3a8a'], ...word('IELTS', 58, 22, 2, '#f4f0e8'), [58, 34, 36, 1, '#d8323c'])
  o.push([39, 21, 16, 9, '#1d1a28'], [40, 22, 14, 7, '#2a0f14'], ...digits('9:00', 41, 23, '#ff4a4a'))
  o.push([97, 12, 6, 1, '#a9a8bb'], [99, 13, 6, 4, '#f4f0e8'], [99, 16, 6, 1, '#c8c6d6'], [100, 14, 1, 1, '#ff4a4a'])
  // the floor under the dividers
  o.push([-20, 119, 190, 150, '#9aa3b7'])
  // the two tall fabric dividers of his cubicle
  for (const x0 of [36, 98]) {
    o.push([x0, 104, 10, 90, '#5d6f92'], [x0 + 1, 105, 8, 89, '#7f92b4'], [x0 + 1, 105, 8, 2, '#a9bad6'])
    for (let y = 110; y < 190; y += 4) for (let x = x0 + 2; x < x0 + 9; x += 3) o.push([x + ((y / 4) % 2), y, 1, 1, '#7387aa'])
  }
  return boxes(o)
}

// the desk top and front, drawn over Timur's lower body; a seat-number plate on the front edge
export const cbtDeskTop = (DESK) => boxes([[-2, DESK, 150, 5, '#e6e9f0'], [-2, DESK, 150, 1, '#ffffff'], [-2, DESK + 5, 150, 2, '#b9c0cf'], [2, DESK + 7, 140, 70, '#c8cedb'], [2, DESK + 7, 140, 1, '#d8dde8'],
  [66, DESK + 10, 12, 6, '#2e3a8a'], [67, DESK + 11, 10, 4, '#3a4a9e'], [69, DESK + 12, 2, 2, '#f4f0e8'], [72, DESK + 12, 3, 2, '#f4f0e8']])
// the computer, facing Timur: we see the monitor from behind (the user: «экран неправильно смотрит») — a dark back panel with
// rounded corners, a raised mount in the middle, vent slits, a green power light, a stand neck, a foot on the desk and a cable —
// and his face above it. A mouse at its right (pcTower keeps its name)
export const monitorBack = (DESK) => {
  const x0 = 52, w = 40, y0 = DESK - 28, h = 24
  const o = [[x0 + 1, y0, w - 2, h, '#14121c'], [x0, y0 + 1, w, h - 2, '#14121c'], [x0 + 1, y0 + 1, w - 2, h - 2, '#34324a'], [x0 + 2, y0 + 1, w - 4, 1, '#4e4c68'],
    [x0 + 12, y0 + 6, 16, 12, '#26243a'], [x0 + 13, y0 + 7, 14, 10, '#3e3c58'], [x0 + 13, y0 + 7, 14, 1, '#54526e']]
  for (let i = 0; i < 4; i++) o.push([x0 + 4, y0 + 5 + i * 3, 6, 1, '#201e30'], [x0 + w - 10, y0 + 5 + i * 3, 6, 1, '#201e30'])
  o.push([x0 + w - 4, y0 + h - 3, 1, 1, '#7bc188'], [x0 + 17, y0 + h, 6, 4, '#26243a'], [x0 + 18, y0 + h, 1, 4, '#3e3c58'],
    [x0 + 11, y0 + h + 3, 18, 2, '#14121c'], [x0 + 11, y0 + h + 3, 18, 1, '#4e4c68'], [x0 + 20, y0 + 18, 1, 9, '#0c0a12'])
  return boxes(o)
}
export const pcTower = (DESK) => boxes([[93, DESK - 3, 4, 3, '#2e2a3c'], [94, DESK - 3, 2, 1, '#605f71'], [92, DESK - 1, 6, 1, '#c8cedb']])
// the paper habit: a scrap sheet at the left of the monitor and his right hand (screen left) writing on it with a pencil
export const paperHand = (DESK) => [boxes([[34, DESK - 4, 18, 5, '#1d1a28'], [34, DESK - 5, 18, 5, '#fbf8f0'], [36, DESK - 4, 10, 1, '#5a6a9a'], [36, DESK - 2, 13, 1, '#5a6a9a'], [37, DESK - 3, 7, 1, '#5a6a9a']]),
  outlined([[47, DESK - 9, 5, 2, C.red], [43, DESK - 8, 6, 3, '#f2c29b'], [45, DESK - 13, 1, 6, '#ffd23f', 1], [45, DESK - 14, 1, 1, '#f08a9a', 1], [45, DESK - 7, 1, 1, '#2a1c18', 1]], 0, 0, 5)]
// the pencil raised beside his face, ready to underline a word on the screen
export const pencilUp = (DESK) => outlined([[46, DESK - 34, 5, 5, '#f2c29b'], [48, DESK - 29, 4, 3, C.red], [48, DESK - 42, 1, 8, '#ffd23f', 1], [48, DESK - 43, 1, 1, '#2a1c18', 1], [48, DESK - 35, 1, 1, '#f08a9a', 1]], 0, 0, 5)
