// Universe #9 — "all four skills at once". Classic Timur backdrops (the same room, exam room and hall as every episode),
// rendered at 2x and used as stills. New here: Timur's own parts with more poses (read, multi = book + pen + talking,
// seal = the shadow-clone hand sign) and the "ninja" look of the clone era (orange-and-black suit, a blue headband with an owl plate),
// anime focus lines, smoke puffs, the four clone cells (reading by the shelf, a podcast on the bed, writing at the desk, talking to the owl).
import { W, H, C, P, boxes, outlined } from './lib.jsx'
import { Owl, Examiner, ExaminerBack, Invigilator } from './chars.jsx'
import { bedroomNight, deskFront, lampGlow, examHall, disc, stars, bands, skyline } from './sets.jsx'
import { examRoom, examProps } from './sets2.jsx'

const HAIR = '#5a3a22', HAIRL = '#7a5232', SKIN = '#f2c29b', SKIND = '#d99a74'
const MOUTH = '#7a2e2a', TEETH = '#fff7ee', TONGUE = '#e8707e'
const BAND = '#2e3a8a', BANDD = '#1d2660', PLATE = '#c8c6d6', PLATEL = '#eeeef6'

function face({ eyes = 'open', mouth = 'closed', ink = C.ink, lip = '#b0604f', x = 0 }) {
  const o = []
  const E = (dx) => {
    if (eyes === 'closed') o.push([dx - 1 + x, 8, 2, 1, ink, 1])
    else if (eyes === 'happy') o.push([dx - 1 + x, 8, 1, 1, ink, 1], [dx + x, 7, 1, 1, ink, 1], [dx + 1 + x, 8, 1, 1, ink, 1])
    else if (eyes === 'wide') o.push([dx - 1 + x, 6, 2, 3, '#ffffff', 1], [dx + x, 7, 1, 1, ink, 1])
    else if (eyes === 'side') o.push([dx + 1 + x, 7, 1, 2, ink, 1])
    else if (eyes === 'up') o.push([dx + x, 6, 1, 2, ink, 1])
    else if (eyes === 'half') o.push([dx - 1 + x, 7, 2, 1, ink, 1], [dx + x, 8, 1, 1, ink, 1])
    else if (eyes === 'down') o.push([dx + x, 8, 1, 1, ink, 1])
    else if (eyes === 'fierce') o.push([dx - 1 + x, 6, 2, 1, ink, 1], [dx + x, 7, 1, 2, ink, 1])
    else if (eyes === 'x') o.push([dx - 1 + x, 6, 1, 1, ink, 1], [dx + 1 + x, 6, 1, 1, ink, 1], [dx + x, 7, 1, 1, ink, 1], [dx - 1 + x, 8, 1, 1, ink, 1], [dx + 1 + x, 8, 1, 1, ink, 1])
    else if (eyes === 'swirl') o.push([dx - 1 + x, 6, 3, 1, ink, 1], [dx + 1 + x, 7, 1, 2, ink, 1], [dx - 1 + x, 8, 2, 1, ink, 1], [dx - 1 + x, 7, 1, 1, ink, 1])
    else o.push([dx + x, 7, 1, 2, ink, 1])
  }
  E(5); E(10)
  if (mouth === 'open') o.push([7 + x, 9, 2, 2, MOUTH, 1])
  else if (mouth === 'wide') o.push([6 + x, 9, 4, 2, MOUTH, 1], [6 + x, 9, 4, 1, TEETH, 1])
  else if (mouth === 'shout') o.push([5 + x, 9, 6, 2, MOUTH, 1], [6 + x, 9, 4, 1, TEETH, 1], [6 + x, 10, 4, 1, TONGUE, 1])
  else if (mouth === 'smile') o.push([6 + x, 10, 4, 1, MOUTH, 1], [5 + x, 9, 1, 1, MOUTH, 1], [10 + x, 9, 1, 1, MOUTH, 1])
  else if (mouth === 'grin') o.push([5 + x, 9, 6, 2, MOUTH, 1], [5 + x, 9, 6, 1, TEETH, 1])
  else if (mouth === 'o') o.push([7 + x, 9, 2, 2, MOUTH, 1], [6 + x, 10, 1, 1, MOUTH, 1])
  else if (mouth === 'flat') o.push([6 + x, 10, 4, 1, MOUTH, 1])
  else if (mouth === 'wavy') o.push([5 + x, 10, 2, 1, MOUTH, 1], [7 + x, 9, 2, 1, MOUTH, 1], [9 + x, 10, 2, 1, MOUTH, 1])
  else o.push([7 + x, 9, 2, 1, lip, 1])
  return o
}

