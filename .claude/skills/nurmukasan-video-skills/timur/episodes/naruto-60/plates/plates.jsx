// "What if Naruto prepared for IELTS for 60 days" — Naruto drawn in Timur's sprite style (same 16-pixel head, same outline),
// the scenes are Timur's kind of sets moved to Konoha: the academy classroom, Naruto's flat with the Hokage Rock in the window,
// rooftops at sunset, the training ground with three posts, the village library, a night rooftop, Ichiraku Ramen with Iruka,
// Shikamaru's cloud hill, the IELTS centre (exam room + hall door). Rendered at 2x and used as stills.
import { W, H, C, P, boxes, outlined } from './lib.jsx'
import { Owl, Examiner, ExaminerBack, Invigilator } from './chars.jsx'
import { bedroomNight, deskFront, lampGlow, examHall, classroom, disc, stars, bands, skyline } from './sets.jsx'
import { examRoom, examProps } from './sets2.jsx'

const SKIN = '#f2c29b', SKIND = '#d99a74', MOUTH = '#7a2e2a', TEETH = '#fff7ee', TONGUE = '#e8707e'
const NH = '#f6c42c', NHD = '#d8961a', NHL = '#fff0a0'                 // Naruto's hair
const OR = '#f07a1a', ORD = '#d0600e', ORL = '#ff9a3a', BLK = '#2a2a3a'  // his tracksuit
const BAND = '#2e3a8a', BANDD = '#1d2660', PLATE = '#c8c6d6', PLATEL = '#eeeef6', LEAF = '#605f71'
const VEST = '#6a8a4a', VESTD = '#55753a', VESTL = '#7e9e5e', NAVY = '#2a3a5a'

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
// the forehead protector: blue cloth, a metal plate with a small leaf swirl, two tails on the right
const headband = (y = 3) => [[2, y, 12, 2, BAND], [5, y, 6, 2, PLATE, 1], [5, y, 6, 1, PLATEL, 1], [7, y, 2, 1, LEAF, 1], [6, y + 1, 1, 1, LEAF, 1], [9, y + 1, 1, 1, LEAF, 1], [14, y + 1, 2, 1, BANDD], [15, y + 2, 1, 3, BANDD]]

