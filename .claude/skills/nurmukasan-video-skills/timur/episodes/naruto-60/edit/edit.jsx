import { W, H, C, IMG } from './lib.jsx'
import { SHOTS } from './sc.jsx'
import { Caption5 } from './ui6.jsx'
import { CAPTIONS } from './captions.jsx'
import { T } from './times.jsx'

// "What if Naruto prepared for IELTS for 60 days": the plates (pre-rendered 2x stills), the shots on top, the karaoke captions last
const END = T.END
const PLATES = 'hook hook_b hook_x stake stake_t stake_b day0 day0_b plan band band_t band_c band_b fried fried_b idea jutsu jutsu_s jutsu_s2 solo poof poof2 clones clones_b clones_h cR cR_b cR_h cR_w cL cL_b cL_w cW cW_b cW_h cS cS_t cS_c cS_q cS_h orig orig_b orig_f orig_fb mockA mockA_t mockB mockB_t mockB_b shika shika_t shika_c shika_b examB examB_t examB_b door door_poof door1 end end_b sky owl_open owl_wink'.split(' ')

export default async ({ project }) => {
  const p = await project({ dir: '.', size: '720x1280', fps: 24, background: C.navy1 })
  await p.add('../fonts/PressStart2P-Regular.ttf')
  for (const k of PLATES) IMG[k] = await p.add(`plates/${k}.png`)
  const voice = await p.add('../voice_x.wav')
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
