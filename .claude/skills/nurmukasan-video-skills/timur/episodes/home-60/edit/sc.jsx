import { W, H, C, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip } from './ui.jsx'
import { box, T as Tx, Bubble } from './ui3.jsx'
import { HookTitle } from './ui6.jsx'
import { fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если 60 дней говорить дома только по-английски?» (home-60 v2). The user on v1: fix the pacing, drop «даже с совой»,
// new viewers must understand everything on the first watch, no clever asides. So every block is the same: the day on the HUD ->
// a red ПРОБЛЕМА tag -> the СОВЕТ №N card -> the example in a bubble with its translation -> a green tag that says why it helps.
// Only our own plates (the kitchen, the room, the mirror, the mock exam): the metaphor pictures of v1 (a detour, a commentator's
// booth, a magic mirror) are gone, they needed explaining. Timur, 17, understands English but can't speak: Speaking (the oral part)
// 5.5 of 9, he needs 6.5; nobody to talk to -> 60 days only English at home; mom knows some English and agreed to help. Tips:
// describe a word you don't know; say aloud what you do; write down the missing words, translate them in the evening, say them the
// next day; train Part 2 with a timer (1 min + 2 min) in front of the mirror; English fillers instead of «э-э-э». Day 60: the mock
// 5.5 -> 6.5. Layout: cards at y 236-480 above the faces; the room owl (x 490-570, y 500-590 on the plate) stays free; captions y 872.

const rel = (at, k) => Math.max(0.05, T[k] - at)
// camera guard: lifts faces that sit low so they end at y <= 800, above the captions (the kitchen is now a medium shot, no guard)
const FB = { room: 812 }
const Sc = ({ base, zoom = [1, 1.05], ...o }) => {
  const fb = FB[base.split('_')[0]]
  if (!fb) return Scene({ base, zoom, ...o })
  const z = zoom.map((v) => Math.max(v, 480 / (1280 - fb) + 0.005))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}
const talk = (k, dur, from = 0.1) => every(k, dur, 0.32, 0.16, from)

// --- the HUD: day N of 60 (ten segments) and the Speaking band --------------------------------------------------------------------
const calIcon = (x, y) => [<rect x={x} y={y + 6} width={40} height={34} fill={C.white} />, <rect x={x} y={y + 6} width={40} height={10} fill={C.red} />,
  <rect x={x + 8} y={y} width={4} height={10} fill={C.grey2} />, <rect x={x + 28} y={y} width={4} height={10} fill={C.grey2} />,
  ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => <rect x={x + 4 + c * 9} y={y + 20 + r * 6} width={5} height={4} fill={C.grey3} />))]