// Naruto, front — Timur's body plan (head 16 px, the same face set), spiky blond hair, whisker marks, the orange-and-black tracksuit.
// modes: stand | arms | write | thumb | podcast (+ sitting legs) | read | multi (book up + pen) | seal | talk | gesture
function narParts({ mode = 'stand', mouth = 'closed', eyes = 'open', phones = false, sweat = false, bags = false, hat = false, sitLegs = false } = {}) {
  const legs = () => parts.push([4, 21, 8, 7, OR], [7, 23, 2, 5, ORD, 1], [4, 24, 8, 1, '#f4f0e8', 1], [3, 28, 4, 2, '#2e51a6'], [9, 28, 4, 2, '#2e51a6'], [3, 29, 4, 1, SKIN, 1], [9, 29, 4, 1, SKIN, 1])
  const parts = [
    [3, 1, 10, 4, NH], [2, 2, 1, 5, NH], [13, 2, 1, 5, NH],
    [2, -1, 2, 2, NH], [4, -2, 2, 3, NH], [7, -3, 2, 4, NH], [10, -2, 2, 3, NH], [12, -1, 2, 2, NH],
    [0, 1, 2, 2, NH], [14, 1, 2, 2, NH], [1, 3, 1, 3, NH], [14, 3, 1, 3, NH], [0, 5, 2, 2, NH], [14, 5, 2, 2, NH],
    [3, 4, 10, 7, SKIN],
    [5, -1, 1, 2, NHL, 1], [8, -2, 1, 2, NHL, 1], [4, 1, 6, 1, NHL, 1], [11, 1, 1, 2, NHD, 1], [3, 2, 1, 1, NHD, 1],
    [3, 5, 2, 1, NH, 1], [6, 5, 1, 1, NH, 1], [9, 5, 2, 1, NH, 1], [12, 5, 1, 1, NH, 1],
    ...face({ eyes, mouth }),
    // whisker marks: three fine lines on each cheek
    [2.7, 8.15, 1.9, 0.3, '#9a5a3a', 1], [2.7, 8.8, 1.9, 0.3, '#9a5a3a', 1], [2.7, 9.45, 1.9, 0.3, '#9a5a3a', 1],
    [11.4, 8.15, 1.9, 0.3, '#9a5a3a', 1], [11.4, 8.8, 1.9, 0.3, '#9a5a3a', 1], [11.4, 9.45, 1.9, 0.3, '#9a5a3a', 1],
    [7, 11, 2, 1, SKIND],
    [3, 12, 10, 9, OR], [3, 12, 3, 2, BLK, 1], [10, 12, 3, 2, BLK, 1], [5, 12, 6, 1, '#f4f0e8', 1], [7, 13, 2, 5, '#f4f0e8', 1], [7, 13, 1, 5, '#d4cede', 1],
    [11, 14, 2, 7, ORD, 1], [3, 14, 1, 7, ORL, 1], [4, 18, 8, 1, BLK, 1], [12, 13, 1, 1, '#c8402e', 1],
    ...headband(3),
  ]
  if (hat) parts.push([-3, 2, 22, 2, '#f4f0e8'], [-3, 3, 22, 1, '#d4cede', 1], [1, -2, 14, 4, '#f4f0e8'], [6, -2, 4, 4, '#c8402e', 1], [7, -1, 2, 2, '#f4f0e8', 1], [4, -4, 8, 2, '#f4f0e8'], [6, -5, 4, 1, '#f4f0e8'], [-3, 4, 22, 1, '#c8402e', 1])
  if (phones) parts.push([3, -1, 10, 2, '#2e2a3c'], [4, -1, 6, 1, '#4a4660', 1], [2, 0, 2, 2, '#2e2a3c'], [12, 0, 2, 2, '#2e2a3c'], [1, 5, 2, 5, '#2e2a3c'], [13, 5, 2, 5, '#2e2a3c'], [1, 6, 1, 3, C.mint, 1], [14, 6, 1, 3, C.mint, 1])
  if (sweat) parts.push([14, 7, 1, 2, '#9fd3ff'], [14, 9, 1, 1, '#ffffff', 1])
  if (bags) parts.push([4, 9, 2, 1, '#a0708a', 1], [10, 9, 2, 1, '#a0708a', 1])
  if (mode === 'write') {
    parts.push([1, 13, 2, 7, OR], [13, 13, 2, 5, OR], [2, 19, 4, 2, SKIN], [11, 17, 3, 2, OR], [10, 18, 3, 2, SKIN], [9, 15, 1, 4, '#2e51a6'], [9, 14, 1, 1, '#f4f0e8'])
  } else if (mode === 'arms') {
    parts.push([1, 13, 2, 7, OR], [13, 13, 2, 7, OR], [1, 13, 2, 2, BLK, 1], [13, 13, 2, 2, BLK, 1], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN])
  } else if (mode === 'thumb') {
    parts.push([1, 13, 2, 3, OR], [0, 10, 2, 4, OR], [-1, 7, 3, 3, SKIN], [0, 5, 1, 2, SKIN], [13, 13, 2, 4, OR], [12, 16, 3, 2, SKIN]); legs()
  } else if (mode === 'podcast') {
    parts.push([1, 13, 2, 5, OR], [13, 13, 2, 5, OR], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#14243a', 1],
      [6, 17, 1, 1, C.mint, 1], [7, 16, 1, 3, C.mintL, 1], [8, 15, 1, 5, C.mint, 1], [9, 16, 1, 3, C.mintL, 1], [7, 14, 2, 1, '#605f71', 1])
    if (sitLegs) parts.push([3, 21, 10, 3, OR], [3, 24, 3, 4, OR], [10, 24, 3, 4, OR], [3, 28, 3, 2, '#2e51a6'], [10, 28, 3, 2, '#2e51a6'])
  } else if (mode === 'read') {
    parts.push([1, 13, 2, 4, OR], [13, 13, 2, 4, OR], [1, 16, 3, 2, OR], [12, 16, 3, 2, OR], [3, 15, 2, 3, SKIN], [11, 15, 2, 3, SKIN],
      [4, 13, 8, 7, '#2e51a6'], [4, 13, 8, 1, '#5d99ea', 1], [7, 13, 2, 7, '#1d3a80', 1], [5, 15, 2, 1, '#ffd23f', 1], [9, 15, 2, 1, '#ffd23f', 1], [4, 19, 8, 1, '#fbf7ec', 1])
    legs()
  } else if (mode === 'multi') {
    parts.push([13, 13, 2, 5, OR], [14, 10, 2, 4, OR], [14, 8, 2, 2, SKIN],
      [15, 0, 12, 9, '#2e51a6'], [16, 1, 5, 7, '#fbf7ec', 1], [21, 1, 5, 7, '#f4efe2', 1], [21, 0, 1, 9, '#1d3a80', 1],
      [17, 2, 3, 1, '#9aa8c8', 1], [17, 4, 4, 1, '#9aa8c8', 1], [17, 6, 2, 1, '#9aa8c8', 1], [22, 2, 3, 1, '#9aa8c8', 1], [22, 4, 2, 1, '#9aa8c8', 1], [22, 6, 3, 1, '#d8323c', 1],
      [1, 13, 2, 5, OR], [1, 17, 3, 2, OR], [3, 17, 3, 2, SKIN], [5, 14, 1, 4, '#2e51a6'], [5, 13, 1, 1, '#f4f0e8'])
  } else if (mode === 'seal') {
    parts.push([1, 13, 2, 3, OR], [13, 13, 2, 3, OR], [2, 15, 3, 2, OR], [11, 15, 3, 2, OR])
    const SEAL = ['...oo...', '..oSSo..', 'ooSSSSoo', 'oSSSSSSo', 'ooSdSSoo', '.oSSdSo.', '.oSSSSo.', '..oooo..']
    SEAL.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch !== '.') parts.push([4 + rx, 10 + ry, 1, 1, ch === 'o' ? C.ink : ch === 'd' ? SKIND : SKIN, 1]) }))
    legs()
  } else if (mode === 'talk') {
    parts.push([1, 13, 2, 7, OR], [2, 19, 4, 2, SKIN], [13, 12, 2, 4, OR], [14, 10, 2, 3, OR], [15, 7, 3, 3, SKIN], [17, 6, 1, 2, SKIN])
  } else if (mode === 'gesture') {
    parts.push([13, 12, 2, 8, OR], [13, 20, 2, 2, SKIN], [0, 12, 2, 5, OR], [-1, 9, 3, 3, SKIN]); legs()
  } else {
    parts.push([1, 12, 2, 8, OR], [13, 12, 2, 8, OR], [1, 12, 2, 2, BLK, 1], [13, 12, 2, 2, BLK, 1], [1, 20, 2, 2, SKIN], [13, 20, 2, 2, SKIN]); legs()
  }
  return parts
}
const Nar = ({ x, y, p = P, ...o }) => outlined(narParts(o), x, y, p)
// from behind: blond spikes, the headband knot, the red spiral on the back of the jacket
const NarBack = ({ x, y, p = P }) => outlined([
  [3, 1, 10, 10, NH], [2, -1, 2, 2, NH], [4, -2, 2, 3, NH], [7, -3, 2, 4, NH], [10, -2, 2, 3, NH], [12, -1, 2, 2, NH], [0, 2, 3, 3, NH], [13, 2, 3, 3, NH], [1, 6, 2, 3, NH], [13, 6, 2, 3, NH],
  [5, -1, 1, 2, NHL, 1], [8, -2, 1, 2, NHL, 1], [5, 8, 6, 2, NHD, 1],
  [2, 4, 12, 2, BAND], [7, 5, 2, 2, BANDD], [6, 7, 1, 3, BANDD], [9, 7, 1, 4, BANDD],
  [6, 11, 4, 1, SKIND],
  [0, 12, 16, 12, OR], [0, 12, 4, 3, BLK, 1], [12, 12, 4, 3, BLK, 1], [5, 12, 6, 1, '#f4f0e8', 1],
  [6, 15, 4, 4, '#c8402e', 1], [7, 16, 2, 2, OR, 1], [8, 16, 1, 1, '#c8402e', 1],
], x, y, p)
// Iruka-sensei: brown ponytail on top, the scar across his nose, the green chunin vest. mode: counter (forearms on a counter) | paper (holds a failed test)
const irukaParts = ({ mode = 'counter', mouth = 'closed', eyes = 'open' } = {}) => {
  const hair = '#3a2418'
  const o = [
    [3, 1, 10, 4, hair], [2, 3, 1, 4, hair], [13, 3, 1, 4, hair], [6, -2, 4, 3, hair], [7, -3, 2, 1, hair], [7, 0, 2, 1, '#c8402e', 1],
    [3, 4, 10, 7, '#e8b48c'], ...face({ eyes, mouth, lip: '#a0524a' }),
    [4.3, 8.55, 7.4, 0.45, '#b8705e', 1],
    [7, 11, 2, 1, '#c98c6a'],
    [3, 12, 10, 9, VEST], [4, 12, 8, 2, VESTL, 1], [7, 14, 2, 7, VESTD, 1], [4, 15, 3, 3, VESTD, 1], [9, 15, 3, 3, VESTD, 1],
    ...headband(3),
  ]
  if (mode === 'paper') o.push([1, 13, 2, 5, NAVY], [13, 13, 2, 5, NAVY], [2, 15, 12, 8, '#fbf8f0'], [3, 16, 7, 1, '#9aa4c0', 1], [3, 18, 5, 1, '#9aa4c0', 1],
    [9, 16, 1, 1, C.red, 1], [10, 17, 1, 1, C.red, 1], [11, 18, 1, 1, C.red, 1], [12, 19, 1, 1, C.red, 1], [12, 16, 1, 1, C.red, 1], [11, 17, 1, 1, C.red, 1], [10, 18, 1, 1, C.red, 1], [9, 19, 1, 1, C.red, 1],
    [1, 17, 2, 2, '#e8b48c'], [13, 17, 2, 2, '#e8b48c'], [4, 23, 8, 6, NAVY], [3, 29, 4, 2, '#2e51a6'], [9, 29, 4, 2, '#2e51a6'])
  else o.push([1, 13, 2, 7, NAVY], [13, 13, 2, 7, NAVY], [2, 19, 4, 2, '#e8b48c'], [10, 19, 4, 2, '#e8b48c'])
  return o
}
const Iruka = ({ x, y, p = P, ...o }) => outlined(irukaParts(o), x, y, p)
// Shikamaru: black pineapple ponytail, earrings, sleepy eyes, the chunin vest; sitting on the grass with his hands behind his head
const shikaParts = ({ mouth = 'flat', eyes = 'half' } = {}) => {
  const hair = '#1a1a24', sh = '#3a3a4a'
  return [
    [3, 1, 10, 4, hair], [2, 3, 1, 3, hair], [13, 3, 1, 3, hair], [5, -2, 6, 3, hair], [4, -4, 2, 2, hair], [7, -5, 2, 3, hair], [10, -4, 2, 2, hair], [6, -1, 4, 1, '#2e2e3e', 1],
    [3, 4, 10, 7, '#e8b48c'], [3, 4, 10, 1, hair, 1], ...face({ eyes, mouth, lip: '#a0524a' }), [2, 8, 1, 1, '#ffd23f'], [13, 8, 1, 1, '#ffd23f'],
    [7, 11, 2, 1, '#c98c6a'],
    [-1, 3, 3, 3, sh], [14, 3, 3, 3, sh], [0, 6, 2, 7, sh], [14, 6, 2, 7, sh],
    [3, 12, 10, 9, VEST], [4, 12, 8, 2, VESTL, 1], [7, 14, 2, 7, VESTD, 1], [4, 15, 3, 3, VESTD, 1], [9, 15, 3, 3, VESTD, 1],
    [3, 21, 10, 3, sh], [1, 23, 5, 3, sh], [10, 23, 5, 3, sh], [0, 26, 3, 2, '#2e51a6'], [13, 26, 3, 2, '#2e51a6'],
  ]
}
const Shika = ({ x, y, p = P, ...o }) => outlined(shikaParts(o), x, y, p)

