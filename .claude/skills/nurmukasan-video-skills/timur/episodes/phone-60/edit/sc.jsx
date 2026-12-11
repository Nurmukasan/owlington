import { W, H, C, IMG, Layer, Scene, blinks, every, popScale, popSlide } from './lib.jsx'
import { Chip, BigTitle, PowerUp } from './ui.jsx'
import { Glitch, box, T as Tx } from './ui3.jsx'
import { Hud5, HookTitle, Scores5 } from './ui6.jsx'
import { SK, Skills4, MockCard, fit } from './ui9.jsx'
import { T } from './times.jsx'

// «Что будет, если 60 дней жить с телефоном на английском?» — the classic Timur pixel format and the first-three formula: a calm
// storyteller, a story by days, quick cuts, HUD, chips, phone cards. Five tips, each SHOWN on its own card (the alarm, the feed,
// the game voice chat, the comment, the map, the word card, the voice note, the shopping list, the news). New code locations:
// bed at dawn, the bus stop with the bus driving off, the kitchen with mom (morning / evening), an unknown crossroad at dusk, the bus inside.
// Three generated concept illustrations (no Timur, no robots) on the explanation beats: ill_subs, ill_ice, ill_io.
// Room plates: cards stay in the left column (x 70-450) so the owl on the sill stays visible; captions centred at y 872.
const rel = (at, k) => Math.max(0.05, T[k] - at)
const hud = (v, dots = 0) => Hud5({ value: v, dots, title: 'ВСЁ НА EN' })
const sk = (dur, v, at = 0, flash = []) => <Skills4 at={at} dur={Math.max(0.05, dur - at)} v={v} flash={flash} />
const S0 = ['6.0', '5.5', '5.0', '5.5'], SW = (w) => ['6.0', '5.5', w, '5.5']
const darken = (a = 0.5, t = 0.3) => <rect x={0} y={0} width={W} height={H} fill="#0b0c26" animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 0 }, { at: t, value: a }] }]} />
const talk = (k, from, to, period = 0.28, on = 0.14) => { const o = []; for (let t = from; t < to - 0.05; t += period) o.push([k, t, on]); return o }
const logo = (k, x, y, s = 28) => <media file={IMG['logo_' + k]} x={x} y={y} width={s} height={s} fit="fill" />

const FB = { hook: 815, rule: 815, mock0: 815, comment: 815, shot: 815, mock30: 815, voice: 815, end: 815, hallw: 815, game: 815, school: 865, alarm: 880 }
const Sc = ({ base, zoom = [1, 1.06], ...o }) => {
  const fb = FB[base] || FB[base.split('_')[0]]
  if (!fb) return Scene({ base, zoom, ...o })
  const z = zoom.map((v) => Math.max(v, 480 / (1280 - fb) + 0.005))
  return Scene({ base, zoom: z, panY: z.map((v) => Math.min(0, 160 - v * (fb - 640))), ...o })
}

// a phone frame (left column): dark body, a screen, a notch; children are drawn on the screen (x 96-424)
const phone = (y, h, scr = '#f4f2fa') => [<rect x={70} y={y} width={380} height={h} fill={C.ink} />, <rect x={78} y={y + 8} width={364} height={h - 16} fill="#2e2a3c" />,
  <rect x={86} y={y + 16} width={348} height={h - 32} fill={scr} />, <rect x={230} y={y + 10} width={60} height={4} fill="#605f71" />]