// Timur, front. ninja: the clone-era suit (orange + black shoulders, orange trousers, blue sandals) and the headband;
// band: the headband alone (worn as a souvenir at the end).
// modes: stand | arms | write | gesture | sit | podcast (phone in both hands) | read (open book in both hands) |
//        multi (an open book up in his left hand, the pen in the right) | seal (the shadow-clone hand sign at the chest)
function timParts({ mode = 'stand', mouth = 'closed', eyes = 'open', phones = false, sweat = false, bags = false, blush = false, ninja = false, band = false, smoke = false } = {}) {
  const red = ninja ? '#f07a1a' : C.red, redD = ninja ? '#2a2a3a' : C.redD, shade = ninja ? '#d0600e' : '#b82a34', hi = ninja ? '#ff9a3a' : '#e8505a', pocket = ninja ? '#d0600e' : '#c02e38'
  const pants = ninja ? '#f07a1a' : '#3657a8', pantsD = ninja ? '#c85a10' : '#253d78', shoe = ninja ? '#2e51a6' : C.white
  const parts = [
    [3, 1, 10, 5, HAIR], [2, 3, 1, 5, HAIR], [13, 3, 1, 4, HAIR],
    [3, 4, 10, 7, SKIN],
    [3, 2, 10, 3, HAIR], [3, 5, 3, 1, HAIR, 1], [8, 5, 4, 1, HAIR, 1], [4, 1, 6, 1, HAIRL, 1],
    ...face({ eyes, mouth }),
    [3, 9, 1, 1, '#f0a08a', 1], [12, 9, 1, 1, '#f0a08a', 1],
    [7, 11, 2, 1, SKIND],
    [3, 12, 10, 9, red], [4, 12, 8, 1, redD, 1], [6, 13, 1, 3, C.white, 1], [9, 13, 1, 3, C.white, 1],
    [11, 13, 2, 8, shade, 1], [3, 13, 1, 8, hi, 1], [5, 18, 6, 1, redD, 1], [6, 19, 4, 1, pocket, 1],
    [9, 2, 3, 1, HAIRL, 1], [4, 4, 9, 1, '#e8b08c', 1],
  ]
  if (ninja) parts.push([3, 12, 3, 2, redD, 1], [10, 12, 3, 2, redD, 1], [6, 12, 4, 1, C.white, 1], [7, 13, 2, 5, C.white, 1], [7, 13, 1, 5, '#d4cede', 1])
  if (ninja || band) parts.push([2, 3, 12, 2, BAND], [5, 3, 6, 2, PLATE, 1], [5, 3, 6, 1, PLATEL, 1], [6, 4, 1, 1, '#605f71', 1], [9, 4, 1, 1, '#605f71', 1], [7, 4, 2, 1, '#8d8b9c', 1],
    [14, 4, 2, 1, BANDD], [15, 5, 1, 3, BANDD])
  if (phones) parts.push([3, -1, 10, 2, '#2e2a3c'], [4, -1, 6, 1, '#4a4660', 1], [2, 0, 2, 2, '#2e2a3c'], [12, 0, 2, 2, '#2e2a3c'], [1, 5, 2, 5, '#2e2a3c'], [13, 5, 2, 5, '#2e2a3c'], [1, 6, 1, 3, C.mint, 1], [14, 6, 1, 3, C.mint, 1], [2, 5, 1, 1, '#605f71', 1], [13, 5, 1, 1, '#605f71', 1])
  if (blush) parts.push([3, 9, 2, 1, '#f07a7a', 1], [11, 9, 2, 1, '#f07a7a', 1])
  if (sweat) parts.push([14, 3, 1, 2, '#9fd3ff'], [14, 5, 1, 1, '#ffffff', 1])
  if (bags) parts.push([4, 9, 2, 1, '#a0708a', 1], [10, 9, 2, 1, '#a0708a', 1])
  const legs = () => parts.push([4, 21, 8, 7, pants], [7, 23, 2, 5, pantsD, 1], [3, 28, 4, 2, shoe], [9, 28, 4, 2, shoe])
  if (mode === 'write') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 5, red], [2, 19, 4, 2, SKIN], [11, 17, 3, 2, red], [10, 18, 3, 2, SKIN], [9, 15, 1, 4, '#2e51a6'], [9, 14, 1, 1, '#f4f0e8'])
  } else if (mode === 'arms') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN])
  } else if (mode === 'podcast') {
    // a phone held in both hands at the chest, its screen to us: a green waveform (the podcast)
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#14243a', 1],
      [6, 17, 1, 1, C.mint, 1], [7, 16, 1, 3, C.mintL, 1], [8, 15, 1, 5, C.mint, 1], [9, 16, 1, 3, C.mintL, 1], [7, 14, 2, 1, '#605f71', 1])
  } else if (mode === 'read') {
    // an open book held up in both hands in front of the chest (we see its blue back cover)
    parts.push([1, 13, 2, 4, red], [13, 13, 2, 4, red], [1, 16, 3, 2, red], [12, 16, 3, 2, red], [3, 15, 2, 3, SKIN], [11, 15, 2, 3, SKIN],
      [4, 13, 8, 7, '#2e51a6'], [4, 13, 8, 1, '#5d99ea', 1], [7, 13, 2, 7, '#1d3a80', 1], [5, 15, 2, 1, '#ffd23f', 1], [9, 15, 2, 1, '#ffd23f', 1], [4, 19, 8, 1, '#fbf7ec', 1])
    legs()
  } else if (mode === 'multi') {
    // left hand (screen right) up beside his head with an open book; the right hand (screen left) writing on the desk with the pen
    parts.push([13, 13, 2, 5, red], [14, 10, 2, 4, red], [14, 8, 2, 2, SKIN],
      [15, 0, 12, 9, '#2e51a6'], [16, 1, 5, 7, '#fbf7ec', 1], [21, 1, 5, 7, '#f4efe2', 1], [21, 0, 1, 9, '#1d3a80', 1],
      [17, 2, 3, 1, '#9aa8c8', 1], [17, 4, 4, 1, '#9aa8c8', 1], [17, 6, 2, 1, '#9aa8c8', 1], [22, 2, 3, 1, '#9aa8c8', 1], [22, 4, 2, 1, '#9aa8c8', 1], [22, 6, 3, 1, '#d8323c', 1],
      [1, 13, 2, 5, red], [1, 17, 3, 2, red], [3, 17, 3, 2, SKIN], [5, 14, 1, 4, '#2e51a6'], [5, 13, 1, 1, '#f4f0e8'])
  } else if (mode === 'seal') {
    // the shadow-clone hand sign: both hands meet in front of the chest, index and middle fingers crossed (a plus)
    // upper arms down the sides, forearms bent in, two fists touching at the chest, two fingers up and two across (a small plus)
    // drawn as a small sprite on top of the suit with its own ink outline (auto outlines sit behind the torso and vanish)
    parts.push([1, 13, 2, 3, red], [13, 13, 2, 3, red], [2, 15, 3, 2, red], [11, 15, 3, 2, red])
    const SEAL = ['...oo...', '..oSSo..', 'ooSSSSoo', 'oSSSSSSo', 'ooSdSSoo', '.oSSdSo.', '.oSSSSo.', '..oooo..']
    SEAL.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch !== '.') parts.push([4 + rx, 10 + ry, 1, 1, ch === 'o' ? C.ink : ch === 'd' ? SKIND : SKIN, 1]) }))
    legs()
  } else if (mode === 'talk') {
    // at the desk, the left hand (screen right) open toward the owl on the desk, the right forearm on the desk
    parts.push([1, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [13, 12, 2, 4, red], [14, 10, 2, 3, red], [15, 7, 3, 3, SKIN], [17, 6, 1, 2, SKIN])
  } else if (mode === 'gesture') {
    parts.push([13, 12, 2, 8, red], [13, 20, 2, 2, SKIN], [0, 12, 2, 5, red], [-1, 9, 3, 3, SKIN]); legs()
  } else if (mode === 'sit') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN], [4, 21, 8, 3, pants])
  } else {
    parts.push([5, 17, 6, 2, redD, 1], [1, 12, 2, 8, red], [13, 12, 2, 8, red], [1, 20, 2, 2, SKIN], [13, 20, 2, 2, SKIN]); legs()
  }
  return parts
}
const Tim = ({ x, y, p = P, ...o }) => outlined(timParts(o), x, y, p)
// from behind (exam room, Timur's back to us): the headband knot at the back of the head in the clone era
const TimBack = ({ x, y, p = P, ninja = false }) => outlined([
  [3, 1, 10, 10, HAIR], [2, 3, 1, 6, HAIR], [13, 3, 1, 6, HAIR], [4, 1, 6, 1, HAIRL, 1], [5, 9, 6, 2, '#4a2e1a', 1],
  [2, 6, 1, 2, SKIN, 1], [13, 6, 1, 2, SKIN, 1], [6, 11, 4, 1, SKIND],
  [0, 12, 16, 12, ninja ? '#f07a1a' : C.red], [4, 12, 8, 4, ninja ? '#2a2a3a' : C.redD, 1], [5, 13, 6, 2, ninja ? '#d0600e' : '#b82a34', 1],
  ...(ninja ? [[0, 12, 4, 3, '#2a2a3a', 1], [12, 12, 4, 3, '#2a2a3a', 1], [2, 3, 12, 2, BAND], [7, 4, 2, 2, BANDD], [6, 6, 1, 3, BANDD], [9, 6, 1, 4, BANDD]] : []),
], x, y, p)

