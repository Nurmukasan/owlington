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

// a small candidate in the back row (front view, head and shoulders over the partition), headphones on
const backHead = (x, y, hair, shirt) => [[x, y + 7, 10, 4, shirt], [x + 1, y, 8, 8, '#e8b48c'], [x + 1, y, 8, 3, hair], [x, y + 1, 1, 4, hair], [x + 9, y + 1, 1, 4, hair],
  [x + 3, y + 5, 1, 1, '#2e2a3c'], [x + 6, y + 5, 1, 1, '#2e2a3c'], [x - 1, y - 1, 12, 1, '#2e2a3c'], [x - 1, y + 3, 2, 4, '#2e2a3c'], [x + 9, y + 3, 2, 4, '#2e2a3c']]

export function cbtRoom() {
  const o = []
  // ceiling and light panels
  o.push([-20, -20, 190, 32, '#e9edf5'], [-20, 11, 190, 1, '#c9d0de'])
  for (const x of [-6, 38, 82, 126]) o.push([x, 0, 30, 5, '#ffffff'], [x + 1, 4, 28, 1, '#d8e2f2'])
  // the wall with panel seams and a rail
  o.push([-20, 12, 190, 104, '#cfd7e6'])
  for (let x = -20; x < 170; x += 18) o.push([x, 12, 1, 104, '#c3ccdd'])
  o.push([-20, 96, 190, 2, '#b7c1d4'])
  // the IELTS sign: a navy panel, white letters, a red line
  o.push([56, 20, 40, 20, '#141b4a'], [57, 21, 38, 18, '#2e3a8a'], ...word('IELTS', 58, 24, 2, '#f4f0e8'), [58, 36, 36, 1, '#d8323c'])
  // a digital wall clock at nine, left of the sign
  o.push([36, 24, 16, 9, '#1d1a28'], [37, 25, 14, 7, '#2a0f14'], ...digits('9:00', 38, 26, '#ff4a4a'))
  // a CCTV camera, top right
  o.push([96, 14, 7, 1, '#a9a8bb'], [100, 15, 7, 4, '#f4f0e8'], [100, 18, 7, 1, '#c8c6d6'], [101, 16, 1, 1, '#ff4a4a'], [106, 16, 2, 2, '#2e2a3c'])
  // the back row: candidates in headphones behind a long partition, the backs of their monitors in front of them
  for (const [x, hair, shirt] of [[-12, '#2a1c18', '#5a7ab8'], [14, '#7a3a22', '#c8607a'], [40, '#1a1424', '#3f7a5a'], [98, '#c8a060', '#8a4aa0'], [124, '#3a2418', '#d8a040']]) {
    o.push(...backHead(x, 84, hair, shirt))
    o.push([x - 1, 94, 12, 9, '#3a3a4c'], [x, 95, 10, 7, '#4a4a5e'], [x + 4, 103, 2, 2, '#3a3a4c'])
  }
  o.push([-20, 104, 190, 14, '#8fa3c4'], [-20, 104, 190, 1, '#b9c8de'], [-20, 117, 190, 1, '#7387aa'])
  for (let x = -20; x < 170; x += 26) o.push([x, 104, 1, 14, '#7f93b4'])
  // the floor
  o.push([-20, 118, 190, 150, '#a3abbd'])
  for (let y = 118; y < 270; y += 10) for (let x = -20; x < 170; x += 10) if (((x + y) / 10) % 2 === 0) o.push([x, y, 10, 10, '#9aa2b4'])
  // Timur's cubicle: side partitions, light edges
  o.push([30, 124, 6, 70, '#7f93b4'], [30, 124, 6, 1, '#b9c8de'], [35, 124, 1, 70, '#6d81a2'], [108, 124, 6, 70, '#7f93b4'], [108, 124, 6, 1, '#b9c8de'], [108, 124, 1, 70, '#6d81a2'])
  return boxes(o)
}

