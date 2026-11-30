/**
 * Pixel art for the hero mascot: the same owl as the old vector mascot, redrawn
 * on a 52 x 55 grid. Each character is a palette key and `.` is transparent.
 * The eyes are separate layers so the pupils can follow the pointer.
 */

export const OWL_MASCOT_ROWS = [
  '..........o..............................o..........',
  '.........oRoo..........................ooRo.........',
  '.........oBRRoo......................ooRRso.........',
  '.........oBbdRRo....................oRRdbso.........',
  '.........oBbddbRoo....oooooooo....ooRbddbso.........',
  '..........oBdddbRRooooRRRRRRRRooooRRbdddso..........',
  '..........oBdddddbRRRRbbbbbbbbRRRRbdddddso..........',
  '..........oBddddddbbbbbbbbbbbbbbbbddddddso..........',
  '..........oBbddddddbbbbbbbbbbbbbbddddddbso..........',
  '..........oBbdddddddddbbbbbbbbdddddddddbso..........',
  '..........oBbddddDDDDDddbbbbddDDDDDddddbso..........',
  '..........oBbddDDeeeeeDDdbbdDDeeeeeDDddbso..........',
  '..........oBbdewwwwwwweedbbdeewwwwwwwedbso..........',
  '..........oBeewwwwwwwwwwebbewwwwwwwwwweeso..........',
  '..........oBewww......wwweewww......wwweso..........',
  '.........oRewww........wwwwww........wwweRo.........',
  '.........oBeww..........wwww..........wweso.........',
  '.........oewww..........wwww..........wwweo.........',
  '........oReww............ww............wweRo........',
  '........oBeww............ww............wweso........',
  '........oBeww............ww............wweso........',
  '........oBewww..........wwww..........wwweso........',
  '........oBbeww..........wwww..........wwebso........',
  '........oBbewww........wwnNww........wwwebso........',
  '........oBbbecww......wwnnNNww......wwcebbso........',
  '........oBbbcccwwwwwwwwnnnNNNwwwwwwwwcccbbso........',
  '........oBddccccwwwwwwwennNNewwwwwwwccccddso........',
  '........odddccceeeeeeeebnnnnbeeeeeeeecccddDo........',
  '........oddddddddbbbbbbllnnlLbbbbbbdddddddDo........',
  '.......odddddddddbbbbllllnnlllLbbbbddddddddDo.......',
  '.......odddddddddbblllllllllllllLbbddddddddDo.......',
  '.......oddddddddbblllllllllllllllLbbdddddddDo.......',
  '.......oddddddddbblllllllllllllllLbbdddddddDo.......',
  '.......oddddddddblllllllllllllllllLbdddddddDo.......',
  '......oddddddddblllllllllllllllllllLbdddddddDo......',
  '......oddddddddbllllmllmllllmllmlllLbdddddddDo......',
  '......oddddvdddblllllmmllllllmmllllLbdddvdddDo......',
  '......oddddvdddlllllllllllllllllllllLdddvdddDo......',
  '......oddddvdddlllllllllllllllllllllLdddvdddDo......',
  '......oDdddvdddllmllmlllmllmlllmllmlLdddvdddDo......',
  '.......odddvdddlllmmlllllmmlllllmmllLdddvddDo.......',
  '.......odddvdddlllllllllllllllllllllLdddvddDo.......',
  '.......oddddvddlllllllllllllllllllllLddvdddDo.......',
  '.......oDdddvdddllllmllmllllmllmlllLdddvdddDo.......',
  '........odddvdddlllllmmllllllmmllllLdddvddDo........',
  '........oDdddvddlllllllllllllllllllLddvdddDo........',
  '.........odddvdddlllllllllllllllllLdddvddDo.........',
  '.........oDdddvddmllmlllmllmlllmllmddvdddDo.........',
  '...........oDdddddmmlllllmmlllllmmdddddDo...........',
  '............oDdddddbllllllllllllbdddddDo............',
  '.............oDDdddbbbbbbbbbbbbbbdddDDo.............',
  '..............ooooffoffoDDDDoffoffoooo..............',
  '.................offoffoDDDDoffoffo.................',
  '.................ofFofFo.oo.oFfoFfo.................',
  '..................o.oo.o....o.oo.o..................',
]

export const OWL_MASCOT_W = OWL_MASCOT_ROWS[0].length
export const OWL_MASCOT_H = OWL_MASCOT_ROWS.length

