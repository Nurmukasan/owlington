import { W, H, C, IMG, Layer, Scene, blinks, every, popScale } from './lib.jsx'
import { Chip, BigTitle } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5, RuleCard } from './ui6.jsx'
import { SK, Skills4, Grid, GX, GY, List4, SwitchCard, IOCard, WordHub, MockCard, SayHi } from './ui9.jsx'
import { Scroll, UniCard, Steps4, testFlash } from './uin.jsx'
import { T, D } from './times.jsx'

// "What if Naruto prepared for IELTS for 60 days" — the same format as Timur's all-at-once episode, moved to Konoha.
// Layout rules: overlays inside x 56-664, below the HUD (y > 240), above every face, never on the owl
// (room plates: keep x 460-570 / y 320-490 free -> cards stay on the left column x 70-450), captions centred at y 872.
const NT = '#f07a1a', SH = '#55753a'
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'НАРУТО' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
// bands [L, R, W, S]: day 0 4.5 overall; day 30 input up, output stuck; day 40 6.5 everywhere; day 50 7
const S0 = ['5.0', '4.5', '4.0', '4.5'], S30 = ['6.5', '6.5', '5.0', '4.5'], S40 = ['6.5', '6.5', '6.5', '6.5'], S50 = ['7.0', '7.0', '7.0', '7.0'], NA = ['-', '-', '-', '-']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.26, on = 0.13) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const splitAt = (k, re) => { const w = D[k] || []; const i = w.findIndex((x, j) => j > 0 && re.test(w[j - 1][0])); return i > 0 ? w[i][1] - 0.08 : (T[k] + T[k + '_end']) / 2 }

// camera guard: keep the face bottom at y <= 800 (captions at 872) without showing the plate edge (face bottoms measured on the plates)
const FB = { hook: 835, stake: 805, day0: 815, plan: 815, band: 815, fried: 815, idea: 815, orig: 815, end: 815, owl_open: 790, owl_wink: 790 }
const Sc = ({ base, zoom = [1, 1.06], panY, ...o }) => {
  const fb = FB[base] || FB[base.split('_')[0]]
  if (!fb || panY) return Scene({ base, zoom, panY, ...o })
  const zmin = 480 / (1280 - fb) + 0.005
  const z = zoom.map((v) => Math.max(v, zmin))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}

// the four clones (TL reading in the library, TR listening on the night roof, BR writing at home, BL speaking at Ichiraku with Iruka)
const CELLS = (o = {}) => [
  { k: 'cR', crop: [140, 560, 440], label: 'READING', col: SK.R, x: GX[0], y: GY[0], swaps: blinks('cR_b', [0.9, 2.7, 4.6, 6.5]), ...(o.R || {}) },
  { k: 'cL', crop: [160, 540, 400], label: 'LISTENING', col: SK.L, x: GX[1], y: GY[0], swaps: every('cL_b', 12, 1.1, 0.5, 0.4), ...(o.L || {}) },
  { k: 'cW', crop: [160, 590, 400], label: 'WRITING', col: SK.W, x: GX[1], y: GY[1], swaps: blinks('cW_b', [1.4, 3.3, 5.6]), ...(o.W || {}) },
  { k: 'cS', crop: [160, 580, 440], label: 'SPEAKING', col: SK.S, x: GX[0], y: GY[1], swaps: talk('cS_t', 0.1, 12, 0.3, 0.15), ...(o.S || {}) },
]