// the desk top and front, drawn over Timur's lower body; a seat-number plate on the front edge
export const cbtDeskTop = (DESK) => boxes([[-2, DESK, 150, 5, '#e6e9f0'], [-2, DESK, 150, 1, '#ffffff'], [-2, DESK + 5, 150, 2, '#b9c0cf'], [2, DESK + 7, 140, 70, '#c8cedb'], [2, DESK + 7, 140, 1, '#d8dde8'],
  [66, DESK + 10, 12, 6, '#2e3a8a'], [67, DESK + 11, 10, 4, '#3a4a9e'], [69, DESK + 12, 2, 2, '#f4f0e8'], [72, DESK + 12, 3, 2, '#f4f0e8']])
// the computer, facing Timur: we see the monitor from behind (the user: «экран неправильно смотрит») — a dark back panel with
// rounded corners, a raised mount in the middle, vent slits, a green power light, a stand neck, a foot on the desk and a cable —
// and his face above it. Next to it, a small PC tower with a lit power button and drive slots
export const monitorBack = (DESK) => {
  const x0 = 52, w = 40, y0 = DESK - 28, h = 24
  const o = [[x0 + 1, y0, w - 2, h, '#14121c'], [x0, y0 + 1, w, h - 2, '#14121c'], [x0 + 1, y0 + 1, w - 2, h - 2, '#34324a'], [x0 + 2, y0 + 1, w - 4, 1, '#4e4c68'],
    [x0 + 12, y0 + 6, 16, 12, '#26243a'], [x0 + 13, y0 + 7, 14, 10, '#3e3c58'], [x0 + 13, y0 + 7, 14, 1, '#54526e']]
  for (let i = 0; i < 4; i++) o.push([x0 + 4, y0 + 5 + i * 3, 6, 1, '#201e30'], [x0 + w - 10, y0 + 5 + i * 3, 6, 1, '#201e30'])
  o.push([x0 + w - 4, y0 + h - 3, 1, 1, '#7bc188'], [x0 + 17, y0 + h, 6, 4, '#26243a'], [x0 + 18, y0 + h, 1, 4, '#3e3c58'],
    [x0 + 11, y0 + h + 3, 18, 2, '#14121c'], [x0 + 11, y0 + h + 3, 18, 1, '#4e4c68'], [x0 + 20, y0 + 18, 1, 9, '#0c0a12'])
  return boxes(o)
}
export const pcTower = (DESK) => boxes([[95, DESK - 24, 12, 24, '#14121c'], [96, DESK - 23, 10, 23, '#2e2a3c'], [96, DESK - 23, 10, 1, '#4a4660'], [98, DESK - 20, 6, 1, '#1d1a28'], [98, DESK - 18, 6, 1, '#1d1a28'],
  [100, DESK - 14, 2, 2, '#5fd8ff'], [97, DESK - 8, 8, 1, '#3a3850'], [97, DESK - 6, 8, 1, '#3a3850']])
// the paper habit: a scrap sheet at the left of the monitor and his right hand (screen left) writing on it with a pencil
export const paperHand = (DESK) => [boxes([[34, DESK - 4, 18, 5, '#1d1a28'], [34, DESK - 5, 18, 5, '#fbf8f0'], [36, DESK - 4, 10, 1, '#5a6a9a'], [36, DESK - 2, 13, 1, '#5a6a9a'], [37, DESK - 3, 7, 1, '#5a6a9a']]),
  outlined([[47, DESK - 9, 5, 2, C.red], [43, DESK - 8, 6, 3, '#f2c29b'], [45, DESK - 13, 1, 6, '#ffd23f', 1], [45, DESK - 14, 1, 1, '#f08a9a', 1], [45, DESK - 7, 1, 1, '#2a1c18', 1]], 0, 0, 5)]
// the pencil raised beside his face, ready to underline a word on the screen
export const pencilUp = (DESK) => outlined([[46, DESK - 34, 5, 5, '#f2c29b'], [48, DESK - 29, 4, 3, C.red], [48, DESK - 42, 1, 8, '#ffd23f', 1], [48, DESK - 43, 1, 1, '#2a1c18', 1], [48, DESK - 35, 1, 1, '#f08a9a', 1]], 0, 0, 5)