const glow = (cx, cy, r, col, a) => <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={{ kind: 'radial', stops: [{ offset: 0, color: col, opacity: a }, { offset: 0.65, color: col, opacity: 0 }] }} />
const DESK = 182
// a dawn window over the night one (day 0)
const dawn = () => boxes([...bands(['#f6d6a8', '#f6c08a', '#f2a07a', '#d8806e', '#a86a7e'], 26, 92, 86, 50), ...disc(122, 70, 7, '#fff1c0'), ...skyline(86, 92, 50, 5, ['#7a5a7e', '#8a6a86', '#6a4a70'], ['#ffe7a8'])])
// the essay sheet lying on the desk, with or without handwriting
const sheet = (lines = 3) => boxes([[38, 175, 30, 7, '#1d1a28'], [37, 175, 30, 6, '#fbf8f0'], ...Array.from({ length: lines }, (_, i) => [39, 176 + i * 2, [22, 25, 14][i % 3], 1, '#2e3a6a']), [40, 175, 1, 6, '#e8a0a0']])
// the podcast: a phone on a small stand, a green waveform on the screen, a cable to the headphones
const podPhone = () => boxes([[97, 178, 12, 4, '#605f71'], [98, 177, 10, 1, '#8d8b9c'], [99, 162, 8, 15, '#1a1424'], [100, 163, 6, 13, '#14243a'],
  [100, 168, 1, 2, C.mint], [101, 166, 1, 6, C.mintL], [102, 167, 1, 4, C.mint], [103, 165, 1, 8, C.mintL], [104, 167, 1, 4, C.mint], [105, 168, 1, 2, C.mintL], [101, 174, 4, 1, '#d8323c']])
