import { W, H, C, IMG, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { FlashCard } from './uip.jsx'
import { T } from './times.jsx'

// «60 дней только с ИИ», part 1 (days 1-30). The classic Timur pixel format and the first-three formula: a calm storyteller,
// a story by days, quick cuts, HUD, chips, cards; every explanation is SHOWN: the chat with the exact prompt, the two ways
// to use AI side by side, the voice-mode counter, the reading text with exam questions, the made-up rule crossed out.
// Three generated concept illustrations (no Timur, no robots) only on the explanation beats: ill_gym, ill_brain, ill_glitch.
// Room plates: cards stay in the left column (x 70-450) so the owl on the sill stays visible; captions centred at y 872.
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ТОЛЬКО ИИ' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const logo = (k, x, y, s = 28) => <media file={IMG['logo_' + k]} x={x} y={y} width={s} height={s} fit="fill" />

const FB = { hook: 815, mock0: 815, rule: 815, ask: 815, copy: 815, blank: 815, sad: 815, prompt: 815, self: 815, speak: 815, readp: 815, vocab: 815, check: 815, end: 815, grow: 815, school: 865 }
const Sc = ({ base, zoom = [1, 1.06], ...o }) => {
  const fb = FB[base] || FB[base.split('_')[0]]
  if (!fb) return Scene({ base, zoom, ...o })
  const z = zoom.map((v) => Math.max(v, 480 / (1280 - fb) + 0.005))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}

// the AI chat window (left column): the app logo in the title bar, his message, then the answer typed out line by line
function ChatCard({ at, dur, app, user, ai, tAi, lines = 3, y = 262, aiColor = C.mintL }) {
  const x = 70, w = 380, a = fit(tAi, dur, dur), d2 = a.dur
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 276, C.mint, C.navy1)}
      {logo(app, x + 12, y + 10)}
      {Tx(x + 50, y + 18, 300, 13, C.grey3, { deepseek: 'DEEPSEEK', claude: 'CLAUDE', chatgpt: 'CHATGPT' }[app])}
      <rect x={x + 96} y={y + 50} width={268} height={58} fill="#2f8a6a" />
      {Tx(x + 108, y + 60, 248, 14, C.white, user, 'left', 1.5)}
      <Layer {...a} animate={popSlide(0.2)}>
        <rect x={x + 16} y={y + 120} width={300} height={140} fill="#26264f" />
        {Tx(x + 28, y + 132, 280, 14, aiColor, ai, 'left', 1.5)}
        {Array.from({ length: lines }, (_, i) => (
          <Layer {...fit(0.25 + i * 0.12, d2, d2)}><rect x={x + 28} y={y + 200 + i * 16} width={[250, 230, 260, 170][i % 4]} height={7} fill="#4a4a7e" /></Layer>
        ))}
      </Layer>
    </Layer>
  )
}
// the prompt being typed: the logo, «ПРОМПТ», then each line appears on its word
function PromptCard({ at, dur, app, rows }) {
  const x = 70, y = 262, w = 580
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 64 + rows.length * 46, C.gold, C.navy1)}
      {logo(app, x + 14, y + 12)}
      {Tx(x + 54, y + 20, 400, 13, C.gold, 'ПРОМПТ')}
      {rows.map(([t, s, col], i) => (
        <Layer {...fit(s, dur, dur)} animate={popSlide(0.15)}>
          {Tx(x + 22, y + 62 + i * 46, 540, 15, col || C.white, t)}
        </Layer>
      ))}
    </Layer>
  )
}
// two ways to use AI, side by side as two rows: the wrong one dimmed with a red cross, the right one green
function TwoWays({ at, dur, tGood }) {
  const x = 70, y = 262, w = 580
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 96, C.red, C.navy1)}
      {Tx(x + 20, y + 18, 540, 13, C.red, 'КАК НЕЛЬЗЯ')}
      {Tx(x + 20, y + 52, 540, 15, C.white, 'ИИ ПИШЕТ → ТЫ КОПИРУЕШЬ')}
      {Tx(x + 440, y + 52, 120, 15, C.red, 'НАВЫК 0', 'right')}
      <Layer {...fit(tGood, dur, dur)} animate={popSlide(0.2)}>
        {box(x, y + 116, w, 96, C.mint, C.navy1)}
        {Tx(x + 20, y + 134, 540, 13, C.mint, 'КАК НАДО')}
        {Tx(x + 20, y + 168, 540, 15, C.white, 'ТЫ ПИШЕШЬ → ИИ ПРОВЕРЯЕТ')}
        {Tx(x + 440, y + 168, 120, 15, C.mint, 'РОСТ ↑', 'right')}
      </Layer>
    </Layer>
  )
}
// the reading text the AI wrote for him: a football article at his level, then exam-style questions
function ReadCard({ at, dur, tQ }) {
  const x = 70, y = 262, w = 380
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={w} height={300} fill={C.ink} /><rect x={x + 6} y={y + 6} width={w - 12} height={288} fill="#fbf8f0" />
      {logo('deepseek', x + 18, y + 16, 24)}
      {Tx(x + 52, y + 22, 300, 12, '#6a6070', 'ТЕКСТ ПОД ТВОЙ УРОВЕНЬ')}
      {Tx(x + 20, y + 56, 340, 16, C.ink, 'THE LAST MATCH')}
      {[300, 320, 280, 310].map((wd, i) => <rect x={x + 20} y={y + 88 + i * 14} width={wd} height={6} fill="#b8b4c4" />)}
      <Layer {...fit(tQ, dur, dur)} animate={popSlide(0.15)}>
        {['1. TRUE / FALSE / NOT GIVEN', '2. TRUE / FALSE / NOT GIVEN', '3. MATCH THE HEADING'].map((q, i) => [
          <rect x={x + 20} y={y + 160 + i * 40} width={336} height={30} fill={i === 0 ? '#fff3b0' : '#eeeaf4'} />,
          Tx(x + 30, y + 168 + i * 40, 320, 12, '#2e3a6a', q)])}
      </Layer>
    </Layer>
  )
}
// the voice-mode counter: «very good» ticks up to 20 between t0 and t1
function VeryGood({ at, dur, t0, t1, n = 20 }) {
  const x = 70, y = 262, w = 380, h = 120
  const ts = Array.from({ length: n }, (_, i) => t0 + (t1 - t0) * Math.pow(i / (n - 1), 0.8))
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, h, C.red, C.navy1)}
      {logo('chatgpt', x + 14, y + 14)}
      {Tx(x + 54, y + 22, 300, 13, C.grey3, 'ГОЛОСОВОЙ РЕЖИМ')}
      {Tx(x + 20, y + 70, 200, 18, C.white, '«VERY GOOD»')}
      {ts.map((t, i) => { const f = fit(t, (i + 1 < n ? ts[i + 1] : dur) - t, dur); return (
        <Layer {...f} centre animate={f.dur > 0.12 ? [{ property: 'scale', keyframes: [{ at: 0, value: 1.4 }, { at: 0.1, value: 1 }] }] : []}>
          {Tx(x + 230, y + 58, 130, 36, i < n - 1 ? C.gold : C.red, '×' + (i + 1), 'right')}
        </Layer>
      ) })}
    </Layer>
  )
}
// the made-up rule in the chat, then the Cambridge check crosses it out
function FakeRule({ at, dur, tCross }) {
  const x = 70, y = 262, w = 380, c = fit(tCross, dur, dur)
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 170, C.blue3, C.navy1)}
      {logo('claude', x + 12, y + 12)}
      {Tx(x + 50, y + 20, 300, 13, C.grey3, 'ПРАВИЛО ОТ ИИ:')}
      {Tx(x + 20, y + 62, 340, 14, C.white, '«After "suggest" use', 'left', 1.5)}
      {Tx(x + 20, y + 90, 340, 14, C.white, 'TO + verb»', 'left', 1.5)}
      {Tx(x + 20, y + 128, 340, 12, C.mintL, 'Уверенность: 100%')}
      <Layer {...c}>
        <rect x={x + 14} y={y + 100} width={350} height={4} fill={C.red} animate={[{ property: 'width', keyframes: [{ at: 0, value: 0 }, { at: 0.25, value: 350 }] }]} />
        <Layer {...fit(0.2, c.dur, c.dur)} centre animate={popScale(0.2)}>{box(x, y + 190, w, 64, C.red, C.navy1)}{Tx(x + 18, y + 212, 340, 14, C.white, 'CAMBRIDGE: SUGGEST + -ING')}</Layer>
      </Layer>
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0; the three app logos pop on their names
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.16, 1.05]} swaps={blinks('hook_b', [2.2])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 214, text: '60 ДНЕЙ ТОЛЬКО С ИИ?', size: 30, color: C.white, under: C.blue2 })}</Layer>
    {[['deepseek', 'deep', 100], ['claude', 'claude', 290], ['chatgpt', 'gpt', 480]].map(([k, t, x]) => (
      <Layer at={rel(at, t) - 0.05} dur={dur - rel(at, t) + 0.05} centre animate={popScale(0.25)}>
        <rect x={x - 6} y={464} width={152} height={152} fill={C.ink} />{logo(k, x, 470, 140)}
      </Layer>
    ))}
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
// 04 the rule: no tutors, no courses — only AI; «part 1: days 1-30»
shot(T.rule, ({ at, dur }) => {
  const p = rel(at, 'first30')
  return (
    <Sc at={at} dur={dur} base="rule" zoom={[1.0, 1.06]} swaps={blinks('rule_b', [1.4])}>
      {hud('ДЕНЬ 0')}{sk(dur, S0)}
      <PowerUp at={0.05} dur={p - 0.05} icon="book" title="ТОЛЬКО ИИ" sub="БЕЗ РЕПЕТИТОРОВ И КУРСОВ" tab="ПРАВИЛО" y={300} />
      <BigTitle at={p} dur={dur - p} y={300} text="ЧАСТЬ 1: ДНИ 1-30" size={30} />
    </Sc>
  )
})
// 05 day 1: «write me a band 9 essay» — ten seconds and it is done
shot(T.d1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="ask" zoom={[1.0, 1.08]} swaps={[['ask_w', rel(at, 'ten') + 0.3, dur]]}>
    {hud('ДЕНЬ 1', 1)}{sk(dur, S0)}
    <ChatCard at={rel(at, 'ask') - 0.1} dur={dur - rel(at, 'ask') + 0.1} app="chatgpt" user="Напиши мне эссе на 9.0" ai="Вот эссе на Band 9:" tAi={rel(at, 'ten') - rel(at, 'ask') + 0.1} lines={4} />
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
// 07 day 7: the mock on paper, no internet (no laptop on the desk) — forty minutes, an empty sheet; writing 5.0
shot(T.d7, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="blank" zoom={[1.04, 1.14]} swaps={blinks('blank_b', [1.8])}>
    {hud('ДЕНЬ 7', 1)}{sk(rel(at, 'w5'), S0)}{sk(dur, S0, rel(at, 'w5'), [[2, 0]])}
    <BigTitle at={0.05} dur={rel(at, 'paper') - 0.05} y={262} text="ДЕНЬ 7" size={48} />
    <Chip at={rel(at, 'paper')} dur={dur - rel(at, 'paper')} x={70} y={262} text="НА БУМАГЕ, БЕЗ ИНТЕРНЕТА" color={C.navy3} size={14} />
    <Chip at={rel(at, 'blank')} dur={dur - rel(at, 'blank')} x={70} y={326} text="40 МИН · ПУСТОЙ ЛИСТ" color={C.red} size={16} />
    <BigTitle at={rel(at, 'w5')} dur={dur - rel(at, 'w5')} y={420} text="WRITING 5.0" size={34} color={C.red} under={C.ink} />
  </Sc>
))
// 08 mistake no. 1: asking the AI to do the work for you — the two ways side by side
shot(T.err1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="sad" zoom={[1.04, 1.1]}>
    <TwoWays at={0.05} dur={dur - 0.05} tGood={Math.min(1.4, dur * 0.5)} />
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="ОШИБКА №1" color={C.red} size={18} />
  </Sc>
))
// 09 the gym metaphor: the network lifts the weight, your brain does not grow (generated concept illustration)
shot(T.gym, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_gym" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={200} text="ШТАНГУ ПОДНИМАЕТ ИИ" color={C.blue3} fg={C.ink} size={16} />
    <Chip at={rel(at, 'muscles')} dur={dur - rel(at, 'muscles')} x={70} y={262} text="ТВОЙ МОЗГ НЕ РАСТЁТ" color={C.red} size={16} />
  </Scene>
))
// 10 the new prompt, typed line by line on its words
shot(T.prompt, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="prompt" zoom={[1.0, 1.06]} swaps={blinks('prompt_b', [1.6, 4.4])}>
    {hud('ДЕНЬ 8', 1)}
    <PromptCard at={0.05} dur={dur - 0.05} app="claude" rows={[
      ['Ты — экзаменатор IELTS.', rel(at, 'examiner')], ['НЕ переписывай моё эссе.', rel(at, 'norew'), C.red],
      ['Оцени по 4 критериям.', rel(at, 'crit')], ['Покажи 3 главные ошибки.', rel(at, 'three')], ['Задай мне вопросы.', rel(at, 'quest')]]} />
  </Sc>
))
// 11 now he writes and the AI only checks: your own brain makes the connections (generated concept illustration)
shot(T.self, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_brain" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={200} text="ПИШЕШЬ САМ" color={C.mint} fg={C.ink} size={18} />
    <Chip at={Math.min(1.2, dur * 0.4)} dur={dur - Math.min(1.2, dur * 0.4)} x={70} y={262} text="ИИ ТОЛЬКО ПРОВЕРЯЕТ" color={C.navy3} size={14} />
  </Scene>
))
// 12 the feedback in the chat and the rewrite
shot(T.rewrite, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="self" zoom={[1.0, 1.06]} swaps={blinks('self_b', [1.4])}>
    {hud('ДЕНЬ 8', 1)}{sk(dur, SW('5.0'))}
    <ChatCard at={0.05} dur={dur - 0.05} app="claude" user="Проверь моё эссе" ai={'Task Response: 5\nОшибка 1: не по теме'} tAi={0.4} aiColor={C.gold} />
    <Chip at={Math.min(1.0, dur * 0.4)} dur={dur - Math.min(1.0, dur * 0.4)} x={70} y={556} text="→ ПЕРЕПИСАТЬ" color={C.gold} fg={C.ink} size={16} />
  </Sc>
))
// 13 evenings: speaking in voice mode, with the instruction in the prompt
shot(T.speak, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="speak" zoom={[1.0, 1.06]} swaps={talk('speak_t', 0.2, dur)}>
    {hud('ДЕНЬ 8', 1)}{sk(dur, SW('5.0'))}
    <PromptCard at={0.05} dur={dur - 0.05} app="chatgpt" rows={[['SPEAKING · ГОЛОСОВОЙ РЕЖИМ', 0.1, SK.S], ['Вопросы как на экзамене.', rel(at, 'spq')], ['После ответа: 1 ошибка', rel(at, 'one')], ['+ как сказать лучше.', rel(at, 'one') + 0.6]]} />
  </Sc>
))
// 14 the first discovery: «very good» twenty times in five minutes
shot(T.disc, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="speak" zoom={[1.06, 1.12]} swaps={[['speak_o', rel(at, 't20'), dur]]}>
    {hud('ДЕНЬ 9', 1)}{sk(dur, SW('5.0'))}
    <VeryGood at={0.05} dur={dur - 0.05} t0={rel(at, 'vg')} t1={rel(at, 't20') + 0.3} />
    <Chip at={rel(at, 't20') + 0.35} dur={dur - rel(at, 't20') - 0.35} x={70} y={402} text="ЗА 5 МИНУТ" color={C.red} size={16} />
  </Sc>
))
// 15 reading: the AI writes football texts at his level with exam questions
shot(T.read, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="readp" zoom={[1.0, 1.06]} swaps={blinks('readp_b', [1.8])}>
    {hud('ДЕНЬ 12', 2)}{sk(dur, SW('5.0'))}
    <ReadCard at={0.05} dur={dur - 0.05} tQ={rel(at, 'level') + 0.6} />
  </Sc>
))
// 16 new words straight into flashcards
shot(T.cards, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="vocab" zoom={[1.0, 1.06]} swaps={blinks('vocab_b', [1.4])}>
    {hud('ДЕНЬ 12', 2)}{sk(dur, SW('5.0'))}
    <FlashCard at={0.05} dur={dur - 0.05} tRepeat={Math.min(1.0, dur * 0.5)} y={262} />
  </Sc>
))
// 17 the glitch: the AI confidently explains a rule that does not exist (generated concept illustration)
shot(T.glitch, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_glitch" zoom={[1.0, 1.06]}>
    <Glitch at={0} dur={0.3} />
    <BigTitle at={0.05} dur={rel(at, 'fake') - 0.05} y={200} text="СБОЙ!" size={48} color={C.red} under={C.ink} />
    <Chip at={rel(at, 'fake')} dur={dur - rel(at, 'fake')} x={70} y={200} text="ИИ УВЕРЕН НА 100%" color={C.blue3} fg={C.ink} size={16} />
    <Chip at={rel(at, 'notexist')} dur={dur - rel(at, 'notexist')} x={70} y={262} text="ТАКОГО ПРАВИЛА НЕТ" color={C.red} size={16} />
  </Scene>
))
// 18 he checks it against the official Cambridge tests: the AI was wrong
shot(T.check, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="check" zoom={[1.0, 1.08]} swaps={[['check_w', rel(at, 'wrong'), dur]]}>
    {hud('ДЕНЬ 20', 2)}{sk(dur, SW('5.0'))}
    <FakeRule at={0.05} dur={dur - 0.05} tCross={rel(at, 'wrong')} />
  </Sc>
))
// 19 lesson no. 2: AI is a helper, not the truth — check
shot(T.lesson2, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.08]} swaps={blinks('end_b', [1.4])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="УРОК №2" color={C.gold} fg={C.ink} size={18} />
    <BigTitle at={rel(at, 'helper')} dur={dur - rel(at, 'helper')} y={340} text="ИИ = ПОМОЩНИК" size={30} />
    <Chip at={rel(at, 'helper') + 0.9} dur={dur - rel(at, 'helper') - 0.9} x={70} y={400} text="НЕ ИСТИНА" color={C.red} size={18} />
    <Chip at={rel(at, 'verify')} dur={dur - rel(at, 'verify')} x={70} y={462} text="✓ ПРОВЕРЯЙ" color={C.mint} fg={C.ink} size={18} />
  </Sc>
))
// 20 day 30: the AI rates the new essay 7.5
shot(T.d30, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="grow" zoom={[1.0, 1.06]}>
    {hud('ДЕНЬ 30', 3)}{sk(dur, SW('5.0'))}
    <ChatCard at={rel(at, 'ai75') - 0.1} dur={dur - rel(at, 'ai75') + 0.1} app="claude" user="Оцени моё новое эссе" ai="Band 7.5! Отлично!" tAi={rel(at, 's75') - rel(at, 'ai75') + 0.1} aiColor={C.gold} lines={2} />
  </Sc>
))
// 21 a mock with a live examiner — writing 6.0; the gap 1.5
shot(T.live, ({ at, dur }) => {
  const b = rel(at, 'w6')
  return (
    <Scene at={at} dur={dur} base="examA" zoom={[1.0, 1.06]} swaps={[...talk('examA_t', 0.2, b - 0.1), ['examB', b, dur]]}>
      <Chip at={0.05} dur={b - 0.05} x={70} y={200} text="ЖИВОЙ ЭКЗАМЕНАТОР" color={C.navy3} size={16} />
      <Layer at={b} dur={dur - b} animate={popSlide()}>
        {box(70, 200, 380, 200, C.red, C.navy1)}
        {logo('claude', 88, 222)}{Tx(126, 230, 200, 14, C.grey3, 'ИИ:')}{Tx(300, 222, 130, 30, C.mintL, '7.5', 'right')}
        {Tx(88, 290, 240, 14, C.grey3, 'ЭКЗАМЕНАТОР:')}{Tx(300, 282, 130, 30, C.red, '6.0', 'right')}
        <rect x={88} y={334} width={344} height={4} fill="#3a3a6e" />
        {Tx(88, 352, 340, 18, C.gold, 'РАЗНИЦА: −1.5', 'center')}
      </Layer>
    </Scene>
  )
})
// 22 the cliffhanger over the night city
shot(T.why, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 280, text: 'ПОЧЕМУ ИИ ЗАВЫСИЛ', size: 28 })}{HookTitle({ y: 334, text: 'НА 1.5 БАЛЛА?', size: 34, color: C.white, under: C.red })}</Layer>
    <Chip at={rel(at, 'next')} dur={dur - rel(at, 'next')} x={110} y={420} text="И ЧТО СДЕЛАЛ ТИМУР?" color={C.gold} fg={C.ink} size={16} />
    <Chip at={rel(at, 'see')} dur={dur - rel(at, 'see')} x={110} y={482} text="СМОТРИ ЧАСТЬ 2" color={C.mint} fg={C.ink} size={18} />
  </Scene>
))
