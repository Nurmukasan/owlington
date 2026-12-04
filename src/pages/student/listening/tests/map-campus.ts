import type { MapSpec } from '../practice-data'
import { map, part, person, test } from '../build'


const CAMPUS: MapSpec = {
  title: 'Ferndale University campus',
  description:
    'Map of a university campus, with north at the top. The main gate, marked You are here, is in the middle of the south side. ' +
    'A straight avenue runs north from the gate to the Library at the top of the map. Halfway up the avenue, a road crosses from west to east. ' +
    'A lake lies in the south-west of the campus, and sports fields cover the north-east corner. The Great Hall is just inside the gate, on the east side of the avenue. ' +
    'Letter A is just inside the gate on the west side of the avenue. Letter B is on the north shore of the lake. Letter C is at the western end of the cross road. ' +
    'Letter D is on the west side of the avenue, just north of the cross road. Letter E is directly west of the Library. Letter F is directly east of the Library. ' +
    'Letter G is in the sports fields. Letter H is at the eastern end of the cross road. Letter I is just north of the Great Hall, on the east side of the avenue, south of the cross road.',
  shapes: [
    { kind: 'path', d: 'M320 440 V 80' },
    { kind: 'road', d: 'M30 250 H 610' },
    { kind: 'water', x: 40, y: 300, w: 180, h: 110, round: true, label: 'Lake' },
    { kind: 'field', x: 430, y: 30, w: 180, h: 180, label: 'Sports fields' },
    { kind: 'building', x: 270, y: 30, w: 100, h: 50, label: 'Library' },
    { kind: 'building', x: 350, y: 360, w: 110, h: 60, label: 'Great Hall' },
  ],
  points: { A: [285, 400], B: [130, 290], C: [50, 230], D: [285, 210], E: [230, 55], F: [400, 55], G: [560, 178], H: [590, 270], I: [400, 315] },
  here: [320, 430],
  hereLabel: 'MAIN GATE',
}

const guide = person('guide', 'Jess', 'Student ambassador', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')

export default test('map-campus', [
  part({
    n: 2,
    title: 'A campus open day',
    intro: 'You will hear a student ambassador describing the campus to visitors at a university open day.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: Hi, everyone, and welcome to Ferndale University's open day. I'm Jess, I'm in my second year studying geography, and I'm going to give you a quick idea of where everything is before you go off and explore.
          guide: You should all have a map. We're standing at the main gate, at the bottom, so the avenue in front of you runs straight up to the library at the top.
          guide: Now, the website says you can collect your programme and lunch voucher in the Great Hall. That was true last year, but it's changed.
          guide: You'll need the visitor centre, which is the small building on your left as soon as you come in.
          guide: The Great Hall itself is the big building on your right, and the welcome talk starts there at ten.
          guide: A lot of people expect the student union to be right in the middle of campus, but it's actually tucked away between the Great Hall and the road that crosses the avenue.
          guide: It's got a café and a shop, and it's run entirely by students, so prices are pretty reasonable.
          guide: When you get to that road, turn left and keep going until you can't go any further. That's where you'll find the science building, and there are lab demonstrations there all morning.
          guide: If you're thinking of doing chemistry, I'd really recommend them. They tend to involve a few small explosions.
          guide: Back on the avenue, the languages centre used to be up beside the library, but it moved last year.
          guide: It's now the first building you'll come to on the left once you've crossed the road. You can try a short taster lesson in Mandarin or Arabic, and they only take about twenty minutes.
          guide: Then right at the top, you've got the library. It's open until midnight, and it's where I spend most of my life during exams.
          guide: If you stand facing it, the computer centre is the building on your right. That one never closes during term.
          guide: And on your left as you face the library is the music building. There's a student concert in there at one o'clock, and it's usually very good.
          guide: For anyone interested in sport, don't head straight for the playing fields, because there's nobody there today.
          guide: The coaches are all in the sports centre, which is at the far end of the cross road if you turn right. The fields are just behind it.
          guide: Finally, if you want somewhere quiet to eat your lunch, there's a little boathouse café beside the lake, on the side closest to the road.
          guide: On a sunny day like today, you can sit outside and watch the rowing club practising.
          guide: Oh, and the toilets are clearly signposted, so you shouldn't have any trouble with those. Right, any questions? No? Then off you go, and enjoy the day.
        `,
        groups: [
          map(CAMPUS, [
            ['Visitor centre', 'A', 'the small building on your left as soon as you come in', 'Just inside the gate, on the west side of the avenue: A. Not the Great Hall any more.'],
            ['Student union', 'I', "it's actually tucked away between the Great Hall and the road", 'North of the Great Hall, south of the cross road: I.'],
            ['Science building', 'C', "turn left and keep going until you can't go any further", 'The western end of the cross road: C.'],
            ['Languages centre', 'D', "the first building you'll come to on the left once you've crossed the road", 'It moved from beside the library; now just north of the cross road on the west side: D.'],
            ['Computer centre', 'F', 'the computer centre is the building on your right', 'Facing the library (north), right is east: F.'],
            ['Music building', 'E', 'on your left as you face the library', 'Facing north, left is west of the library: E.'],
            ['Sports centre', 'H', 'at the far end of the cross road if you turn right', 'The eastern end of the cross road: H. The fields (G) are behind it.'],
            ['Boathouse café', 'B', 'on the side closest to the road', 'The road is north of the lake, so the north shore: B.'],
          ]),
        ],
      },
    ],
    traps: [
      ['you can collect your programme and lunch voucher in the Great Hall', 11, 'That changed this year.'],
      ['the languages centre used to be up beside the library', 14, 'It has moved.'],
      ["don't head straight for the playing fields", 17, 'G is the fields, not the sports centre.'],
    ],
  }),
])
