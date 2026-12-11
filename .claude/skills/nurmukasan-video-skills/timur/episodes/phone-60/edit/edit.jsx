import { W, H, C, IMG } from './lib.jsx'
import { SHOTS } from './sc.jsx'
import { Caption5 } from './ui6.jsx'
import { CAPTIONS } from './captions.jsx'
import { T } from './times.jsx'

// «60 дней с телефоном на английском»: the code-drawn plates, 3 concept illustrations, the shots, the karaoke captions
const END = T.END
const PLATES = 'hook hook_b school school_b mock0 rule rule_b alarm alarm_c late late_b tiktok tiktok_b tiktok_l game game_f comment comment_b cross cross_b shot shot_b mock30 voice voice_t list list_b bus bus_b hallw hallw_b end end_b sky ill_subs ill_ice ill_io'.split(' ')

export default async ({ project }) => {
  const p = await project({ dir: '.', size: '720x1280', fps: 24, background: C.navy1 })
  await p.add('../fonts/PressStart2P-Regular.ttf')
  for (const k of PLATES) IMG[k] = await p.add(`plates/${k}.png`)
  for (const k of ['sys', 'tt', 'games', 'music', 'maps']) IMG['logo_' + k] = await p.add(`logos/logo_${k}.png`)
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