// a closed book lying on the desk
const deskBook = (x = 70, col = '#c8402e') => boxes([[x, 178, 20, 4, col], [x, 178, 20, 1, '#fbf7ec'], [x + 1, 179, 18, 1, '#e4dccb'], [x, 181, 20, 1, '#1d1a28']])
// the ninja poster over the sound-wave poster: an orange field, a red spiral, a headband plate under it
const poster9 = () => {
  const o = [[57, 29, 24, 30, '#e8e0c8'], [58, 30, 22, 28, '#f07a1a'], [58, 30, 22, 2, '#ff9a3a']]
  const sp = [[60, 33, 18, 1], [77, 33, 1, 14], [62, 46, 16, 1], [62, 36, 1, 11], [62, 36, 12, 1], [73, 36, 1, 8], [65, 43, 9, 1], [65, 39, 1, 5], [65, 39, 6, 1], [70, 39, 1, 3], [68, 41, 3, 1]]
  for (const [x, y, w, h] of sp) o.push([x, y, w, h, '#9e1f2c'])
  o.push([60, 50, 18, 5, BAND], [64, 50, 10, 5, PLATE], [64, 50, 10, 1, PLATEL], [66, 52, 1, 1, '#605f71'], [71, 52, 1, 1, '#605f71'], [68, 53, 2, 1, '#8d8b9c'])
  return boxes(o)
}
// grey smoke over an overheated head (cx, top in art px)
const smoke = (cx, top) => boxes([...disc(cx, top + 8, 7, '#8d8b9c'), ...disc(cx - 8, top + 12, 5, '#a9a8bb'), ...disc(cx + 9, top + 11, 6, '#a9a8bb'), ...disc(cx + 2, top + 2, 5, '#c8c6d6'), ...disc(cx - 4, top + 6, 3, '#d4cede'), ...disc(cx + 6, top - 4, 3, '#a9a8bb')])
// a smoke puff (shadow-clone poof): white discs with grey undersides, cx/cy in art px
const puff = (cx, cy, r = 14, k = 0) => {
  const o = []
  const ring = [[0, 0, 1], [-0.7, 0.25, 0.62], [0.72, 0.2, 0.66], [-0.35, -0.55, 0.6], [0.4, -0.5, 0.58], [0, 0.6, 0.55], [-0.95, -0.15, 0.42], [0.98, -0.2, 0.44]]
  for (const [dx, dy, s] of ring) o.push(...disc(Math.round(cx + dx * r), Math.round(cy + dy * r + 2), Math.round(r * s), '#a9a8bb'))
  for (const [dx, dy, s] of ring) o.push(...disc(Math.round(cx + dx * r), Math.round(cy + dy * r), Math.round(r * s), '#e8e6f0'))
  for (const [dx, dy, s] of ring.slice(0, 5)) o.push(...disc(Math.round(cx + dx * r - r * 0.15 * s), Math.round(cy + dy * r - r * 0.18 * s), Math.round(r * s * 0.45), '#ffffff'))
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + k; o.push([Math.round(cx + Math.cos(a) * r * 1.5), Math.round(cy + Math.sin(a) * r * 1.3), 2, 2, '#e8e6f0']) }
  return o
}
// anime focus lines: warm radial bands and dark lines converging on (cx, cy) (art px), the centre left clear
function focus(cx = 72, cy = 120) {
  const o = [[-20, -20, 190, 300, '#d8603a']]
  for (const [r, c] of [[150, '#e8743a'], [120, '#f2a541'], [92, '#ffc86a'], [66, '#ffe0a0'], [40, '#fff1c9']]) o.push(...disc(cx, cy, r, c))
  let s = 5; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
  for (let k = 0; k < 64; k++) {
    const a = (k / 64) * Math.PI * 2 + rnd() * 0.04, r0 = 44 + rnd() * 26, r1 = 190
    const col = k % 3 === 0 ? '#5a1a1a' : '#9e1f2c', th = k % 2 ? 1 : 2
    for (let r = r0; r < r1; r += 1) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * 1.25); o.push([x, y, r > 90 ? th : 1, r > 90 ? th : 1, col]) }
  }
  return boxes(o)
}