function Hud({ dur, day, band = '5.5', band2 = null, t2 = 99, from = 0 }) {
  const hf = fit(from, dur, dur), t2r = t2 - hf.at, seg = Math.round(day / 6)
  return (
    <Layer {...hf} animate={from > 0.05 ? popSlide() : undefined}>
      {box(56, 128, 300, 62, C.gold, C.navy1)}
      {calIcon(66, 138)}
      {Tx(120, 136, 230, 9, C.grey3, 'ДОМА — ТОЛЬКО ENGLISH')}
      {Tx(120, 152, 230, 14, C.white, 'ДЕНЬ ' + day + ' ИЗ 60')}
      {Array.from({ length: 10 }, (_, i) => <rect x={120 + i * 23} y={174} width={18} height={8} fill={i < seg ? C.mint : '#3a3a6e'} />)}
      {box(470, 128, 194, 62, C.mint, C.navy1)}
      {Tx(482, 136, 170, 9, C.grey3, 'SPEAKING')}
      {Tx(482, 154, 170, 24, C.white, band)}
      {band2 && t2r < hf.dur - 0.05 ? <Layer {...fit(Math.max(0, t2r), hf.dur, hf.dur)} centre animate={popScale(0.3)}><rect x={478} y={150} width={180} height={34} fill={C.navy1} />{Tx(482, 154, 170, 24, C.mintL, band2)}</Layer> : null}
    </Layer>
  )
}
function Tag({ at, dur, x, y, text, col = C.gold, fg = C.ink, size = 14 }) {
  const w = text.length * size + 24
  return (
    <Layer at={at} dur={dur} animate={popSlide(0.18)}>
      <rect x={x + 3} y={y + 3} width={w + 6} height={size + 22} fill="#05060f" opacity={0.4} />
      <rect x={x - 3} y={y - 3} width={w + 6} height={size + 22} fill={C.ink} />
      <rect x={x} y={y} width={w} height={size + 16} fill={col} />
      {Tx(x + 12, y + 8, w, size, fg, text)}
    </Layer>
  )
}
function Tip({ at, dur, n, title, sub = null, y = 236 }) {
  return (
    <Layer at={at} dur={dur} centre animate={popScale(0.25)}>
      {box(56, y, 608, sub ? 112 : 78, C.gold, C.navy1)}
      <rect x={56} y={y} width={170} height={28} fill={C.gold} />{Tx(56, y + 9, 170, 11, C.ink, 'СОВЕТ №' + n, 'center')}
      {Tx(72, y + 42, 576, title.length > 26 ? 15 : 19, C.white, title)}
      {sub ? Tx(72, y + 80, 576, 13, C.yellow, sub) : null}
    </Layer>
  )
}
const fitAt = (t, dur) => fit(t, dur, dur)
// a speech bubble in English, its translation as a second, smaller grey line inside the bubble
const Say = ({ at, dur, x: x0, y, w: w0, en, ru, name, tab = C.blue2, tail = 'mid', size = 18 }) => {
  const w = Math.max(w0, en.length * size + 44, ru ? ru.length * 11 + 44 : 0), x = Math.max(56, Math.min(x0, 664 - w))   // one line, inside x 56-664
  return [
  <Bubble at={at} dur={dur} x={x} y={y} w={w} text={en} name={name} tab={tab} tail={tail} size={size} lines={ru ? 2 : 1} />,
  ru ? <Layer at={Math.min(at + 0.25, at + dur - 0.05)} dur={Math.max(0.05, dur - 0.25)}>{Tx(x + 18, y + 22 + size * 1.45, w - 36, 11, '#6a6a80', ru)}</Layer> : null]
}