export const OWL_MASCOT_PALETTE: Record<string, string> = {
  o: '#1e120c', // outline
  R: '#b98457', // moonlit rim
  B: '#9a6743', // light feathers
  b: '#7f5236', // feathers
  s: '#6c4329', // shaded feathers
  d: '#523220', // wings, tufts, brows
  D: '#3f2618', // deep shadow
  v: '#6b452d', // wing feather line
  e: '#5e3a24', // facial disc rim
  w: '#f3e3c3', // facial disc
  c: '#e8a48a', // cheeks
  l: '#ecd0a2', // belly
  L: '#dcbb88', // belly shade
  m: '#b98b5c', // belly chevrons
  n: '#f08a24', // beak
  N: '#ffad55', // beak highlight
  f: '#e09a34', // feet
  F: '#b06f1c', // talons
}

/** Top-left corner of each 12 x 12 eye on the owl grid. */
export const OWL_EYES = [
  { x: 13, y: 13 },
  { x: 27, y: 13 },
]

export const EYE_SIZE = 12

export const EYE_ROWS = [
  '....oooo....',
  '..oooooooo..',
  '.ooYYYYYYoo.',
  '.oYYYYYYYYo.',
  'oyyyyyyyyyyo',
  'oyyyyyyyyyyo',
  'oyyyyyyyyyyo',
  'oyyyyyyyyyyo',
  '.orrrrrrrro.',
  '.oorrrrrroo.',
  '..oooooooo..',
  '....oooo....',
]

/** Same footprint as the eye, drawn in place of the iris while blinking. */
export const LID_ROWS = [
  '....oooo....',
  '..oooRRooo..',
  '.ooRRRRRRoo.',
  '.oBbbbbbbbo.',
  'obbbbbbbbbbo',
  'obbbbbbbbbbo',
  'obbbbbbbbbso',
  'ooobbbbbbooo',
  '.oooooooooo.',
  '.osssssssso.',
  '..oooooooo..',
  '....oooo....',
]

/** Happy closed eyes while the owl hoots. */
export const HAPPY_ROWS = [
  '....wwww....',
  '..wwwwwwww..',
  '.wwwwwwwwww.',
  '.wwwwwwwwww.',
  'wwwwwoowwwww',
  'wwwwoooowwww',
  'wwwoowwoowww',
  'wwoowwwwooww',
  '.oowwwwwwoo.',
  '.wwwwwwwwww.',
  '..wwwwwwww..',
  '....wwww....',
]

/** 6 x 6 pupil, centred in the eye when it looks straight ahead. */
export const PUPIL_ROWS = [
  '.kkkk.',
  'khhkkk',
  'khhkkk',
  'kkkkkk',
  'kkkkgk',
  '.kkkk.',
]

/**
 * The pupil for a gaze direction (each of -1, 0, 1). Corners on the side the
 * pupil is pressed against are squared off, so no lone iris pixel is left
 * between the pupil and the rim; the iris clip rounds them instead.
 */
export function pupilRows(sx: number, sy: number) {
  const square = (x: number, y: number) => (x === 0 ? sx < 0 : sx > 0) || (y === 0 ? sy < 0 : sy > 0)
  const last = PUPIL_ROWS.length - 1
  return PUPIL_ROWS.map((row, y) =>
    row
      .split('')
      .map((ch, x) => (ch === '.' && (y === 0 || y === last) && square(x === 0 ? 0 : 1, y === 0 ? 0 : 1) ? 'k' : ch))
      .join(''),
  )
}

export const EYE_PALETTE: Record<string, string> = {
  o: '#1e120c',
  Y: '#ffd36b',
  y: '#ffb627',
  r: '#e58a00',
  k: '#120c08',
  h: '#ffffff',
  g: '#ffe6c2',
  R: '#b98457',
  B: '#9a6743',
  b: '#7f5236',
  s: '#6c4329',
  w: '#f3e3c3',
}

/** Merge a text sprite into one SVG path per colour (horizontal runs). */
export function spritePaths(rows: string[], palette: Record<string, string>) {
  const parts: Record<string, string> = {}
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      let end = x + 1
      while (end < row.length && row[end] === ch) end++
      if (palette[ch]) parts[ch] = (parts[ch] ?? '') + `M${x} ${y}h${end - x}v1h-${end - x}z`
      x = end
    }
  })
  return Object.entries(parts).map(([ch, d]) => ({ fill: palette[ch], d }))
}
