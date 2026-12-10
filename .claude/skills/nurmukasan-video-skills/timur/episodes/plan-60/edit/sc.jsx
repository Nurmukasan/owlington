import { W, H, C, Layer, Scene, blinks, every, popScale } from './lib.jsx'
import { Chip, BigTitle } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, SayHi } from './ui9.jsx'
import { Crossed, CriteriaCard, TaskWeight, Schedule, WeekStrip, AnswerCard, Paraphrase, EssayPlan, UmCounter, FlashCard, PromptCard, WeekChart, Recipe, CallFrame } from './uip.jsx'
import { T, D } from './times.jsx'

// Universe #10: 60 days, all four parts, the optimal way — no magic. The classic Timur format (all-60 is the template).
// Layout rules: overlays inside x 56-664, below the HUD (y > 240), above every face, never on the owl
// (room plates: cards stay on the left column x 70-450), captions centred at y 872.
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'БЕЗ МАГИИ' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
// bands [L, R, W, S]: day 0 5.5 overall (writing 5.0 the weakest); day 30 everything up but writing; then writing 5.5, 6.0, 6.5
const S0 = ['6.0', '5.5', '5.0', '5.5'], S30 = ['7.0', '6.5', '5.0', '6.0'], NA = ['-', '-', '-', '-']
const SW = (w) => ['7.0', '6.5', w, '6.0']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.26, on = 0.13) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const splitAt = (k, re) => { const w = D[k] || []; const i = w.findIndex((x, j) => j > 0 && re.test(w[j - 1][0])); return i > 0 ? w[i][1] - 0.08 : (T[k] + T[k + '_end']) / 2 }
const wordAt = (k, re, n = 0) => { const w = (D[k] || []).filter((x) => re.test(x[0])); return w.length > n ? w[n][1] : T[k] }

// camera guard: keep the face bottom at y <= 800 (captions at 872) without showing the plate edge (face bottoms measured on the plates)
const FB = { hook: 815, mock0: 815, res0: 815, crit: 815, plan: 815, listen: 815, read: 815, write: 815, speak: 815, cringe: 815, vocab: 815, d30: 815, stack: 815,
  rewrite: 815, rehearse: 815, end: 815, bed: 875, walk: 845, owl_open: 790, owl_wink: 790 }
const Sc = ({ base, zoom = [1, 1.06], panY, ...o }) => {
  const fb = FB[base] || FB[base.split('_')[0]]
  if (!fb || panY) return Scene({ base, zoom, panY, ...o })
  const zmin = 480 / (1280 - fb) + 0.005
  const z = zoom.map((v) => Math.max(v, zmin))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}
const skillChip = (k, at, dur, y = 262) => <Chip at={at} dur={dur} x={70} y={y} text={{ L: 'LISTENING', R: 'READING', W: 'ПИСЬМО', S: 'SPEAKING', V: 'СЛОВА' }[k]} color={k === 'V' ? C.gold : SK[k]} fg={C.ink} size={18} />