// --- shots ---------------------------------------------------------------
export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 hook — title and voice from frame 0; the three failed tests on the academy board flash on "трижды"
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.16, 1.09]} swaps={blinks('hook_b', [1.75])} world={testFlash(rel(at, 'thrice') + 0.05, dur)}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'НАРУТО', size: 64 })}{HookTitle({ y: 240, text: 'VS IELTS', size: 34, color: C.white, under: C.blue2 })}</Layer>
  </Sc>
))
// 02 "and now he has 60 days for IELTS" — the camera pushes in on his face
shot(T.now, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook_x" zoom={[1.28, 1.38]}>
    <BigTitle at={rel(at, 'd60w') - 0.1} dur={dur - rel(at, 'd60w') + 0.1} y={190} text="60 ДНЕЙ" size={60} />
    <BigTitle at={rel(at, 'd60w') + 0.35} dur={dur - rel(at, 'd60w') - 0.35} y={270} text="ДО IELTS" size={32} color={C.white} under={C.blue2} />
  </Sc>
))
// 03 the stakes: the owl brought the council's scroll — the Hokage must know English: 7.5 overall, no skill below 7
shot(T.rule0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stake" zoom={[1.0, 1.05]} swaps={blinks('stake_b', [2.2, 4.6])}>
    <Scroll at={0.05} dur={dur - 0.05} tNeed={rel(at, 'need75') - 0.05} tMin={rel(at, 'min7') - 0.05} />
  </Sc>
))
// 04 Naruto: "English? Piece of cake! Dattebayo!"
shot(T.easy - 0.03, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stake_t" zoom={[1.04, 1.1]} swaps={talk('stake', 0.4, dur - 0.4, 0.3, 0.12)}>
    <SayHi at={0.05} dur={dur - 0.05} y={404} size={22} en="English? Piece of cake! Dattebayo!" hi={['cake', 'dattebayo']} ru="«Английский? Проще простого! Даттебайо!»" name="НАРУТО" tab={NT} tail="right" />
  </Sc>
))
// 05 day 0: the mock — 4.5
shot(T.day0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="day0" zoom={[1.02, 1.08]} swaps={blinks('day0_b', [1.6])}>
    {hud('ДЕНЬ 0')}{sk(rel(at, 'm45'), NA)}{sk(dur, S0, rel(at, 'm45'), [[0, 0], [1, 0], [2, 0], [3, 0]])}
    <BigTitle at={0.05} dur={rel(at, 'mock0') - 0.05} y={262} text="ДЕНЬ 0" size={56} />
    <MockCard at={rel(at, 'mock0')} dur={dur - rel(at, 'mock0')} title="ПРОБНЫЙ · ДЕНЬ 0" rows={[['L', '5.0', 0.3], ['R', '4.5', 0.4], ['W', '4.0', 0.5], ['S', '4.5', 0.6]]} mark={['4.5', rel(at, 'm45') - rel(at, 'mock0')]} />
  </Sc>
))
// 06 the plan: everything at once
shot(T.plan, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="plan" zoom={[1.0, 1.06]}>
    {hud('ДЕНЬ 1', 1)}{sk(dur, S0)}
    <BigTitle at={0.05} dur={dur - 0.05} y={262} text="ПЛАН:" size={40} />
    <BigTitle at={0.45} dur={dur - 0.45} y={322} text="ВСЁ СРАЗУ" size={40} color={C.white} under={C.blue2} />
    <Chip at={rel(at, 'understood')} dur={dur - rel(at, 'understood')} x={70} y={400} text="НАРУТО ПОНЯЛ..." color={C.grey2} size={16} />
  </Sc>
))
// 07 literally: a one-man band — podcast in the ears, a book in his hand, the essay with the other, retelling it all to Gama-chan
shot(T.lit, ({ at, dur }) => {
  const b = rel(at, 'band'), e = rel(at, 'ears')
  return (
    <Sc at={at} dur={dur} base="band" zoom={[1.0, 1.1]} swaps={talk('band_t', 0.15, dur, 0.28, 0.14).concat(talk('band_c', 0.29, dur, 0.56, 0.1)).concat(blinks('band_b', [b + 1.2, b + 3.6]))}>
      {hud('ДЕНЬ 1', 1)}{sk(dur, S0)}
      <BigTitle at={0.05} dur={e - 0.1} y={272} text="БУКВАЛЬНО" size={42} />
      <List4 at={e - 0.05} dur={b - e - 0.05} title="ВСЁ ОДНОВРЕМЕННО:" rows={[
        ['L', 'УШИ', 'ПОДКАСТ', 0.05], ['R', 'РУКИ', 'КНИГА', rel(at, 'hands') - e + 0.05],
        ['W', 'РУЧКА', 'ЭССЕ', rel(at, 'pen') - e + 0.05], ['S', 'РОТ', 'ВСЛУХ ЛЯГУШКЕ', rel(at, 'aloud') - e + 0.05]]} />
      <SayHi at={b} dur={dur - b} x={60} y={262} w={400} size={17} en="Okay, so the podcast says... paragraph two... and in my essay... wait. What was I saying, dattebayo?!" hi={['what', 'dattebayo']}
        ru="«Так, в подкасте говорят... второй абзац... а в моём эссе... стоп. Что я говорил, даттебайо?!»" name="НАРУТО" tab={NT} tail="right" />
    </Sc>
  )
})
// 08 day 10: 4.5 again, smoke from his head
shot(T.d10, ({ at, dur }) => {
  const g = rel(at, 'again')
  return (
    <Sc at={at} dur={dur} base="fried" zoom={[1.0, 1.06]} swaps={every('fried_b', dur, 1.4, 0.16, 0.8)}>
      {hud('ДЕНЬ 10', 1)}{sk(dur, S0)}
      <BigTitle at={0.05} dur={g - 0.05} y={262} text="ДЕНЬ 10" size={52} />
      <MockCard at={g} dur={dur - g} title="ПРОБНЫЙ · ДЕНЬ 10" rows={[['L', '5.0', 0.25], ['R', '4.5', 0.3], ['W', '4.0', 0.35], ['S', '4.5', 0.4]]} mark={['4.5', 0.45]} />
      <Chip at={rel(at, 'nothing')} dur={dur - rel(at, 'nothing')} x={70} y={512} text="НЕ ЗАПОМНИЛ НИЧЕГО" color={C.red} size={16} />
    </Sc>
  )
})
// 09 twist: the brain does not listen to one thing and read another at once — it jumps, and loses up to 40 % on the jumps
shot(T.twist, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="fried" zoom={[1.1, 1.16]} swaps={every('fried_b', dur, 1.8, 0.2, 1.2)}>
    <Glitch at={0} dur={0.3} />
    {darken(0.6, 0.3)}
    <BigTitle at={0.05} dur={rel(at, 'brain') - 0.1} y={262} text="ПОВОРОТ!" size={52} />
    <SwitchCard at={rel(at, 'brain') - 0.05} dur={dur - rel(at, 'brain') + 0.05} tJump={rel(at, 'jumps') - rel(at, 'brain') + 0.05} t40={rel(at, 'p40') - rel(at, 'brain') + 0.05} />
  </Sc>
))
// 10 then Naruto did what he does best
shot(T.then, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="idea" zoom={[1.04, 1.1]}>
    <BigTitle at={rel(at, 'best') - 0.05} dur={dur - rel(at, 'best') + 0.05} y={262} text="КОРОННЫЙ" size={44} />
    <BigTitle at={rel(at, 'best') + 0.25} dur={dur - rel(at, 'best') - 0.25} y={326} text="ПРИЁМ!" size={44} color={C.white} under={C.blue2} />
  </Sc>
))
// 11 the jutsu: anime lines, the hand sign, the shout
shot(T.jutsu, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="jutsu" zoom={[1.0, 1.1]} swaps={[['jutsu_s', 0.1, dur]].concat(talk('jutsu_s2', 0.2, rel(at, 'jutsu_end'), 0.2, 0.1))}>
    <BigTitle at={0.12} dur={dur - 0.12} y={136} text="KAGE BUNSHIN" size={34} />
    <BigTitle at={0.4} dur={dur - 0.4} y={186} text="NO JUTSU!" size={34} />
    <Chip at={0.7} dur={dur - 0.7} x={150} y={242} text="ТЕХНИКА ТЕНЕВОГО КЛОНИРОВАНИЯ" color={C.ink} fg={C.yellow} size={13} />
  </Scene>
))
// 12 poof: four skills — four Narutos
shot(T.four4, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="poof" zoom={[1.06, 1.0]} swaps={[['poof2', 0.22, 0.24], ['clones', 0.46, dur]].concat(blinks('clones_b', [1.1]))}>
    <BigTitle at={0.3} dur={dur - 0.3} y={292} text="4 НАВЫКА =" size={34} />
    <BigTitle at={rel(at, 'fourN')} dur={dur - rel(at, 'fourN')} y={350} text="4 НАРУТО" size={44} color={C.white} under={C.blue2} />
  </Scene>
))
// 13 the four cells pop in clockwise: reads, listens, writes, chats with Iruka-sensei
shot(T.one, ({ at, dur }) => (
  <Layer at={at} dur={dur}>
    <Grid at={0} dur={dur} cells={CELLS().map((c, i) => ({ ...c, at: [rel(at, 'one'), rel(at, 'two'), rel(at, 'three'), rel(at, 'fourth')][i] }))} />
    {hud('ДЕНЬ 11', 2)}{sk(dur, S0)}
  </Layer>
))
// 14 the clones' experience goes to the original (+XP from the four corners) — true to the shadow-clone rules
shot(T.xp, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="orig" zoom={[1.0, 1.06]} swaps={blinks('orig_b', [1.4])}>
    {hud('ДЕНЬ 20', 2)}{sk(dur, S0)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ОПЫТ КЛОНОВ" color={C.gold} fg={C.ink} size={18} />
    <Chip at={rel(at, 'orig')} dur={dur - rel(at, 'orig')} x={70} y={322} text="→ ОРИГИНАЛУ" color={C.mint} fg={C.ink} size={18} />
    {[['L', 470, 300], ['R', 80, 420], ['W', 480, 470], ['S', 90, 560]].map(([k, x0, y0], i) => {
      const t0 = 0.25 + i * 0.2, d = Math.min(0.7, dur - 0.25 - i * 0.2)
      return (
        <Layer at={t0} dur={d} animate={[{ property: 'offsetX', keyframes: [{ at: 0, value: 0 }, { at: d, value: 320 - x0, easing: 'ease-in' }] }, { property: 'offsetY', keyframes: [{ at: 0, value: 0 }, { at: d, value: 690 - y0, easing: 'ease-in' }] }, { property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.1, value: 1 }, { at: d * 0.8, value: 1 }, { at: d, value: 0 }] }]}>
          <rect x={x0 - 4} y={y0 - 4} width={98} height={44} fill={C.ink} /><rect x={x0} y={y0} width={90} height={36} fill={SK[k]} />
          {Tx(x0, y0 + 11, 90, 14, C.ink, '+XP', 'center')}
        </Layer>
      )
    })}
  </Sc>
))
// 15 day 30: Listening and Reading 6.5; Writing barely moved; Speaking — not tested yet
shot(T.d30, ({ at, dur }) => {
  const a = rel(at, 'L30'), b = rel(at, 'R30')
  return (
    <Sc at={at} dur={dur} base="orig_f" zoom={[1.0, 1.06]} swaps={blinks('orig_fb', [1.9])}>
      {hud('ДЕНЬ 30', 3)}
      {sk(a, S0)}{sk(b, ['6.5', '4.5', '4.0', '4.5'], a, [[0, 0]])}{sk(dur, S30, b, [[1, 0], [2, 0]])}
      <BigTitle at={0.05} dur={Math.max(0.3, a - 0.4)} y={262} text="ДЕНЬ 30" size={52} />
      <MockCard at={Math.max(0.35, a - 0.4)} dur={dur - Math.max(0.35, a - 0.4)} title="ПРОБНЫЙ · ДЕНЬ 30" rows={[['L', '6.5', 0.4, '#2f8a4a'], ['R', '6.5', b - a + 0.4, '#2f8a4a'], ['W', '5.0', b - a + 0.8, '#a05a3a'], ['S', '?', b - a + 1.0, '#a05a3a']]} />
    </Sc>
  )
})
// 16 then the speaking mock — the examiner asks, Naruto freezes
shot(T.then2, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mockA" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={262} text="ПРОБНЫЙ SPEAKING" size={30} />
  </Scene>
))
const MS = splitAt('mock', /environment/i)
shot(T.mock - 0.03, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mockA" zoom={[1.0, 1.05]} swaps={talk('mockA_t', 0.15, dur - 0.2)}>
    <SayHi at={0.1} dur={dur - 0.1} y={300} en="So, how can people protect the environment?" ru="«Как людям защищать окружающую среду?»" name="EXAMINER" tab={C.grey2} tail="center" />
  </Scene>
))
shot(MS + 0.08, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mockB" zoom={[1.02, 1.12]} swaps={every('mockB_t', dur, 1.3, 0.45, 0.2).concat(every('mockB_b', dur, 2.1, 0.14, 1.0))}>
    <SayHi at={0.05} dur={dur - 0.05} y={290} en="Uh... people should... um... be green. Very... green." hi={['green']} ru="«Э... люди должны... эм... быть зелёными. Очень... зелёными.»" name="НАРУТО" tab={NT} tail="center" />
  </Scene>
))
// 17 the reading clone knew "sustainable" — nobody said it aloud (the grid: listening and writing dimmed)
shot(T.knew, ({ at, dur }) => {
  const s = rel(at, 'sust1'), n = rel(at, 'noone')
  return (
    <Layer at={at} dur={dur}>
      <Grid at={0} dur={dur} cells={CELLS({ S: { k: 'cS_c', swaps: [['cS_q', n, dur]] } })} dim={[[1, 0.1], [2, 0.1]]} glow={[[0, s - 0.1, 0.7], [3, n, 0.7]]} />
      {hud('ДЕНЬ 30', 3)}{sk(dur, S30)}
      <Layer at={s - 0.1} dur={dur - s + 0.1} centre animate={popScale(0.2)}>
        <rect x={80} y={444} width={262} height={54} fill={C.ink} /><rect x={84} y={448} width={254} height={46} fill="#fff3b0" />
        {Tx(84, 464, 254, 16, C.ink, 'SUSTAINABLE', 'center')}
      </Layer>
      <Layer at={n} dur={dur - n} centre animate={popScale(0.2)}>
        <rect x={262} y={562} width={68} height={60} fill={C.ink} /><rect x={266} y={566} width={60} height={52} fill={C.white} />
        {Tx(266, 578, 60, 28, C.red, '?', 'center')}
      </Layer>
    </Layer>
  )
})
// 18 listening + reading = input, speaking + writing = output; new words come in and never reach the output
shot(T.input, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    {darken(0.35, 0.01)}
    <IOCard at={0.05} dur={dur - 0.05} tOut={rel(at, 'output')} tWords={rel(at, 'wordsin')} tBlock={rel(at, 'blocked')} />
  </Scene>
))
// 19 and then Shikamaru, a genius with an IQ of 200, looked away from the clouds
shot(T.shika_n, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="shika" zoom={[1.0, 1.08]} swaps={[['shika_c', rel(at, 'clouds'), dur]]}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ШИКАМАРУ" color={SH} size={20} />
    <Chip at={rel(at, 'iq')} dur={dur - rel(at, 'iq')} x={70} y={322} text="IQ 200" color={C.gold} fg={C.ink} size={20} />
  </Scene>
))
shot(T.shika - 0.03, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="shika_t" zoom={[1.04, 1.1]} swaps={talk('shika_c', 0.3, dur - 0.2, 0.3, 0.13).concat(blinks('shika_b', [2.6]))}>
    <SayHi at={0.05} dur={dur - 0.05} y={300} size={21} en="Ah, what a drag... One topic a day. For all four of you." hi={['one', 'topic', 'day']} ru="«Эх, как же это хлопотно... Одна тема в день. Для всех четверых.»" name="ШИКАМАРУ" tab={SH} tail="center" />
  </Scene>
))
// 20 the rule: one topic a day for all four; today — ecology
shot(T.eco, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="clones_h" zoom={[1.0, 1.05]}>
    {hud('ДЕНЬ 31', 3)}{sk(dur, S30)}
    <RuleCard at={0.05} dur={dur - 0.05} title="1 ТЕМА В ДЕНЬ" sub="ДЛЯ ВСЕХ ЧЕТВЕРЫХ" tab="ПЛАН ШИКАМАРУ" y={292} />
    <Chip at={0.3} dur={dur - 0.3} x={70} y={446} text="СЕГОДНЯ: ЭКОЛОГИЯ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
// 21 the relay: read -> heard -> written -> said; the word card in the middle fills four pips and turns gold
shot(T.r1, ({ at, dur }) => {
  const r = ['r1', 'r2', 'r3', 'r4'].map((k) => rel(at, k)), m4 = rel(at, 'meet4')
  const act = (i) => [r[i], i < 3 ? r[i + 1] : m4]
  const dim = []
  for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) if (i !== c) { const [a, b] = act(i); dim.push([c, a, b - a]) }
  const cells = CELLS({
    R: { swaps: [['cR_w', rel(at, 'sust2'), 0.8]].concat(blinks('cR_b', [0.9])) },
    L: { swaps: [['cL_w', rel(at, 'pod'), 0.9]] },
    W: { swaps: [['cW_h', rel(at, 'essay'), 1.2]].concat(blinks('cW_b', [0.6])) },
    S: { k: 'cS_c', swaps: talk('cS_t', r[3], m4 + 0.6, 0.28, 0.14) },
  })
  const f = r[0] + 0.3
  return (
    <Layer at={at} dur={dur}>
      <Grid at={0} dur={dur} cells={cells} dim={dim} glow={r.map((t, i) => [i, t, 0.6])} />
      {hud('ДЕНЬ 31', 3)}{sk(dur, S30)}
      <WordHub at={f} dur={dur - f} marks={['sust2', 'pod', 'essay', 'aloud4'].map((k) => rel(at, k) - f)} gold={rel(at, 'yours') - f} />
    </Layer>
  )
})
// 22 days 40 and 50: a new topic every day, all four bars grow together
const TOPICS = ['ОБРАЗОВАНИЕ', 'ТЕХНОЛОГИИ', 'ЗДОРОВЬЕ', 'РАБОТА', 'ГОРОДА', 'СПОРТ', 'МЕДИА']
shot(T.d40, ({ at, dur }) => {
  const a = rel(at, 'all65'), d5 = rel(at, 'd50'), b = rel(at, 'seven50')
  return (
    <Layer at={at} dur={dur}>
      <Grid at={0} dur={dur} cells={CELLS({ R: { k: 'cR_h' }, L: { swaps: every('cL_b', dur, 0.8, 0.4, 0.2) }, W: { k: 'cW_h' }, S: { k: 'cS_h', swaps: talk('cS_t', 0.2, dur, 0.34, 0.17) } })} />
      <Layer at={0} dur={d5}>{hud('ДЕНЬ 40', 4)}</Layer><Layer at={d5} dur={dur - d5}>{hud('ДЕНЬ 50', 4)}</Layer>
      {sk(a, S30)}{sk(b, S40, a, [[2, 0], [3, 0]])}{sk(dur, S50, b, [[0, 0], [1, 0], [2, 0], [3, 0]])}
      {TOPICS.map((s, i) => {
        const t = 0.1 + i * (dur - 0.2) / TOPICS.length
        return (
          <Layer at={t} dur={Math.min((dur - 0.2) / TOPICS.length, dur - t)}>
            <rect x={210} y={518} width={300} height={56} fill={C.ink} /><rect x={214} y={522} width={292} height={48} fill="#fff3b0" />
            {Tx(214, 530, 292, 11, '#6a6070', 'ТЕМА ДНЯ', 'center')}{Tx(214, 548, 292, 15, C.ink, s, 'center')}
          </Layer>
        )
      })}
    </Layer>
  )
})
// 23 day 60: clones are not allowed into the exam — poof, all the experience goes to Naruto
shot(T.d60, ({ at, dur }) => {
  const p = rel(at, 'poof')
  return (
    <Scene at={at} dur={dur} base="door" zoom={[1.0, 1.04]} swaps={[['door_poof', p - 0.05, 0.4], ['door1', p + 0.35, dur]]}>
      {hud('ДЕНЬ 60', 5)}{sk(dur, S50)}
      <BigTitle at={0.05} dur={rel(at, 'noclones') - 0.05} y={272} text="ДЕНЬ 60" size={52} />
      <Chip at={rel(at, 'noclones')} dur={dur - rel(at, 'noclones')} x={70} y={262} text="КЛОНАМ НЕЛЬЗЯ" color={C.red} size={20} />
      <Chip at={rel(at, 'allxp')} dur={dur - rel(at, 'allxp')} x={70} y={336} text="ВЕСЬ ОПЫТ → НАРУТО" color={C.gold} fg={C.ink} size={16} />
    </Scene>
  )
})
// 24 the exam: the same question — and now the word is his
const ES = splitAt('exam', /environment/i)
shot(T.exam - 0.03, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mockA" zoom={[1.0, 1.05]} swaps={talk('mockA_t', 0.15, dur - 0.2)}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="ЭКЗАМЕН" color={C.red} size={18} />
    <SayHi at={0.1} dur={dur - 0.1} y={300} en="So, how can people protect the environment?" ru="«Как людям защищать окружающую среду?»" name="EXAMINER" tab={C.grey2} tail="center" />
  </Scene>
))
shot(ES + 0.08, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="examB" zoom={[1.02, 1.1]} swaps={talk('examB_t', 0.15, dur - 0.3, 0.26, 0.13).concat(blinks('examB_b', [2.4, 5.6]))}>
    <SayHi at={0.05} dur={dur - 0.05} y={270} size={19} en="Well, I think we need more sustainable transport. And governments should invest in renewable energy." hi={['sustainable', 'renewable']}
      ru="«Думаю, нам нужно больше экологичного транспорта. А государству стоит вкладываться в возобновляемую энергию.»" name="НАРУТО" tab={NT} tail="center" />
  </Scene>
))
// 25 results in the order they are read: L 8.0, R 7.5, S 7.0, W 7.0 -> 7.375 -> 7.5
shot(T.result, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['LISTENING', 5.0, 8.0, SK.L], ['READING', 4.5, 7.5, SK.R], ['SPEAKING', 4.5, 7.0, SK.S], ['WRITING', 4.0, 7.0, SK.W]]}
      times={[rel(at, 'rL') - 0.2, rel(at, 'rR') - 0.2, rel(at, 'rS') - 0.2, rel(at, 'rW') - 0.2]} />
    <Layer at={rel(at, 'o75') - 0.05} dur={dur - rel(at, 'o75') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '7.5', 'right')}</Layer>
  </Scene>
))
// 26 none below 7 — the rule is met: Naruto in the Hokage hat at Ichiraku, Iruka proud
shot(T.none7, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.1, 1.04]} swaps={blinks('end_b', [1.1])}>
    <BigTitle at={0.05} dur={dur - 0.05} y={262} text="НИ ОДНОГО НИЖЕ 7" size={30} />
    <Chip at={0.55} dur={dur - 0.55} x={70} y={330} text="ПРАВИЛО ВЫПОЛНЕНО" color={C.mint} fg={C.ink} size={18} />
  </Sc>
))
// 27 real universities ask the same: an overall band plus a minimum in each skill
shot(T.unis, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.08]} swaps={blinks('end_b', [2.4])}>
    <UniCard at={0.05} dur={dur - 0.05} tMin={rel(at, 'plusmin') - 0.05} />
  </Sc>
))
// 28 the moral: all at once — not simultaneously, but together
shot(T.moral, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stake" zoom={[1.0, 1.06]} swaps={blinks('stake_b', [1.4, 3.6])}>
    <BigTitle at={0.05} dur={dur - 0.05} y={392} text="ВСЁ СРАЗУ? МОЖНО!" size={30} />
    <BigTitle at={rel(at, 'notsim')} dur={dur - rel(at, 'notsim')} y={450} text="НЕ ОДНОВРЕМЕННО," size={26} color={C.white} under={C.blue2} />
    <BigTitle at={rel(at, 'together')} dur={dur - rel(at, 'together')} y={504} text="А ВМЕСТЕ" size={44} />
  </Sc>
))
// 29 how, without clones: one topic a day — article + 5 words, a podcast on it, a paragraph with the words, 2 minutes aloud
shot(T.noclones2, ({ at, dur }) => {
  const o = rel(at, 'onetopic')
  return (
    <Scene at={at} dur={dur} base="solo" zoom={[1.0, 1.06]}>
      <Chip at={0.05} dur={o - 0.1} x={70} y={262} text="КЛОНОВ У ТЕБЯ НЕТ" color={C.grey2} size={18} />
      <Steps4 at={o} dur={dur - o} rows={[['R', 'СТАТЬЯ: ВЫПИШИ 5 СЛОВ', rel(at, 'a_read') - o], ['L', 'ПОДКАСТ НА ТУ ЖЕ ТЕМУ', rel(at, 'a_listen') - o],
        ['W', 'АБЗАЦ С ЭТИМИ СЛОВАМИ', rel(at, 'a_write') - o], ['S', '2 МИНУТЫ ВСЛУХ', rel(at, 'a_speak') - o]]} />
    </Scene>
  )
})
// 30 call to action: the owl (in its own headband) checks
shot(T.cta, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="owl_open" zoom={[1.0, 1.1]} swaps={[['owl_wink', rel(at, 'check') + 0.3, dur]]}>
    <BigTitle at={0.1} dur={dur - 0.1} y={250} text="КАКАЯ ТЕХНИКА" size={32} />
    <BigTitle at={0.5} dur={dur - 0.5} y={312} text="ПОМОГЛА ТЕБЕ?" size={34} color={C.white} under={C.blue2} />
    <Chip at={rel(at, 'comments')} dur={dur - rel(at, 'comments')} x={110} y={420} text="ПИШИ В КОММЕНТАХ" color={C.mint} fg={C.ink} size={20} />
  </Sc>
))
// 31 the sting: back on the roof — "Dattebayo!" (the user's meme sound)
shot(T.tail, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stake_t" zoom={[1.12, 1.04]} swaps={[['stake', 1.25, dur]]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={404} text="ДАТТЕБАЙО!" size={48} />
    <Chip at={0.05} dur={dur - 0.05} x={190} y={486} text="ПИШИ В КОММЕНТАХ" color={C.mint} fg={C.ink} size={18} />
  </Sc>
))