// the apps' own icons, pixelated (logos/logo_*.png): settings gear, TikTok, Brawl Stars, Spotify, 2GIS
function icon(k, x, y, s = 56) {
  const c = { sys: '#8d8b9c', tt: '#1a1424', game: '#5d3ab0', music: '#2f8a6a', maps: '#d8323c' }[k], q = s / 8
  const g = { sys: [[3, 1, 2, 6], [1, 3, 6, 2], [2, 2, 4, 4]], tt: [[3, 2, 1, 4], [4, 3, 1, 2]], game: [[1, 3, 6, 3], [2, 2, 1, 1], [5, 2, 1, 1]], music: [[4, 1, 2, 1], [5, 1, 1, 5], [3, 5, 2, 2]], maps: [[3, 1, 2, 4], [2, 2, 4, 2], [4, 5, 1, 2]] }[k]
  return [<rect x={x} y={y} width={s} height={s} fill={c} />, ...g.map(([a, b, w, h]) => <rect x={x + a * q} y={y + b * q} width={w * q} height={h * q} fill={k === 'tt' ? '#f05a8a' : C.white} />)]
}
function AppGrid({ at, dur, t }) {
  const keys = [['sys', 'SYSTEM'], ['tt', 'TIKTOK'], ['games', 'GAMES'], ['music', 'MUSIC'], ['maps', 'MAPS']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 470, 580, 150, C.blue3, C.navy1)}
      {keys.map(([k, n], i) => (
        <Layer {...fit(t[i], dur, dur)} centre animate={popScale(0.2)}>
          <rect x={92 + i * 110} y={488} width={64} height={64} fill={C.ink} />{logo(k, 96 + i * 110, 492, 56)}{Tx(76 + i * 110, 560, 96, 10, C.white, n, 'center')}
          <rect x={132 + i * 110} y={480} width={28} height={18} fill={C.mint} />{Tx(132 + i * 110, 484, 28, 10, C.ink, 'EN', 'center')}
        </Layer>
      ))}
    </Layer>
  )
}
function AlarmCard({ at, dur, tSnooze, tThree }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {phone(y, 280, '#14153a')}
      {Tx(86, y + 40, 348, 40, C.white, '07:00', 'center')}
      {Tx(86, y + 100, 348, 11, C.grey3, 'ALARM', 'center')}
      <rect x={110} y={y + 150} width={140} height={50} fill="#3a62b8" />{Tx(110, y + 168, 140, 13, C.white, 'SNOOZE', 'center')}
      <rect x={270} y={y + 150} width={140} height={50} fill="#605f71" />{Tx(270, y + 168, 140, 13, C.white, 'DISMISS', 'center')}
      <Layer {...fit(tSnooze, dur, dur)}>{[[104, y + 144, 152, 4], [104, y + 202, 152, 4], [104, y + 144, 4, 62], [252, y + 144, 4, 62]].map(([a, b, w, h]) => <rect x={a} y={b} width={w} height={h} fill={C.gold} />)}</Layer>
      {[0, 0.35, 0.7].map((d, i) => <Layer {...fit(tThree + d, dur, dur)} centre animate={popScale(0.15)}><rect x={110 + i * 50} y={y + 214} width={40} height={30} fill={C.gold} />{Tx(110 + i * 50, y + 222, 40, 12, C.ink, '×' + (i + 1), 'center')}</Layer>)}
    </Layer>
  )
}
function FeedCard({ at, dur, tCount }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {phone(y, 300, '#1a1424')}
      <rect x={86} y={y + 16} width={348} height={268} fill="#26264f" />{logo('tt', 96, y + 26, 36)}
      {[0, 1, 2].map((i) => <rect x={236 + i * 6} y={y + 120 + i * 6} width={6} height={44 - i * 12} fill={C.white} opacity={0.9} />)}
      <rect x={110} y={y + 236} width={300} height={22} fill="#05060f" opacity={0.7} />{Tx(110, y + 241, 300, 11, C.gold, 'WAIT FOR IT...', 'center')}
      <Layer {...fit(tCount, dur, dur)} centre animate={popScale(0.2)}>{box(300, y + 30, 120, 50, C.red, C.navy1)}{Tx(300, y + 46, 120, 14, C.white, '100/ДЕНЬ', 'center')}</Layer>
    </Layer>
  )
}
function GameChat({ at, dur, tMute }) {
  const y = 262, rows = [['JAKE_TX', C.mintL], ['MIKE99', C.mintL], ['TIMUR', '#8d8b9c']]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, y, 380, 200, C.blue3, C.navy1)}
      {logo('games', 88, y + 10, 30)}{Tx(128, y + 18, 300, 12, C.grey3, 'ГОЛОСОВОЙ ЧАТ · 3')}
      {rows.map(([n, c], i) => [<rect x={90} y={y + 52 + i * 46} width={28} height={28} fill={c} />, Tx(132, y + 60 + i * 46, 220, 14, C.white, n)])}
      {[0, 1].map((i) => <Layer at={0} dur={dur} animate={[{ property: 'opacity', keyframes: [{ at: 0, value: 1 }, { at: 0.25, value: 0.2 }, { at: 0.5, value: 1 }], loop: true }]}><rect x={350} y={y + 58 + i * 46} width={60} height={14} fill={C.mint} /></Layer>)}
      <Layer {...fit(tMute, dur, dur)} centre animate={popScale(0.2)}>{Tx(330, y + 150, 100, 14, C.red, '...', 'right')}</Layer>
    </Layer>
  )
}
function CommentCard({ at, dur, tType }) {
  const y = 430
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, y, 380, 130, C.mint, C.navy1)}
      {Tx(90, y + 18, 340, 11, C.grey3, 'КОММЕНТАРИЙ')}
      <rect x={90} y={y + 46} width={340} height={60} fill="#26264f" />
      <Layer {...fit(tType, dur, dur)} animate={popSlide(0.15)}>{Tx(102, y + 56, 320, 13, C.white, 'This trick actually', 'left')}{Tx(102, y + 80, 320, 13, C.white, 'works! Thanks :)', 'left')}</Layer>
    </Layer>
  )
}
function MapCard({ at, dur, tSay, tAway }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {phone(y, 300, '#e8ecd8')}
      {[[86, y + 120, 348, 18], [200, y + 16, 18, 268], [330, y + 16, 14, 268]].map(([a, b, w, h]) => <rect x={a} y={b} width={w} height={h} fill={C.white} />)}
      <rect x={100} y={y + 124} width={110} height={10} fill="#3a62b8" /><rect x={204} y={y + 60} width={10} height={74} fill="#3a62b8" />
      <rect x={196} y={y + 176} width={22} height={22} fill="#3a62b8" /><rect x={201} y={y + 181} width={12} height={12} fill={C.white} />
      <Layer {...fit(tSay, dur, dur)} animate={popSlide(0.15)}>
        <rect x={86} y={y + 16} width={348} height={52} fill="#2f8a6a" />{logo('maps', 94, y + 22, 40)}{Tx(140, y + 34, 290, 14, C.white, 'MAKE A U-TURN', 'center')}
      </Layer>
      <Layer {...fit(tAway, dur, dur)}><rect x={214} y={y + 124} width={210} height={10} fill={C.red} /><rect x={410} y={y + 108} width={14} height={42} fill={C.red} /></Layer>
    </Layer>
  )
}
function WordCard({ at, dur, tCard }) {
  const x = 70, y = 470, w = 380, c = fit(tCard, dur, dur)
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(x, y, w, 70, C.navy3, C.navy1)}
      {Tx(x + 18, y + 16, 340, 11, C.grey3, 'СКРИНШОТ:')}{Tx(x + 18, y + 40, 340, 14, C.white, '«MAKE A U-TURN»')}
      <Layer {...c} animate={popSlide(0.15)}>
        <rect x={x} y={y + 86} width={w} height={130} fill={C.ink} /><rect x={x + 6} y={y + 92} width={w - 12} height={118} fill="#fff3b0" />
        {Tx(x + 20, y + 106, 340, 16, C.ink, 'U-TURN')}{Tx(x + 20, y + 136, 340, 13, '#6a6070', 'разворот')}
        {Tx(x + 20, y + 166, 340, 11, '#2e3a6a', 'Make a U-turn at the lights.')}
      </Layer>
    </Layer>
  )
}
function Score30({ at, dur, t }) {
  const rows = [['LISTENING', '6.5', '+0.5', SK.L, C.mint], ['READING', '6.0', '+0.5', SK.R, C.mint], ['SPEAKING', '5.5', '=', SK.S, C.red], ['WRITING', '5.0', '=', SK.W, C.red]]
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, 262, 380, 64 + 4 * 40, C.gold, C.navy1)}
      {Tx(90, 280, 340, 12, C.gold, 'ПРОБНИК · ДЕНЬ 30')}
      {rows.map(([n, v, d, col, dc], i) => (
        <Layer {...fit(t[i], dur, dur)} animate={popSlide(0.12)}>{Tx(90, 318 + i * 40, 180, 13, col, n)}{Tx(270, 318 + i * 40, 70, 13, C.white, v, 'right')}{Tx(350, 318 + i * 40, 80, 13, dc, d, 'right')}</Layer>
      ))}
    </Layer>
  )
}
function VoiceCard({ at, dur, tReplay }) {
  const y = 470
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {box(70, y, 380, 110, C.mint, C.navy1)}
      {Tx(90, y + 16, 300, 11, C.grey3, 'ГОЛОСОВАЯ ЗАМЕТКА · EN')}
      <rect x={90} y={y + 44} width={40} height={40} fill={C.mint} /><rect x={104} y={y + 54} width={12} height={20} fill={C.ink} />
      {[8, 18, 12, 26, 16, 30, 10, 22, 14, 24, 8, 18].map((h, i) => <rect x={146 + i * 16} y={y + 64 - h / 2} width={8} height={h} fill={C.mintL} />)}
      {Tx(340, y + 82, 90, 11, C.white, '1:00', 'right')}
      <Layer {...fit(tReplay, dur, dur)} centre animate={popScale(0.2)}>{box(330, y - 54, 120, 44, C.gold, C.navy1)}{Tx(330, y - 40, 120, 12, C.gold, 'REPLAY', 'center')}</Layer>
    </Layer>
  )
}
function ListCard({ at, dur, tNo }) {
  const x = 70, y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      <rect x={x} y={y} width={300} height={200} fill={C.ink} /><rect x={x + 6} y={y + 6} width={288} height={188} fill="#fbf8f0" />
      {Tx(x + 20, y + 20, 260, 12, '#6a6070', 'SHOPPING LIST')}
      {['eggs x10', 'milk', 'bread', 'apples x3'].map((t, i) => Tx(x + 20, y + 56 + i * 30, 260, 14, '#2e3a6a', '- ' + t))}
      <Layer {...fit(tNo, dur, dur)} centre animate={popScale(0.2)}>{box(x + 230, y - 30, 140, 50, C.red, C.navy1)}{Tx(x + 230, y - 14, 140, 16, C.white, '???', 'center')}</Layer>
    </Layer>
  )
}
function NewsCard({ at, dur, tHi }) {
  const y = 262
  return (
    <Layer at={at} dur={dur} animate={popSlide()}>
      {phone(y, 300)}
      <rect x={86} y={y + 16} width={348} height={40} fill="#9e1f2c" />{Tx(100, y + 30, 320, 13, C.white, 'NEWS')}
      {Tx(100, y + 74, 320, 14, C.ink, 'Cities plan more', 'left')}{Tx(100, y + 98, 320, 14, C.ink, 'bike lanes', 'left')}
      {[300, 280, 310, 260, 290].map((w, i) => <rect x={100} y={y + 134 + i * 16} width={w} height={6} fill="#b8b4c4" />)}
      <Layer {...fit(tHi, dur, dur)} animate={popSlide(0.15)}>
        <rect x={96} y={y + 220} width={328} height={50} fill="#fff3b0" />{Tx(104, y + 230, 316, 11, '#2e3a6a', 'a significant increase', 'left')}{Tx(104, y + 250, 316, 11, '#9e1f2c', '= язык Writing', 'left')}
      </Layer>
    </Layer>
  )
}
const tip = (at, dur, n, title, sub) => <PowerUp at={at} dur={dur} icon="book" title={title} sub={sub} tab={'СОВЕТ №' + n} color={C.gold} y={262} />