const glow = (cx, cy, r, col, a) => <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={{ kind: 'radial', stops: [{ offset: 0, color: col, opacity: a }, { offset: 0.65, color: col, opacity: 0 }] }} />
const DESK = 182

// --- Konoha pieces -------------------------------------------------------------------------------------------------
// the Hokage Rock: four carved faces on a cliff (x0..x0+w art px, faces k art px wide), night or sunset colours
function hokageRock(x0, top, w, k, pal) {
  const [base, dark, light, ink] = pal, o = []
  o.push([x0, top + k * 0.4, w, k * 3, base])
  for (let x = x0; x < x0 + w; x += Math.max(2, Math.round(k / 3))) o.push([x, top + k * 0.25 + ((x * 7) % 3), Math.max(2, Math.round(k / 3)), 3, base])
  const gap = (w - 4 * k) / 5
  for (let i = 0; i < 4; i++) {
    const hx = Math.round(x0 + gap + i * (k + gap)), hy = Math.round(top + k * 0.55), s = k / 10
    o.push([hx, hy, k, Math.round(k * 1.1), light], [hx + Math.round(7 * s), hy + 1, Math.round(3 * s), Math.round(k * 1.05), dark])
    o.push([hx + Math.round(2 * s), hy + Math.round(4 * s), Math.max(1, Math.round(2 * s)), Math.max(1, Math.round(s)), ink], [hx + Math.round(6 * s), hy + Math.round(4 * s), Math.max(1, Math.round(2 * s)), Math.max(1, Math.round(s)), ink])
    o.push([hx + Math.round(2 * s), hy + Math.round(3 * s), Math.round(3 * s), Math.max(1, Math.round(s * 0.6)), dark], [hx + Math.round(6 * s), hy + Math.round(3 * s), Math.round(3 * s), Math.max(1, Math.round(s * 0.6)), dark])
    o.push([hx + Math.round(3 * s), hy + Math.round(8 * s), Math.round(4 * s), Math.max(1, Math.round(s * 0.7)), dark])
    if (i === 0) o.push([hx - 1, hy - Math.round(2 * s), k + 2, Math.round(3 * s), dark])
    if (i === 1) o.push([hx - Math.round(2 * s), hy, Math.round(2 * s), Math.round(k * 0.9), dark], [hx + k, hy, Math.round(2 * s), Math.round(k * 0.9), dark])
    if (i === 2) o.push([hx - Math.round(s), hy - Math.round(2 * s), k + Math.round(2 * s), Math.round(2 * s), dark], [hx + Math.round(3 * s), hy - Math.round(3 * s), Math.round(4 * s), Math.round(s), dark])
    if (i === 3) o.push([hx, hy - Math.round(2 * s), Math.round(2 * s), Math.round(3 * s), light], [hx + Math.round(3 * s), hy - Math.round(3 * s), Math.round(2 * s), Math.round(4 * s), light], [hx + Math.round(6 * s), hy - Math.round(2 * s), Math.round(3 * s), Math.round(3 * s), light])
  }
  return o
}
// Konoha houses: red/brown roofs, round water tanks, lit windows
function konohaRoofs(x0, base, w, night = true, seed = 3) {
  let s = seed; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
  const o = []; let x = x0
  const roofs = night ? ['#5a2a3a', '#6a3040', '#4a2438'] : ['#b8402e', '#c8603a', '#9a3a2a'], walls = night ? ['#4a4060', '#55486a', '#40385a'] : ['#e8d8b8', '#f0e4c8', '#d8c8a8']
  while (x < x0 + w) {
    const bw = 10 + Math.floor(rnd() * 8), bh = 8 + Math.floor(rnd() * 10), r = roofs[Math.floor(rnd() * 3)], wl = walls[Math.floor(rnd() * 3)]
    o.push([x, base - bh, bw, bh, wl], [x - 1, base - bh - 3, bw + 2, 3, r], [x, base - bh - 4, bw, 1, r])
    for (let yy = base - bh + 2; yy < base - 2; yy += 4) for (let xx = x + 2; xx < x + bw - 2; xx += 4) if (rnd() < 0.5) o.push([xx, yy, 2, 2, night ? (rnd() < 0.5 ? '#ffd23f' : '#f2a541') : '#7fb0d0'])
    if (rnd() < 0.3) o.push([x + 2, base - bh - 9, 5, 5, night ? '#6a6a7e' : '#a9a8bb'], [x + 2, base - bh - 9, 5, 1, night ? '#8a8a9e' : '#d4cede'], [x + 3, base - bh - 4, 1, 1, '#4a4a5a'], [x + 5, base - bh - 4, 1, 1, '#4a4a5a'])
    x += bw + 1
  }
  return o
}
// the view from Naruto's window: night sky, moon, the Hokage Rock, Konoha roofs; then the mullions and the right curtain again
const konohaWindow = (day = false) => {
  const o = [...bands(day ? ['#f6d6a8', '#f6c08a', '#f2a07a', '#d8806e', '#a86a7e'] : ['#101236', '#16184a', '#1f205a', '#2b2b6e', '#3a2f74'], 26, 92, 86, 50)]
  if (!day) o.push(...stars(18, 87, 27, 48, 20, 13), ...disc(127, 33, 5, '#2f3270'), ...disc(127, 33, 3, C.cream))
  o.push(...hokageRock(86, 44, 50, 9, day ? ['#a8745a', '#7a5040', '#c8946a', '#4a2e22'] : ['#4a3e56', '#342a40', '#5e5070', '#1e1828']))
  o.push(...konohaRoofs(85, 93, 52, !day, 7))
  o.push([110, 26, 2, 66, '#4a2e1c'], [86, 58, 50, 2, '#4a2e1c'])
  o.push([134, 16, 12, 88, '#7a2a3a']); for (let k = 0; k < 4; k++) o.push([136 + k * 3, 16, 1, 88, '#5e1f2c']); o.push([134, 16, 3, 88, '#9a3a4a'])
  o.push([84, 88, 8, 8, '#c8704a'], [83, 87, 10, 2, '#a85a3a'], ...disc(88, 82, 5, '#3f7a5a'), ...disc(86, 79, 3, '#4f8a4f'))
  return boxes(o)
}
// the leaf symbol poster over the sound-wave one: cream paper, a red leaf swirl
const leafPoster = () => {
  const o = [[57, 29, 24, 30, '#e8e0c8'], [58, 30, 22, 28, '#f4ead2']]
  const L = '#c8402e'
  for (const [x, y, w, h] of [[63, 35, 12, 1], [74, 35, 1, 10], [64, 44, 11, 1], [63, 36, 1, 9], [66, 38, 6, 1], [71, 38, 1, 4], [66, 41, 6, 1], [66, 38, 1, 4], [68, 40, 2, 1], [74, 45, 1, 4], [75, 48, 2, 1], [62, 45, 2, 2], [60, 47, 3, 1]]) o.push([x, y, w, h, L])
  return boxes(o)
}
// instant ramen cups (white with a red band) on the shelf and on the desk; Gama-chan the frog wallet
const cup = (x, y) => [[x, y, 6, 7, '#f4f0e8'], [x, y + 2, 6, 2, '#c8402e'], [x - 1, y - 1, 8, 1, '#d4cede'], [x + 1, y + 5, 4, 1, '#ffd23f']]
const shelfCups = () => boxes([...cup(8, 66), ...cup(16, 66), ...cup(12, 59), ...cup(42, 36), ...cup(36, 37)])
const deskCups = () => boxes([...cup(124, 175), ...cup(131, 175), ...cup(127, 168)])
const gama = (x = 470, y = 865, p = 5) => outlined([[0, 3, 12, 6, '#5aa04a'], [1, 0, 4, 4, '#5aa04a'], [7, 0, 4, 4, '#5aa04a'], [2, 1, 2, 2, '#ffffff', 1], [8, 1, 2, 2, '#ffffff', 1], [3, 2, 1, 1, C.ink, 1], [8, 2, 1, 1, C.ink, 1],
  [2, 7, 8, 1, '#3a7a3a', 1], [1, 5, 10, 1, '#7ac06a', 1], [5, 3, 2, 1, '#3a7a3a', 1]], x, y, p)