// --- the room (same as every episode): Timur at the desk, the owl on the sill ---------------------------------
const room = ({ props = [], owl = 'open', day = false, poster = false, lit = true, smokeOn = false, ...o } = {}) => [
  bedroomNight({ lampOn: true }), day ? dawn() : null, poster ? poster9() : null, lampGlow(600, 840, 360, day ? 0.16 : lit ? 0.34 : 0.2),
  Tim({ x: 280, y: 700, p: 10, mode: 'write', ...o }), smokeOn ? smoke(72, 122) : null, deskFront({ y: DESK }),
  ...props.map((f) => f()),
  owl ? Owl({ x: 94 * P, y: 74 * P, p: 5, eyes: owl }) : null,
]
// one-man band: headphones + the podcast, a book up in one hand, the pen in the other, mouth open
const band = (o = {}) => room({ mode: 'multi', phones: true, eyes: 'wide', sweat: true, mouth: 'open', props: [() => sheet(2), podPhone], owl: 'wide', ...o })

// --- the four clone cells (clone era: ninja suits) ------------------------------------------------------------
// R: reading, standing by the bookshelf
const shelfWall = () => {
  const o = [[-20, -20, 190, 300, '#24245c']]
  for (let x = -20; x < 170; x += 8) o.push([x, -20, 1, 230, '#2a2a68'])
  o.push([-20, 205, 190, 70, '#4a3448'])
  for (let y = 210; y < 280; y += 8) o.push([-20, y, 190, 1, '#3a2638'])
  // a tall bookshelf full of books
  o.push([6, 40, 132, 166, '#5a3a22'], [9, 43, 126, 160, '#3a2418'])
  let s = 9; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
  for (const sy of [80, 120, 160, 200]) {
    o.push([9, sy, 126, 3, '#8a5a32'])
    let x = 11
    while (x < 131) { const w = 3 + Math.floor(rnd() * 4), h = 22 + Math.floor(rnd() * 12); o.push([x, sy - h, w, h, ['#c8402e', '#2e51a6', '#3f9a5a', '#e8a040', '#6a4c9a', '#d8c8a8', '#1d3a80'][Math.floor(rnd() * 7)]], [x, sy - h + 3, w, 1, '#fbf7ec']); x += w + (rnd() < 0.12 ? 4 : 0) }
  }
  return boxes(o)
}
const cR = (o = {}) => [shelfWall(), glow(360, 600, 340, '#ffd23f', 0.18), Tim({ x: 264, y: 470, p: 12, mode: 'read', ninja: true, eyes: 'down', ...o })]
// L: on the bed, eyes shut, the podcast on the phone, headphones
const bedSet = () => boxes([
  [8, 140, 128, 22, '#5a3a22'], [10, 142, 124, 18, '#6e4628'], [12, 144, 120, 2, '#8a5a32'], [6, 134, 6, 90, '#4a2e1c'], [132, 134, 6, 90, '#4a2e1c'], [6, 132, 6, 3, '#8a5a32'], [132, 132, 6, 3, '#8a5a32'],
  [16, 156, 34, 14, '#e8e4f0'], [16, 156, 34, 3, '#ffffff'], [18, 167, 30, 3, '#c8c4d8'], [94, 156, 34, 14, '#e8e4f0'], [94, 156, 34, 3, '#ffffff'], [96, 167, 30, 3, '#c8c4d8'],
])
const blanket = () => boxes([
  [8, 184, 128, 32, '#2e51a6'], ...Array.from({ length: 16 }, (_, i) => [8 + i * 8, 184, 4, 32, '#3a62b8']), ...Array.from({ length: 4 }, (_, i) => [8, 186 + i * 8, 128, 2, '#25458e']),
  [8, 184, 128, 4, '#e8e4f0'], [8, 188, 128, 1, '#c8c4d8'], [8, 216, 128, 6, '#4a2e1c'], [6, 216, 4, 14, '#4a2e1c'], [134, 216, 4, 14, '#4a2e1c'],
])
const cL = (o = {}) => [bedroomNight(), glow(360, 800, 240, '#5d99ea', 0.22), bedSet(), Tim({ x: 280, y: 640, p: 10, mode: 'podcast', ninja: true, phones: true, eyes: 'closed', mouth: 'smile', ...o }), blanket()]
// W: at the desk, writing the essay
const cW = (o = {}) => room({ ninja: true, eyes: 'down', props: [() => sheet(3), () => deskBook(70, '#3f9a5a')], owl: null, ...o })
// S: at the desk, talking to the owl, who came down from the sill and sits on the desk next to him
const cS = ({ owl = 'open', ...o } = {}) => room({ ninja: true, mode: 'talk', mouth: 'open', eyes: 'side', owl: null, props: [() => Owl({ x: 470, y: 810, p: 5, eyes: owl, look: owl === 'open' ? -1 : 0 })], ...o })

