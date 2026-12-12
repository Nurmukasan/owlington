import { W, H, C, IMG } from './lib.jsx'
import { SHOTS } from './sc.jsx'
import { T } from './times.jsx'
import { PLATES } from './edit.jsx'

// pass 1 of the freeze frame: the shots alone — no captions, no vignette, no voice. The sandbox script renders this once at
// T.freeze - 0.02 into plates/freeze_c.png (and an ImageMagick sepia copy into plates/freeze.png), then builds edit.jsx
export default async ({ project }) => {
  const p = await project({ dir: '.', size: '720x1280', fps: 24, background: C.navy1 })
  await p.add('../fonts/PressStart2P-Regular.ttf')
  for (const k of PLATES) IMG[k] = await p.add(`plates/${k}.png`)
  IMG.tbc = await p.add('plates/tbc.png')
  const shots = [...SHOTS].sort((a, b) => a[0] - b[0])
  p.compose(
    <frame width={W} height={H} layout="none">
      {shots.map(([t, S], i) => S({ at: t, dur: (i + 1 < shots.length ? shots[i + 1][0] : T.END) - t }))}
    </frame>,
    { at: 0, dur: T.END }
  )
}