// tip 1: you don't know «половник» — describe it: «the big spoon for soup»
function Detour({ at, dur, tBig }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 326, 608, 130, C.gold, C.navy1)}
      {Tx(72, 342, 220, 10, C.grey3, 'НЕ ЗНАЕШЬ:')}{Tx(250, 336, 400, 18, '#ff8a8a', 'половник = ???')}
      {tBig < dur - 0.05 ? <Layer {...fit(tBig, dur, dur)} animate={popSlide(0.15)}>{Tx(72, 400, 220, 10, C.grey3, 'ОПИШИ:')}{Tx(250, 394, 400, 16, C.mintL, 'the big spoon for soup')}{Tx(250, 420, 400, 10, C.grey3, '= большая ложка для супа')}</Layer> : null}
    </Layer>
  )
}
// tip 3: write the missing words down in Russian, find the English in the evening
function GapNote({ at, dur, tEve, tt }) {
  const rows = [['ПЛИТА', 'stove'], ['СКОВОРОДКА', 'frying pan']], y0 = 250
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={60} y={y0} width={600} height={130} fill={C.ink} /><rect x={64} y={y0 + 4} width={592} height={122} fill="#fbf8f0" />
      {[0, 1].map((i) => <rect x={70} y={y0 + 66 + i * 32} width={580} height={2} fill="#c3d1ef" />)}
      <rect x={330} y={y0 + 10} width={2} height={110} fill="#e8a0a0" />
      {Tx(78, y0 + 14, 240, 9, '#8a8aa0', 'СНАЧАЛА ПО-РУССКИ')}
      {tEve < dur - 0.05 ? <Layer {...fit(tEve, dur, dur)}>{Tx(342, y0 + 14, 300, 9, '#3f9a5a', 'ВЕЧЕРОМ — ПЕРЕВОД')}</Layer> : null}
      {rows.map(([ru, en], i) => [
        <Layer {...fit(0.2 + i * 0.3, dur, dur)}>{Tx(82, y0 + 44 + i * 32, 240, 14, '#2e3a6a', ru)}</Layer>,
        tt[i] < dur - 0.05 ? <Layer {...fit(tt[i], dur, dur)} animate={popSlide(0.12)}>{Tx(346, y0 + 42 + i * 32, 300, 16, '#c8402e', en)}</Layer> : null])}
    </Layer>
  )
}
// tip 4: the mirror as Speaking Part 2 — 1 minute to prepare, 2 minutes to talk; the topic: anything in the flat
function Part2({ at, dur, tTwo, tTopic }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 160, C.gold, C.navy1)}
      {Tx(72, 250, 400, 10, C.gold, 'SPEAKING · ЧАСТЬ 2')}
      <rect x={72} y={272} width={200} height={48} fill={C.mint} />{Tx(72, 280, 200, 14, C.ink, '1:00', 'center')}{Tx(72, 302, 200, 9, C.ink, 'ПОДГОТОВКА', 'center')}
      {tTwo < dur - 0.05 ? <Layer {...fit(tTwo, dur, dur)} animate={popSlide(0.12)}>{Tx(282, 286, 40, 16, C.gold, '→')}<rect x={324} y={272} width={200} height={48} fill={C.gold} />{Tx(324, 280, 200, 14, C.ink, '2:00', 'center')}{Tx(324, 302, 200, 9, C.ink, 'РЕЧЬ', 'center')}</Layer> : null}
      {tTopic < dur - 0.05 ? <Layer {...fit(tTopic, dur, dur)} animate={popSlide(0.12)}>{Tx(72, 336, 580, 12, C.white, 'Describe something you use every day')}{Tx(72, 360, 580, 10, C.grey3, 'опиши вещь, которой пользуешься каждый день')}</Layer> : null}
    </Layer>
  )
}
// tip 5: English fillers instead of «э-э-э», each with its translation
function Fillers({ at, dur, times, y0 = 326 }) {
  const rows = [['Well...', 'ну...'], ['Let me think...', 'дай подумать...'], ["That's a good question", 'хороший вопрос']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, y0, 608, 146, C.gold, C.navy1)}
      {Tx(72, y0 + 14, 300, 10, '#ff8a8a', 'ВМЕСТО «Э-Э-Э»:')}
      {rows.map(([en, ru], i) => (times[i] < dur - 0.05 ? <Layer {...fit(times[i], dur, dur)} animate={popSlide(0.12)}>{Tx(72, y0 + 40 + i * 34, 360, 15, C.mintL, en)}{Tx(440, y0 + 43 + i * 34, 210, 10, C.grey3, ru)}</Layer> : null))}
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])
const day = (k) => T[k] - 0.3                       // a new day cuts in during the pause before its words
const title = (dur) => <Layer at={0} dur={dur}>{HookTitle({ y: 120, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 172, text: '60 ДНЕЙ ГОВОРИТЬ', size: 26, color: C.white, under: C.blue2 })}{HookTitle({ y: 214, text: 'ДОМА ПО-АНГЛИЙСКИ?', size: 26, color: C.gold })}</Layer>
const Prob = (p) => <Tag {...p} col="#e05a5a" fg={C.white} size={p.size || 13} />
const Why = (p) => <Tag {...p} col={C.mint} fg={C.ink} size={p.size || 13} />
const MOM = { name: 'МАМА', tab: '#c8607a', tail: 'right' }