const sheet = (lines = 3) => boxes([[38, 175, 30, 7, '#1d1a28'], [37, 175, 30, 6, '#fbf8f0'], ...Array.from({ length: lines }, (_, i) => [39, 176 + i * 2, [22, 25, 14][i % 3], 1, '#2e3a6a']), [40, 175, 1, 6, '#e8a0a0']])
const deskBook = (x = 70, col = '#c8402e') => boxes([[x, 178, 20, 4, col], [x, 178, 20, 1, '#fbf7ec'], [x + 1, 179, 18, 1, '#e4dccb'], [x, 181, 20, 1, '#1d1a28']])
const podPhone = () => boxes([[97, 178, 12, 4, '#605f71'], [98, 177, 10, 1, '#8d8b9c'], [99, 162, 8, 15, '#1a1424'], [100, 163, 6, 13, '#14243a'],
  [100, 168, 1, 2, C.mint], [101, 166, 1, 6, C.mintL], [102, 167, 1, 4, C.mint], [103, 165, 1, 8, C.mintL], [104, 167, 1, 4, C.mint], [105, 168, 1, 2, C.mintL], [101, 174, 4, 1, '#d8323c']])
const smoke = (cx, top) => boxes([...disc(cx, top + 8, 7, '#8d8b9c'), ...disc(cx - 8, top + 12, 5, '#a9a8bb'), ...disc(cx + 9, top + 11, 6, '#a9a8bb'), ...disc(cx + 2, top + 2, 5, '#c8c6d6'), ...disc(cx - 4, top + 6, 3, '#d4cede'), ...disc(cx + 6, top - 4, 3, '#a9a8bb')])
const puff = (cx, cy, r = 14, k = 0) => {
  const o = []
  const ring = [[0, 0, 1], [-0.7, 0.25, 0.62], [0.72, 0.2, 0.66], [-0.35, -0.55, 0.6], [0.4, -0.5, 0.58], [0, 0.6, 0.55], [-0.95, -0.15, 0.42], [0.98, -0.2, 0.44]]
  for (const [dx, dy, s] of ring) o.push(...disc(Math.round(cx + dx * r), Math.round(cy + dy * r + 2), Math.round(r * s), '#a9a8bb'))
  for (const [dx, dy, s] of ring) o.push(...disc(Math.round(cx + dx * r), Math.round(cy + dy * r), Math.round(r * s), '#e8e6f0'))
  for (const [dx, dy, s] of ring.slice(0, 5)) o.push(...disc(Math.round(cx + dx * r - r * 0.15 * s), Math.round(cy + dy * r - r * 0.18 * s), Math.round(r * s * 0.45), '#ffffff'))
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + k; o.push([Math.round(cx + Math.cos(a) * r * 1.5), Math.round(cy + Math.sin(a) * r * 1.3), 2, 2, '#e8e6f0']) }
  return o
}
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