// --- shots ---------------------------------------------------------------
export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 hook — the viewer's pain on frame 0: thirty essays on the desk, the score does not move (title + voice from frame 0)
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stack" zoom={[1.1, 1.04]} swaps={blinks('stack_b', [1.5])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'БАЛЛ', size: 56 })}{HookTitle({ y: 228, text: 'НЕ РАСТЁТ?', size: 44, color: C.white, under: C.red })}</Layer>
    <Chip at={0.35} dur={dur - 0.35} x={70} y={318} text="5.0 → 5.0 → 5.0" color={C.red} size={18} />
  </Sc>
))
// 02 "Тимур тоже застрял." — punch in on him, eyes shut
shot(T.h_stuck, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stack_b" zoom={[1.24, 1.3]}>
    <Chip at={0.08} dur={dur - 0.08} x={70} y={262} text="ТИМУР ТОЖЕ ЗАСТРЯЛ" color={C.grey2} size={18} />
  </Sc>
))
// 03 "Вот его план на 60 дней — с 5.5 до 7.0 по IELTS" — the morning, the plan face, the score lands on its words
shot(T.h_plan, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="plan" zoom={[1.12, 1.04]} swaps={blinks('plan_b', [1.6])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'ПЛАН НА 60 ДНЕЙ', size: 32, color: C.white, under: C.blue2 })}</Layer>
    <BigTitle at={rel(at, 'h_score') - 0.05} dur={dur - rel(at, 'h_score') + 0.05} y={226} text="5.5 → 7.0" size={56} />
  </Sc>
))
// 04 "И ошибка, которая чуть всё не испортила." — day 30's shock, darker, a red question
shot(T.h_err, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="d30_s" zoom={[1.14, 1.24]}>
    {darken(0.3, 0.25)}
    <BigTitle at={0.1} dur={dur - 0.1} y={262} text="1 ОШИБКА?" size={48} color={C.red} under={C.ink} />
  </Sc>
))
// 05 day 0: not a textbook — a full mock, with a timer, in one sitting
shot(T.day0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="mock0" zoom={[1.02, 1.08]} swaps={blinks('mock0_b', [2.2, 4.4])}>
    {hud('ДЕНЬ 0')}{sk(dur, NA)}
    <BigTitle at={0.05} dur={rel(at, 'first') - 0.05} y={262} text="ДЕНЬ 0" size={56} />
    <Crossed at={rel(at, 'first')} dur={dur - rel(at, 'first')} x={70} y={262} text="УЧЕБНИК" size={18} tStrike={0.35} />
    <Chip at={rel(at, 'first') + 1.0} dur={dur - rel(at, 'first') - 1.0} x={70} y={336} text="ПОЛНЫЙ ПРОБНИК" color={C.gold} fg={C.ink} size={18} />
    <Chip at={rel(at, 'timer')} dur={dur - rel(at, 'timer')} x={70} y={410} text="2 Ч 45 МИН, БЕЗ ПАУЗ" color={C.red} size={16} />
  </Sc>
))
// 04 the result: 5.5 overall, writing the weakest at 5.0 (the timer ran out: 0:00)
shot(T.overall0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="res0" zoom={[1.02, 1.08]} swaps={blinks('res0_b', [1.5])}>
    {hud('ДЕНЬ 0')}{sk(0.3, NA)}{sk(dur, S0, 0.3, [[0, 0], [1, 0], [2, 0], [3, 0]])}
    <MockCard at={0.05} dur={dur - 0.05} title="ПРОБНИК · ДЕНЬ 0" rows={[['L', '6.0', 0.15], ['R', '5.5', 0.25], ['W', '5.0', 0.35, '#c8202a'], ['S', '5.5', 0.45]]} mark={['5.5', 0.55]} />
    <Layer at={rel(at, 'weak') - 0.05} dur={dur - rel(at, 'weak') + 0.05} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: 0.1, value: 1 }] }]}>
      <rect x={82} y={414} width={356} height={28} fill="#00000000" strokeColor={C.red} strokeWidth={4} />
    </Layer>
    <Chip at={rel(at, 'weak')} dur={dur - rel(at, 'weak')} x={70} y={512} text="СЛАБОЕ МЕСТО: ПИСЬМО" color={C.red} size={16} />
  </Sc>
))
// 05 the criteria: writing and speaking have four criteria, vocabulary is only one of them; task 2 counts double
shot(T.crit, ({ at, dur }) => {
  const t2 = rel(at, 'task2') - 0.08
  return (
    <Sc at={at} dur={dur} base="crit" zoom={[1.0, 1.06]} swaps={blinks('crit_b', [1.8, 5.2])}>
      {darken(0.55, 0.3)}
      <BigTitle at={0.05} dur={t2 - 0.05} y={186} text="КАК СТАВЯТ БАЛЛЫ" size={28} />
      <CriteriaCard at={rel(at, 'crit4') - 1.1} dur={t2 - rel(at, 'crit4') + 1.1} tVocab={rel(at, 'vocab1') - rel(at, 'crit4') + 1.1} />
      <TaskWeight at={t2} dur={dur - t2} tTwo={rel(at, 'double') - t2 - 0.1} />
    </Sc>
  )
})
// 06 the plan: 4 hours, every skill every day, the hardest (writing) first thing; the week: a full mock on Saturday, Sunday off
shot(T.plan, ({ at, dur }) => {
  const wk = rel(at, 'weekly') - 0.05
  return (
    <Sc at={at} dur={dur} base="plan" zoom={[1.0, 1.06]} swaps={blinks('plan_b', [1.7, 5.1])}>
      {hud('ДЕНЬ 1', 1)}{sk(dur, S0)}
      <Schedule at={0.05} dur={wk - 0.05} tRows={rel(at, 'every') - 0.05} tMorning={rel(at, 'hardest') - 0.05} />
      <WeekStrip at={wk} dur={dur - wk} tSun={rel(at, 'sunday') - wk} />
    </Sc>
  )
})
// 07 8 hours of sleep (in bed, the owl keeps watch) -> 08 the brain files the day's cards at night
shot(T.sleep, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="bed" zoom={[1.2, 1.26]} swaps={[['bed_o', 0.6, dur]]}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="8 ЧАСОВ СНА" color={C.blue2} size={20} />
  </Sc>
))
shot(T.memory, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sleepbrain" zoom={[1.0, 1.08]}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={150} text="ВО СНЕ ПАМЯТЬ" color={C.gold} fg={C.ink} size={18} />
    <Chip at={0.35} dur={dur - 0.35} x={70} y={212} text="РАСКЛАДЫВАЕТ ВЫУЧЕННОЕ" color={C.gold} fg={C.ink} size={16} />
  </Scene>
))
// 09 listening: test, then again with the transcript — that is where the traps show
shot(T.L, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="listen" zoom={[1.0, 1.06]}>
    {hud('ДЕНЬ 3', 1)}{sk(dur, S0)}
    {skillChip('L', 0.05, dur - 0.05)}
    <Chip at={rel(at, 'again')} dur={dur - rel(at, 'again')} x={70} y={336} text="ТЕСТ → ЕЩЁ РАЗ С ТЕКСТОМ" color={C.navy3} size={14} />
    <Chip at={rel(at, 'traps')} dur={dur - rel(at, 'traps')} x={70} y={400} text="ЛОВУШКИ!" color={C.red} size={20} />
  </Sc>
))
// 10 the trap itself: first one answer, then it is corrected
shot(T.trap - 0.03, ({ at, dur }) => {
  const tw = wordAt('trap', /tuesday/i) - at, tr = wordAt('trap', /wednesday/i) - at
  return (
    <Sc at={at} dur={dur} base="listen_w" zoom={[1.04, 1.1]}>
      {hud('ДЕНЬ 3', 1)}{sk(dur, S0)}
      <SayHi at={0.05} dur={dur - 0.05} x={60} y={262} w={400} size={16} en="The workshop is on Tuesday... oh, sorry, I mean Wednesday." hi={['tuesday', 'wednesday']} ru="«Семинар во вторник... ой, простите, в среду.»" name="АУДИО" tab={C.grey2} tail="right" />
      <AnswerCard at={tw - 0.1} dur={dur - tw + 0.1} tWrong={0.1} tRight={tr - tw + 0.1} />
    </Sc>
  )
})
// 11 reading: questions first, then the same meaning in other words
shot(T.R, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="read" zoom={[1.0, 1.06]} swaps={blinks('read_b', [1.6, 4.0])}>
    {hud('ДЕНЬ 4', 1)}{sk(dur, S0)}
    {skillChip('R', 0.05, dur - 0.05)}
    <Chip at={rel(at, 'qfirst')} dur={rel(at, 'meaning') - rel(at, 'qfirst') - 0.05} x={70} y={336} text="СНАЧАЛА ВОПРОСЫ" color={C.navy3} size={16} />
    <Paraphrase at={rel(at, 'meaning') - 0.1} dur={dur - rel(at, 'meaning') + 0.1} tMatch={rel(at, 'synon') - rel(at, 'meaning')} />
  </Sc>
))
// 12 writing: one essay a day on a four-paragraph plan (morning: dawn in the window)
shot(T.W, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="write" zoom={[1.0, 1.06]} swaps={blinks('write_b', [1.9])}>
    {hud('ДЕНЬ 5', 1)}{sk(dur, S0)}
    <EssayPlan at={0.05} dur={dur - 0.05} tRows={rel(at, 'plan4') - 0.05} />
  </Sc>
))
// 13 speaking: two minutes into the phone, then listen back
shot(T.S, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="speak" zoom={[1.0, 1.06]} swaps={talk('speak_t', 0.2, dur, 0.3, 0.15)}>
    {hud('ДЕНЬ 6', 1)}{sk(dur, S0)}
    {skillChip('S', 0.05, dur - 0.05)}
    <Chip at={rel(at, 'dict')} dur={dur - rel(at, 'dict')} x={70} y={336} text="● REC 2:00" color={C.red} size={18} />
    <Chip at={rel(at, 'relisten')} dur={dur - rel(at, 'relisten')} x={70} y={410} text="→ ПЕРЕСЛУШАТЬ" color={C.navy3} size={16} />
  </Sc>
))
// 14 his own recording: so, um... (the counter goes up on every "um")
shot(T.um - 0.03, ({ at, dur }) => {
  const ums = (D.um || []).filter((w) => /^um/i.test(w[0])).map((w) => w[1] - at)
  return (
    <Sc at={at} dur={dur} base="cringe" zoom={[1.04, 1.1]} swaps={[['cringe_o', ums.length ? ums[ums.length - 1] + 0.1 : dur, dur]]}>
      {hud('ДЕНЬ 6', 1)}{sk(dur, S0)}
      <SayHi at={0.05} dur={dur - 0.05} x={60} y={262} w={400} size={16} en="So, um... my hometown is, um... quite, um... big." hi={['um']} ru="«Ну, эм... мой город, эм... довольно, эм... большой.»" name="ЗАПИСЬ" tab={C.red} tail="right" />
      <UmCounter at={0.1} dur={dur - 0.1} times={ums.map((t) => t - 0.1)} />
    </Sc>
  )
})
// 15 twelve "um"s in two minutes — now he knows what to fix
shot(T.ums12, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="cringe_o" zoom={[1.08, 1.12]}>
    {hud('ДЕНЬ 6', 1)}{sk(dur, S0)}
    <BigTitle at={0.05} dur={dur - 0.05} y={262} text="12 «ЭМ»" size={48} color={C.red} under={C.ink} />
    <Chip at={0.4} dur={dur - 0.4} x={70} y={336} text="ЗА 2 МИНУТЫ" color={C.grey2} size={18} />
    <Chip at={rel(at, 'fix')} dur={dur - rel(at, 'fix')} x={70} y={410} text="ЯСНО, ЧТО ЧИНИТЬ" color={C.mint} fg={C.ink} size={16} />
  </Sc>
))
// 16 words: not lists — phrases from today's texts, in spaced-repetition cards (evening: the lamp, the owl awake)
shot(T.V, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="vocab" zoom={[1.0, 1.06]} swaps={blinks('vocab_b', [2.4])}>
    {hud('ДЕНЬ 6', 1)}{sk(dur, S0)}
    <Crossed at={rel(at, 'notlist') - 0.05} dur={dur - rel(at, 'notlist') + 0.05} x={70} y={262} text="СПИСОК СЛОВ" size={16} tStrike={0.3} />
    <FlashCard at={rel(at, 'phrases') - 0.05} dur={dur - rel(at, 'phrases') + 0.05} tRepeat={rel(at, 'cards') - rel(at, 'phrases') + 0.05} />
  </Sc>
))
// 17 day 30: listening 7, reading 6.5, speaking 6 — and writing 5.0 again
shot(T.d30, ({ at, dur }) => {
  const a = rel(at, 'L30'), b = rel(at, 'R30'), c = rel(at, 'S30'), d = rel(at, 'W30')
  return (
    <Sc at={at} dur={dur} base="d30" zoom={[1.0, 1.06]} swaps={[['d30_s', d + 0.3, dur]]}>
      {hud('ДЕНЬ 30', 3)}
      {sk(a, S0)}{sk(b, ['7.0', '5.5', '5.0', '5.5'], a, [[0, 0]])}{sk(c, ['7.0', '6.5', '5.0', '5.5'], b, [[1, 0]])}{sk(d, ['7.0', '6.5', '5.0', '6.0'], c, [[3, 0]])}{sk(dur, S30, d, [[2, 0]])}
      <BigTitle at={0.05} dur={Math.max(0.3, a - 0.3)} y={262} text="ДЕНЬ 30" size={52} />
      <MockCard at={Math.max(0.3, a - 0.3)} dur={dur - Math.max(0.3, a - 0.3)} title="ПРОБНИК · ДЕНЬ 30" rows={[['L', '7.0', 0.3, '#2f8a4a'], ['R', '6.5', b - a + 0.3, '#2f8a4a'], ['S', '6.0', c - a + 0.3, '#2f8a4a'], ['W', '5.0', d - a + 0.5, '#c8202a']]} mark={['СНОВА', d - a + 0.8, C.red]} />
    </Sc>
  )
})
// 18 thirty essays, zero progress: nobody checked them — he repeated his own mistakes
shot(T.zero, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stack" zoom={[1.0, 1.08]} swaps={blinks('stack_b', [1.6, 4.4])}>
    {hud('ДЕНЬ 30', 3)}{sk(dur, S30)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ЭССЕ: 30" color={C.navy3} size={22} />
    <Chip at={rel(at, 'nobody')} dur={dur - rel(at, 'nobody')} x={70} y={340} text="ПРОВЕРЕНО: 0" color={C.red} size={22} />
    <Chip at={rel(at, 'repeat')} dur={dur - rel(at, 'repeat')} x={70} y={418} text="ОШИБКИ ЗАКРЕПЛЯЮТСЯ" color={C.red} size={14} />
  </Sc>
))
// 19 a teacher: Margaret from Edinburgh on a video call, two essays a week
shot(T.teacher, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="call" zoom={[1.0, 1.05]} swaps={blinks('call_b', [1.4])}>
    <CallFrame at={0} dur={dur} />
    <Chip at={0.3} dur={dur - 0.3} x={70} y={200} text="ПРЕПОДАВАТЕЛЬ" color={C.navy3} size={16} />
    <Chip at={rel(at, 'two_w')} dur={dur - rel(at, 'two_w')} x={70} y={270} text="2 ЭССЕ В НЕДЕЛЮ" color={C.gold} fg={C.ink} size={16} />
  </Scene>
))
shot(T.tutor - 0.03, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="call_t" zoom={[1.04, 1.1]} swaps={talk('call', 0.2, dur - 0.3, 0.26, 0.12).concat([['call_u', dur - 0.6, 0.6]])}>
    <CallFrame at={0} dur={dur} />
    <SayHi at={0.05} dur={dur - 0.05} y={380} size={19} en="Your English is fine, dear. But you didn't answer the question." hi={['answer', 'question']} ru="«С английским всё хорошо, дорогой. Но ты не ответил на вопрос.»" name="MARGARET" tab="#8a6aa8" tail="center" />
  </Scene>
))
// 20 the question was about transport — he wrote about ecology in general
shot(T.transport, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="essay" zoom={[1.0, 1.04]}>
    <PromptCard at={0.05} dur={dur - 0.05} tStamp={rel(at, 'eco') - 0.05} />
  </Scene>
))
// 21 rewrite every essay by the comments (Margaret's red pen)
shot(T.rewrite, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="essay_r" zoom={[1.02, 1.1]}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ПЕРЕПИСАТЬ" color={C.mint} fg={C.ink} size={22} />
    <Chip at={0.4} dur={dur - 0.4} x={70} y={340} text="ПО ЗАМЕЧАНИЯМ" color={C.red} size={18} />
  </Scene>
))
// 22 without feedback, practice locks the mistakes in: shooting hoops blindfolded
shot(T.fb, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="blind" zoom={[1.0, 1.08]}>
    <Chip at={0.05} dur={dur - 0.05} x={56} y={600} text="БЕЗ ОБРАТНОЙ СВЯЗИ" color={C.red} size={16} />
    <Chip at={0.4} dur={dur - 0.4} x={56} y={664} text="= БРОСКИ ВСЛЕПУЮ" color={C.ink} fg={C.white} size={16} />
  </Scene>
))
// 23 a mock every week: writing 5.5, 6.0, 6.5 (the marked essay next to the new one)
shot(T.weekmock, ({ at, dur }) => {
  const a = rel(at, 'w55'), b = rel(at, 'w60'), c = rel(at, 'w65')
  return (
    <Sc at={at} dur={dur} base="rewrite" zoom={[1.0, 1.06]} swaps={blinks('rewrite_b', [1.2, 3.8])}>
      <Layer at={0} dur={a}>{hud('ДЕНЬ 35', 3)}</Layer><Layer at={a} dur={b - a}>{hud('ДЕНЬ 35', 3)}</Layer><Layer at={b} dur={c - b}>{hud('ДЕНЬ 42', 4)}</Layer><Layer at={c} dur={dur - c}>{hud('ДЕНЬ 49', 4)}</Layer>
      {sk(a, S30)}{sk(b, SW('5.5'), a, [[2, 0]])}{sk(c, SW('6.0'), b, [[2, 0]])}{sk(dur, SW('6.5'), c, [[2, 0]])}
      <WeekChart at={0.05} dur={dur - 0.05} times={[a - 0.05, b - 0.05, c - 0.05]} />
    </Sc>
  )
})
// 24 the last ten days: dress rehearsals — the whole exam at 9 am (the wall clock), like the real day
shot(T.last10, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="rehearse" zoom={[1.0, 1.06]} swaps={blinks('rehearse_b', [1.8])}>
    {hud('ДЕНЬ 51', 5)}{sk(dur, SW('6.5'))}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ГЕНЕРАЛЬНАЯ РЕПЕТИЦИЯ" color={C.gold} fg={C.ink} size={15} />
    <Chip at={rel(at, 'nine')} dur={dur - rel(at, 'nine')} x={70} y={330} text="9:00 · ВЕСЬ ЭКЗАМЕН" color={C.navy3} size={16} />
  </Sc>
))
// 25 two days before: nothing new — a walk and sleep (the park at sunset, the owl flies along)
shot(T.nonew, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="walk" zoom={[1.1, 1.16]} swaps={blinks('walk_b', [1.4])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ДЕНЬ 58: НИЧЕГО НОВОГО" color={C.navy3} size={15} />
    <Chip at={rel(at, 'walk')} dur={dur - rel(at, 'walk')} x={70} y={330} text="ПРОГУЛКА + СОН" color={C.mint} fg={C.ink} size={18} />
  </Sc>
))
// 26 day 60: the test centre at dawn
shot(T.exam - 1.15, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="centre" zoom={[1.0, 1.06]}>
    <BigTitle at={0.1} dur={dur - 0.1} y={262} text="ДЕНЬ 60" size={52} />
    <Chip at={0.35} dur={dur - 0.35} x={70} y={350} text="ЭКЗАМЕН" color={C.red} size={20} />
  </Scene>
))
// 27 the speaking exam: the same kind of question — and no "um" now
const ES = splitAt('exam', /hometown/i)
shot(T.exam - 0.03, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="examA" zoom={[1.0, 1.05]} swaps={talk('examA_t', 0.15, dur - 0.2)}>
    <SayHi at={0.1} dur={dur - 0.1} y={300} en="So, tell me about your hometown." ru="«Расскажите о своём родном городе.»" name="EXAMINER" tab={C.grey2} tail="center" />
  </Scene>
))
shot(ES + 0.08, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="examB" zoom={[1.02, 1.1]} swaps={talk('examB_t', 0.15, dur - 0.3, 0.26, 0.13).concat(blinks('examB_b', [2.4, 5.0]))}>
    <SayHi at={0.05} dur={dur - 0.05} y={262} size={18} en="Well, it's a mid-sized city by a river, and what I love most about it is the old park in the centre." hi={['love']}
      ru="«Это город средних размеров у реки, и больше всего я люблю старый парк в центре.»" name="ТИМУР" tab={C.red} tail="center" />
    <Chip at={1.2} dur={dur - 1.2} x={70} y={560} text="БЕЗ «ЭМ»" color={C.mint} fg={C.ink} size={18} />
  </Scene>
))
// 28 results in the order they are read: L 7.5, R 7.5, S 7.0, W 6.5 -> 7.125 -> 7.0
shot(T.result, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={rel(at, 'plus15') - 0.1} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <BigTitle at={rel(at, 'plus15') - 0.05} dur={dur - rel(at, 'plus15') + 0.05} y={200} text="+1.5 ЗА 60 ДНЕЙ" size={30} color={C.mintL} under={C.ink} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['LISTENING', 6.0, 7.5, SK.L], ['READING', 5.5, 7.5, SK.R], ['SPEAKING', 5.5, 7.0, SK.S], ['WRITING', 5.0, 6.5, SK.W]]}
      times={[rel(at, 'rL') - 0.2, rel(at, 'rR') - 0.2, rel(at, 'rS') - 0.2, rel(at, 'rW') - 0.2]} />
    <Layer at={rel(at, 'o7') - 0.05} dur={dur - rel(at, 'o7') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '7.0', 'right')}</Layer>
  </Scene>
))
// 29 the results stay on screen through "+1.5 in two months is a lot"; then: promised more? that is magic
shot(T.more, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.04, 1.1]} swaps={blinks('end_b', [1.1])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ОБЕЩАЮТ БОЛЬШЕ?" color={C.grey2} size={18} />
    <Chip at={rel(at, 'magic')} dur={dur - rel(at, 'magic')} x={70} y={336} text="ЭТО МАГИЯ" color={C.red} size={22} />
  </Sc>
))
// 30 the recipe without magic
shot(T.recipe, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.06]}>
    <Recipe at={0.05} dur={dur - 0.05} times={['r_mock', 'r_crit', 'r_every', 'r_check', 'r_sleep'].map((k) => rel(at, k) - 0.05)} />
  </Sc>
))
// 31 call to action: the owl checks
shot(T.cta, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="owl_open" zoom={[1.0, 1.1]} swaps={[['owl_wink', rel(at, 'owl') + 0.6, dur]]}>
    <BigTitle at={0.1} dur={dur - 0.1} y={250} text="КАКОЙ НАВЫК" size={32} />
    <BigTitle at={0.5} dur={dur - 0.5} y={316} text="ПРОСЕДАЕТ?" size={40} color={C.white} under={C.blue2} />
    <Chip at={rel(at, 'comments')} dur={dur - rel(at, 'comments')} x={110} y={420} text="ПИШИ В КОММЕНТАХ" color={C.mint} fg={C.ink} size={20} />
  </Sc>
))
