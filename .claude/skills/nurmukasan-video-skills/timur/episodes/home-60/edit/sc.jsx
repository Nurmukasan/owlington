import { W, H, C, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip } from './ui.jsx'
import { box, T as Tx, Bubble } from './ui3.jsx'
import { HookTitle } from './ui6.jsx'
import { fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если 60 дней говорить по-английски даже дома?» (home-60, announced at the end of phone-60 and six-2). Timur, 17,
// understands everything but stays silent on Speaking (5.5). The rule: at home only English, even with mom and the owl. Winter:
// snow behind the windows. Five tips, each with an example and its translation: describe a word you don't know (the paraphrase is in
// the official Speaking criteria — the detour illustration); narrate your life like a football commentator (the booth); a gap
// notebook (Russian by day, English in the evening); the mirror as Speaking Part 2 (1 minute to prepare, 2 minutes to talk); English
// fillers instead of «э-э-э». Day 60: the mock Speaking 5.5 -> 6.5 — not many new words, he stopped going silent. The tease: an essay
// of 400 words instead of 250 (the next episode). Layout: cards at y 236-480 above the faces; the room owl (x 490-570, y 500-590)
// stays free; captions at y 872.

const rel = (at, k) => Math.max(0.05, T[k] - at)
// camera guard: the kitchen faces sit low (face bottom ~860) — zoom and lift them so they end at y <= 800, above the captions
const FB = { kit: 862, room: 812 }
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

// tip 1: you don't know «ladle» — describe it: «the big spoon for soup»; the paraphrase is in the official Speaking criteria
function Detour({ at, dur, tBig }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 320, 608, 130, C.gold, C.navy1)}
      {Tx(72, 336, 220, 10, C.grey3, 'НЕ ЗНАЕШЬ:')}{Tx(250, 330, 400, 18, '#ff8a8a', 'ladle ?')}{Tx(400, 336, 250, 10, C.grey3, '= половник')}
      {tBig < dur - 0.05 ? <Layer {...fit(tBig, dur, dur)} animate={popSlide(0.15)}>{Tx(72, 394, 220, 10, C.grey3, 'ОПИШИ:')}{Tx(250, 388, 400, 16, C.mintL, 'the big spoon for soup')}{Tx(250, 414, 400, 10, C.grey3, '= большая ложка для супа')}</Layer> : null}
    </Layer>
  )
}
// tip 3: the gap notebook — Russian words by day, the English in the evening (the ladle comes back)
function GapNote({ at, dur, tRu, tEve, tt }) {
  const rows = [['ПЛИТА', 'stove'], ['СКОВОРОДКА', 'frying pan'], ['ПОЛОВНИК', 'ladle']], y0 = 250
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={60} y={y0} width={600} height={160} fill={C.ink} /><rect x={64} y={y0 + 4} width={592} height={152} fill="#fbf8f0" />
      {[0, 1, 2].map((i) => <rect x={70} y={y0 + 66 + i * 32} width={580} height={2} fill="#c3d1ef" />)}
      <rect x={330} y={y0 + 10} width={2} height={140} fill="#e8a0a0" />
      {Tx(78, y0 + 14, 240, 9, '#8a8aa0', 'ДНЁМ: ПО-РУССКИ')}
      {tEve < dur - 0.05 ? <Layer {...fit(tEve, dur, dur)}>{Tx(342, y0 + 14, 300, 9, '#3f9a5a', 'ВЕЧЕРОМ: ПЕРЕВОД')}</Layer> : null}
      {rows.map(([ru, en], i) => [
        tRu + i * 0.3 < dur - 0.05 ? <Layer {...fit(tRu + i * 0.3, dur, dur)}>{Tx(82, y0 + 44 + i * 32, 240, 14, '#2e3a6a', ru)}</Layer> : null,
        tt[i] < dur - 0.05 ? <Layer {...fit(tt[i], dur, dur)} animate={popSlide(0.12)}>{Tx(346, y0 + 42 + i * 32, 300, 16, '#c8402e', en)}</Layer> : null])}
    </Layer>
  )
}
// tip 4: the mirror as Speaking Part 2 — 1 minute to prepare, 2 minutes to talk; the topic: anything in the flat
function Part2({ at, dur, tTwo, tTopic }) {
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 236, 608, 160, C.gold, C.navy1)}
      {Tx(72, 250, 300, 10, C.gold, 'SPEAKING · PART 2')}
      <rect x={72} y={272} width={200} height={48} fill={C.mint} />{Tx(72, 280, 200, 14, C.ink, '1:00', 'center')}{Tx(72, 302, 200, 9, C.ink, 'ПОДГОТОВКА', 'center')}
      {tTwo < dur - 0.05 ? <Layer {...fit(tTwo, dur, dur)} animate={popSlide(0.12)}>{Tx(282, 286, 40, 16, C.gold, '→')}<rect x={324} y={272} width={200} height={48} fill={C.gold} />{Tx(324, 280, 200, 14, C.ink, '2:00', 'center')}{Tx(324, 302, 200, 9, C.ink, 'РЕЧЬ', 'center')}</Layer> : null}
      {tTopic < dur - 0.05 ? <Layer {...fit(tTopic, dur, dur)} animate={popSlide(0.12)}>{Tx(72, 336, 580, 12, C.white, 'Describe something you use every day')}{Tx(72, 360, 580, 10, C.grey3, 'опиши вещь, которой пользуешься каждый день')}</Layer> : null}
    </Layer>
  )
}
// tip 5: English fillers instead of «э-э-э», each with its translation
function Fillers({ at, dur, times }) {
  const rows = [['Well...', 'ну...'], ['Let me think...', 'дай подумать...'], ["That's a good question", 'хороший вопрос']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(56, 250, 608, 150, C.gold, C.navy1)}
      {Tx(72, 264, 300, 10, '#ff8a8a', 'ВМЕСТО «Э-Э-Э»:')}
      {rows.map(([en, ru], i) => (times[i] < dur - 0.05 ? <Layer {...fit(times[i], dur, dur)} animate={popSlide(0.12)}>{Tx(72, 292 + i * 34, 360, 15, C.mintL, en)}{Tx(440, 295 + i * 34, 210, 10, C.grey3, ru)}</Layer> : null))}
    </Layer>
  )
}

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])
const title = (dur) => <Layer at={0} dur={dur}>{HookTitle({ y: 136, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 190, text: '60 ДНЕЙ ГОВОРИТЬ', size: 26, color: C.white, under: C.blue2 })}{HookTitle({ y: 232, text: 'ПО-АНГЛИЙСКИ ДОМА?', size: 26, color: C.gold })}</Layer>