// --- locations -------------------------------------------------------------------------------------------------------
// 1. the academy: blackboard with the leaf, three failed tests pinned to it, Iruka holding a fourth, Naruto at his desk
const failSheet = (x, y) => [[x, y, 18, 22, '#fbf8f0'], [x + 2, y + 3, 10, 1, '#9aa4c0'], [x + 2, y + 6, 12, 1, '#9aa4c0'], [x + 2, y + 9, 8, 1, '#9aa4c0'],
  ...[0, 1, 2, 3, 4, 5].flatMap((i) => [[x + 5 + i * 2, y + 7 + i * 2, 2, 2, C.red], [x + 15 - i * 2, y + 7 + i * 2, 2, 2, C.red]]), [x + 8, y - 1, 2, 2, '#d8323c']]
const academy = ({ eyes = 'wide', mouth = 'o', iruka = 'closed' } = {}) => [
  classroom(),
  boxes([[64, 22, 16, 14, '#f4ead2'], [66, 24, 12, 10, '#c8402e'], [68, 26, 8, 6, '#f4ead2'], [70, 28, 4, 2, '#c8402e'],
    ...failSheet(22, 54), ...failSheet(48, 50), ...failSheet(98, 56)]),
  Iruka({ x: 500, y: 600, p: 9, mode: 'paper', mouth: iruka, eyes: 'closed' }),
  Nar({ x: 240, y: 700, p: 10, mode: 'arms', eyes, mouth, sweat: true }),
  boxes([[10, 182, 124, 5, C.woodL], [10, 182, 124, 1, '#c89a65'], [12, 187, 120, 70, C.wood], [14, 192, 116, 2, '#7a4c2a'], [36, 177, 24, 6, '#fbf8f0'], [38, 178, 14, 1, '#9aa4c0'], [52, 177, 6, 6, '#d8323c']]),
]
// 2. a rooftop at sunset with the Hokage Rock: Naruto (thumbs-up) and the owl bringing the scroll
const roofSunset = ({ eyes = 'happy', mouth = 'grin' } = {}) => [
  boxes([...bands(['#f6d6a8', '#f6c08a', '#f2a07a', '#d8806e', '#a86a7e', '#7a5a7e'], -20, 160, -20, 190), ...disc(30, 70, 10, '#fff1c0'), ...disc(30, 70, 7, '#ffe7a8')]),
  boxes(hokageRock(-10, 66, 164, 30, ['#c8946a', '#9a6a4a', '#e0ac80', '#5a3a2a'])),
  boxes(konohaRoofs(-20, 176, 200, false, 11)),
  boxes([[-20, 176, 190, 80, '#8a3a2a'], ...Array.from({ length: 12 }, (_, i) => [-20, 180 + i * 7, 190, 2, '#6a2a20']), ...Array.from({ length: 24 }, (_, i) => [-20 + i * 8 + ((i % 2) * 4), 176, 1, 80, '#7a3224']), [-20, 174, 190, 3, '#5a2218']]),
  Nar({ x: 400, y: 588, p: 10, mode: 'thumb', eyes, mouth }),
  boxes([[18, 150, 14, 26, '#8a8a9e'], [18, 150, 14, 3, '#a9a8bb'], [20, 176, 2, 2, '#4a4a5a'], [28, 176, 2, 2, '#4a4a5a']]),
  Owl({ x: 13 * P, y: 130 * P, p: 6, eyes: 'open' }),
  boxes([[21, 141, 14, 4, '#f4ead2'], [20, 140, 2, 6, '#8a5a32'], [34, 140, 2, 6, '#8a5a32'], [24, 142, 9, 1, '#c8402e']]),
]
// 3. Naruto's flat (Timur's room layout): the Hokage Rock in the window, the leaf poster, ramen cups, Gama-chan on the desk
const room = ({ props = [], owl = 'open', day = false, smokeOn = false, gamaOn = true, ...o } = {}) => [
  bedroomNight({ lampOn: true }), konohaWindow(day), leafPoster(), shelfCups(), lampGlow(600, 840, 360, day ? 0.16 : 0.34),
  Nar({ x: 280, y: 700, p: 10, mode: 'write', ...o }), smokeOn ? smoke(72, 122) : null, deskFront({ y: DESK }), deskCups(),
  gamaOn ? gama(470, 865) : null,
  ...props.map((f) => f()),
  owl ? Owl({ x: 94 * P, y: 74 * P, p: 5, eyes: owl }) : null,
]
const band = (o = {}) => room({ mode: 'multi', phones: true, eyes: 'wide', sweat: true, mouth: 'open', props: [() => sheet(2), podPhone], owl: 'wide', gamaOn: false, ...o }).concat([gama(385, 865)])
// 4. the jutsu on the anime focus lines
const jutsu = (o = {}) => [focus(72, 108), Nar({ x: 248, y: 380, p: 14, mode: 'seal', eyes: 'fierce', mouth: 'shout', ...o })]
// 5. the training ground: grass, three wooden posts, trees; four Narutos in a row, poof
const training = () => {
  const o = [...bands(['#7fb0f0', '#a6c6f2', '#c3d1ef', '#e8e0d0'], -20, 140, -20, 190)]
  for (const [x, y] of [[10, 30], [96, 18], [60, 48], [120, 40]]) o.push([x, y, 18, 4, C.white], [x + 4, y - 3, 10, 3, C.white], [x + 2, y + 4, 14, 1, '#dfe8f8'])
  for (let x = -16; x < 170; x += 14) o.push(...disc(x, 128, 10, '#3f7a3a'), ...disc(x + 6, 122, 8, '#4f8a4a'))
  o.push([-20, 136, 190, 130, '#5a9a3a'])
  for (let y = 140; y < 270; y += 9) for (let x = -20 + ((y / 9) % 2) * 6; x < 170; x += 12) o.push([x, y, 3, 1, '#4a8a32'])
  for (const x of [34, 70, 106]) o.push([x, 104, 6, 34, '#8a5a32'], [x, 104, 6, 2, '#b07a45'], [x + 4, 106, 2, 32, '#6a4428'], [x - 1, 136, 8, 2, '#5a3a22'])
  return boxes(o)
}
const XS = [30, 182, 334, 486]
const line4 = ({ who = [0, 1, 2, 3], puffs = [], ...o } = {}) => [
  training(),
  ...who.map((i) => Nar({ x: XS[i], y: 600, p: 9, mode: 'seal', eyes: 'fierce', mouth: 'grin', ...o })),
  ...puffs.map(([i, r]) => boxes(puff(Math.round((XS[i] + 72) / 5), 145, r, i))),
]
// 6. the village library (reading clone)
const library = () => {
  const o = [[-20, -20, 190, 300, '#5a3e2a']]
  for (let x = -20; x < 170; x += 10) o.push([x, -20, 2, 230, '#64482f'])
  o.push([-20, 205, 190, 70, '#6e4a30'])
  for (let y = 210; y < 280; y += 8) o.push([-20, y, 190, 1, '#5a3a22'])
  o.push([6, 40, 132, 166, '#3a2418'], [9, 43, 126, 160, '#2a1a10'])
  let s = 9; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
  for (const sy of [80, 120, 160, 200]) {
    o.push([9, sy, 126, 3, '#8a5a32'])
    let x = 11
    while (x < 131) { const w = 3 + Math.floor(rnd() * 4), h = 22 + Math.floor(rnd() * 12); o.push([x, sy - h, w, h, ['#c8402e', '#e8d8b0', '#3f9a5a', '#e8a040', '#8a4a2a', '#d8c8a8', '#2e51a6'][Math.floor(rnd() * 7)]], [x, sy - h + 3, w, 1, '#fbf7ec']); x += w + (rnd() < 0.12 ? 4 : 0) }
  }
  o.push([60, 8, 24, 14, '#c8402e'], [62, 10, 20, 10, '#f2a541'], [70, 4, 4, 4, '#3a2418'])
  return boxes(o)
}
const cR = (o = {}) => [library(), glow(360, 600, 340, '#ffd23f', 0.2), Nar({ x: 264, y: 470, p: 12, mode: 'read', eyes: 'down', ...o })]
// 7. a night rooftop with the moon (listening clone with the podcast)
const roofNight = () => boxes([...bands(['#070820', '#0b0c26', '#101236', '#16184a', '#1d1e56'], -20, 200, -20, 190), ...stars(70, -10, -10, 160, 160, 17),
  ...disc(110, 46, 16, '#22245e'), ...disc(110, 46, 12, C.cream), ...disc(106, 42, 3, '#f0dca8'), ...disc(114, 50, 2, '#f0dca8'),
  ...hokageRock(-10, 108, 164, 18, ['#2e2840', '#22203a', '#3a3450', '#141224']), ...konohaRoofs(-20, 184, 200, true, 21),
  [-20, 184, 190, 80, '#3a2030'], ...Array.from({ length: 10 }, (_, i) => [-20, 188 + i * 8, 190, 2, '#2a1424']), [-20, 182, 190, 3, '#2a1020']])
