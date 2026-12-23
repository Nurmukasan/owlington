// essay-400 — «Что будет, если написать эссе на 400 слов вместо 250?»: the computer test room (the monitor faces him) and his winter room.
// (Shares the library with home-60.) home-60 — «Что будет, если 60 дней говорить по-английски даже дома?» (announced at the end of phone-60 and six-2). The improved
// Timur at home in winter: his room with snow behind the window, the kitchen with mom (snow in the kitchen window too), the
// bathroom mirror, the mock Speaking. Below: the older library of helpers kept from year-1.
// Universe #10 — "60 days, all four parts, the optimal way, no magic". Classic Timur backdrops (the same room, exam room as every
// episode) with the time of day made logical: dawn window + lamp off for the morning writing, daylight for the afternoon, night + lamp for
// the evening words; the owl sleeps on the sill in the daytime and is awake at night. Props: a full-test timer, the 30-essay stack, a phone
// recording on a mini tripod, a wall clock at 9:00; Margaret (the Edinburgh teacher) on the video call; Timur asleep in bed;
// two AI pixel backgrounds (the park, the test centre) with code sprites on top. Rendered at 2x and used as stills.
import { W, H, C, P, boxes, outlined, sprite } from './lib.jsx'
import { Owl, Examiner, ExaminerBack, Margaret, Teacher, Person, personParts } from './chars.jsx'
import { bedroomNight, deskFront, lampGlow, disc, stars, bands, skyline, schoolDay, classroom, classDesks, examHall } from './sets.jsx'
import { examRoom, examProps, laptopBack, clubHall, bathroom, mirrorInside, phoneTripod } from './sets2.jsx'
import { margaretRoom, margaretProps, paper, dayWindow } from './sets3.jsx'
import { kitchen, busInside, busSeats, crossroad, busAway, library, parkBench, benchBack, benchSeat, balcony, railing, cafe, cafeTable, testCentre, closedGlass } from './sets4.jsx'
import { cbtRoom, cbtDeskTop, monitorBack, pcTower, paperHand, pencilUp } from './sets5.jsx'
import { roomAutumn, stringLights, deskFront2, lampGlow2, libraryV2, libraryRays, libTable, libLampGlow, streetRain, streetGlow, sheetBg, laptopHome, phoneStand, notebook, nightShade, warmWindow } from './sets6.jsx'
import { busStopStreet } from './sets2.jsx'

const HAIR = '#5a3a22', HAIRL = '#7a5232', SKIN = '#f2c29b', SKIND = '#d99a74'
const MOUTH = '#7a2e2a', TEETH = '#fff7ee', TONGUE = '#e8707e'
const BAND = '#2e3a8a', BANDD = '#1d2660', PLATE = '#c8c6d6', PLATEL = '#eeeef6'

function face({ eyes = 'open', mouth = 'closed', ink = C.ink, lip = '#b0604f', x = 0 }) {
  const o = []
  const E = (dx) => {
    if (eyes === 'none') return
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

// the improved face (year-1): 2x2 eyes with a white highlight, eyebrows that act, a nose shadow; the same mouths as face()
function face2({ eyes = 'open', mouth = 'closed', brows = 'none', ink = '#24140e' }) {
  const o = [], BR = '#4a2e1c'
  const E = (x0) => {
    if (eyes === 'closed') o.push([x0, 8, 2, 1, ink, 1])
    else if (eyes === 'happy') o.push([x0 - 1, 8, 1, 1, ink, 1], [x0, 7, 2, 1, ink, 1], [x0 + 2, 8, 1, 1, ink, 1])
    else if (eyes === 'wide') o.push([x0, 6, 2, 3, '#ffffff', 1], [x0, 7, 2, 2, ink, 1], [x0, 7, 1, 1, '#ffffff', 1])
    else if (eyes === 'down') o.push([x0, 8, 2, 1, ink, 1], [x0, 7, 2, 1, '#ecb58f', 1])
    else if (eyes === 'side') o.push([x0 + 1, 7, 1, 2, ink, 1])
    else if (eyes === 'fierce') o.push([x0, 7, 2, 2, ink, 1], [x0 + 1, 7, 1, 1, '#ffffff', 1])
    else o.push([x0, 7, 2, 2, ink, 1], [x0, 7, 1, 1, '#ffffff', 1])
  }
  E(4); E(9)
  if (brows === 'worried') o.push([4, 6, 1, 1, BR, 1], [5, 5, 1, 1, BR, 1], [10, 6, 1, 1, BR, 1], [9, 5, 1, 1, BR, 1])
  else if (brows === 'fierce') o.push([4, 5, 1, 1, BR, 1], [5, 6, 1, 1, BR, 1], [10, 5, 1, 1, BR, 1], [9, 6, 1, 1, BR, 1])
  else if (brows === 'up') o.push([4, 5, 2, 1, BR, 1], [9, 5, 2, 1, BR, 1])
  return [...o, ...face({ eyes: 'none', mouth, ink })]
}

// Timur, front. ninja: the clone-era suit (orange + black shoulders, orange trousers, blue sandals) and the headband;
// band: the headband alone (worn as a souvenir at the end).
// modes: stand | arms | write | gesture | sit | podcast (phone in both hands) | read (open book in both hands) |
//        multi (an open book up in his left hand, the pen in the right) | seal (the shadow-clone hand sign at the chest)
function timPartsOld({ mode = 'stand', mouth = 'closed', eyes = 'open', phones = false, sweat = false, bags = false, blush = false, ninja = false, band = false, smoke = false } = {}) {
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
  if (mode === 'type') {
    // at the keyboard: the sleeves only, the hands are drawn over the keyboard (typeHands, huntHands, pencilHands)
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red])
  } else if (mode === 'poke') {
    // the left arm (screen right) is drawn over the monitor (pokeArm), the right sleeve hangs down
    parts.push([1, 13, 2, 7, red])
  } else if (mode === 'pencil') {
    // writing with a yellow pencil (the paper habit)
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 5, red], [2, 19, 4, 2, SKIN], [11, 17, 3, 2, red], [10, 18, 3, 2, SKIN], [9, 15, 1, 4, '#ffd23f'], [9, 14, 1, 1, '#f08a9a'], [9, 19, 1, 1, '#2a1c18'])
  } else if (mode === 'write') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 5, red], [2, 19, 4, 2, SKIN], [11, 17, 3, 2, red], [10, 18, 3, 2, SKIN], [9, 15, 1, 4, '#2e51a6'], [9, 14, 1, 1, '#f4f0e8'])
  } else if (mode === 'arms') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN])
  } else if (mode === 'podcast') {
    // a phone held in both hands at the chest, its screen to us: a green waveform (the podcast)
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#14243a', 1],
      [6, 17, 1, 1, C.mint, 1], [7, 16, 1, 3, C.mintL, 1], [8, 15, 1, 5, C.mint, 1], [9, 16, 1, 3, C.mintL, 1], [7, 14, 2, 1, '#605f71', 1])
  } else if (mode === 'phone') {
    // the phone in both hands at the chest, standing: its glowing screen towards us
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#9fd3ff', 1], [6, 15, 4, 1, '#dceaf6', 1], [7, 14, 2, 1, '#605f71', 1])
    legs()
  } else if (mode === 'cards') {
    // the phone in both hands at the chest, a flashcard on the screen (spaced-repetition app)
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#f4f0e8', 1],
      [6, 16, 3, 1, '#2e3a6a', 1], [6, 18, 2, 1, '#c8402e', 1], [7, 14, 2, 1, '#605f71', 1])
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
    // sitting: hands on the knees, the shins hanging down in front of the seat, shoes on the ground
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN], [4, 21, 8, 3, pants], [4, 24, 3, 6, pants], [9, 24, 3, 6, pants], [3, 30, 4, 2, shoe], [9, 30, 4, 2, shoe])
  } else {
    parts.push([5, 17, 6, 2, redD, 1], [1, 12, 2, 8, red], [13, 12, 2, 8, red], [1, 20, 2, 2, SKIN], [13, 20, 2, 2, SKIN]); legs()
  }
  return parts
}

