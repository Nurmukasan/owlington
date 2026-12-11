import { W, H, C, IMG, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { FlashCard } from './uip.jsx'
import { T } from './times.jsx'

// «60 дней только с ИИ», part 2 (days 31-60). The classic Timur pixel format and the first-three formula: a calm storyteller,
// a story by days, quick cuts, HUD, chips, cards; every explanation is SHOWN: the chat with the exact prompt, the two ways
// to use AI side by side, the voice-mode counter, the reading text with exam questions, the made-up rule crossed out.
// Three generated concept illustrations (no Timur, no robots) only on the explanation beats: ill_flatter, ill_dart, ill_head.
// Room plates: cards stay in the left column (x 70-450) so the owl on the sill stays visible; captions centred at y 872.
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ТОЛЬКО ИИ' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const logo = (k, x, y, s = 28) => <media file={IMG['logo_' + k]} x={x} y={y} width={s} height={s} fit="fill" />

const FB = { hook: 815, prompt: 815, self: 815, speak: 815, check: 815, end: 815, unfin: 815, timed: 815, offline: 815, hallw: 815 }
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
function PromptCard({ at, dur, app, rows, y = 262, w = 580, gap = 46 }) {
  const x = 70
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 64 + rows.length * gap, C.gold, C.navy1)}
      {logo(app, x + 14, y + 12)}
      {Tx(x + 54, y + 20, 400, 13, C.gold, 'ПРОМПТ')}
      {rows.map(([t, s, col], i) => (
        <Layer {...fit(s, dur, dur)} animate={popSlide(0.15)}>
          {Tx(x + 22, y + 62 + i * gap, w - 40, 15, col || C.white, t)}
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
        {Tx(x + 440, y + 168, 120, 15, C.mint, 'РОСТ +', 'right')}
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
        {['1. TRUE / FALSE / NG', '2. TRUE / FALSE / NG', '3. MATCH HEADINGS'].map((q, i) => [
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

// the calibration test: an essay with a known band, the AI without and with the criteria
function Calib({ at, dur, tNo, tYes }) {
  const x = 70, y = 262, w = 380
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={w} height={96} fill={C.ink} /><rect x={x + 6} y={y + 6} width={w - 12} height={84} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 340, 12, '#6a6070', 'ЭССЕ ИЗ КНИГИ CAMBRIDGE')}
      {Tx(x + 20, y + 52, 240, 15, C.ink, 'ОЦЕНКА:')}{Tx(x + 240, y + 46, 120, 26, '#9e1f2c', '5.5', 'right')}
      <Layer {...fit(tNo, dur, dur)} animate={popSlide(0.15)}>
        {box(x, y + 116, w, 70, C.red, C.navy1)}{logo('claude', x + 14, y + 136, 24)}
        {Tx(x + 50, y + 142, 230, 13, C.white, 'БЕЗ КРИТЕРИЕВ:')}{Tx(x + 260, y + 134, 100, 26, C.red, '7.0', 'right')}
      </Layer>
      <Layer {...fit(tYes, dur, dur)} animate={popSlide(0.15)}>
        {box(x, y + 206, w, 70, C.mint, C.navy1)}{logo('claude', x + 14, y + 226, 24)}
        {Tx(x + 50, y + 232, 230, 13, C.white, 'С КРИТЕРИЯМИ:')}{Tx(x + 260, y + 224, 100, 26, C.mintL, '5.5', 'right')}
      </Layer>
    </Layer>
  )
}
// his personal error list: the rows, then the count
function ErrList({ at, dur, rows, tCount, count }) {
  const x = 70, y = 330, w = 380
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={w} height={64 + rows.length * 34} fill={C.ink} /><rect x={x + 6} y={y + 6} width={w - 12} height={52 + rows.length * 34} fill="#fff3b0" />
      {Tx(x + 20, y + 20, 340, 12, '#6a6070', 'МОЙ СПИСОК ОШИБОК')}
      {rows.map(([t, s], i) => <Layer {...fit(s, dur, dur)} animate={popSlide(0.12)}>{Tx(x + 20, y + 52 + i * 34, 340, 14, C.ink, '• ' + t)}</Layer>)}
      <Layer {...fit(tCount, dur, dur)} centre animate={popScale(0.2)}>{Tx(x + 250, y + 16, 110, 30, '#9e1f2c', String(count), 'right')}</Layer>
    </Layer>
  )
}
// the 40-minute split: a bar of 5 / 30 / 5 with its labels on their words
function TimeSplit({ at, dur, t }) {
  const x = 70, y = 340, w = 580, segs = [['ПЛАН', '5', 72, C.gold], ['ТЕКСТ', '30', 436, C.mint], ['ПРОВЕРКА', '5', 72, C.blue3]]
  let cx = x
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x - 6, y - 6, w + 12, 120, C.gold, C.navy1)}
      {segs.map(([n, m, sw, col], i) => { const ox = cx; cx += sw; return (
        <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}>
          <rect x={ox + 2} y={y + 10} width={sw - 4} height={40} fill={col} />
          {Tx(ox, y + 18, sw, 18, C.ink, m, 'center')}
          {Tx(ox - (i === 2 ? 60 : 0), y + 66, sw + 60, 11, col, n, i === 0 ? 'left' : i === 2 ? 'right' : 'center')}
        </Layer>
      ) })}
    </Layer>
  )
}
// the three apps, greyed out and crossed: no internet
function NoAI({ at, dur }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {[['deepseek', 70], ['claude', 196], ['chatgpt', 322]].map(([k, x], i) => (
        <Layer {...fit(i * 0.25, dur, dur)} centre animate={popScale(0.2)}>
          <rect x={x - 4} y={326} width={108} height={108} fill={C.ink} />{logo(k, x, 330, 100)}
          <rect x={x} y={330} width={100} height={100} fill="#0b0c26" opacity={0.55} />
          <rect x={x + 10} y={376} width={80} height={8} fill={C.red} />
        </Layer>
      ))}
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0, the three app logos, «part 2»
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.16, 1.05]} swaps={blinks('hook_b', [2.0])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 150, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 214, text: '60 ДНЕЙ ТОЛЬКО С ИИ?', size: 30, color: C.white, under: C.blue2 })}</Layer>
    {[['deepseek', 0.35, 100], ['claude', 0.6, 290], ['chatgpt', 0.85, 480]].map(([k, t, x]) => (
      <Layer at={t} dur={dur - t} centre animate={popScale(0.25)}><rect x={x - 6} y={464} width={152} height={152} fill={C.ink} />{logo(k, x, 470, 140)}</Layer>
    ))}
    <Chip at={rel(at, 'part2')} dur={dur - rel(at, 'part2')} x={130} y={300} text="ЧАСТЬ 2: ДНИ 31-60" color={C.red} size={18} />
  </Sc>
))
// 02 last time: the AI said 7.5, the examiner 6.0 — why?
shot(T.recap, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="examB" zoom={[1.0, 1.06]}>
    <Layer {...fit(rel(at, 'r75') - 0.1, dur, dur)} animate={popSlide()}>{box(70, 200, 380, 150, C.red, C.navy1)}</Layer>
    <Layer {...fit(rel(at, 'r75'), dur, dur)} animate={popSlide(0.12)}>{logo('claude', 88, 222)}{Tx(126, 230, 200, 14, C.grey3, 'ИИ:')}{Tx(300, 222, 130, 30, C.mintL, '7.5', 'right')}</Layer>
    <Layer {...fit(rel(at, 'r6'), dur, dur)} animate={popSlide(0.12)}>{Tx(88, 292, 240, 14, C.grey3, 'ЭКЗАМЕНАТОР:')}{Tx(300, 284, 130, 30, C.red, '6.0', 'right')}</Layer>
    <BigTitle at={rel(at, 'why')} dur={dur - rel(at, 'why')} y={420} text="ПОЧЕМУ?" size={44} />
  </Scene>
))
// 03 neural networks are trained to please people, so the AI praises even a weak essay (concept illustration)
shot(T.please, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_flatter" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={200} text="ИИ УЧАТ НРАВИТЬСЯ" color={C.blue3} fg={C.ink} size={16} />
    <Chip at={rel(at, 'praise')} dur={dur - rel(at, 'praise')} x={70} y={262} text="ХВАЛИТ ДАЖЕ СЛАБОЕ" color={C.red} size={16} />
  </Scene>
))
// 04 fix 1: the official criteria + the strict prompt
shot(T.two, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="prompt" zoom={[1.0, 1.06]} swaps={blinks('prompt_b', [1.5, 4.2])}>
    {hud('ДЕНЬ 31', 3)}
    <Chip at={0.05} dur={rel(at, 'first') - 0.05} x={70} y={262} text="2 ШАГА" color={C.gold} fg={C.ink} size={20} />
    <PromptCard at={rel(at, 'first')} dur={dur - rel(at, 'first')} app="claude" y={436} gap={40} rows={[
      ['+ ОФИЦИАЛЬНЫЕ КРИТЕРИИ IELTS', 0.15, C.mintL], ['(в открытом доступе)', rel(at, 'open') - rel(at, 'first'), C.grey3],
      ['Будь самым строгим экзаменатором.', rel(at, 'strict') - rel(at, 'first')], ['Сначала найди, за что снизить.', rel(at, 'lower') - rel(at, 'first'), C.red]]} />
  </Sc>
))
// 05 fix 2: the calibration test on a Cambridge essay with a known band
shot(T.second, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="check" zoom={[1.0, 1.08]} swaps={[['check_w', rel(at, 'wcrit') + 0.4, dur]]}>
    {hud('ДЕНЬ 32', 3)}
    <Chip at={0.05} dur={rel(at, 'book') - 0.05} x={70} y={262} text="ШАГ 2: ПРОВЕРКА" color={C.gold} fg={C.ink} size={18} />
    <Calib at={rel(at, 'book')} dur={dur - rel(at, 'book')} tNo={rel(at, 'nocrit') - rel(at, 'book')} tYes={rel(at, 'wcrit') - rel(at, 'book')} />
  </Sc>
))
// 06 a bullseye: now the AI can be trusted (concept illustration)
shot(T.hit, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_dart" zoom={[1.0, 1.06]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="ПОПАЛ!" size={48} color={C.mintL} under={C.ink} />
    <Chip at={rel(at, 'trust')} dur={dur - rel(at, 'trust')} x={70} y={290} text="ТЕПЕРЬ ИИ МОЖНО ВЕРИТЬ" color={C.mint} fg={C.ink} size={14} />
  </Scene>
))
// 07 day 35: one essay and one main tip a day; every mistake goes into his own list
shot(T.d35, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="self" zoom={[1.0, 1.06]} swaps={blinks('self_b', [1.6])}>
    {hud('ДЕНЬ 35', 3)}
    <Chip at={rel(at, 'daily')} dur={dur - rel(at, 'daily')} x={70} y={262} text="1 ЭССЕ + 1 ПОДСКАЗКА В ДЕНЬ" color={C.navy3} size={13} />
    <ErrList at={rel(at, 'list')} dur={dur - rel(at, 'list')} rows={[['АРТИКЛИ', rel(at, 'art') - rel(at, 'list')], ['ПОВТОРЫ', rel(at, 'art') - rel(at, 'list') + 0.5], ['СВЯЗКИ', rel(at, 'art') - rel(at, 'list') + 1.0]]} tCount={rel(at, 'l12') - rel(at, 'list')} count={12} />
  </Sc>
))
// 08 day 45, the twist: a timed mock — the essay is not finished; the AI never timed him
shot(T.d45, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="unfin" zoom={[1.04, 1.14]} swaps={blinks('unfin_b', [2.0])}>
    {hud('ДЕНЬ 45', 4)}
    <BigTitle at={0.05} dur={rel(at, 'unfin') - 0.05} y={200} text="ПОВОРОТ!" size={48} />
    <Chip at={rel(at, 'unfin')} dur={dur - rel(at, 'unfin')} x={70} y={262} text="ЭССЕ НЕ ДОПИСАНО" color={C.red} size={16} />
    <Chip at={rel(at, 'never')} dur={dur - rel(at, 'never')} x={70} y={326} text="ИИ НЕ ЗАСЕКАЛ ВРЕМЯ" color={C.navy3} size={15} />
  </Sc>
))
// 09 now: forty minutes, not a second more — 5 plan, 30 text, 5 checking against the list
shot(T.m40, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="timed" zoom={[1.0, 1.06]} swaps={blinks('timed_b', [1.8])}>
    {hud('ДЕНЬ 46', 4)}
    <BigTitle at={0.05} dur={dur - 0.05} y={262} text="40 МИНУТ" size={40} />
    <TimeSplit at={rel(at, 'plan5') - 0.2} dur={dur - rel(at, 'plan5') + 0.2} t={[0.2, rel(at, 't30') - rel(at, 'plan5') + 0.2, rel(at, 'chk5') - rel(at, 'plan5') + 0.2]} />
  </Sc>
))
// 10 speaking: the AI asks Part 3 questions and argues; the error list shrinks 5 -> 3
shot(T.speak, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="speak" zoom={[1.0, 1.06]} swaps={talk('speak_t', 0.2, rel(at, 'l5'))}>
    {hud('ДЕНЬ 50', 4)}
    <PromptCard at={0.05} dur={rel(at, 'l5') - 0.05} app="chatgpt" w={380} rows={[['SPEAKING · PART 3', 0.1, SK.S], ['«А почему?»', rel(at, 'argue')], ['«А если наоборот?»', rel(at, 'argue') + 0.8]]} />
    <ErrList at={rel(at, 'l5')} dur={dur - rel(at, 'l5')} rows={[['АРТИКЛИ', 0.1], ['СВЯЗКИ', 0.2]]} tCount={0.1} count={5} />
    <Layer at={rel(at, 'l3')} dur={dur - rel(at, 'l3')} centre animate={popScale(0.2)}>{box(330, 300, 120, 70, C.mint, C.navy1)}{Tx(330, 318, 120, 30, C.mintL, '→ 3', 'center')}</Layer>
  </Sc>
))
// 11 day 58: the internet is off all day — no DeepSeek, no Claude, no ChatGPT; he writes and finds two mistakes himself
shot(T.d58, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="offline" zoom={[1.0, 1.08]} swaps={[...blinks('offline_b', [1.4]), ['offline_h', rel(at, 'finds') + 0.3, dur]]}>
    {hud('ДЕНЬ 58', 4)}
    <BigTitle at={0.05} dur={rel(at, 'offline') - 0.05} y={262} text="ДЕНЬ 58" size={48} />
    <Chip at={rel(at, 'offline')} dur={dur - rel(at, 'offline')} x={70} y={262} text="НЕТ ИНТЕРНЕТА" color={C.red} size={18} />
    <NoAI at={rel(at, 'noai')} dur={rel(at, 'writes') - rel(at, 'noai')} />
    <Chip at={rel(at, 'writes')} dur={dur - rel(at, 'writes')} x={70} y={330} text="ПИШЕТ САМ" color={C.navy3} size={16} />
    <Chip at={rel(at, 'finds') + 0.3} dur={dur - rel(at, 'finds') - 0.3} x={70} y={392} text="НАШЁЛ 2 ОШИБКИ САМ" color={C.mint} fg={C.ink} size={15} />
  </Sc>
))
// 12 the AI's tips now live in his own head (concept illustration)
shot(T.head, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_head" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={200} text="ПОДСКАЗКИ ИИ" color={C.blue3} fg={C.ink} size={16} />
    <Chip at={0.7} dur={dur - 0.7} x={70} y={262} text="УЖЕ В ГОЛОВЕ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
// 13 day 60: the exam
shot(T.d60, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hallw" zoom={[1.0, 1.08]} swaps={blinks('hallw_b', [1.2])}>
    <BigTitle at={0.05} dur={dur - 0.05} y={400} text="ДЕНЬ 60" size={48} />
    <Chip at={rel(at, 'exam')} dur={dur - rel(at, 'exam')} x={70} y={470} text="ЭКЗАМЕН · БЕЗ ИИ" color={C.navy3} size={16} />
  </Sc>
))
// 14 the result in the order it is read: W 7.5, R 7.0, L 7.0, S 6.5 -> overall 7.0
shot(T.rW - 0.5, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['WRITING', 5.0, 7.5, SK.W], ['READING', 5.5, 7.0, SK.R], ['LISTENING', 6.0, 7.0, SK.L], ['SPEAKING', 5.5, 6.5, SK.S]]}
      times={[rel(at, 'rW') - 0.2, rel(at, 'rRL') - 0.2, rel(at, 'rRL') + 0.3, rel(at, 'rS') - 0.2]} />
    <Layer at={rel(at, 'overall') - 0.05} dur={dur - rel(at, 'overall') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '7.0', 'right')}</Layer>
  </Scene>
))
// 15 the moral: the AI did not write for him; one mistake a day, fixed
shot(T.moral, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.08]} swaps={blinks('end_b', [1.2])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="5.5 → 7.0 ЗА 60 ДНЕЙ" color={C.gold} fg={C.ink} size={16} />
    <Chip at={0.4} dur={dur - 0.4} x={70} y={326} text="ИИ НЕ ПИСАЛ ЗА НЕГО" color={C.navy3} size={15} />
    <Chip at={rel(at, 'one')} dur={dur - rel(at, 'one')} x={70} y={390} text="1 ОШИБКА В ДЕНЬ → ИСПРАВИТЬ" color={C.mint} fg={C.ink} size={13} />
  </Sc>
))
// 16 the next episode over the night city
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 300, text: '60 ДНЕЙ С ТЕЛЕФОНОМ', size: 28 })}{HookTitle({ y: 352, text: 'НА АНГЛИЙСКОМ?', size: 32, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={0.8} dur={dur - 0.8} x={110} y={440} text="СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
