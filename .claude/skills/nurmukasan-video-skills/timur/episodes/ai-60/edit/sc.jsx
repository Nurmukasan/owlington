import { W, H, C, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { FlashCard } from './uip.jsx'
import { T } from './times.jsx'

// "Что будет, если 60 дней подряд готовиться к IELTS только с ИИ?" — the classic Timur pixel format and the first-three formula:
// a calm storyteller, a story by days, quick cuts, HUD, POWER-UP cards, the result card, a wide city shot with the next-episode hook.
// Room plates: cards stay in the left column (x 70-450) so the owl on the sill stays visible; captions centred at y 872.
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ТОЛЬКО ИИ' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }

const FB = { hook: 815, mock0: 815, rule: 815, ask: 815, copy: 815, stack: 815, blank: 815, sad: 815, self: 815, speak: 815, vocab: 815, grow: 815, end: 815, school: 865, klass: 835, hallw: 815, owl_open: 790, owl_wink: 790 }
const Sc = ({ base, zoom = [1, 1.06], ...o }) => {
  const fb = FB[base] || FB[base.split('_')[0]]
  if (!fb) return Scene({ base, zoom, ...o })
  const z = zoom.map((v) => Math.max(v, 480 / (1280 - fb) + 0.005))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}

// the AI chat on the laptop, as a card in the left column: his message, then the AI's answer line by line
function ChatCard({ at, dur, user, ai, tAi, lines = 4, y = 262 }) {
  const x = 70, w = 380, a = fit(tAi, dur, dur), d2 = a.dur
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 270, C.mint, C.navy1)}
      <rect x={x + 14} y={y + 14} width={10} height={10} fill={C.mintL} />
      {Tx(x + 32, y + 13, 300, 14, C.grey3, 'ИИ-ЧАТ')}
      <rect x={x + 120} y={y + 40} width={244} height={user.length > 18 ? 58 : 36} fill="#2f8a6a" />
      {Tx(x + 132, y + 50, 224, 14, C.white, user, 'left', 1.5)}
      <Layer {...a} animate={popSlide(0.2)}>
        <rect x={x + 16} y={y + 112} width={300} height={140} fill="#26264f" />
        {Tx(x + 28, y + 124, 280, 14, C.mintL, ai, 'left', 1.5)}
        {Array.from({ length: lines }, (_, i) => (
          <Layer {...fit(0.25 + i * 0.12, d2, d2)}><rect x={x + 28} y={y + 168 + i * 18} width={[250, 230, 260, 170][i % 4]} height={7} fill="#4a4a7e" /></Layer>
        ))}
      </Layer>
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0 — "WHAT IF..." title, Timur at his laptop at night
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.18, 1.06]} swaps={blinks('hook_b', [1.6, 3.4])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 214, text: '60 ДНЕЙ ТОЛЬКО С ИИ?', size: 30, color: C.white, under: C.blue2 })}</Layer>
  </Sc>
))
// 02 this is Timur: 17, school by day, two months to IELTS
shot(T.timur, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="school" zoom={[1.0, 1.06]} swaps={blinks('school_b', [1.2])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ТИМУР, 17" color={C.red} size={22} />
    <Chip at={rel(at, 'school')} dur={dur - rel(at, 'school')} x={70} y={336} text="ДНЁМ ШКОЛА" color={C.navy3} size={16} />
    <Chip at={rel(at, 'months')} dur={dur - rel(at, 'months')} x={70} y={398} text="ДО IELTS: 2 МЕСЯЦА" color={C.gold} fg={C.ink} size={16} />
  </Sc>
))
// 03 the mock: 5.5
shot(T.mock0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="mock0" zoom={[1.02, 1.08]}>
    {hud('ДЕНЬ 0')}{sk(0.6, ['-', '-', '-', '-'])}{sk(dur, S0, 0.6, [[0, 0], [1, 0], [2, 0], [3, 0]])}
    <MockCard at={0.05} dur={dur - 0.05} title="ПРОБНИК" rows={[['L', '6.0', 0.15], ['R', '5.5', 0.25], ['W', '5.0', 0.35], ['S', '5.5', 0.45]]} mark={['5.5', 0.6]} />
  </Sc>
))
// 04 the rule: no tutors, no textbooks — only AI
shot(T.rule, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="rule" zoom={[1.0, 1.06]} swaps={blinks('rule_b', [1.4])}>
    {hud('ДЕНЬ 0')}{sk(dur, S0)}
    <PowerUp at={0.05} dur={dur - 0.05} icon="book" title="ТОЛЬКО ИИ" sub="БЕЗ УЧИТЕЛЕЙ И КНИГ" tab="ПРАВИЛО" y={300} />
  </Sc>
))
// 05 day 1: "write me a band 9 essay" — ten seconds and it is done
shot(T.d1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="ask" zoom={[1.0, 1.08]} swaps={[['ask_w', rel(at, 'ten') + 0.3, dur]]}>
    {hud('ДЕНЬ 1', 1)}{sk(dur, S0)}
    <ChatCard at={rel(at, 'ask') - 0.1} dur={dur - rel(at, 'ask') + 0.1} user="Напиши эссе на 9.0" ai="Вот эссе на Band 9:" tAi={rel(at, 'ten') - rel(at, 'ask') + 0.1} />
  </Sc>
))
// 06 he copies it into his notebook; the owl squints
shot(T.copy, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="copy" zoom={[1.02, 1.1]} swaps={blinks('copy_b', [1.5])}>
    {hud('ДЕНЬ 1', 1)}{sk(dur, S0)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ПЕРЕПИСАЛ В ТЕТРАДЬ" color={C.navy3} size={16} />
    <Chip at={rel(at, 'owl')} dur={dur - rel(at, 'owl')} x={70} y={330} text="СОВА: ХММ..." color={C.gold} fg={C.ink} size={16} />
  </Sc>
))
// 07 week 2: thirty essays, all "band 9"; the teacher is delighted
shot(T.w2, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="stack" zoom={[1.0, 1.06]}>
    {hud('ДЕНЬ 14', 1)}{sk(dur, S0)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="НЕДЕЛЯ 2" color={C.navy3} size={18} />
    <Chip at={rel(at, 'e30')} dur={dur - rel(at, 'e30')} x={70} y={330} text="30 ЭССЕ · ВСЕ НА 9.0" color={C.mint} fg={C.ink} size={16} />
  </Sc>
))
shot(T.teacher, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="klass" zoom={[1.0, 1.06]} swaps={talk('klass_t', 0.1, dur)}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="«БРАВО, ТИМУР!»" color={C.gold} fg={C.ink} size={20} />
  </Sc>
))
// 08 day 15: the mock on paper, no internet — forty minutes and an empty sheet; writing 5.0
shot(T.d15, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="blank" zoom={[1.04, 1.14]} swaps={blinks('blank_b', [1.8])}>
    {hud('ДЕНЬ 15', 2)}{sk(rel(at, 'w5'), S0)}{sk(dur, S0, rel(at, 'w5'), [[2, 0]])}
    <BigTitle at={0.05} dur={rel(at, 'paper') - 0.05} y={262} text="ДЕНЬ 15" size={48} />
    <Chip at={rel(at, 'paper')} dur={dur - rel(at, 'paper')} x={70} y={262} text="БУМАГА, БЕЗ ИНТЕРНЕТА" color={C.navy3} size={15} />
    <Chip at={rel(at, 'blank')} dur={dur - rel(at, 'blank')} x={70} y={326} text="40 МИН · ПУСТОЙ ЛИСТ" color={C.red} size={16} />
    <BigTitle at={rel(at, 'w5')} dur={dur - rel(at, 'w5')} y={420} text="WRITING 5.0" size={34} color={C.red} under={C.ink} />
  </Sc>
))
// 09 the essays were not his — he only copied
shot(T.notme, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="sad" zoom={[1.06, 1.14]}>
    {darken(0.25, 0.3)}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ЭССЕ ПИСАЛ НЕ ОН" color={C.red} size={18} />
  </Sc>
))
// 10 the new rule: AI does not write for him — it only checks; he writes, AI marks by the exam criteria, he rewrites
shot(T.newrule, ({ at, dur }) => {
  const s = rel(at, 'self') - 0.05
  return (
    <Sc at={at} dur={dur} base="self" zoom={[1.0, 1.06]} swaps={blinks('self_b', [2.0, 5.2])}>
      {hud('ДЕНЬ 16', 2)}{sk(dur, SW('5.0'))}
      <PowerUp at={0.05} dur={s - 0.05} icon="book" title="ИИ ПРОВЕРЯЕТ" sub="ПИШЕШЬ САМ" tab="НОВОЕ ПРАВИЛО" color={C.mint} y={300} />
      <ChatCard at={s} dur={dur - s} user="Проверь моё эссе" ai={'Task Response: 5\nты не ответил на вопрос'} tAi={0.6} lines={3} />
      <Chip at={rel(at, 'rewrite')} dur={dur - rel(at, 'rewrite')} x={70} y={556} text="→ ПЕРЕПИСАТЬ" color={C.gold} fg={C.ink} size={16} />
    </Sc>
  )
})
// 11 evenings: speaking with the AI examiner in voice mode — a cue card, 1 minute to prepare, 2 minutes to talk
shot(T.speak, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="speak" zoom={[1.0, 1.06]} swaps={talk('speak_t', 0.2, dur)}>
    {hud('ДЕНЬ 20', 2)}{sk(dur, SW('5.5'))}
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ИИ-ЭКЗАМЕНАТОР" color={SK.S} fg={C.ink} size={18} />
    <Chip at={rel(at, 'card')} dur={dur - rel(at, 'card')} x={70} y={330} text="PART 2: 1 МИН + 2 МИН" color={C.navy3} size={15} />
  </Sc>
))
// 12 the twist: at the speaking club somebody interrupts him — he freezes; the AI never interrupted
shot(T.twist, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="club" zoom={[1.0, 1.08]} swaps={talk('club_t', 0.2, dur, 0.24, 0.12)}>
    <Layer at={0} dur={dur}>{Tx(110, 128, 500, 22, C.white, 'SPEAKING CLUB', 'center')}</Layer>
    <Glitch at={0} dur={0.3} />
    <BigTitle at={0.05} dur={rel(at, 'club') - 0.05} y={262} text="ПОВОРОТ!" size={48} />
    <Chip at={rel(at, 'freeze')} dur={dur - rel(at, 'freeze')} x={70} y={262} text="ЕГО ПЕРЕБИЛИ" color={C.red} size={18} />
    <Chip at={rel(at, 'never')} dur={dur - rel(at, 'never')} x={70} y={330} text="ИИ НИКОГДА НЕ ПЕРЕБИВАЛ" color={C.navy3} size={14} />
  </Scene>
))
// 13 now once a week — real people: awkward but useful
shot(T.live, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="clubok" zoom={[1.0, 1.06]} swaps={talk('clubok_t', 0.2, dur)}>
    <Layer at={0} dur={dur}>{Tx(110, 128, 500, 22, C.white, 'SPEAKING CLUB', 'center')}</Layer>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="РАЗ В НЕДЕЛЮ: ЖИВЫЕ ЛЮДИ" color={C.mint} fg={C.ink} size={14} />
  </Scene>
))
// 14 new words: the AI turns phrases from his own essays into flashcards
shot(T.words, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="vocab" zoom={[1.0, 1.06]} swaps={blinks('vocab_b', [1.6])}>
    {hud('ДЕНЬ 25', 2)}{sk(dur, SW('5.5'))}
    <FlashCard at={0.05} dur={dur - 0.05} tRepeat={1.6} y={262} />
  </Sc>
))
// 15 day 30 — writing 6.0; day 45 — 6.5
shot(T.d30, ({ at, dur }) => {
  const b = rel(at, 'd45')
  return (
    <Sc at={at} dur={dur} base="grow" zoom={[1.0, 1.06]}>
      <Layer at={0} dur={b}>{hud('ДЕНЬ 30', 3)}</Layer><Layer at={b} dur={dur - b}>{hud('ДЕНЬ 45', 4)}</Layer>
      {sk(b, SW('6.0'), 0, [[2, 0.3]])}{sk(dur, ['6.5', '6.0', '6.5', '6.0'], b, [[2, 0.3]])}
      <BigTitle at={0.3} dur={b - 0.3} y={262} text="WRITING 6.0" size={36} />
      <BigTitle at={b + 0.3} dur={dur - b - 0.3} y={262} text="WRITING 6.5" size={36} />
    </Sc>
  )
})
// 16 day 60, the exam: paper, a pen, no AI — 280 words in 38 minutes. His own.
shot(T.d60, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hallw" zoom={[1.0, 1.08]} swaps={blinks('hallw_b', [1.8])}>
    <BigTitle at={0.05} dur={rel(at, 'nopc') - 0.05} y={400} text="ДЕНЬ 60" size={48} />
    <Chip at={rel(at, 'nopc')} dur={dur - rel(at, 'nopc')} x={70} y={372} text="БУМАГА · РУЧКА · БЕЗ ИИ" color={C.navy3} size={14} />
    <Chip at={rel(at, 'w280')} dur={dur - rel(at, 'w280')} x={70} y={436} text="280 СЛОВ / 38 МИН" color={C.gold} fg={C.ink} size={16} />
    <Chip at={rel(at, 'own')} dur={dur - rel(at, 'own')} x={70} y={500} text="СВОИХ" color={C.mint} fg={C.ink} size={20} />
  </Sc>
))
// 17 the result in the order it is read: W 7.0, S 6.5, R 6.5, L 6.5 -> 6.625 -> 6.5
shot(T.result, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['WRITING', 5.0, 7.0, SK.W], ['SPEAKING', 5.5, 6.5, SK.S], ['READING', 5.5, 6.5, SK.R], ['LISTENING', 6.0, 6.5, SK.L]]}
      times={[rel(at, 'rW') - 0.2, rel(at, 'rS') - 0.2, rel(at, 'rRL') - 0.2, rel(at, 'rRL') + 0.6]} />
    <Layer at={rel(at, 'overall') - 0.05} dur={dur - rel(at, 'overall') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '6.5', 'right')}</Layer>
  </Scene>
))
// 18 the moral: AI is a great coach — and a terrible author of your essays
shot(T.moral, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.08]} swaps={blinks('end_b', [1.2])}>
    <BigTitle at={0.05} dur={dur - 0.05} y={262} text="ИИ = ТРЕНЕР" size={40} />
    <Chip at={1.0} dur={dur - 1.0} x={70} y={340} text="НЕ АВТОР ТВОИХ ЭССЕ" color={C.red} size={16} />
  </Sc>
))
// 19 the next episode over the night city
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 300, text: '60 ДНЕЙ С ТЕЛЕФОНОМ', size: 28 })}{HookTitle({ y: 352, text: 'НА АНГЛИЙСКОМ?', size: 32, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={0.8} dur={dur - 0.8} x={110} y={440} text="СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