function timParts({ mode = 'stand', mouth = 'closed', eyes = 'open', brows = 'none', phones = false, sweat = false, bags = false, blush = false, ninja = false, band = false, smoke = false } = {}) {
  const red = ninja ? '#f07a1a' : C.red, redD = ninja ? '#2a2a3a' : C.redD, shade = ninja ? '#d0600e' : '#b82a34', hi = ninja ? '#ff9a3a' : '#e8505a', pocket = ninja ? '#d0600e' : '#c02e38'
  const pants = ninja ? '#f07a1a' : '#3657a8', pantsD = ninja ? '#c85a10' : '#253d78', shoe = ninja ? '#2e51a6' : C.white
  const parts = [
    [3, 1, 10, 5, HAIR], [2, 3, 1, 5, HAIR], [13, 3, 1, 4, HAIR],
    [3, 4, 10, 7, SKIN], [2, 7, 1, 2, SKIN], [13, 7, 1, 2, SKIN], [2, 8, 1, 1, SKIND, 1], [13, 8, 1, 1, SKIND, 1],
    [3, 2, 10, 3, HAIR], [3, 5, 3, 1, HAIR, 1], [8, 5, 4, 1, HAIR, 1], [4, 1, 6, 1, '#8a5a34', 1], [9, 2, 3, 1, HAIRL, 1], [4, 2, 2, 1, HAIRL, 1],
    ...face2({ eyes, mouth, brows }),
    [3, 9, 1, 1, '#f0a08a', 1], [12, 9, 1, 1, '#f0a08a', 1],
    [7, 11, 2, 1, SKIND],
    [3, 12, 10, 9, red], [2, 12, 1, 2, redD], [13, 12, 1, 2, redD], [4, 12, 8, 1, redD, 1],
    [6, 13, 1, 4, '#f4f0e8', 1], [9, 13, 1, 4, '#f4f0e8', 1], [6, 17, 1, 1, '#c8c6d6', 1], [9, 17, 1, 1, '#c8c6d6', 1],
    [11, 13, 2, 8, shade, 1], [3, 13, 1, 8, hi, 1], [5, 18, 6, 1, redD, 1], [5, 19, 6, 2, pocket, 1],
    [4, 4, 9, 1, '#e8b08c', 1],
  ]
  if (ninja) parts.push([3, 12, 3, 2, redD, 1], [10, 12, 3, 2, redD, 1], [6, 12, 4, 1, C.white, 1], [7, 13, 2, 5, C.white, 1], [7, 13, 1, 5, '#d4cede', 1])
  if (ninja || band) parts.push([2, 3, 12, 2, BAND], [5, 3, 6, 2, PLATE, 1], [5, 3, 6, 1, PLATEL, 1], [6, 4, 1, 1, '#605f71', 1], [9, 4, 1, 1, '#605f71', 1], [7, 4, 2, 1, '#8d8b9c', 1],
    [14, 4, 2, 1, BANDD], [15, 5, 1, 3, BANDD])
  if (phones) parts.push([3, -1, 10, 2, '#2e2a3c'], [4, -1, 6, 1, '#4a4660', 1], [2, 0, 2, 2, '#2e2a3c'], [12, 0, 2, 2, '#2e2a3c'], [1, 5, 2, 5, '#2e2a3c'], [13, 5, 2, 5, '#2e2a3c'], [1, 6, 1, 3, C.mint, 1], [14, 6, 1, 3, C.mint, 1], [2, 5, 1, 1, '#605f71', 1], [13, 5, 1, 1, '#605f71', 1])
  if (blush) parts.push([3, 9, 2, 1, '#f07a7a', 1], [11, 9, 2, 1, '#f07a7a', 1])
  if (sweat) parts.push([14, 3, 1, 2, '#9fd3ff'], [14, 5, 1, 1, '#ffffff', 1])
  if (bags) parts.push([4, 9, 2, 1, '#a0708a', 1], [10, 9, 2, 1, '#a0708a', 1])
  const legs = () => parts.push([4, 21, 8, 7, pants], [7, 23, 1, 5, pantsD, 1], [4, 21, 8, 1, '#2a4890', 1], [3, 28, 4, 2, shoe], [9, 28, 4, 2, shoe], [3, 29, 4, 1, '#c8c6d6', 1], [9, 29, 4, 1, '#c8c6d6', 1])
  if (mode === 'umbrella') {
    parts.push([1, 13, 2, 7, red], [2, 19, 3, 2, SKIN], [13, 12, 2, 3, red], [14, 10, 2, 3, red], [14, 8, 2, 2, SKIN], [15, -2, 1, 10, '#2e2a3c', 1], [15, 9, 1, 2, '#2e2a3c', 1])
    const can = [[11, -8, 9], [8, -7, 15], [6, -6, 19], [5, -5, 21], [4, -4, 23]]
    can.forEach(([x, y, w]) => { for (let q = 0; q < w; q++) parts.push([x + q, y, 1, 1, ((x + q) >> 1) % 2 ? '#2e3a8a' : '#4a5cc0', 1]) })
    parts.push([4, -4, 23, 1, '#22297a', 1], [15, -9, 1, 1, '#2e2a3c', 1], [4, -3, 1, 1, '#22297a', 1], [10, -3, 1, 1, '#22297a', 1], [15, -3, 1, 1, '#22297a', 1], [20, -3, 1, 1, '#22297a', 1], [26, -3, 1, 1, '#22297a', 1])
    legs()
  } else if (mode === 'type') {
    // at the keyboard: the sleeves only, the hands are drawn over the keyboard (typeHands, huntHands, pencilHands)
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red])
  } else if (mode === 'poke') {
    // the left arm (screen right) is drawn over the monitor (pokeArm), the right sleeve hangs down
    parts.push([1, 13, 2, 7, red])
  } else if (mode === 'pencil') {
    // writing with a yellow pencil (the paper habit)
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 5, red], [2, 19, 4, 2, SKIN], [11, 17, 3, 2, red], [10, 18, 3, 2, SKIN], [9, 15, 1, 4, '#ffd23f'], [9, 14, 1, 1, '#f08a9a'], [9, 19, 1, 1, '#2a1c18'])
  } else if (mode === 'write') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 5, red], [2, 19, 4, 2, SKIN], [11, 17, 3, 2, red], [10, 18, 3, 2, SKIN], [9, 15, 1, 4, '#2e51a6'], [9, 14, 1, 1, '#f4f0e8'])
  } else if (mode === 'arms') {
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN])
  } else if (mode === 'podcast') {
    // a phone held in both hands at the chest, its screen to us: a green waveform (the podcast)
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#14243a', 1],
      [6, 17, 1, 1, C.mint, 1], [7, 16, 1, 3, C.mintL, 1], [8, 15, 1, 5, C.mint, 1], [9, 16, 1, 3, C.mintL, 1], [7, 14, 2, 1, '#605f71', 1])
  } else if (mode === 'phone') {
    // the phone in both hands at the chest, standing: its glowing screen towards us
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#9fd3ff', 1], [6, 15, 4, 1, '#dceaf6', 1], [7, 14, 2, 1, '#605f71', 1])
    legs()
  } else if (mode === 'cards') {
    // the phone in both hands at the chest, a flashcard on the screen (spaced-repetition app)
    parts.push([1, 13, 2, 5, red], [13, 13, 2, 5, red], [2, 17, 3, 3, SKIN], [11, 17, 3, 3, SKIN], [5, 14, 6, 7, '#1a1424'], [6, 15, 4, 5, '#f4f0e8', 1],
      [6, 16, 3, 1, '#2e3a6a', 1], [6, 18, 2, 1, '#c8402e', 1], [7, 14, 2, 1, '#605f71', 1])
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
    // sitting: hands on the knees, the shins hanging down in front of the seat, shoes on the ground
    parts.push([1, 13, 2, 7, red], [13, 13, 2, 7, red], [2, 19, 4, 2, SKIN], [10, 19, 4, 2, SKIN], [4, 21, 8, 3, pants], [4, 24, 3, 6, pants], [9, 24, 3, 6, pants], [3, 30, 4, 2, shoe], [9, 30, 4, 2, shoe])
  } else {
    parts.push([5, 17, 6, 2, redD, 1], [1, 12, 2, 8, red], [13, 12, 2, 8, red], [1, 20, 2, 2, SKIN], [13, 20, 2, 2, SKIN]); legs()
  }
  return parts
}
const Tim = ({ x, y, p = P, ...o }) => outlined(timParts(o), x, y, p)
const TimOld = ({ x, y, p = P, ...o }) => outlined(timPartsOld(o), x, y, p)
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