// 01 the hook on frame 0: a snowy evening, Timur talks to the owl; the question
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_talk_c" swaps={talk('room_talk', dur)} zoom={[1.0, 1.04]}>{title(dur)}</Sc>
))
// 02 «Даже с мамой» — in the kitchen he asks mom in English
shot(T.mom, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_ask" zoom={[1.0, 1.03]}>{title(dur)}<Say at={0.1} dur={dur - 0.1} x={56} y={500} w={420} en="Mom, what's for dinner?" ru="мам, что на ужин?" name="ТИМУР" /></Sc>
))
// 03 «Даже с совой» — back in his room, talking to the owl on the sill
shot(T.owl, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_owl_c" swaps={talk('room_owl', dur)} zoom={[1.0, 1.03]}>{title(dur)}<Say at={0.1} dur={dur - 0.1} x={56} y={520} w={380} en="How are you, owl?" ru="как дела, сова?" name="ТИМУР" tail="right" /></Sc>
))
// 04 this is Timur, 17: he understands everything but is silent on Speaking — 5.5; nobody to talk to; the new rule
shot(T.timur, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_quiet" swaps={[...blinks('room_quiet_b', [1.6]), ['room_rule', rel(at, 'rule'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={0} from={0.05} />
    <Tag {...fitAt(rel(at, 'age'), dur)} x={70} y={236} text="17 ЛЕТ" col={C.navy3} fg={C.white} size={16} />
    <Tag {...fit(rel(at, 'noone'), rel(at, 'rule') - rel(at, 'noone'), dur)} x={70} y={300} text="ГОВОРИТЬ НЕ С КЕМ" col={C.red} fg={C.white} size={14} />
    <Layer {...fitAt(rel(at, 'rule'), dur)} centre animate={popScale(0.25)}>{box(110, 290, 500, 110, C.gold, '#fff3b0')}{Tx(110, 306, 500, 11, '#8a6a20', 'НОВОЕ ПРАВИЛО', 'center')}{Tx(110, 336, 500, 22, C.ink, 'ДОМА — ТОЛЬКО ENGLISH', 'center')}</Layer>
  </Sc>
))
// 05 day 1 in the kitchen: «Mom, where is the…» — he goes silent: he doesn't know «половник» (ladle)
shot(T.d1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_ask" swaps={[['kit_stuck', rel(at, 'stops'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={1} />
    <Say at={rel(at, 'where')} dur={dur - rel(at, 'where')} x={56} y={500} w={420} en="Mom, where is the..." ru="мам, где этот..." name="ТИМУР" />
    <Tag {...fitAt(rel(at, 'ladle'), dur)} x={430} y={260} text="ПОЛОВНИК = ???" col="#ff8a8a" size={12} />
  </Sc>
))
// 06 tip 1 — the detour: don't know the word, describe it; the paraphrase is in the Speaking criteria
shot(T.tip1, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_detour" zoom={[1.0, 1.05]}>
    <Tip {...fitAt(0.05, dur)} n={1} title="НЕ ЗНАЕШЬ СЛОВО — ОПИШИ ЕГО" y={150} />
    <Detour {...fitAt(rel(at, 'big') - 0.3, dur)} tBig={0.4} />
    <Chip at={rel(at, 'crit')} dur={dur - rel(at, 'crit')} x={56} y={480} text="КРИТЕРИЙ SPEAKING: ПЕРЕФРАЗ" color={C.navy3} size={12} />
  </Scene>
))
// 07 week 1: tip 2 — narrate your life like a football commentator
shot(T.w1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_solo_c" swaps={talk('kit_solo', dur, 0.3)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={7} />
    <Tip {...fitAt(rel(at, 'tip2'), dur)} n={2} title="КОММЕНТИРУЙ СВОЮ ЖИЗНЬ" />
  </Sc>
))
// 08 the commentator's booth over the kitchen
shot(T.fb, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_booth" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={56} y={130} text="КАК ФУТБОЛЬНЫЙ КОММЕНТАТОР" color={C.navy3} size={13} />
  </Scene>
))
// 09 «I'm making tea. I'm looking for my socks.» — every action out loud
shot(T.tea, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_solo_c" swaps={talk('kit_solo', dur)} zoom={[1.03, 1.07]}>
    <Hud dur={dur} day={7} />
    <Say at={0.05} dur={rel(at, 'socks') - 0.1} x={56} y={470} w={400} en="I'm making tea." ru="я делаю чай." name="ТИМУР" />
    <Say at={rel(at, 'socks')} dur={dur - rel(at, 'socks')} x={56} y={470} w={480} en="I'm looking for my socks." ru="я ищу свои носки." name="ТИМУР" />
    <Tag {...fit(rel(at, 'loud'), rel(at, 'brain') - rel(at, 'loud'), dur)} x={70} y={236} text="КАЖДОЕ ДЕЙСТВИЕ — ВСЛУХ" col={C.gold} size={13} />
    <Tag {...fitAt(rel(at, 'brain'), dur)} x={70} y={236} text="ДУМАЕШЬ, А НЕ ПЕРЕВОДИШЬ" col={C.mint} size={13} />
  </Sc>
))
// 10 day 15: tip 3 — the gap notebook (by day in Russian, in the evening the English)
shot(T.d15, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_note" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={15} />
    <Tip {...fit(rel(at, 'tip3'), rel(at, 'write') - rel(at, 'tip3') - 0.05, dur)} n={3} title="БЛОКНОТ ПРОБЕЛОВ" />
    <GapNote {...fitAt(rel(at, 'write'), dur)} tRu={0.2} tEve={rel(at, 'eve') - rel(at, 'write')} tt={[rel(at, 'stove'), rel(at, 'pan'), rel(at, 'dict')].map((t) => t - rel(at, 'write') + 0.3)} />
    <Chip at={rel(at, 'dict') + 0.4} dur={dur - rel(at, 'dict') - 0.4} x={56} y={510} text="ЛИЧНЫЙ СЛОВАРЬ" color={C.navy3} size={13} />
  </Sc>
))
// 11 day 25: every evening he talks to the mirror
shot(T.d25, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mirror_c" swaps={talk('mirror_t', dur, 0.3)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={25} />
  </Scene>
))
// 12 «свет мой, зеркальце»
shot(T.svet, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_mirror" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={56} y={130} text="SPEAKING У ЗЕРКАЛА" color={C.navy3} size={14} />
  </Scene>
))
// 13 tip 4 — like Speaking Part 2: 1 minute to prepare, 2 minutes to talk; a topic from the flat
shot(T.tip4, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="mirror_c" swaps={talk('mirror_t', dur, 0.3)} zoom={[1.02, 1.06]}>
    <Hud dur={dur} day={25} />
    <Part2 {...fitAt(rel(at, 'prep') - 0.1, dur)} tTwo={rel(at, 'two') - rel(at, 'prep') + 0.1} tTopic={rel(at, 'desc') - rel(at, 'prep') + 0.1} />
  </Scene>
))
// 14 day 40: mom already answers «okay»
shot(T.d40, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="kit_okay" zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={40} />
    <Say at={rel(at, 'okay') + 0.4} dur={dur - rel(at, 'okay') - 0.4} x={300} y={480} w={260} en="Okay!" name="МАМА" tab="#c8607a" tail="right" size={22} />
  </Sc>
))
// 15 «А сова всё ещё молчит» — the owl just stares
shot(T.owl2, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_owl_c" swaps={talk('room_owl', Math.min(dur, 1.2))} zoom={[1.03, 1.07]}>
    <Hud dur={dur} day={40} />
    <Say at={0.4} dur={dur - 0.4} x={420} y={380} w={150} en="..." name="СОВА" tab={C.gold} tail="left" size={22} />
  </Sc>
))
// 16 tip 5 — English fillers instead of «э-э-э»
shot(T.tip5, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_talk_c" swaps={talk('room_talk', dur, 0.3)} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={40} />
    <Tip {...fit(0.05, rel(at, 'links') - 0.1, dur)} n={5} title="ВМЕСТО «Э-Э-Э» — СВЯЗКИ" />
    <Fillers {...fitAt(rel(at, 'links'), dur)} times={[rel(at, 'well'), rel(at, 'think'), rel(at, 'goodq')].map((t) => t - rel(at, 'links'))} />
    <Chip at={rel(at, 'pause')} dur={dur - rel(at, 'pause')} x={56} y={500} text="ПАУЗА ЗВУЧИТ ЕСТЕСТВЕННО" color={C.navy3} size={12} />
  </Sc>
))
// 17 day 60: the mock Speaking — 5.5 -> 6.5; not many new words, he stopped going silent
shot(T.d60, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="exam_c" swaps={[...talk('exam_t', rel(at, 'was')), ['exam_happy', rel(at, 'now'), dur]]} zoom={[1.0, 1.04]}>
    <Hud dur={dur} day={60} band2="6.5" t2={rel(at, 'now') + 0.3} />
    <Tag {...fit(rel(at, 'mock'), rel(at, 'was') - rel(at, 'mock'), dur)} x={70} y={236} text="ПРОБНЫЙ SPEAKING" col={C.navy3} fg={C.white} size={14} />
    {(() => { const g = fitAt(rel(at, 'was'), dur); return (
      <Layer {...g} centre animate={popScale(0.25)}>{box(110, 270, 500, 120, C.gold, C.navy1)}{Tx(130, 290, 200, 11, C.grey3, 'БЫЛО')}{Tx(130, 316, 200, 34, '#ff8a8a', '5.5')}
        <Layer {...fit(rel(at, 'now') - rel(at, 'was'), g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(300, 320, 60, 26, C.gold, '→')}{Tx(400, 290, 200, 11, C.grey3, 'СТАЛО')}{Tx(400, 316, 200, 34, C.mintL, '6.5')}</Layer></Layer>) })()}
    <Tag {...fit(rel(at, 'few'), rel(at, 'stop') - rel(at, 'few'), dur)} x={70} y={420} text="НОВЫХ СЛОВ — НЕМНОГО" col={C.navy3} fg={C.white} size={13} />
    <Tag {...fitAt(rel(at, 'stop'), dur)} x={70} y={420} text="ОН ПЕРЕСТАЛ ЗАМОЛКАТЬ" col={C.mint} size={13} />
  </Scene>
))
// 18 the tease: an essay of 400 words instead of 250?
shot(T.next, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="room_end" swaps={blinks('room_end_b', [1.0])} zoom={[1.0, 1.05]}>
    <Hud dur={dur} day={60} band="6.5" />
    {(() => { const g = fitAt(0.2, dur); return (
      <Layer {...g} centre animate={popScale(0.3)}>{box(110, 250, 500, 150, C.gold, C.navy1)}{Tx(110, 268, 500, 11, C.grey3, 'СЛЕДУЮЩАЯ СЕРИЯ', 'center')}{Tx(110, 300, 500, 22, C.gold, 'ЭССЕ: 400 СЛОВ', 'center')}{Tx(110, 330, 500, 13, C.white, 'ВМЕСТО 250?', 'center')}
        <Layer {...fit(rel(at, 'watch') - 0.2, g.dur, g.dur)} animate={popSlide(0.15)}>{Tx(110, 366, 500, 10, C.mintL, 'СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ', 'center')}</Layer></Layer>) })()}
  </Sc>
))