const cL = (o = {}) => [roofNight(), glow(360, 820, 240, '#5d99ea', 0.2), Nar({ x: 280, y: 660, p: 10, mode: 'podcast', sitLegs: true, phones: true, eyes: 'closed', mouth: 'smile', ...o })]
// 8. writing clone at the desk
const cW = (o = {}) => room({ eyes: 'down', props: [() => sheet(3), () => deskBook(70, '#3f9a5a')], owl: null, gamaOn: false, ...o })
// 9. Ichiraku Ramen: the noren curtain, a red lantern, the counter with two steaming bowls; Naruto and Iruka on the stools
const ichirakuSet = () => {
  const o = [...bands(['#0b0c26', '#101236', '#16184a', '#1d1e56'], -20, 120, -20, 190), ...konohaRoofs(-20, 120, 200, true, 5)]
  o.push([-20, 30, 190, 150, '#8a5a32'])
  for (let x = -20; x < 170; x += 12) o.push([x, 30, 1, 150, '#7a4c2a'])
  o.push([96, 70, 36, 24, '#3a3a50'], [98, 72, 32, 20, '#2a2a3a'], ...disc(114, 68, 4, '#e8e6f0'), [92, 94, 44, 4, '#605f71'])
  o.push([10, 60, 30, 34, '#f4ead2'], [12, 64, 20, 2, '#8a7a5a'], [12, 70, 24, 2, '#8a7a5a'], [12, 76, 16, 2, '#8a7a5a'], [12, 82, 22, 2, '#8a7a5a'])
  o.push([-20, 12, 190, 5, '#5a3a22'])
  for (let x = -14; x < 170; x += 26) o.push([x, 17, 22, 30, '#f4f0e8'], [x, 41, 22, 6, '#c8402e'], [x + 3, 22, 16, 1, '#d4cede'])
  o.push([60, 40, 2, 8, '#2a1a10'], ...disc(61, 56, 8, '#c8402e'), ...disc(61, 56, 5, '#f2a541'), [57, 47, 9, 2, '#2a1a10'], [57, 64, 9, 2, '#2a1a10'])
  return boxes(o)
}
const bowl = (x) => [[x, 168, 22, 8, '#c8402e'], [x - 1, 166, 24, 3, '#f4f0e8'], [x + 2, 165, 18, 2, '#ffd23f'], [x + 3, 164, 3, 1, '#f08a9a'], [x + 12, 164, 4, 1, '#3f9a5a'], [x + 18, 150, 1, 18, '#c8a878'], [x + 20, 150, 1, 18, '#c8a878']]
const steam = (x) => [[x + 6, 152, 2, 6, '#ffffff'], [x + 11, 147, 2, 8, '#f4f0e8'], [x + 15, 153, 2, 5, '#ffffff']]
const ichiraku = ({ nar = {}, iru = {}, hat = false } = {}) => [
  ichirakuSet(), glow(360, 700, 420, '#ffd88a', 0.3),
  Nar({ x: 120, y: 700, p: 10, mode: 'talk', mouth: 'open', eyes: 'side', hat, ...nar }),
  Iruka({ x: 430, y: 700, p: 10, mode: 'counter', mouth: 'smile', eyes: 'open', ...iru }),
  boxes([[-20, 176, 190, 5, '#c08a55'], [-20, 176, 190, 1, '#d8a870'], [-20, 181, 190, 80, '#6e4628'], ...Array.from({ length: 10 }, (_, i) => [-20 + i * 20, 181, 1, 80, '#5e3a20']),
    ...bowl(22), ...steam(22), ...bowl(92), ...steam(92)]),
]
// 10. Shikamaru's hill: clouds over the grass, Shikamaru with his hands behind his head
const hill = (o = {}) => {
  const bg = [...bands(['#5d99ea', '#7fb0f0', '#a6c6f2', '#c3d1ef'], -20, 170, -20, 190)]
  for (const [x, y, r] of [[20, 40, 9], [34, 36, 12], [50, 42, 8], [96, 24, 10], [112, 20, 13], [128, 26, 9], [70, 84, 8], [84, 80, 11], [100, 86, 7]]) bg.push(...disc(x, y, r, C.white), ...disc(x, y + Math.round(r / 2), Math.round(r * 0.8), '#dfe8f8'))
  bg.push(...disc(72, 236, 120, '#5a9a3a'), ...disc(72, 236, 112, '#62a440'))
  for (let y = 130; y < 260; y += 9) for (let x = -20 + ((y / 9) % 2) * 6; x < 170; x += 12) bg.push([x, y, 3, 1, '#4a8a32'])
  return [boxes(bg), Shika({ x: 280, y: 640, p: 10, ...o })]
}
// 11. the IELTS centre: exam room (examiner, Naruto from the back / Naruto in front), the hall door with the invigilator
const examA = ({ mouth = 'closed', eyes = 'open' } = {}) => [examRoom(), Examiner({ x: 280, y: 640, p: 10, mouth, eyes }), examProps(), NarBack({ x: -30, y: 930, p: 18 })]
const examB = (o = {}) => [examRoom(), Nar({ x: 280, y: 640, p: 10, mode: 'arms', ...o }), examProps(170, true), ExaminerBack({ x: 470, y: 930, p: 18 })]
const door = ({ who = [0, 1, 2, 3], puffs = [], inv = 'open', ...o } = {}) => [
  examHall(),
  ...who.map((i) => Nar({ x: 30 + i * 128, y: 700, p: 8, eyes: i === 1 ? 'open' : 'side', mouth: 'smile', ...o })),
  Invigilator({ x: 560, y: 661, p: 9, mouth: inv }),
  ...puffs.map((i) => boxes(puff(Math.round((30 + i * 128 + 64) / 5), 166, 15, i))),
]
// 12. the night over Konoha for the results, the owl close-up with its own leaf headband
const sky = () => [boxes([...bands(['#070820', '#0b0c26', '#101236', '#16184a', '#1d1e56'], 0, 256, 0, 144), ...stars(90, 0, 0, 144, 200, 31)]), boxes(disc(126, 18, 13, '#22245e')), boxes(disc(126, 18, 10, C.cream)),
  boxes(hokageRock(-10, 168, 164, 20, ['#1e1a30', '#161428', '#262238', '#0c0a18'])), boxes(konohaRoofs(-20, 256, 200, true, 9))]