// 01 the hook on frame 0: the kitchen, Timur asks mom in English; the question
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_ask" zoom={[1.0, 1.03]}>{title(dur)}<Say at={0.3} dur={dur - 0.3} x={56} y={480} w={420} en="Mom, what's for dinner?" ru="мам, что на ужин?" name="ТИМУР" /></Sc>
))
// 02 this is Timur, 17, preparing for IELTS; he understands English but can't speak
shot(T.timur, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_quiet" swaps={blinks('room_quiet_b', [1.4])} zoom={[1.0, 1.04]}>
    <Tag {...fitAt(rel(at, 'age'), dur)} x={56} y={236} text="17 ЛЕТ · ГОТОВИТСЯ К IELTS" col={C.navy3} fg={C.white} size={14} />
    {(() => { const g = fitAt(rel(at, 'cant'), dur); return (
      <Layer {...g} animate={popSlide()}>{box(56, 296, 420, 104, C.gold, C.navy1)}{Tx(76, 314, 380, 15, C.mintL, 'ПОНИМАЕТ — ДА')}
        <Layer {...fit(0.9, g.dur, g.dur)} animate={popSlide(0.12)}>{Tx(76, 356, 380, 15, '#ff8a8a', 'ГОВОРИТ — НЕТ')}</Layer></Layer>) })()}
  </Sc>
))
// 03 Speaking — the oral part: 5.5 of 9 now, he needs 6.5
shot(T.band, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_quiet" swaps={blinks('room_quiet_b', [1.2])} zoom={[1.02, 1.05]}>
    <Hud dur={dur} day={0} from={0.05} />
    {(() => { const g = fitAt(0.15, dur); return (
      <Layer {...g} animate={popSlide()}>{box(56, 236, 480, 150, C.gold, C.navy1)}{Tx(72, 250, 450, 10, C.gold, 'SPEAKING — УСТНАЯ ЧАСТЬ')}
        <Layer {...fit(rel(at, 'five') - 0.15, g.dur, g.dur)} animate={popSlide(0.12)}>{Tx(72, 280, 450, 15, C.white, 'СЕЙЧАС:')}{Tx(250, 276, 280, 22, '#ff8a8a', '5.5 ИЗ 9')}</Layer>
        <Layer {...fit(rel(at, 'need') - 0.15, g.dur, g.dur)} animate={popSlide(0.12)}>{Tx(72, 330, 450, 15, C.white, 'НУЖНО:')}{Tx(250, 326, 280, 22, C.mintL, '6.5')}</Layer></Layer>) })()}
  </Sc>
))
// 04 nobody to talk to
shot(T.noone, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_quiet_b" zoom={[1.02, 1.05]}>
    <Hud dur={dur} day={0} />
    <Prob {...fitAt(0.1, dur)} x={56} y={236} text="ГОВОРИТЬ НЕ С КЕМ" size={15} />
  </Sc>
))
// 05 the rule: 60 days, at home only English
shot(T.rule, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_rule" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={0} />
    <Layer {...fitAt(0.25, dur)} centre animate={popScale(0.25)}>{box(110, 250, 500, 116, C.gold, '#fff3b0')}{Tx(110, 266, 500, 11, '#8a6a20', 'НОВОЕ ПРАВИЛО НА 60 ДНЕЙ', 'center')}{Tx(110, 300, 500, 22, C.ink, 'ДОМА — ТОЛЬКО ENGLISH', 'center')}</Layer>
  </Sc>
))
// 06 mom knows some English and agreed to help
shot(T.mom, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_okay" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={0} />
    <Tag {...fitAt(0.1, dur)} x={56} y={236} text="МАМА НЕМНОГО ЗНАЕТ АНГЛИЙСКИЙ" col={C.navy3} fg={C.white} size={13} />
    <Say at={Math.min(0.7, dur - 0.1)} dur={Math.max(0.05, dur - 0.7)} x={300} y={480} w={300} en="OK, let's try!" ru="хорошо, давай попробуем!" {...MOM} />
  </Sc>
))
// 07 day 1 — the problem: «Mom, where is the…» — he doesn't know «половник»
shot(day('d1'), ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_ask" swaps={[['kit_stuck', rel(at, 'stops'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={1} />
    <Say at={rel(at, 'where')} dur={dur - rel(at, 'where')} x={56} y={480} w={420} en="Mom, where is the..." ru="мам, где этот..." name="ТИМУР" />
    <Prob {...fitAt(rel(at, 'dunno'), dur)} x={56} y={236} text="ПРОБЛЕМА: НЕ ЗНАЕТ СЛОВО «ПОЛОВНИК»" />
  </Sc>
))
// 08 tip 1 — describe the word: «the big spoon for soup»; mom understood; it earns points in the exam too
shot(T.tip1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_mom" swaps={[['kit_okay', rel(at, 'got'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={1} />
    <Tip {...fitAt(0.05, dur)} n={1} title="НЕ ЗНАЕШЬ СЛОВО — ОПИШИ ЕГО" />
    <Detour {...fit(rel(at, 'big') - 0.1, rel(at, 'exam1') - rel(at, 'big'), dur)} tBig={0.5} />
    <Say at={rel(at, 'got')} dur={dur - rel(at, 'got')} x={330} y={480} w={260} en="Here you go!" ru="вот, держи!" {...MOM} />
    <Why {...fitAt(rel(at, 'exam1'), dur)} x={56} y={330} text="НА ЭКЗАМЕНЕ ЗА ЭТО ДАЮТ БАЛЛЫ" />
  </Sc>
))
// 09 week 1 — the problem: in the daytime mom is at work, nobody to talk to
shot(day('w1'), ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_solo_c" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={7} />
    <Prob {...fitAt(rel(at, 'work'), dur)} x={56} y={236} text="ПРОБЛЕМА: ДНЁМ ГОВОРИТЬ НЕ С КЕМ" />
  </Sc>
))
// 10 tip 2 — say aloud what you do: «I'm making tea»
shot(T.tip2, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_solo_c" swaps={talk('kit_solo', dur, 0.3)} zoom={[1.02, 1.06]}>
    <Hud dur={dur} day={7} />
    <Tip {...fitAt(0.05, dur)} n={2} title="ГОВОРИ ВСЛУХ ВСЁ, ЧТО ДЕЛАЕШЬ" />
    <Say at={rel(at, 'tea')} dur={dur - rel(at, 'tea')} x={56} y={480} w={360} en="I'm making tea." ru="я делаю чай." name="ТИМУР" />
  </Sc>
))
// 11 «I'm looking for my socks» (in his room); why: practice even when you're alone
shot(T.socks, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_talk_c" swaps={talk('room_talk', dur)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={7} />
    <Tip at={0} dur={dur} n={2} title="ГОВОРИ ВСЛУХ ВСЁ, ЧТО ДЕЛАЕШЬ" />
    <Say at={0.05} dur={dur - 0.05} x={56} y={520} w={380} en="I'm looking for my socks." ru="я ищу носки." name="ТИМУР" size={15} />
    <Why {...fitAt(rel(at, 'alone'), dur)} x={56} y={330} text="ПРАКТИКА, ДАЖЕ КОГДА ТЫ ОДИН" />
  </Sc>
))
// 12 day 15 — the problem: the same words are missing every day (the frying pan, the stove)
shot(day('d15'), ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_solo_c" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={15} />
    <Prob {...fitAt(rel(at, 'lack'), dur)} x={56} y={236} text="ПРОБЛЕМА: НЕ ХВАТАЕТ ОДНИХ И ТЕХ ЖЕ СЛОВ" size={12} />
    <Tag {...fitAt(rel(at, 'lack') + 0.5, dur)} x={420} y={770} text="СКОВОРОДКА = ???" col="#ff8a8a" size={11} />
    <Tag {...fitAt(rel(at, 'lack') + 0.9, dur)} x={470} y={960} text="ПЛИТА = ???" col="#ff8a8a" size={11} />
  </Sc>
))
// 13 tip 3 — write the missing words down in Russian, the English in the evening, say them aloud the next day
shot(T.tip3, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_note" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={15} />
    <Tip {...fit(0.05, rel(at, 'first') - 0.1, dur)} n={3} title="ЗАПИСЫВАЙ СЛОВА, КОТОРЫХ НЕ ЗНАЕШЬ" />
    <GapNote {...fitAt(rel(at, 'first'), dur)} tEve={rel(at, 'eve') - rel(at, 'first')} tt={[rel(at, 'stove'), rel(at, 'pan')].map((t) => t - rel(at, 'first') + 0.1)} />
    <Why {...fitAt(rel(at, 'tmrw'), dur)} x={56} y={400} text="ЗАВТРА — СКАЖИ ИХ ВСЛУХ" />
  </Sc>
))
// 14 day 25 — short phrases work, but Speaking Part 2 needs up to 2 minutes on one topic
shot(day('d25'), ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_talk_c" swaps={talk('room_talk', dur, 0.3)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={25} />
    <Why {...fitAt(rel(at, 'short'), dur)} x={56} y={236} text="КОРОТКИЕ ФРАЗЫ — УЖЕ ПОЛУЧАЮТСЯ" />
    <Prob {...fitAt(rel(at, 'part2'), dur)} x={56} y={290} text="НО SPEAKING, ЧАСТЬ 2: ДО 2 МИНУТ НА ОДНУ ТЕМУ" size={12} />
  </Sc>
))
// 15 tip 4 — train Part 2 at home with a timer: 1 minute to prepare, 2 minutes to talk; the topic; in front of the mirror
shot(T.tip4, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mirror_c" swaps={talk('mirror_t', dur, 0.3)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={25} />
    <Tip {...fit(0.05, rel(at, 'prep') - 0.15, dur)} n={4} title="ТРЕНИРУЙ ЧАСТЬ 2 С ТАЙМЕРОМ" />
    <Part2 {...fitAt(rel(at, 'prep') - 0.1, dur)} tTwo={rel(at, 'two') - rel(at, 'prep') + 0.1} tTopic={rel(at, 'topic') - rel(at, 'prep') + 0.1} />
    <Why {...fitAt(rel(at, 'mirror'), dur)} x={56} y={410} text="ЗЕРКАЛО — КАК ЭКЗАМЕНАТОР" />
  </Scene>
))
// 16 day 40 — confident now, but when he thinks he drags «э-э-э»
shot(day('d40'), ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_ask" swaps={[['kit_stuck', rel(at, 'uhh'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={40} />
    <Say at={rel(at, 'conf')} dur={rel(at, 'uhh') - rel(at, 'conf')} x={56} y={480} w={420} en="I like winter because..." ru="я люблю зиму, потому что..." name="ТИМУР" />
    <Say at={rel(at, 'uhh')} dur={dur - rel(at, 'uhh')} x={56} y={480} w={420} en="...uhh... uhh..." ru="...э-э-э..." name="ТИМУР" />
    <Prob {...fitAt(rel(at, 'uhh') + 0.3, dur)} x={56} y={236} text="ПРОБЛЕМА: «Э-Э-Э» ВМЕСТО СЛОВ" />
  </Sc>
))
// 17 tip 5 — English phrases instead of «э-э-э»; why: time to think, the speech doesn't break
shot(T.tip5, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_talk_c" swaps={talk('room_talk', dur, 0.3)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={40} />
    <Tip {...fit(0.05, rel(at, 'time') - 0.1, dur)} n={5} title="ВМЕСТО «Э-Э-Э» — АНГЛИЙСКИЕ ФРАЗЫ" />
    <Fillers {...fitAt(rel(at, 'phr'), dur)} times={[rel(at, 'well'), rel(at, 'think'), rel(at, 'goodq')].map((t) => t - rel(at, 'phr'))} />
    <Why {...fitAt(rel(at, 'time'), dur)} x={56} y={236} text="ЕСТЬ ВРЕМЯ ПОДУМАТЬ — РЕЧЬ НЕ ОБРЫВАЕТСЯ" size={12} />
  </Sc>
))
// 18 day 60 — the mock Speaking exam: 5.5 -> 6.5
const wasNow = (at, g) => (
  <Layer {...g} centre animate={popScale(0.25)}>{box(110, 270, 500, 120, C.gold, C.navy1)}{Tx(130, 290, 200, 11, C.grey3, 'БЫЛО')}{Tx(130, 316, 200, 34, '#ff8a8a', '5.5')}
    <Layer {...fit(Math.max(0, T.now - (at + g.at)), g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(300, 320, 60, 26, C.gold, '→')}{Tx(400, 290, 200, 11, C.grey3, 'СТАЛО')}{Tx(400, 316, 200, 34, C.mintL, '6.5')}</Layer></Layer>)
shot(day('d60'), ({ at, dur }) => (
  <Scene at={at} dur={dur} base="exam_c" swaps={[...talk('exam_t', rel(at, 'was')), ['exam_happy', rel(at, 'now'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={60} band2="6.5" t2={rel(at, 'now') + 0.3} />
    <Tag {...fit(rel(at, 'mock'), rel(at, 'was') - rel(at, 'mock'), dur)} x={56} y={236} text="ПРОБНЫЙ ЭКЗАМЕН ПО SPEAKING" col={C.navy3} fg={C.white} size={14} />
    {wasNow(at, fitAt(rel(at, 'was'), dur))}
  </Scene>
))
// 19 the main thing: he spoke English every day
shot(T.main, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="exam_happy" zoom={[1.02, 1.06]}>
    <Hud dur={dur} day={60} band="6.5" />
    {wasNow(at, { at: 0, dur })}
    <Why {...fitAt(0.15, dur)} x={56} y={420} text="ГЛАВНОЕ — ГОВОРИТЬ ПО-АНГЛИЙСКИ КАЖДЫЙ ДЕНЬ" size={12} />
  </Scene>
))
// 20 the tease: an essay of 400 words instead of 250?
shot(T.next, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_end" swaps={blinks('room_end_b', [1.0])} zoom={[1.0, 1.05]}>
    <Hud dur={dur} day={60} band="6.5" />
    {(() => { const g = fitAt(0.2, dur); return (
      <Layer {...g} centre animate={popScale(0.3)}>{box(110, 250, 500, 150, C.gold, C.navy1)}{Tx(110, 268, 500, 11, C.grey3, 'СЛЕДУЮЩАЯ СЕРИЯ', 'center')}{Tx(110, 300, 500, 22, C.gold, 'ЭССЕ: 400 СЛОВ', 'center')}{Tx(110, 330, 500, 13, C.white, 'ВМЕСТО 250?', 'center')}
        <Layer {...fit(rel(at, 'watch') - 0.2, g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(110, 366, 500, 10, C.mintL, 'СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ', 'center')}</Layer></Layer>) })()}
  </Sc>
))