// --- props --------------------------------------------------------------------------------------------------------
// 3x5 pixel digits for the timer and the clock
const DIG = { '0': ['111', '101', '101', '101', '111'], '1': ['010', '110', '010', '010', '111'], '2': ['111', '001', '111', '100', '111'], '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'], '5': ['111', '100', '111', '001', '111'], '6': ['111', '100', '111', '101', '111'], '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'], '9': ['111', '101', '111', '001', '111'], ':': ['0', '1', '0', '1', '0'] }
const digits = (s, x, y, col) => { const o = []; let cx = x; for (const ch of s) { const g = DIG[ch]; g.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') o.push([cx + rx, y + ry, 1, 1, col]) })); cx += g[0].length + 1 } return o }
// the full-test timer on the desk, right of his hands (2:45 = the whole exam; 0:00 = time is up)
const timer = (t = '2:45') => boxes([[94, DESK - 13, 17, 13, '#1d1a28'], [95, DESK - 12, 15, 9, '#2a0f14'], ...digits(t, 96, DESK - 10, '#ff4a4a'), [96, DESK - 2, 13, 1, '#3a3850'], [99, DESK - 15, 9, 2, '#605f71']])
// thirty essays stacked at the far left of the desk (clear of his face), none of them marked
const essayStack = () => {
  const o = []
  for (let k = 0; k < 30; k++) { const dx = (k * 7) % 3 - 1; o.push([5 + dx, DESK - 2 - k, 28, 1, k % 2 ? '#f4f0e8' : '#e4dccb']) }
  o.push([4, DESK - 33, 30, 1, '#c8c0b0'], [7, DESK - 33, 14, 1, '#9aa4c0'])
  return boxes(o)
}
// a marked essay lying next to the new one (red lines = Margaret's comments)
const markedSheet = () => boxes([[73, DESK - 3, 24, 4, '#1d1a28'], [72, DESK - 4, 24, 4, '#fbf8f0'], [74, DESK - 3, 16, 1, '#2e3a6a'], [75, DESK - 2, 6, 1, '#d8323c'], [83, DESK - 2, 8, 1, '#d8323c'], [92, DESK - 4, 3, 3, '#d8323c']])
// the thick official Cambridge practice-test book, open on the desk right of his hands, and a magnifier held over it
const redBook = () => boxes([[70, DESK - 5, 28, 5, '#1d1a28'], [70, DESK - 6, 28, 5, '#9e1f2c'], [71, DESK - 7, 12, 2, '#fbf7ec'], [85, DESK - 7, 12, 2, '#f4efe2'], [83, DESK - 7, 2, 2, '#6a1420'], [72, DESK - 7, 8, 1, '#9aa8c8'], [86, DESK - 7, 8, 1, '#9aa8c8']])
const magnifier = () => boxes([...disc(80, DESK - 16, 5, '#2e2a3c'), ...disc(80, DESK - 16, 4, '#bfe3ff'), [78, DESK - 18, 2, 1, '#ffffff'], [84, DESK - 12, 2, 2, '#2e2a3c'], [86, DESK - 10, 2, 2, '#5a3a22'], [88, DESK - 8, 2, 2, '#5a3a22']])
// the phone on a mini tripod, recording him (REC) or playing it back (waveform)
const recPhone = (mode = 'rec') => boxes([[44, DESK - 2, 10, 2, '#2e2a3c'], [48, DESK - 8, 2, 6, '#2e2a3c'], [45, DESK - 4, 1, 3, '#2e2a3c'], [52, DESK - 4, 1, 3, '#2e2a3c'],
  [42, DESK - 26, 14, 18, '#1a1424'], [43, DESK - 25, 12, 16, '#14243a'],
  ...(mode === 'rec' ? [[44, DESK - 24, 3, 3, '#ff4a4a'], [48, DESK - 23, 6, 1, '#f4f0e8']] : [[44, DESK - 18, 1, 3, C.mint], [46, DESK - 20, 1, 7, C.mintL], [48, DESK - 19, 1, 5, C.mint], [50, DESK - 21, 1, 9, C.mintL], [52, DESK - 18, 1, 3, C.mint]])])
// a round wall clock at nine o'clock (left wall, under the shelves)
const clock9 = () => boxes([...disc(12, 94, 8, '#2e2a3c'), ...disc(12, 94, 7, '#f4f0e8'), [12, 88, 1, 6, '#1d1a28'], [7, 94, 6, 1, '#1d1a28'], [12, 94, 1, 1, '#c8402e'], [12, 87, 1, 1, '#c8402e'], [5, 94, 1, 1, '#c8402e'], [19, 94, 1, 1, '#c8402e'], [12, 101, 1, 1, '#c8402e']])

// --- the room: Timur at the desk, the owl on the sill. Time of day: dawn (morning writing, the lamp off), day, night (lamp on) -----------
const room = ({ win = 'night', props = [], owl = 'open', ...o } = {}) => {
  const lit = win === 'night'
  return [null,
    bedroomNight(), win === 'dawn' ? dawn() : win === 'day' ? dayWindow() : null,
    lit ? lampGlow(600, 840, 360, 0.34) : glow(560, 300, 420, '#fff1c9', win === 'dawn' ? 0.16 : 0.12),
    Tim({ x: 280, y: 700, p: 10, mode: 'write', ...o }), deskFront({ y: DESK, lit }),
    ...props.map((f) => f()),
    owl ? Owl({ x: 94 * P, y: 74 * P, p: 5, eyes: owl }) : null,
  ]
}
// the owl cosplaying Jotaro (the user: «пусть сова будет закосплеен под джотаро»): a black peaked school cap with a gold emblem
// and a visor over the brow (owl rows -2..4), a black school coat over the wings with a high stiff collar standing up beside the
// cheeks, open on the light chest, a gold chain on the right lapel (owl rows 9..18, one pixel wider than the owl on each side)
const JO_PAL = { o: '#0c0a10', c: '#17171f', h: '#34344a', e: '#ffd23f', E: '#c8902a', v: '#0b0b12', V: '#40405a', k: '#191b29', K: '#3c4262', g: '#ffc83a' }
const JO_CAP = ['...ohhhhhhhho...', '..occcccccccco..', '..occcceecccco..', '...occcEEccco...', '...occcccccco...', '..oVVVVVVVVVVo..', '..ovvvvvvvvvvo..']
const JO_COAT = ['KK..............KK', 'kkK............Kkk', 'kkkK..........Kkkk', 'kkkkK........Kgkkk', 'kkkkK........Kkgkk', 'kkkkK........Kkgkk',
  'kkkkK........Kgkkk', 'kkkkK........Kkkkk', '.kkkK........Kkkk.', '..kkK........Kkk..']
const owlJo = ({ x, y, p, eyes = 'squint' }) => [Owl({ x, y, p, eyes }), sprite(JO_COAT, JO_PAL, x - p, y + 9 * p, p), sprite(JO_CAP, JO_PAL, x, y - 2 * p, p)]
// Timur asleep in bed (seen from the foot of the bed): head on the pillow, the blanket up to his chest; night, the owl awake on the sill
const bedSet = () => boxes([
  [8, 140, 128, 22, '#5a3a22'], [10, 142, 124, 18, '#6e4628'], [12, 144, 120, 2, '#8a5a32'], [6, 134, 6, 90, '#4a2e1c'], [132, 134, 6, 90, '#4a2e1c'], [6, 132, 6, 3, '#8a5a32'], [132, 132, 6, 3, '#8a5a32'],
  [44, 150, 56, 22, '#e8e4f0'], [44, 150, 56, 4, '#ffffff'], [46, 168, 52, 4, '#c8c4d8'],
])
const blanket = () => boxes([
  [8, 178, 128, 44, '#2e51a6'], ...Array.from({ length: 16 }, (_, i) => [8 + i * 8, 178, 4, 44, '#3a62b8']), ...Array.from({ length: 5 }, (_, i) => [8, 182 + i * 8, 128, 2, '#25458e']),
  [8, 176, 128, 5, '#e8e4f0'], [8, 181, 128, 1, '#c8c4d8'], [8, 222, 128, 6, '#4a2e1c'], [6, 222, 4, 14, '#4a2e1c'], [134, 222, 4, 14, '#4a2e1c'],
])
const bed = ({ eyes = 'closed', owl = 'open', jo = false } = {}) => [null, bedroomNight(), glow(560, 300, 380, '#5d99ea', 0.12), bedSet(),
  Tim({ x: 280, y: 760, p: 10, mode: 'arms', eyes, mouth: 'closed' }), blanket(), (jo ? owlJo : Owl)({ x: 94 * P, y: 74 * P, p: 5, eyes: owl })]
// Margaret on the video call from Edinburgh
const call = (o = {}) => [null, margaretRoom(), Margaret({ x: 280, y: 640, p: 10, ...o }), margaretProps()]
// the exam room (the classic set): examiner facing us / Timur facing us
const examA = ({ mouth = 'closed', eyes = 'open' } = {}) => [null, examRoom(), Examiner({ x: 280, y: 640, p: 10, mouth, eyes }), examProps(), TimBack({ x: -30, y: 930, p: 18 })]
const examB = (o = {}) => [null, examRoom(), Tim({ x: 280, y: 640, p: 10, mode: 'arms', ...o }), examProps(170, true), ExaminerBack({ x: 470, y: 930, p: 18 })]
// AI pixel backgrounds with Timur on top
const walk = (o = {}) => ['park', glow(360, 980, 260, '#000000', 0.0), Tim({ x: 288, y: 742, p: 9, mode: 'stand', eyes: 'happy', mouth: 'smile', ...o }), Owl({ x: 452, y: 640, p: 5, eyes: 'happy', wing: true })]
const centre = () => ['centre', TimBack({ x: 288, y: 862, p: 9 })]
// the owl close-up (CTA) and the night sky for the results
const owlClose = (eyes) => [null,
  boxes([[0, 0, 150, 260, '#14153a'], ...stars(60, 0, 0, 144, 150, 21)]),
  boxes(disc(72, 70, 40, C.cream)), boxes(disc(62, 60, 7, '#f0dca8')), boxes(disc(86, 84, 5, '#f0dca8')),
  boxes([...bands(['#14153a', '#101236'], 194, 260, 0, 150), ...skyline(0, 260, 150, 9, ['#0c0d2a', '#101236', '#14153a'])]),
  boxes([[-10, 178, 170, 9, '#4a2e1c'], [-10, 177, 170, 2, '#6a4428'], [-10, 186, 170, 2, '#3a2418']]),
  Owl({ x: 216, y: 178 * P - 20 * 12, p: 12, eyes }),
]
const sky = () => [null, boxes(bands(['#070820', '#0b0c26', '#101236', '#16184a', '#1d1e56'], 0, 256, 0, 144)), boxes(stars(90, 0, 0, 144, 200, 31)), boxes(disc(126, 18, 13, '#22245e')), boxes(disc(126, 18, 10, C.cream)), boxes(skyline(-4, 256, 152, 3, ['#0c0d2a', '#101236', '#14153a'])), boxes(skyline(-4, 256, 152, 8, ['#16184a', '#1c2550', '#1d1e56']))]

export const BGK = []
// the laptop on the desk (we see the back of its lid), its cold light on his face
// the laptop stands beside him on the left of the desk, its lid (closer to a square, as a real 13-inch lid) towards us; the screen light falls on his face
const laptopLid = () => boxes([[4, DESK - 1, 36, 2, '#605f71'], [7, DESK - 25, 30, 24, '#2e2a3c'], [8, DESK - 24, 28, 22, '#a9a8bb'], [9, DESK - 23, 26, 1, '#c8c6d6'],
  [9, DESK - 22, 1, 19, '#bdbccd'], [20, DESK - 15, 4, 4, '#7bc188'], [21, DESK - 14, 2, 2, '#a6e0b0']])
const room2 = ({ lap = true, props = [], ...o }) => { const r = room({ ...o, props: lap ? [laptopLid, ...props] : props }); return lap ? [...r, glow(360, 760, 200, '#9fd3ff', 0.22)] : r }
const school = (o = {}) => [null, schoolDay(), Tim({ x: 290, y: 760, p: 9, mode: 'stand', eyes: 'happy', mouth: 'smile', ...o })]
const klass = ({ tm = 'open', ...o } = {}) => [null, classroom(), Teacher({ x: 70, y: 731, p: 9, mouth: tm }), Tim({ x: 470, y: 730, p: 9, mode: 'arms', ...o }), classDesks()]
// a full-length person (head, shirt, both arms with hands, trousers, shoes) — the club needs whole people, not busts
const personFull = ({ x, y, p = P, pants = '#3a3a5a', shoe = '#2e2a3c', skin = '#e8b48c', shirt = '#605f71', ...o }) => outlined([...personParts({ skin, shirt, ...o }),
  [0, 12, 2, 8, shirt], [14, 12, 2, 8, shirt], [0, 20, 2, 2, skin], [14, 20, 2, 2, skin], [3, 22, 10, 7, pants], [7, 24, 2, 5, '#00000033', 1], [2, 29, 5, 2, shoe], [9, 29, 5, 2, shoe]], x, y, p)
// the club room: a window with the evening city, a corkboard with flyers, a long table with tea and cookies, chairs, plants, two people at the table in the back
const clubDecor = () => [boxes([
  // window (right wall)
  [104, 52, 34, 46, '#2e2a3c'], [106, 54, 30, 42, '#f2a07a'], [106, 54, 30, 14, '#f6c08a'], [106, 80, 30, 16, '#a86a7e'], [112, 74, 6, 22, '#6a4a70'], [120, 70, 8, 26, '#7a5a7e'], [128, 78, 6, 18, '#6a4a70'],
  [114, 78, 1, 1, '#ffe7a8'], [122, 74, 1, 1, '#ffe7a8'], [124, 80, 1, 1, '#ffe7a8'], [130, 82, 1, 1, '#ffe7a8'], [120, 54, 2, 42, '#2e2a3c'], [106, 74, 30, 2, '#2e2a3c'], [102, 96, 38, 3, '#8a6a4a'],
  // corkboard with flyers (left wall, under the chips)
  [8, 80, 40, 28, '#2e2a3c'], [9, 81, 38, 26, '#c8905a'], [11, 83, 10, 12, '#fbf7ec'], [12, 85, 8, 1, '#2e51a6'], [12, 87, 6, 1, '#9aa8c8'], [12, 89, 7, 1, '#9aa8c8'],
  [24, 84, 9, 9, '#ffd23f'], [25, 86, 7, 1, '#d8323c'], [25, 88, 5, 1, '#7a5232'], [35, 82, 10, 13, '#9fd3ff'], [36, 84, 8, 4, '#fbf7ec'], [36, 90, 6, 1, '#2e3a6a'], [14, 97, 14, 8, '#f08a9a'], [15, 99, 10, 1, '#fbf7ec'], [31, 97, 12, 8, '#7bc188'], [32, 99, 8, 1, '#fbf7ec'],
  [15, 83, 1, 1, '#d8323c'], [28, 84, 1, 1, '#2e51a6'], [39, 82, 1, 1, '#d8323c'],
  // the long table along the back wall with a cloth, a kettle, cups and a plate of cookies
  [44, 110, 56, 4, '#fbf7ec'], [44, 114, 56, 10, '#e8e0d0'], [44, 114, 56, 1, '#c8c0b0'], [47, 124, 2, 8, '#5a3a22'], [95, 124, 2, 8, '#5a3a22'],
  [52, 102, 8, 8, '#c8c6d6'], [53, 103, 6, 1, '#eeeef6'], [60, 104, 2, 3, '#c8c6d6'], [55, 100, 2, 2, '#2e2a3c'],
  [66, 106, 4, 4, '#d8323c'], [72, 106, 4, 4, '#5d99ea'], [78, 106, 4, 4, '#ffd23f'], [86, 108, 10, 2, '#fbf7ec'], [87, 106, 2, 2, '#b07a45'], [90, 106, 2, 2, '#b07a45'], [93, 106, 2, 2, '#b07a45'],
  // plants in the corners
  [0, 108, 10, 10, '#c8402e'], [0, 108, 10, 2, '#e05a46'], [-2, 92, 6, 16, '#3f7a5a'], [3, 88, 6, 20, '#5a9a6a'], [7, 96, 5, 12, '#3f7a5a'],
  [134, 112, 10, 10, '#c8402e'], [134, 112, 10, 2, '#e05a46'], [132, 98, 6, 14, '#3f7a5a'], [137, 94, 6, 18, '#5a9a6a'],
]),
  // two people having tea at the back table
  personFull({ x: 270, y: 470, p: 4, hair: '#7a3a22', style: 'bun', shirt: '#d8a040', mouth: 'smile' }),
  personFull({ x: 360, y: 470, p: 4, hair: '#1a1424', glasses: true, shirt: '#2e51a6', mouth: 'open' }),
  boxes([[44, 116, 56, 8, '#e8e0d0'], [44, 116, 56, 1, '#c8c0b0']]),
]
const club = (o = {}) => [null, clubHall(), ...clubDecor(),
  personFull({ x: 30, y: 600, p: 8, hair: '#d0a040', style: 'long', shirt: '#8a4aa0', pants: '#2e3a6a', mouth: o.girl || 'open' }),
  personFull({ x: 560, y: 600, p: 8, hair: '#2a1c18', shirt: '#3f7a5a', pants: '#4a3a2a', mouth: 'smile' }),
  Tim({ x: 288, y: 596, p: 9, mode: 'stand', ...o.tim })]
const hallW = (o = {}) => [null, examHall(), Tim({ x: 280, y: 700, p: 10, mode: 'write', eyes: 'down', ...o }), boxes([[-2, DESK, 150, 5, '#b07a45'], [-2, DESK, 150, 1, '#d8a870'], [2, DESK + 5, 140, 60, '#8a5a32']]), sheet(3), boxes([[110, DESK - 9, 5, 9, '#cfe6f6'], [111, DESK - 6, 3, 5, '#9cc4f0']])]
// the phone on the pillow beside his hand, its screen lit (the alarm)
const pillowPhone = () => [boxes([[60, 174, 12, 5, '#1a1424'], [61, 174, 10, 4, '#9fd3ff'], [61, 174, 10, 1, '#dceaf6']]), glow(330, 880, 90, '#9fd3ff', 0.35)]
const late = (o = {}) => [null, busStopStreet(), busAway(), Tim({ x: 150, y: 742, p: 9, mode: 'stand', eyes: 'wide', mouth: 'o', sweat: true, ...o })]
const kitch = ({ evening = false, tim = {}, mom = {} } = {}) => [null, kitchen({ evening }), glow(360, 600, 420, evening ? '#ffd8a0' : '#fff1c9', 0.12),
  personFull({ x: 470, y: 772, p: 9, hair: '#3a2418', style: 'bun', shirt: '#c8607a', pants: '#3a3a5a', mouth: 'smile', ...mom }),
  Tim({ x: 150, y: 760, p: 9, mode: 'phone', eyes: 'down', mouth: 'smile', ...tim })]
const momList = () => boxes([[96, 172, 10, 12, '#1d1a28'], [96, 171, 10, 12, '#fbf8f0'], [97, 173, 7, 1, '#2e3a6a'], [97, 175, 6, 1, '#2e3a6a'], [97, 177, 7, 1, '#2e3a6a'], [97, 179, 5, 1, '#2e3a6a']])
const bus = (o = {}) => [null, busInside(),
  personFull({ x: 40, y: 760, p: 8, hair: '#a8a8b0', style: 'bald', shirt: '#7a5a3a', mouth: 'closed', glasses: true }),
  personFull({ x: 576, y: 760, p: 8, hair: '#d0a040', style: 'long', shirt: '#5a9a6a', phones: true, mouth: 'smile' }),
  busSeats(), Tim({ x: 288, y: 742, p: 9, mode: 'phone', eyes: 'down', ...o })]
const cross = (o = {}) => [null, crossroad(), glow(660, 360, 160, '#fff1c0', 0.25), Tim({ x: 288, y: 742, p: 9, mode: 'phone', eyes: 'wide', mouth: 'o', sweat: true, ...o })]
const lib = (o = {}) => [null, library(), glow(360, 300, 300, '#fff1c0', 0.18), Tim({ x: 280, y: 700, p: 10, mode: 'read', eyes: 'down', ...o }), boxes([[-20, 182, 190, 6, '#8a5a32'], [-20, 182, 190, 1, '#b07a45'], [-20, 188, 190, 80, '#6e4628'], [118, 174, 8, 8, '#1d1a28'], [119, 175, 6, 6, '#f4f0e8'], [121, 176, 1, 3, '#d8323c']])]
const park = (o = {}) => [null, parkBench(),
  personFull({ x: 60, y: 630, p: 3, hair: '#2a1c18', shirt: '#2e51a6', pants: '#3a3a5a', mouth: 'open' }), boxes([[22, 139, 5, 3, '#c8905a'], [26, 138, 2, 2, '#c8905a'], [22, 142, 1, 2, '#c8905a'], [26, 142, 1, 2, '#c8905a'], [21, 139, 1, 1, '#c8905a']]),
  benchBack(), benchSeat(), Tim({ x: 288, y: 742, p: 9, mode: 'sit', phones: true, eyes: 'closed', mouth: 'open', ...o })]
const balc = (o = {}) => [null, balcony(), Tim({ x: 288, y: 730, p: 9, mode: 'phone', eyes: 'happy', mouth: 'open', ...o }), railing()]
const cafeP = (o = {}) => [null, cafe(), glow(360, 300, 360, '#fff1c9', 0.14),
  // the barista behind the counter (the counter front is drawn over her), an apron over the green shirt
  personFull({ x: 430, y: 500, p: 6, hair: '#d0a040', style: 'bun', shirt: '#5a9a6a', mouth: 'smile' }), boxes([[89, 114, 8, 10, '#f4f0e8'], [60, 124, 90, 4, '#e8e0d0'], [60, 128, 90, 40, '#6e4628'], [60, 128, 90, 2, '#8a5a32'], [62, 114, 14, 10, '#2e2a3c'], [64, 116, 10, 4, '#7bc188'], [102, 118, 8, 6, '#f4f0e8'], [103, 118, 6, 1, '#6a3a22']]),
  Tim({ x: 280, y: 700, p: 10, mode: 'podcast', eyes: 'happy', mouth: 'open', ...o }), cafeTable()]
// a light wooden shelf on top of the headboard and a red twin-bell alarm clock standing on it (feet on the shelf, a shadow under it),
// its hands at seven; ring = -1 / +1 shifts it a pixel and draws the vibration marks (two plates swapped fast = the alarm ringing)
const bedClock = (ring = 0) => {
  const cx = 36 + ring, o = [[6, 136, 132, 4, '#8a5a32'], [6, 136, 132, 1, '#b07a45'], [6, 139, 132, 1, '#5a3a22'], [cx - 6, 135, 13, 1, '#3a2418']]
  o.push(...disc(cx - 5, 122, 3, '#1d1a28'), ...disc(cx + 5, 122, 3, '#1d1a28'), ...disc(cx - 5, 122, 2, '#d8323c'), ...disc(cx + 5, 122, 2, '#d8323c'), [cx - 1, 118, 3, 2, '#1d1a28'])
  o.push(...disc(cx, 129, 7, '#1d1a28'), ...disc(cx, 129, 6, '#d8323c'), ...disc(cx, 129, 4, '#fffaf0'))
  o.push([cx, 125, 1, 4, '#1d1a28'], [cx - 1, 130, 1, 1, '#1d1a28'], [cx - 2, 131, 1, 1, '#1d1a28'], [cx, 129, 1, 1, '#d8323c'])
  o.push([cx - 5, 134, 2, 2, '#7a1a1a'], [cx + 4, 134, 2, 2, '#7a1a1a'])
  if (ring) o.push([cx - 11, 124, 1, 2, '#fff1c0'], [cx - 12, 126, 1, 4, '#fff1c0'], [cx - 11, 130, 1, 2, '#fff1c0'], [cx + 11, 124, 1, 2, '#fff1c0'], [cx + 12, 126, 1, 4, '#fff1c0'], [cx + 11, 130, 1, 2, '#fff1c0'])
  return boxes(o)
}
// Timur in bed at dawn (the window shows the sunrise), the alarm clock on the headboard shelf
const wakeP = (o = {}, ring = 0) => { const b = bed({ eyes: 'half', owl: 'open', ...o }); return [b[0], b[1], dawn(), ...b.slice(2), bedClock(ring)] }
// the room at dawn with a wall clock at seven; the passport and a clear water bottle on the desk (packing for the exam)
const clock7 = () => boxes([...disc(12, 94, 8, '#2e2a3c'), ...disc(12, 94, 7, '#f4f0e8'), [12, 88, 1, 6, '#1d1a28'], [11, 95, 1, 1, '#1d1a28'], [10, 96, 1, 1, '#1d1a28'], [9, 97, 1, 1, '#1d1a28'], [12, 94, 1, 1, '#c8402e']])
const kit = () => boxes([[70, DESK - 5, 12, 5, '#1d1a28'], [70, DESK - 6, 12, 5, '#7a1f2a'], [74, DESK - 5, 4, 2, '#ffd23f'], [90, DESK - 17, 7, 17, '#1d1a28'], [91, DESK - 16, 5, 15, '#dceaf6'], [91, DESK - 10, 5, 9, '#9cc4f0'], [91, DESK - 19, 5, 3, '#2e51a6']])
const tcentre = ({ open = false, tim = {}, staff = {} } = {}) => [null, testCentre({ open, h: open ? 8 : 9, m: open ? 30 : 10 }),
  personFull({ x: 316, y: 650, p: 5, hair: '#2a1c18', shirt: '#2e3a6a', pants: '#3a3a5a', glasses: true, mouth: open ? 'smile' : 'closed', ...staff }),
  ...(open ? [personFull({ x: 470, y: 900, p: 5, hair: '#7a3a22', style: 'bun', shirt: '#c8607a', mouth: 'smile' }), personFull({ x: 560, y: 900, p: 5, hair: '#1a1424', shirt: '#3f7a5a', mouth: 'open' })] : [closedGlass()]),
  Tim({ x: 40, y: 742, p: 9, mode: 'stand', ...tim })]
// the owl close-up at dawn, on the window sill inside the window frame (the morning after the loop)
const owlDawn = (eyes, jo = false) => [null,
  boxes(bands(['#f6e2b8', '#f6d6a8', '#f6c08a', '#f2a07a', '#d8806e', '#a86a7e'], 0, 200, 0, 150)),
  boxes(disc(108, 120, 18, '#fff1c0')), boxes(disc(108, 120, 13, '#ffe7a8')),
  boxes([[14, 40, 26, 4, '#fff7e8'], [18, 37, 16, 3, '#fff7e8'], [96, 58, 30, 4, '#fff7e8'], [102, 55, 18, 3, '#fff7e8']]),
  boxes(skyline(0, 182, 150, 9, ['#7a5a7e', '#8a6a86', '#6a4a70'], ['#ffe7a8'])),
  boxes([[-10, 178, 170, 9, '#4a2e1c'], [-10, 177, 170, 2, '#6a4428'], [-10, 186, 170, 2, '#3a2418'], [-10, 188, 170, 80, '#2a2050'],
    [-10, 0, 14, 178, '#5a3a22'], [-10, 0, 14, 178, '#5a3a22'], [140, 0, 20, 178, '#5a3a22'], [-10, 0, 170, 8, '#5a3a22'], [70, 0, 4, 178, '#5a3a22'], [4, 96, 136, 3, '#5a3a22']]),
  (jo ? owlJo : Owl)({ x: 216, y: 178 * P - 20 * 12, p: 12, eyes }),
]
// --- cbt-1: two Timurs, the same computer IELTS, in the same cubicle. The monitor faces him (we see its back), his face above it,
// a PC tower beside it. The paper habit shows at the sides of the monitor: a pencil writing on a scrap sheet, a pencil raised
const cbt = ({ hands = 'none', ...o } = {}) => [null, cbtRoom(), glow(360, 690, 150, '#9fd3ff', 0.2),
  Tim({ x: 280, y: 650, p: 10, mode: 'arms', ...o }),
  cbtDeskTop(DESK), monitorBack(DESK), pcTower(DESK),
  hands === 'paper' ? paperHand(DESK) : hands === 'pencilUp' ? pencilUp(DESK) : null]
// at home the night before the exam: practice papers in a pile and the open Cambridge book (the paper habit) or a laptop
const paperPile = () => boxes([[36, DESK - 9, 22, 9, '#1d1a28'], ...Array.from({ length: 8 }, (_, k) => [37 - (k % 2), DESK - 8 + k, 20, 1, k % 2 ? '#f4f0e8' : '#e4dccb']), [39, DESK - 8, 12, 1, '#9aa4c0']])
const screenGlow = () => glow(370, 790, 150, '#9fd3ff', 0.22)
// --- year-1 preview: the improved Timur against the old one, his faces, and the three new places of part 1
const room1 = (o = {}) => [null, roomAutumn(), stringLights(), lampGlow2(), glow(560, 420, 200, '#c8a0e0', 0.12),
  Tim({ x: 280, y: 700, p: 10, mode: 'write', ...o }), deskFront2(DESK), Owl({ x: 98 * P, y: 100 * P, p: 5, eyes: o.owl || 'open' })]
const lib1 = (o = {}) => [null, libraryV2(), libraryRays(), Tim({ x: 280, y: 700, p: 10, mode: 'read', ...o }), libTable(DESK), libLampGlow()]
const street1 = (o = {}) => [null, streetRain(), streetGlow(), Tim({ x: 290, y: 572, p: 10, mode: 'umbrella', phones: true, ...o })]
// --- year-1 part 1 (September to December): the same room through the seasons. September a golden evening, October rain,
// December a snowy night (the room darker, the lamp brighter). The laptop and the phone face him, we see their backs.
const roomS = ({ season = 'sep', done = 0, mode = 'write', lap = false, phone = false, nb = false, ...o } = {}) => [null,
  roomAutumn({ season, done }),
  season === 'dec' ? nightShade(0.26) : season === 'nov' ? nightShade(0.12, '#2a2e4a') : null,
  stringLights(), lampGlow2(season === 'dec' ? 0.42 : 0.3), season === 'sep' ? warmWindow() : glow(560, 420, 200, '#c8a0e0', 0.12),
  Tim({ x: 280, y: 700, p: 10, mode, ...o }), deskFront2(DESK),
  nb ? notebook(DESK) : null, lap ? laptopHome(DESK) : null, lap ? glow(360, 772, 120, '#9fd3ff', 0.2) : null, phone ? phoneStand(DESK) : null,
  Owl({ x: 98 * P, y: 100 * P, p: 5, eyes: o.owl || 'open' })]
const libS = (o = {}) => [null, libraryV2(), libraryRays(), Tim({ x: 280, y: 700, p: 10, mode: 'read', ...o }), libTable(DESK), libLampGlow()]
// --- home-60: winter at home. In the kitchen Timur stands in the open, so every pose there has legs (stand/gesture, never arms). The kitchen window gets snow (the room's window has it by season), the kettle steams.
const kitSnow = () => { const o = [[9, 86, 40, 3, '#f4f6ff']]; for (let k = 0; k < 26; k++) o.push([9 + ((k * 37) % 40), 38 + ((k * 23) % 48), 1, 1, '#ffffff']); return boxes(o) }
const steam = () => boxes([[71, 152, 2, 2, '#f4f6ff'], [73, 148, 2, 2, '#eef2f8'], [70, 144, 2, 2, '#e4eaf4'], [72, 140, 2, 1, '#dfe6f2']])
const kitW = ({ tim = {}, mom = {}, solo = false, evening = true } = {}) => [null, kitchen({ evening }), kitSnow(), glow(360, 600, 420, evening ? '#ffd8a0' : '#fff1c9', 0.12),
  solo ? null : personFull({ x: 470, y: 772, p: 9, hair: '#3a2418', style: 'bun', shirt: '#c8607a', pants: '#3a3a5a', mouth: 'closed', ...mom }),
  Tim({ x: solo ? 200 : 150, y: 760, p: 9, mode: 'gesture', eyes: 'open', mouth: 'open', ...tim }), solo ? steam() : null]
// the bathroom mirror: Timur's reflection, big, the sink edge in front of him; the phone on a mini tripod on the shelf
const mirrorW = (o = {}) => [null, bathroom(), mirrorInside(), glow(360, 420, 300, '#ffe7a8', 0.18), Tim({ x: 216, y: 517, p: 18, mode: 'arms', ...o }),
  boxes([[14, 179, 116, 3, '#d4cede'], [-20, 196, 190, 8, '#f4f0e8']])]
const roomW = (o = {}) => roomS({ season: 'dec', done: 0, ...o })
// essay-400: the IELTS computer test screen in close-up — the monitor fills the frame width; the top bar, the question panel
// (Part 2: the essay question; Part 1: a bar chart to describe), the answer panel with typed lines, the Part 1 / Part 2 tabs; a
// keyboard, a mouse and the scratch paper with a pencil on the desk below. The texts (the timer, the word counter, the tab names)
// are drawn in the edit, so the plate stays a clean skeleton.
const textLines = (x, y, w, n, col, k = 1, step = 4) => Array.from({ length: n }, (_, i) => {
  const r = Math.sin((i + 1) * 12.9898 * k) * 43758.5453, f = r - Math.floor(r)
  return [x, y + i * step, Math.round(w * (i % 6 === 5 ? 0.42 + f * 0.2 : 0.8 + f * 0.2)), 2, col]
})
const testScreen = ({ part = 2, lines = 21 } = {}) => {
  const o = [[-20, 0, 190, 256, '#d9dde6'], [-20, 0, 190, 4, '#eef0f4'], [-20, 30, 190, 1, '#c8ccd8']]
  o.push([-20, 188, 190, 68, '#c9ccd6'], [-20, 188, 190, 2, '#e8eaf0'])
  o.push([-6, 54, 156, 124, '#22232e'], [-4, 56, 152, 120, '#2c2e3c'], [66, 172, 12, 2, '#3a3c4c'])
  o.push([62, 178, 20, 10, '#2c2e3c'], [48, 186, 48, 3, '#22232e'])
  o.push([0, 60, 144, 110, '#f4f6fa'], [0, 60, 144, 10, '#1d2a4a'])
  o.push([0, 70, 66, 90, '#e8ecf3'], [66, 70, 1, 90, '#c8ccd8'], [67, 70, 77, 90, '#ffffff'])
  o.push([0, 160, 144, 10, '#dfe3ea'], [0, 160, 144, 1, '#c8ccd8'])
  o.push([4, 162, 30, 7, part === 1 ? '#1d2a4a' : '#ffffff'], [38, 162, 30, 7, part === 2 ? '#1d2a4a' : '#ffffff'])
  if (part === 2) o.push(...textLines(4, 76, 58, 9, '#8a93a8', 2))
  else o.push(...textLines(4, 76, 58, 3, '#8a93a8', 3), [8, 92, 50, 1, '#8a93a8'], [8, 92, 1, 40, '#8a93a8'], [8, 132, 52, 1, '#8a93a8'],
    [13, 110, 7, 22, '#5d99ea'], [23, 101, 7, 31, '#f2a541'], [33, 116, 7, 16, '#5d99ea'], [43, 105, 7, 27, '#f2a541'], [53, 120, 5, 12, '#5d99ea'])
  o.push(...textLines(71, 75, 68, lines, '#3a3f52', part === 2 ? 5 : 7))
  o.push([18, 198, 92, 18, '#2c2e3c'], [20, 200, 88, 14, '#3a3c4c'])
  for (let y = 201; y < 213; y += 4) for (let x = 21; x < 107; x += 5) o.push([x, y, 4, 3, '#52546a'])
  o.push([40, 212, 48, 2, '#5c5e74'], [120, 202, 10, 14, '#2c2e3c'], [124, 203, 2, 4, '#52546a'])
  o.push([88, 224, 46, 28, '#fbfaf4'], [92, 229, 34, 1, '#c8c4b8'], [92, 234, 30, 1, '#c8c4b8'], [92, 239, 32, 1, '#c8c4b8'], [92, 247, 26, 2, '#f2c94c'], [118, 247, 3, 2, '#e8b48c'], [121, 247, 1, 2, '#2e2a3c'])
  return boxes(o)
}
// essay-400 v2 (the user: «компьютер и комнату сдачи экзамена нужно сделать понятнее, экран тоже и слова там реальные»): the exam
// room from behind Timur's shoulder — a big monitor facing him (and us), a keyboard under his hands, a mouse, scratch paper with a
// pencil, the side partitions of his booth, the navy IELTS sign and a wall clock at ten to ten on the back wall. No other people.
// The screen (px 130-590 x 300-600) is a blank skeleton: the edit draws the real texts on it, in the camera's world space.
const sGlyph = { I: ['111', '010', '010', '010', '111'], E: ['111', '100', '111', '100', '111'], L: ['100', '100', '100', '100', '111'], T: ['111', '010', '010', '010', '010'], S: ['111', '100', '111', '001', '111'] }
const signWord = (t, x, y, k, col) => { const o = []; let cx = x; for (const ch of t) { sGlyph[ch].forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') o.push([cx + rx * k, y + ry * k, k, k, col]) })); cx += 4 * k } return o }
const examRoomW = () => {
  const o = [[-20, -20, 190, 30, '#eef1f7'], [-20, 9, 190, 2, '#c9d0de']]
  for (const x of [6, 56, 106]) o.push([x, -2, 34, 6, '#ffffff'], [x + 1, 4, 32, 1, '#dde5f3'])
  o.push([-20, 11, 190, 92, '#d6dbe6'], [-20, 11, 190, 14, '#dde2ec'], [-20, 84, 190, 19, '#bcc4d4'], [-20, 84, 190, 1, '#a9b2c6'])
  o.push([6, 16, 44, 22, '#141b4a'], [7, 17, 42, 20, '#2e3a8a'], ...signWord('IELTS', 10, 21, 2, '#f4f0e8'), [10, 34, 36, 1, '#d8323c'])
  o.push(...disc(122, 28, 11, '#1d1a28'), ...disc(122, 28, 10, '#fbfbf8'), ...[[122, 19], [122, 36], [113, 28], [130, 28]].map(([x, y]) => [x, y, 1, 1, '#8a90a0']))
  o.push([114, 28, 8, 1, '#2e2a3c'], [118, 24, 1, 4, '#2e2a3c'], [119, 25, 1, 1, '#2e2a3c'], [122, 28, 1, 1, '#d8323c'])
  o.push([-20, 103, 190, 40, '#9aa3b7'], [-20, 103, 190, 1, '#8590a8'])
  for (const x of [-4, 138]) { o.push([x, 70, 10, 102, '#5d6f92'], [x + 1, 71, 8, 100, '#7f92b4'], [x + 1, 71, 8, 2, '#a9bad6']); for (let y = 76; y < 168; y += 4) for (let k = 0; k < 2; k++) o.push([x + 3 + k * 3 + ((y / 4) % 2), y, 1, 1, '#7387aa']) }
  // the desk top, seen from behind and above
  o.push([-20, 138, 190, 34, '#e6e9f0'], [-20, 138, 190, 1, '#ffffff'], [-20, 172, 190, 3, '#b9c0cf'], [-20, 175, 190, 81, '#c8cedb'])
  // the monitor: a thick stand, a dark bezel, the pale screen
  o.push([64, 124, 16, 12, '#2c2e3c'], [54, 135, 36, 4, '#22232e'], [54, 135, 36, 1, '#3e4052'])
  o.push([22, 56, 100, 68, '#14151e'], [23, 57, 98, 66, '#2c2e3c'], [26, 60, 92, 60, '#f4f6fa'], [70, 121, 4, 1, '#7bc188'])
  // the keyboard, the mouse, the scratch paper with a pencil
  o.push([30, 146, 84, 12, '#22232e'], [31, 147, 82, 10, '#3a3c4c'])
  for (let y = 148; y < 156; y += 3) for (let x = 32; x < 112; x += 4) o.push([x, y, 3, 2, '#52546a'])
  o.push([48, 154, 48, 2, '#5c5e74'], [118, 147, 8, 11, '#22232e'], [119, 148, 6, 9, '#3a3c4c'], [121, 149, 2, 3, '#52546a'])
  o.push([4, 144, 20, 24, '#fbfaf4'], [4, 144, 20, 1, '#e0dccf'], ...[149, 153, 157, 161].map((y) => [7, y, 13, 1, '#b8bccb']), [20, 146, 2, 18, '#f2c94c'], [20, 164, 2, 2, '#e8b48c'], [20, 166, 1, 1, '#2e2a3c'])
  return boxes(o)
}
// Timur from behind at the keyboard: the back of the head, the hoodie down to the frame's bottom, the sleeves reaching forward to
// the keyboard on both sides of the head, the hands on its ends (cells of p px; the head is cells x 2-14, rows 0-11)
const TimTyping = ({ x, y, p }) => outlined([
  [3, 1, 10, 10, HAIR], [2, 3, 1, 6, HAIR], [13, 3, 1, 6, HAIR], [4, 1, 6, 1, HAIRL, 1], [9, 2, 3, 1, HAIRL, 1], [5, 9, 6, 2, '#4a2e1a', 1],
  [2, 6, 1, 2, SKIN, 1], [13, 6, 1, 2, SKIN, 1], [6, 11, 4, 1, SKIND],
  [-4, 6, 4, 10, C.red], [16, 6, 4, 10, C.red], [-4, 5, 4, 1, SKIN], [16, 5, 4, 1, SKIN], [-3, 6, 1, 9, C.redD, 1], [18, 6, 1, 9, C.redD, 1],
  [0, 12, 16, 26, C.red], [4, 12, 8, 4, C.redD, 1], [5, 13, 6, 2, '#b82a34', 1], [0, 16, 2, 22, C.redD, 1], [14, 16, 2, 22, C.redD, 1], [8, 17, 1, 20, '#b82a34', 1],
], x, y, p)
// the exam screen in close-up for readable text: the bezel fills the frame width (the screen px 10-710 x 250-840, blank — the edit
// writes the real texts), the room wall above for titles, the desk with a keyboard below
const bigScreen = () => {
  const o = [[-20, 0, 190, 9, '#eef1f7'], [-20, 9, 190, 2, '#c9d0de'], [-20, 11, 190, 170, '#d6dbe6'], [-20, 11, 190, 14, '#dde2ec']]
  o.push([-20, 178, 190, 78, '#e6e9f0'], [-20, 178, 190, 1, '#ffffff'])
  o.push([60, 170, 24, 9, '#2c2e3c'], [46, 178, 52, 3, '#22232e'])
  o.push([-3, 46, 150, 126, '#14151e'], [-1, 48, 146, 122, '#2c2e3c'], [2, 50, 140, 118, '#ffffff'])
  o.push([22, 194, 100, 22, '#22232e'], [23, 195, 98, 20, '#3a3c4c'])
  for (let y = 197; y < 211; y += 4) for (let x = 25; x < 118; x += 5) o.push([x, y, 4, 3, '#52546a'])
  o.push([46, 211, 52, 3, '#5c5e74'], [128, 196, 10, 14, '#22232e'], [129, 197, 8, 12, '#3a3c4c'], [132, 198, 2, 4, '#52546a'])
  o.push([4, 226, 46, 26, '#fbfaf4'], ...[231, 236, 241, 246].map((y) => [8, y, 32, 1, '#b8bccb']), [44, 226, 3, 24, '#f2c94c'], [44, 250, 3, 2, '#e8b48c'])
  return boxes(o)
}
export const PLATES = {
  exam_desk: () => [null, examRoomW(), glow(360, 450, 300, '#cfe4ff', 0.12), TimTyping({ x: 216, y: 640, p: 18 })],
  scr_big: () => [null, bigScreen()],
  scr_t2: () => [null, testScreen({ part: 2, lines: 21 })],
  scr_t1: () => [null, testScreen({ part: 1, lines: 6 })],
  cbt_type: () => cbt({ mode: 'type', eyes: 'down' }),
  cbt_type_b: () => cbt({ mode: 'type', eyes: 'closed' }),
  cbt_conf: () => cbt({ mode: 'type', eyes: 'fierce', mouth: 'smile', brows: 'fierce' }),
  cbt_panic: () => cbt({ mode: 'type', eyes: 'wide', mouth: 'wavy', brows: 'worried', sweat: true }),
  room_sad: () => roomW({ mode: 'arms', eyes: 'down', mouth: 'flat', brows: 'worried' }),
  room_sad_b: () => roomW({ mode: 'arms', eyes: 'closed', mouth: 'flat', brows: 'worried' }),
  room_tip: () => roomW({ mode: 'arms', eyes: 'open', mouth: 'smile' }),
  room_tip_b: () => roomW({ mode: 'arms', eyes: 'closed', mouth: 'smile' }),
  room_end: () => roomW({ mode: 'arms', eyes: 'happy', mouth: 'smile', brows: 'up' }),
}
export const ORDER = Object.keys(PLATES)

const BG = {}
export default async ({ project }) => {
  const p = await project({ dir: '.', size: '1440x2560', fps: 24, background: '#ff00ff' })
  for (const k of BGK) BG[k] = await p.add(`bg/${k}.png`)
  p.compose(
    <frame width={W * 2} height={H * 2} layout="none">
      {ORDER.map((k, i) => {
        const [bgk, ...el] = PLATES[k]()
        return (
          <frame at={i} duration={1} width={W * 2} height={H * 2} layout="none">
            {bgk ? <media file={BG[bgk]} x={0} y={0} width={W * 2} height={H * 2} fit="fill" /> : null}
            <frame width={W} height={H} layout="none" clip={true} motion={{ timeline: { duration: 1, from: { scale: 2 }, to: { scale: 2 }, easing: 'linear' } }}>
              {el}
            </frame>
          </frame>
        )
      })}
    </frame>,
    { at: 0, dur: ORDER.length }
  )
}
