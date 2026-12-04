import type { MapSpec } from '../practice-data'
import { map, mcq, part, person, test } from '../build'

const ZOO: MapSpec = {
  title: 'Redwood Zoo',
  description:
    'Map of a zoo, with north at the top. The entrance, marked You are here, is in the south-east corner. ' +
    'A circular path loops round the zoo. A large lake fills the centre of the loop. A river runs along the whole west side of the zoo. ' +
    'A wooded hill covers the north-east corner. The café is on the south side of the lake. ' +
    'Letter A is just inside the entrance, to the north. Letter B is on the east side of the loop, halfway up. Letter C is on the wooded hill. ' +
    'Letter D is at the top of the loop, north of the lake. Letter E is on the island in the middle of the lake. Letter F is at the north-west corner of the loop, by the river. ' +
    'Letter G is on the west side of the loop, beside the river. Letter H is at the south-west corner of the loop.',
  shapes: [
    { kind: 'river', d: 'M40 20 C 60 150, 30 300, 50 450' },
    { kind: 'trees', x: 450, y: 30, w: 160, h: 140, label: 'Hill' },
    { kind: 'path', d: 'M560 420 C 560 300, 560 150, 420 80 C 300 40, 150 60, 110 150 C 80 250, 100 380, 200 410 C 330 440, 470 430, 560 420' },
    { kind: 'water', x: 190, y: 140, w: 250, h: 190, round: true, label: 'Lake' },
    { kind: 'building', x: 270, y: 345, w: 90, h: 40, label: 'Café' },
  ],
  points: { A: [585, 370], B: [565, 250], C: [500, 145], D: [320, 80], E: [315, 290], F: [120, 110], G: [95, 260], H: [150, 390] },
  here: [590, 430],
  hereLabel: 'ENTRANCE',
}

const keeper = person('keeper', 'Doug', 'Zoo keeper', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')

export default test('map-zoo', [
  part({
    n: 2,
    title: 'A guide to Redwood Zoo',
    intro: 'You will hear a zoo keeper giving information to a group of visitors.',
    speakers: [keeper],
    blocks: [
      {
        lines: `
          keeper: Morning, folks, and welcome to Redwood Zoo. I'm Doug, and I've been a keeper here for about fifteen years now, mostly with the big cats.
          keeper: Before you set off, a couple of things that'll help you get the most out of your day.
          keeper: You'll see the times for all the talks and displays on the board by the gate. The bird display at midday is in the big arena, and there's seating for about five hundred, so you won't have any trouble getting in.
          keeper: The keeper talks are in small groups, but you can book a place online, so there's no need to queue for those either.
          keeper: The one where you really do need to be in position ten minutes before it starts is when the penguins get their fish, at half past two. The viewing area's tiny, and it fills up fast.
          keeper: Now, something we always have to remind people about. You'll see signs everywhere asking you not to give the animals anything to eat.
          keeper: It's not actually against the law, and people sometimes worry the animals will get snappy, but that's not really the issue.
          keeper: The thing is, every animal here has a diet worked out by our vets, and bread especially can make them really poorly, sometimes for weeks.
          keeper: So please, keep your sandwiches to yourselves. And if you see anyone else doing it, have a quiet word with one of us rather than getting into an argument.
          keeper: We'd also ask you not to tap on the glass, especially in the reptile house. It might seem harmless, but it really stresses the animals out.
        `,
        groups: [
          mcq([
            [
              'Visitors are advised to arrive early for',
              ['the penguins’ mealtime.', 'the bird display.', 'a keeper talk.'],
              'A',
              'when the penguins get their fish',
              'The arena for the bird display is large, and keeper talks can be booked online.',
            ],
            [
              'Why should visitors not give food to the animals?',
              ['It is against the law.', 'It can damage their health.', 'It makes them aggressive.'],
              'B',
              'bread especially can make them really poorly',
              'Doug says it is not illegal and that aggression is not really the issue.',
            ],
          ]),
        ],
      },
      {
        lines: `
          keeper: Right, let's have a look at the map. We're at the entrance, down in the bottom right-hand corner.
          keeper: The path goes round in a big loop, and I'd suggest you go anticlockwise, so start off by heading north.
          keeper: You'll pass the gift shop within about twenty metres of the gate. I'd leave your shopping till the end, though, because it's open until closing time and you don't want to carry bags all day.
          keeper: Now, some people think the giraffes live up on the hill, because you can see their heads sticking up above the trees.
          keeper: But their house is actually right beside the path, about halfway between the gate and the hill. There's a platform where you can stand at eye level with them.
          keeper: Up on the hill itself, in among the trees, is where we keep the red pandas. They spend most of the day asleep, so be patient, and look up into the branches.
          keeper: Carry on along the path. A lot of visitors go looking for the penguins down by the lake, but they've got their own pool, right at the very top of the loop, beyond the lake.
          keeper: Then the path swings round towards the river. Right on the bend, where the river meets the path, you'll find the otters. They're my favourites. Real show-offs, especially when there's a crowd watching, and they'll often swim right up to the glass to have a look at you.
          keeper: The reptile house used to be next to the café, but last spring it moved to a bigger building further down the west side, also by the water. It's nice and warm in there if the weather turns.
          keeper: When you reach the bottom left-hand corner of the loop, there's the children's farm, where the kids can stroke goats and rabbits, and even help to feed the lambs.
          keeper: And you might expect the monkeys to be up in the trees on the hill, but they're actually on the island in the middle of the lake. The water stops them escaping, because they can't swim.
          keeper: You'll get a great view of them from the café, especially at lunchtime, when they're at their noisiest.
          keeper: Right, that's it from me. Have a great day, and if you have any questions, just ask anyone wearing a green shirt. We're always happy to help.
        `,
        groups: [
          map(ZOO, [
            ['Gift shop', 'A', 'within about twenty metres of the gate', 'Heading north from the entrance, it is the first thing you pass: A.'],
            ['Giraffe house', 'B', 'about halfway between the gate and the hill', 'Beside the path on the east side, halfway up: B. Not on the hill.'],
            ['Red pandas', 'C', 'Up on the hill itself, in among the trees', 'On the wooded hill: C.'],
            ['Penguin pool', 'D', 'right at the very top of the loop, beyond the lake', 'North of the lake, at the top of the loop: D.'],
            ['Otters', 'F', 'Right on the bend, where the river meets the path', 'The north-west corner of the loop, by the river: F.'],
            ['Reptile house', 'G', 'further down the west side, also by the water', 'It moved from beside the café to the west side by the river: G.'],
            ["Children's farm", 'H', 'When you reach the bottom left-hand corner of the loop', 'The south-west corner: H.'],
            ['Monkeys', 'E', 'on the island in the middle of the lake', 'On the island: E. Not on the hill.'],
          ]),
        ],
      },
    ],
    traps: [
      ['The bird display at midday is in the big arena', 1, 'There is plenty of room there.'],
      ["It's not actually against the law", 2, 'The reason is the animals’ health.'],
      ['some people think the giraffes live up on the hill', 4, 'Their house is by the path.'],
      ['go looking for the penguins down by the lake', 6, 'Their pool is at the top of the loop.'],
      ['The reptile house used to be next to the café', 8, 'It has moved.'],
      ['you might expect the monkeys to be up in the trees on the hill', 10, 'They are on the island.'],
    ],
  }),
])