export const SHOTS = []
const shot = (t, fn) => SHOTS.push([t > 0 ? t - 0.08 : 0, fn])

// 01 the question on frame 0; the phone's language switched to English
shot(0, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hook" zoom={[1.16, 1.05]} swaps={blinks('hook_b', [2.3])}>
    <Layer at={0} dur={dur}>{HookTitle({ y: 136, text: 'ЧТО БУДЕТ, ЕСЛИ', size: 34 })}{HookTitle({ y: 206, text: '60 ДНЕЙ С ТЕЛЕФОНОМ', size: 26, color: C.white, under: C.blue2 })}{HookTitle({ y: 268, text: 'НА АНГЛИЙСКОМ?', size: 30, color: C.white, under: C.blue2 })}</Layer>
    <Layer at={0.8} dur={dur - 0.8} animate={popSlide()}>
      {box(70, 350, 380, 110, C.mint, C.navy1)}{Tx(90, 368, 340, 11, C.grey3, 'SETTINGS')}
      {Tx(90, 404, 200, 15, C.white, 'Language')}{Tx(270, 404, 160, 15, C.mintL, 'ENGLISH', 'right')}
    </Layer>
  </Sc>
))
// 02 this is Timur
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
// 04 the rule: everything in the phone in English — the system, TikTok, games, music, maps
shot(T.rule, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="rule" zoom={[1.0, 1.06]} swaps={blinks('rule_b', [1.4])}>
    {hud('ДЕНЬ 0')}{sk(dur, S0)}
    <PowerUp at={0.05} dur={dur - 0.05} icon="book" title="ВСЁ НА ENGLISH" sub="ВЕСЬ ТЕЛЕФОН" tab="ПРАВИЛО" y={262} />
    <AppGrid at={rel(at, 'apps') - 0.1} dur={dur - rel(at, 'apps') + 0.1} t={[0.1, rel(at, 'tt') - rel(at, 'apps') + 0.1, rel(at, 'games') - rel(at, 'apps') + 0.1, rel(at, 'music') - rel(at, 'apps') + 0.1, rel(at, 'maps') - rel(at, 'apps') + 0.1]} />
  </Sc>
))
// 05 day 1, morning: «Snooze» or «Dismiss»? Snooze three times
shot(T.d1, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="alarm" zoom={[1.0, 1.06]} swaps={[['alarm_c', rel(at, 'three') + 0.3, dur]]}>
    {hud('ДЕНЬ 1', 1)}
    <AlarmCard at={rel(at, 'alarm') - 0.1} dur={dur - rel(at, 'alarm') + 0.1} tSnooze={rel(at, 'snooze') - rel(at, 'alarm') + 0.1} tThree={rel(at, 'three') - rel(at, 'alarm') + 0.4} />
  </Sc>
))
// 06 late for the first lesson: the bus drives off
shot(T.late, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="late" zoom={[1.0, 1.06]} swaps={blinks('late_b', [1.0])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={200} text="ОПОЗДАЛ НА 1 УРОК" color={C.red} size={16} />
  </Scene>
))
// 07 week 1: a hundred videos a day in English; tip 1 — English subtitles, not Russian
shot(T.w1, ({ at, dur }) => {
  const t = rel(at, 'tip1')
  return (
    <Scene at={at} dur={dur} base="tiktok" zoom={[1.0, 1.06]} swaps={[...blinks('tiktok_b', [1.2]), ['tiktok_l', 1.8, t - 1.8]]}>
      {hud('НЕДЕЛЯ 1', 1)}
      <FeedCard at={0.05} dur={t - 0.05} tCount={rel(at, 'v100')} />
      {tip(t, dur - t, 1, 'EN-СУБТИТРЫ', 'НЕ РУССКИЕ')}
    </Scene>
  )
})
// 08 the brain links the sound and the spelling (concept illustration)
shot(T.brain, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_subs" zoom={[1.0, 1.06]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={160} text="ЗВУК + НАПИСАНИЕ" color={C.gold} fg={C.ink} size={16} />
    <Chip at={rel(at, 'faster')} dur={dur - rel(at, 'faster')} x={70} y={222} text="= ПОМНИШЬ БЫСТРЕЕ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
// 09 day 10: a game with Americans in voice chat — he understands everything and cannot say a word
shot(T.d10, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="game" zoom={[1.0, 1.06]} swaps={[['game_f', rel(at, 'mute'), dur]]}>
    {hud('ДЕНЬ 10', 1)}
    <GameChat at={rel(at, 'game') - 0.05} dur={dur - rel(at, 'game') + 0.05} tMute={rel(at, 'mute') - rel(at, 'game')} />
    <Chip at={rel(at, 'understand')} dur={dur - rel(at, 'understand')} x={70} y={480} text="ПОНИМАЕТ ВСЁ" color={C.mint} fg={C.ink} size={15} />
    <Chip at={rel(at, 'mute')} dur={dur - rel(at, 'mute')} x={70} y={540} text="СКАЗАТЬ НЕ МОЖЕТ" color={C.red} size={15} />
  </Sc>
))
// 10 passive vocabulary: the iceberg (concept illustration)
shot(T.passive, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_ice" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={150} text="ПАССИВНЫЙ: УЗНАЁШЬ" color={C.blue3} fg={C.ink} size={15} />
    <Chip at={rel(at, 'skill')} dur={dur - rel(at, 'skill')} x={70} y={210} text="АКТИВНЫЙ: ГОВОРИШЬ" color={C.gold} fg={C.ink} size={15} />
  </Scene>
))
// 11 tip 2: one comment a day in English
shot(T.tip2, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="comment" zoom={[1.0, 1.06]} swaps={blinks('comment_b', [1.6])}>
    {hud('ДЕНЬ 12', 2)}
    {tip(0.05, dur - 0.05, 2, '1 КОММЕНТ', 'КАЖДЫЙ ДЕНЬ')}
    <CommentCard at={rel(at, 'comment')} dur={dur - rel(at, 'comment')} tType={rel(at, 'phrase') - rel(at, 'comment')} />
  </Sc>
))
// 12 day 20: an unfamiliar district; «Make a U-turn» — he drives to the other end of the city
shot(T.d20, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="cross" zoom={[1.0, 1.06]} swaps={blinks('cross_b', [1.6])}>
    {hud('ДЕНЬ 20', 2)}
    <Chip at={rel(at, 'district')} dur={rel(at, 'nav') - rel(at, 'district')} x={70} y={262} text="НЕЗНАКОМЫЙ РАЙОН" color={C.navy3} size={16} />
    <MapCard at={rel(at, 'nav')} dur={dur - rel(at, 'nav')} tSay={rel(at, 'uturn') - rel(at, 'nav')} tAway={rel(at, 'away') - rel(at, 'nav')} />
  </Scene>
))
// 13 tip 3: a new word — a screenshot at once, in the evening a flashcard with an example
shot(T.tip3, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="shot" zoom={[1.0, 1.06]} swaps={blinks('shot_b', [1.4])}>
    {hud('ДЕНЬ 20', 2)}
    {tip(0.05, dur - 0.05, 3, 'СКРИНШОТ', 'ВЕЧЕРОМ В КАРТОЧКУ')}
    <WordCard at={rel(at, 'screenshot')} dur={dur - rel(at, 'screenshot')} tCard={rel(at, 'card') - rel(at, 'screenshot')} />
  </Sc>
))
// 14 day 30: the mock — listening and reading up, speaking and writing as they were
shot(T.d30, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="mock30" zoom={[1.02, 1.08]}>
    {hud('ДЕНЬ 30', 3)}{sk(dur, ['6.5', '6.0', '5.0', '5.5'], 0, [[0, rel(at, 'l65')], [1, rel(at, 'r6')]])}
    <Score30 at={rel(at, 'mock30')} dur={dur - rel(at, 'mock30')} t={[rel(at, 'l65') - rel(at, 'mock30'), rel(at, 'r6') - rel(at, 'mock30'), rel(at, 'sw') - rel(at, 'mock30'), rel(at, 'sw') - rel(at, 'mock30') + 0.4]} />
  </Sc>
))
// 15 the phone feeds the ears and the eyes, not the tongue and the hands (concept illustration)
shot(T.feeds, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="ill_io" zoom={[1.0, 1.05]}>
    <Chip at={0.1} dur={dur - 0.1} x={70} y={150} text="ВХОД: УШИ И ГЛАЗА" color={C.gold} fg={C.ink} size={15} />
    <Chip at={Math.min(1.4, dur * 0.5)} dur={dur - Math.min(1.4, dur * 0.5)} x={70} y={210} text="ВЫХОД: ЗАКРЫТ" color={C.red} size={15} />
  </Scene>
))
// 16 the new rule and tip 4: a one-minute voice note about his day in English, then listen back
shot(T.newrule, ({ at, dur }) => {
  const t = rel(at, 'tip4')
  return (
    <Sc at={at} dur={dur} base="voice" zoom={[1.0, 1.06]} swaps={talk('voice_t', t, dur)}>
      {hud('ДЕНЬ 31', 3)}
      <PowerUp at={0.05} dur={t - 0.05} icon="book" title="ТЫ ГОВОРИШЬ" sub="ТЕЛЕФОН СЛУШАЕТ" tab="НОВОЕ ПРАВИЛО" color={C.mint} y={262} />
      {tip(t, dur - t, 4, 'ГОЛОСОВОЕ', '1 МИНУТА О ДНЕ')}
      <VoiceCard at={rel(at, 'voice')} dur={dur - rel(at, 'voice')} tReplay={rel(at, 'relisten') - rel(at, 'voice')} />
    </Sc>
  )
})
// 17 the shopping list in English for mom — mom is not thrilled
shot(T.mom, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="list" zoom={[1.0, 1.06]} swaps={blinks('list_b', [1.0])}>
    <ListCard at={0.05} dur={dur - 0.05} tNo={rel(at, 'momno')} />
  </Scene>
))
// 18 tip 5: on the bus — one news article instead of TikTok: the language of writing
shot(T.tip5, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="bus" zoom={[1.0, 1.06]} swaps={blinks('bus_b', [1.8])}>
    {hud('ДЕНЬ 40', 4)}
    <Chip at={0.05} dur={rel(at, 'news') - 0.05} x={70} y={262} text="СОВЕТ №5" color={C.gold} fg={C.ink} size={20} />
    <NewsCard at={rel(at, 'news')} dur={dur - rel(at, 'news')} tHi={rel(at, 'wlang') - rel(at, 'news')} />
  </Scene>
))
// 19 day 60: the exam
shot(T.d60, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="hallw" zoom={[1.0, 1.08]} swaps={blinks('hallw_b', [1.2])}>
    <BigTitle at={0.05} dur={dur - 0.05} y={400} text="ДЕНЬ 60" size={48} />
    <Chip at={Math.min(rel(at, 'exam'), dur - 0.5)} dur={dur - Math.min(rel(at, 'exam'), dur - 0.5)} x={70} y={470} text="ЭКЗАМЕН" color={C.navy3} size={18} />
  </Sc>
))
// 20 the result in the order it is read: L 7.0, R 6.5, S 6.0, W 5.5 -> 6.25 -> 6.5
shot(T.rL - 0.15, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.04]}>
    <BigTitle at={0.05} dur={dur - 0.05} y={200} text="РЕЗУЛЬТАТ" size={40} />
    <Scores5 at={0.2} dur={dur - 0.2} rows={[['LISTENING', 6.0, 7.0, SK.L], ['READING', 5.5, 6.5, SK.R], ['SPEAKING', 5.5, 6.0, SK.S], ['WRITING', 5.0, 5.5, SK.W]]}
      times={[rel(at, 'rL') - 0.2, rel(at, 'rR') - 0.2, rel(at, 'rS') - 0.2, rel(at, 'rW') - 0.2]} />
    <Layer at={rel(at, 'overall') - 0.05} dur={dur - rel(at, 'overall') + 0.05} centre animate={popScale(0.35)}>{box(170, 708, 380, 110, C.gold, C.navy1)}{Tx(190, 748, 200, 22, C.white, 'ОБЩИЙ')}{Tx(360, 734, 170, 52, C.gold, '6.5', 'right')}</Layer>
  </Scene>
))
// 21 the moral
shot(T.moral, ({ at, dur }) => (
  <Sc at={at} dur={dur} base="end" zoom={[1.02, 1.08]} swaps={blinks('end_b', [1.2])}>
    <Chip at={0.05} dur={dur - 0.05} x={70} y={262} text="ТЕЛЕФОН УЧИТ УШИ" color={C.mint} fg={C.ink} size={16} />
    <Chip at={rel(at, 'self')} dur={dur - rel(at, 'self')} x={70} y={326} text="ГОВОРИ И ПИШИ САМ" color={C.gold} fg={C.ink} size={16} />
  </Sc>
))
// 22 the next episode over the night city
shot(T.next, ({ at, dur }) => (
  <Scene at={at} dur={dur} base="sky" zoom={[1.0, 1.08]}>
    <Layer at={0.05} dur={dur - 0.05}>{HookTitle({ y: 300, text: '60 ДНЕЙ ГОВОРИТЬ', size: 28 })}{HookTitle({ y: 352, text: 'ПО-АНГЛИЙСКИ ДОМА?', size: 28, color: C.white, under: C.blue2 })}</Layer>
    <Chip at={0.8} dur={dur - 0.8} x={110} y={440} text="СМОТРИ В СЛЕДУЮЩЕЙ СЕРИИ" color={C.mint} fg={C.ink} size={16} />
  </Scene>
))
