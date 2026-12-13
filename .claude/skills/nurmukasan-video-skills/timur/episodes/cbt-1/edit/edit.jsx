import { W, H, C, IMG } from './lib.jsx'
import { SHOTS } from './sc.jsx'
import { Caption5 } from './ui6.jsx'
import { CAPTIONS } from './captions.jsx'
import { T } from './times.jsx'

// «Что будет, если застрять в дне экзамена?»: the code-drawn plates, 3 concept illustrations, the shots, the karaoke captions
const END = T.END
// the twist ending adds owl_jo, tw_* and the freeze frame (freeze_c in colour, freeze in sepia — made by freeze.jsx + ImageMagick)
export const PLATES = 'wake_c wake_c_r1 wake_c_r2 wake_w wake_wink wake_h wake_end intro intro_b pack pack_b late late_b early hl hl_ok hr hr_ok hw hw_ok exa exa_t exb_f exb_t exb_t2 sky owl_dawn owl_dawn_w ill_train ill_clock ill_balloon ill_book owl_jo tw_h tw_o tw_w tw_w_r1 tw_w_r2 freeze_c freeze'.split(' ')

export default async ({ project }) => {
  const p = await project({ dir: '.', size: '720x1280', fps: 24, background: C.navy1 })
  await p.add('../fonts/PressStart2P-Regular.ttf')
  for (const k of PLATES) IMG[k] = await p.add(`plates/${k}.png`)
  IMG.tbc = await p.add('plates/tbc.png')   // the user's «To Be Continued» arrow, cut out of its black background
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
