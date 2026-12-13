import { W, H, C, IMG } from './lib.jsx'
import { SHOTS } from './sc.jsx'
import { Caption5 } from './ui6.jsx'
import { CAPTIONS } from './captions.jsx'
import { T } from './times.jsx'

// «Что будет, если целый год готовиться к IELTS ради девятки?» (year-1, part 1): the shots, the karaoke captions, the voice
const END = T.END
// year-1 part 1 (the autumn): the room in September and November, the rainy street, the library and three illustrations
export const PLATES = 'room_sep_w room_sep_hi room_sep_hi_b room_sep_lap room_sep_lap2 lib_n lib_think room_nov_lap room_nov_happy room_nov_end room_nov_end_b street_a street_b ill_everest3 ill_echo3 ill_roads3'.split(' ')

export default async ({ project }) => {
  const p = await project({ dir: '.', size: '720x1280', fps: 24, background: C.navy1 })
  await p.add('../fonts/PressStart2P-Regular.ttf')
  for (const k of PLATES) IMG[k] = await p.add(`plates/${k}.png`)
  const voice = await p.add('../audio/voice.wav')
  const shots = [...SHOTS].sort((a, b) => a[0] - b[0])
  p.compose(
    <frame width={W} height={H} layout="none">
      {shots.map(([t, S], i) => S({ at: t, dur: (i + 1 < shots.length ? shots[i + 1][0] : END) - t }))}
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={{ kind: 'radial', stops: [{ offset: 0, color: '#000000', opacity: 0 }, { offset: 0.55, color: '#000000', opacity: 0 }, { offset: 0.8, color: '#05060f', opacity: 0.42 }] }} />
      {CAPTIONS.map((c) => Caption5({ at: Math.max(0, c.at), dur: Math.min(c.dur, END - Math.max(0, c.at)), words: c.words }))}
    </frame>,
    { at: 0, dur: END }
  )
  p.cut(voice, { at: 0 })
}