// --- the shadow clone jutsu -------------------------------------------------------------------------------------
const jutsu = (o = {}) => [focus(72, 108), Tim({ x: 248, y: 380, p: 14, mode: 'seal', ninja: true, eyes: 'fierce', mouth: 'shout', ...o })]
// four in a row on the focus lines (the original is the second); poof: smoke where the other three appear
const XS = [30, 182, 334, 486]
const line4 = ({ who = [0, 1, 2, 3], puffs = [], faces = [], ...o } = {}) => [
  focus(72, 140),
  ...who.map((i) => Tim({ x: XS[i], y: 600, p: 9, mode: 'seal', ninja: true, eyes: 'fierce', mouth: 'grin', ...o, ...(faces[i] || {}) })),
  ...puffs.map(([i, r]) => boxes(puff(Math.round((XS[i] + 72) / 5), 145, r, i))),
]

// --- exam rooms ------------------------------------------------------------------------------------------------
const examA = ({ mouth = 'closed', eyes = 'open', ninja = true } = {}) => [examRoom(), Examiner({ x: 280, y: 640, p: 10, mouth, eyes }), examProps(), TimBack({ x: -30, y: 930, p: 18, ninja })]
const examB = (o = {}) => [examRoom(), Tim({ x: 280, y: 640, p: 10, mode: 'arms', ninja: true, ...o }), examProps(170, true), ExaminerBack({ x: 470, y: 930, p: 18 })]
// the exam hall door: the invigilator stops the queue of four clones (poof -> one)
const door = ({ who = [0, 1, 2, 3], puffs = [], inv = 'open', ...o } = {}) => [
  examHall(),
  ...who.map((i) => Tim({ x: 30 + i * 128, y: 700, p: 8, ninja: true, eyes: i === 1 ? 'open' : 'side', mouth: 'smile', ...o })),
  Invigilator({ x: 560, y: 661, p: 9, mouth: inv }),
  ...puffs.map((i) => boxes(puff(Math.round((30 + i * 128 + 64) / 5), 166, 15, i))),
]
// --- the owl close-up (CTA) with its own little headband, and the night sky for the results ---------------------
const owlClose = (eyes, bandOn = true) => [
  boxes([[0, 0, 150, 260, '#14153a'], ...stars(60, 0, 0, 144, 150, 21)]),
  boxes(disc(72, 70, 40, C.cream)), boxes(disc(62, 60, 7, '#f0dca8')), boxes(disc(86, 84, 5, '#f0dca8')),
  boxes([...bands(['#14153a', '#101236'], 194, 260, 0, 150), ...skyline(0, 260, 150, 9, ['#0c0d2a', '#101236', '#14153a'])]),
  boxes([[-10, 178, 170, 9, '#4a2e1c'], [-10, 177, 170, 2, '#6a4428'], [-10, 186, 170, 2, '#3a2418']]),
  Owl({ x: 216, y: 178 * P - 20 * 12, p: 12, eyes }),
  bandOn ? boxes([[2, 4, 12, 2, BAND], [5, 4, 6, 2, PLATE], [5, 4, 6, 1, PLATEL], [6, 5, 1, 1, '#605f71'], [9, 5, 1, 1, '#605f71'], [14, 5, 2, 1, BANDD], [15, 6, 1, 3, BANDD]], 216, 178 * P - 20 * 12, 12) : null,
]
const sky = () => [boxes(bands(['#070820', '#0b0c26', '#101236', '#16184a', '#1d1e56'], 0, 256, 0, 144)), boxes(stars(90, 0, 0, 144, 200, 31)), boxes(disc(126, 18, 13, '#22245e')), boxes(disc(126, 18, 10, C.cream)), boxes(skyline(-4, 256, 152, 3, ['#0c0d2a', '#101236', '#14153a'])), boxes(skyline(-4, 256, 152, 8, ['#16184a', '#1c2550', '#1d1e56']))]

