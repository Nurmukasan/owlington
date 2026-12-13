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

// the desk top and front, drawn over Timur's lower body
export const cbtDeskTop = (DESK) => boxes([[-2, DESK, 150, 5, '#e6e9f0'], [-2, DESK, 150, 1, '#ffffff'], [-2, DESK + 5, 150, 2, '#b9c0cf'], [2, DESK + 7, 140, 70, '#c8cedb'], [2, DESK + 7, 140, 1, '#d8dde8']])
// the keyboard in front of him (covers his lower torso), keys in two rows
export const keyboard = (DESK) => {
  const o = [[57, DESK - 4, 31, 5, '#2e2a3c'], [58, DESK - 4, 29, 4, '#4a4a5e']]
  for (let i = 0; i < 9; i++) o.push([59 + i * 3, DESK - 3, 2, 1, '#d4cede'], [60 + i * 3, DESK - 1, 2, 1, '#c8c6d6'])
  o.push([66, DESK - 1, 12, 1, '#e4dfec'])
  return boxes(o)
}
// scrap paper and a pencil at the left of the keyboard (the paper habit: answers scribbled on it)
export const scrap = (DESK, lines = 4) => boxes([[38, DESK - 4, 17, 5, '#1d1a28'], [38, DESK - 5, 17, 5, '#fbf8f0'], ...Array.from({ length: lines }, (_, i) => [39 + (i % 2), DESK - 4 + i, [11, 8, 12, 6][i % 4], 1, '#5a6a9a']),
  [52, DESK - 7, 1, 5, '#ffd23f'], [52, DESK - 8, 1, 1, '#2a1c18']])
// the monitor at his left (screen right), angled towards him: a quad whose left edge is taller than the right; the screen shows
// a simple test UI — listen: answer boxes; read: text left, questions right (hl: yellow highlights); write: an editor and a word count
export const monitor = (DESK, ui = 'listen') => {
  const o = [], x0 = 88, x1 = 106, top0 = DESK - 36, bot0 = DESK - 6, sl = 4
  for (let x = x0; x <= x1; x++) {
    const f = (x - x0) / (x1 - x0), t = Math.round(top0 + f * sl), b = Math.round(bot0 - f * sl)
    o.push([x, t, 1, b - t, '#1d1a28'])
    if (x > x0 && x < x1) {
      o.push([x, t + 1, 1, b - t - 2, '#f4f7fc'], [x, t + 1, 1, 3, '#2e51a6'])
      const rows = b - t - 6
      for (let r = 0; r < rows; r += 2) {
        const y = t + 5 + r
        let col = null
        if (ui === 'listen') col = (r / 2) % 2 === 0 && (x - x0) % 6 < 4 ? '#c3d1ef' : null
        else if (ui === 'read' || ui === 'read_hl') col = (x - x0) < 9 ? ((ui === 'read_hl' && (r === 4 || r === 10) && (x - x0) > 2 && (x - x0) < 7) ? '#ffd23f' : '#a9a8bb') : ((r / 2) % 3 === 0 ? '#5d99ea' : null)
        else col = (x - x0) < 15 ? '#a9a8bb' : null
        if (col) o.push([x, y, 1, 1, col])
      }
      if (ui === 'write' && x > x1 - 6) o.push([x, b - 3, 1, 1, '#3f9a5a'])
    }
  }
  // the stand
  o.push([95, DESK - 7, 3, 4, '#3a3a4c'], [91, DESK - 3, 12, 2, '#2e2a3c'], [91, DESK - 3, 12, 1, '#4a4a5e'])
  return boxes(o)
}
// typing hands on the keyboard; alt lifts one hand or the other (two plates swapped fast = typing)
export const typeHands = (DESK, alt = 0) => outlined([[60, DESK - 4 - (alt ? 1 : 0), 7, 3, '#f2c29b'], [76, DESK - 4 - (alt ? 0 : 1), 7, 3, '#f2c29b'],
  [61, DESK - 2 - (alt ? 1 : 0), 5, 1, '#d99a74', 1], [77, DESK - 2 - (alt ? 0 : 1), 5, 1, '#d99a74', 1]], 0, 0, 5)
// hunting for a key: the left hand rests, the right hovers with one finger out (alt: the finger comes down on a key)
export const huntHands = (DESK, alt = 0) => outlined([[60, DESK - 4, 7, 3, '#f2c29b'], [61, DESK - 2, 5, 1, '#d99a74', 1],
  [77, DESK - 11 + (alt ? 3 : 0), 6, 4, '#f2c29b'], [79, DESK - 7 + (alt ? 3 : 0), 1, 3 - (alt ? 2 : 0), '#f2c29b'], [77, DESK - 12 + (alt ? 3 : 0), 6, 1, C.red]], 0, 0, 5)
// the left arm (screen right) reaching out with a pencil to underline a word right on the screen
export const pokeArm = (DESK) => outlined([[82, DESK - 18, 5, 4, C.red], [85, DESK - 21, 5, 4, C.red], [89, DESK - 24, 4, 4, '#f2c29b'], [93, DESK - 23, 6, 1, '#ffd23f'], [99, DESK - 23, 1, 1, '#2a1c18', 1]], 0, 0, 5)