const owlClose = (eyes) => [
  boxes([[0, 0, 150, 260, '#14153a'], ...stars(60, 0, 0, 144, 150, 21)]),
  boxes(disc(72, 70, 40, C.cream)), boxes(disc(62, 60, 7, '#f0dca8')), boxes(disc(86, 84, 5, '#f0dca8')),
  boxes([...hokageRock(-10, 150, 164, 16, ['#1e1a30', '#161428', '#262238', '#0c0a18']), ...konohaRoofs(-20, 260, 200, true, 4)]),
  boxes([[-10, 178, 170, 9, '#4a2e1c'], [-10, 177, 170, 2, '#6a4428'], [-10, 186, 170, 2, '#3a2418']]),
  Owl({ x: 216, y: 178 * P - 20 * 12, p: 12, eyes }),
  boxes([[2, 4, 12, 2, BAND], [5, 4, 6, 2, PLATE], [5, 4, 6, 1, PLATEL], [7, 4, 2, 1, LEAF], [6, 5, 1, 1, LEAF], [9, 5, 1, 1, LEAF], [14, 5, 2, 1, BANDD], [15, 6, 1, 3, BANDD]], 216, 178 * P - 20 * 12, 12),
]

export const PLATES = {
  hook: academy(), hook_b: academy({ eyes: 'closed' }), hook_x: academy({ eyes: 'x', mouth: 'wavy' }),
  stake: roofSunset(), stake_t: roofSunset({ eyes: 'happy', mouth: 'shout' }), stake_b: roofSunset({ eyes: 'closed', mouth: 'grin' }),
  day0: room({ day: true, mode: 'arms', eyes: 'wide', mouth: 'o', sweat: true }), day0_b: room({ day: true, mode: 'arms', eyes: 'closed', mouth: 'o', sweat: true }),
  plan: room({ day: true, mode: 'arms', eyes: 'fierce', mouth: 'grin' }),
  band: band(), band_t: band({ mouth: 'wide' }), band_c: band({ mouth: 'closed' }), band_b: band({ eyes: 'closed', mouth: 'open' }),
  fried: room({ mode: 'arms', eyes: 'x', mouth: 'wavy', bags: true, smokeOn: true, phones: true, owl: 'sad', props: [() => sheet(1), () => deskBook(70)] }),
  fried_b: room({ mode: 'arms', eyes: 'closed', mouth: 'wavy', bags: true, smokeOn: true, phones: true, owl: 'sad', props: [() => sheet(1), () => deskBook(70)] }),
  idea: room({ mode: 'arms', eyes: 'fierce', mouth: 'grin', owl: 'wide' }),
  jutsu: jutsu({ mouth: 'flat', eyes: 'closed' }), jutsu_s: jutsu(), jutsu_s2: jutsu({ mouth: 'wide' }),
  solo: line4({ who: [1] }), poof: line4({ who: [1], puffs: [[0, 16], [2, 16], [3, 16]] }), poof2: line4({ puffs: [[0, 10], [2, 10], [3, 10]] }),
  clones: line4(), clones_b: line4({ eyes: 'closed' }), clones_h: line4({ eyes: 'happy', mouth: 'smile' }),
  cR: cR(), cR_b: cR({ eyes: 'closed' }), cR_h: cR({ eyes: 'happy', mouth: 'smile' }), cR_w: cR({ eyes: 'wide', mouth: 'o' }),
  cL: cL(), cL_b: cL({ eyes: 'happy' }), cL_w: cL({ eyes: 'wide', mouth: 'o' }),
  cW: cW(), cW_b: cW({ eyes: 'closed' }), cW_h: cW({ eyes: 'happy', mouth: 'smile' }),
  cS: ichiraku(), cS_t: ichiraku({ nar: { mouth: 'wide' } }), cS_c: ichiraku({ nar: { mouth: 'closed' } }), cS_q: ichiraku({ nar: { eyes: 'wide', mouth: 'o', sweat: true }, iru: { mouth: 'closed' } }),
  cS_h: ichiraku({ nar: { eyes: 'happy', mouth: 'grin' }, iru: { eyes: 'happy', mouth: 'smile' } }),
  orig: room({ mode: 'arms', eyes: 'happy', mouth: 'grin' }), orig_b: room({ mode: 'arms', eyes: 'closed', mouth: 'grin' }),
  orig_f: room({ day: true, mode: 'arms', eyes: 'fierce', mouth: 'smile' }), orig_fb: room({ day: true, mode: 'arms', eyes: 'closed', mouth: 'smile' }),
  mockA: examA(), mockA_t: examA({ mouth: 'open' }),
  mockB: examB({ eyes: 'wide', mouth: 'o', sweat: true }), mockB_t: examB({ eyes: 'side', mouth: 'open', sweat: true }), mockB_b: examB({ eyes: 'closed', mouth: 'o', sweat: true }),
  shika: hill({ eyes: 'up', mouth: 'flat' }), shika_t: hill({ eyes: 'half', mouth: 'open' }), shika_c: hill({ eyes: 'half', mouth: 'flat' }), shika_b: hill({ eyes: 'closed', mouth: 'flat' }),
  examB: examB({ eyes: 'open', mouth: 'smile' }), examB_t: examB({ eyes: 'open', mouth: 'open' }), examB_b: examB({ eyes: 'closed', mouth: 'smile' }),
  door: door(), door_poof: door({ who: [1], puffs: [0, 2, 3] }), door1: door({ who: [1], eyes: 'happy', mouth: 'grin', inv: 'smile' }),
  end: ichiraku({ hat: true, nar: { mode: 'thumb', eyes: 'happy', mouth: 'grin' }, iru: { eyes: 'happy', mouth: 'smile' } }),
  end_b: ichiraku({ hat: true, nar: { mode: 'thumb', eyes: 'closed', mouth: 'grin' }, iru: { eyes: 'happy', mouth: 'smile' } }),
  sky: sky(), owl_open: owlClose('open'), owl_wink: owlClose('wink'),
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