export const PLATES = {
  // red hoodie (days 0-10)
  hook: room({ eyes: 'wide', mouth: 'o', sweat: true, owl: null, mode: 'arms' }), hook_b: room({ eyes: 'closed', mouth: 'o', sweat: true, owl: null, mode: 'arms' }),
  fresh: room({ day: true, eyes: 'open', mouth: 'smile', mode: 'arms' }), fresh_b: room({ day: true, eyes: 'closed', mouth: 'smile', mode: 'arms' }),
  plan: room({ day: true, eyes: 'fierce', mouth: 'grin', mode: 'arms' }),
  band: band(), band_t: band({ mouth: 'wide' }), band_c: band({ mouth: 'closed' }), band_b: band({ eyes: 'closed', mouth: 'open' }),
  fried: room({ eyes: 'x', mouth: 'wavy', bags: true, smokeOn: true, phones: true, owl: 'sad', mode: 'arms', props: [() => sheet(1), () => deskBook(70)] }),
  fried_b: room({ eyes: 'closed', mouth: 'wavy', bags: true, smokeOn: true, phones: true, owl: 'sad', mode: 'arms', props: [() => sheet(1), () => deskBook(70)] }),
  idea: room({ poster: true, eyes: 'up', mouth: 'grin', mode: 'arms', owl: 'open' }), idea_b: room({ poster: true, eyes: 'fierce', mouth: 'grin', mode: 'arms', owl: 'open' }),
  // the jutsu and the clones
  jutsu: jutsu({ mouth: 'flat', eyes: 'closed' }), jutsu_s: jutsu(), jutsu_s2: jutsu({ mouth: 'wide' }),
  solo: line4({ who: [1] }), poof: line4({ who: [1], puffs: [[0, 16], [2, 16], [3, 16]] }), poof2: line4({ puffs: [[0, 10], [2, 10], [3, 10]] }),
  clones: line4(), clones_b: line4({ eyes: 'closed' }), clones_h: line4({ eyes: 'happy', mouth: 'smile' }),
  // cells
  cR: cR(), cR_b: cR({ eyes: 'closed' }), cR_h: cR({ eyes: 'happy', mouth: 'smile' }), cR_w: cR({ eyes: 'wide', mouth: 'o' }),
  cL: cL(), cL_b: cL({ eyes: 'happy' }), cL_w: cL({ eyes: 'wide', mouth: 'o' }),
  cW: cW(), cW_b: cW({ eyes: 'closed' }), cW_h: cW({ eyes: 'happy', mouth: 'smile' }),
  cS: cS(), cS_t: cS({ mouth: 'wide' }), cS_c: cS({ mouth: 'closed' }), cS_q: cS({ eyes: 'wide', mouth: 'o', sweat: true, owl: 'wide' }), cS_h: cS({ eyes: 'happy', mouth: 'grin', owl: 'happy' }),
  // the original during the clone era (experience, day 30, the rule)
  orig: room({ ninja: true, eyes: 'happy', mouth: 'grin', mode: 'arms' }), orig_b: room({ ninja: true, eyes: 'closed', mouth: 'grin', mode: 'arms' }),
  orig_f: room({ ninja: true, day: true, eyes: 'fierce', mouth: 'smile', mode: 'arms' }), orig_fb: room({ ninja: true, day: true, eyes: 'closed', mouth: 'smile', mode: 'arms' }),
  // exams
  mockA: examA(), mockA_t: examA({ mouth: 'open' }),
  mockB: examB({ eyes: 'wide', mouth: 'o', sweat: true }), mockB_t: examB({ eyes: 'side', mouth: 'open', sweat: true }), mockB_b: examB({ eyes: 'closed', mouth: 'o', sweat: true }),
  examB: examB({ eyes: 'open', mouth: 'smile' }), examB_t: examB({ eyes: 'open', mouth: 'open' }), examB_b: examB({ eyes: 'closed', mouth: 'smile' }),
  door: door(), door_poof: door({ who: [1], puffs: [0, 2, 3] }), door1: door({ who: [1], eyes: 'happy', mouth: 'grin', inv: 'smile' }),
  // the end
  end: room({ band: true, day: true, eyes: 'happy', mouth: 'smile', owl: 'happy', mode: 'arms' }),
  owl_open: owlClose('open'), owl_wink: owlClose('wink'), sky: sky(),
}
export const ORDER = Object.keys(PLATES)

export default async ({ project }) => {
  const p = await project({ dir: '.', size: '1440x2560', fps: 24, background: '#ff00ff' })
  p.compose(
    <frame width={W * 2} height={H * 2} layout="none">
      {ORDER.map((k, i) => (
        <frame at={i} duration={1} width={W * 2} height={H * 2} layout="none">
          <frame width={W} height={H} layout="none" clip={true} motion={{ timeline: { duration: 1, from: { scale: 2 }, to: { scale: 2 }, easing: 'linear' } }}>
            {PLATES[k]}
          </frame>
        </frame>
      ))}
    </frame>,
    { at: 0, dur: ORDER.length }
  )
}
