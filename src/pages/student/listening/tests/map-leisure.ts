import type { MapSpec } from '../practice-data'
import { map, part, person, test } from '../build'

const CENTRE: MapSpec = {
  title: 'Westbrook Leisure Centre, ground floor',
  description:
    'Plan of a leisure centre ground floor, with north at the top. The entrance, marked You are here, is in the middle of the south wall, opening into a foyer with a reception desk. ' +
    'A swimming pool fills the north-west part of the building. A corridor runs east from the foyer, and another runs north from the foyer between the pool and the rooms on the east side. ' +
    'Letter A is in the foyer, to the left of the entrance. Letter B is the room at the south-west corner, west of the foyer. Letter C is beside the pool, at its south-east corner. ' +
    'Letter D is the room at the north-east corner. Letter E is the middle room on the east side. Letter F is the room at the south-east corner. ' +
    'Letter G is at the north end of the central corridor, beside the pool. Letter H is in the foyer, to the right of the reception desk.',
  ground: 'floor',
  shapes: [
    { kind: 'water', x: 30, y: 30, w: 330, h: 230, label: 'Pool' },
    { kind: 'room', x: 30, y: 290, w: 170, h: 140 },
    { kind: 'room', x: 420, y: 30, w: 190, h: 120 },
    { kind: 'room', x: 420, y: 170, w: 190, h: 110 },
    { kind: 'room', x: 420, y: 300, w: 190, h: 130 },
    { kind: 'building', x: 260, y: 330, w: 80, h: 36, label: 'Reception' },
    { kind: 'label', x: 390, y: 260, text: 'Corridor', small: true },
  ],
  points: { A: [235, 400], B: [115, 360], C: [380, 270], D: [515, 90], E: [515, 225], F: [515, 365], G: [390, 60], H: [370, 345] },
  here: [300, 425],
  hereLabel: 'ENTRANCE',
}

const manager = person('manager', 'Priya', 'Centre manager', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')

export default test('map-leisure', [
  part({
    n: 2,
    title: 'A refurbished leisure centre',
    intro: 'You will hear the manager of a leisure centre describing changes to the building.',
    speakers: [manager],
    blocks: [
      {
        lines: `
          manager: Good evening, everyone, and thank you for coming along to see the centre before it reopens on Saturday. I'm Priya, and I've been the manager here for six years.
          manager: As most of you know, we've been closed for nearly eight months, and you'll find that quite a lot has moved around, so I'll take you through the plan of the ground floor.
          manager: We're standing just inside the main entrance, in the foyer, with the reception desk in front of us.
          manager: Probably the biggest change is the café. For years it was tucked away upstairs, and parents were always complaining they couldn't keep an eye on their children.
          manager: So now it's right here, as you come through the doors, on the left-hand side.
          manager: Beyond the café, there's a door into the room in the corner. That used to be the staff office, but we've turned it into a soft play area for the under-fives. It's free for members.
          manager: Now, swimmers will be pleased to hear the changing rooms have been completely rebuilt.
          manager: They used to be at the far end of the pool, which meant walking past everyone in your swimming costume.
          manager: They're now at the corner of the pool that's closest to the foyer, and there are family cubicles as well.
          manager: If you head along the corridor to the right of reception, the first door you come to, in the corner, is the fitness studio, where all our classes take place.
          manager: In the old building, the gym was in that room, but it was far too small, so we've swapped them over.
          manager: The gym is now in the next room along, as you walk north up the corridor towards the pool end of the building. It's twice the size it was, with all new equipment, and from next month there'll be a trainer on duty every evening to help anyone who's not sure how to use the machines.
          manager: And the room at the very end, in the top corner, is the sauna and steam room, which a lot of you have been asking about.
          manager: We've also put in new lockers for valuables. They're at the end of the corridor that runs up beside the pool, so you can keep an eye on them from the water.
          manager: Finally, first aid. We had planned to put the first aid room next to the changing rooms, but in the end there just wasn't enough space.
          manager: So it's in the foyer, on the other side of the reception desk from the café, where staff can always see it.
          manager: Right, I'll stop talking now. Please feel free to walk round, and the staff in each area will be happy to answer your questions. There's coffee in the café, and it's on us tonight.
        `,
        groups: [
          map(CENTRE, [
            ['Café', 'A', 'as you come through the doors, on the left-hand side', 'In the foyer, left of the entrance: A. It used to be upstairs.'],
            ['Soft play area', 'B', 'Beyond the café, there\'s a door into the room in the corner', 'The south-west room, past the café: B.'],
            ['Changing rooms', 'C', "the corner of the pool that's closest to the foyer", 'The south-east corner of the pool: C, not the far end.'],
            ['Fitness studio', 'F', 'the first door you come to, in the corner', 'The south-east room, first along the corridor: F.'],
            ['Gym', 'E', 'The gym is now in the next room along', 'The middle room on the east side: E. It used to be in the studio’s room.'],
            ['Sauna', 'D', 'the room at the very end, in the top corner', 'The north-east room: D.'],
            ['Lockers', 'G', 'at the end of the corridor that runs up beside the pool', 'The north end of the central corridor: G.'],
            ['First aid room', 'H', 'on the other side of the reception desk from the café', 'The café is on the left, so first aid is to the right of reception: H.'],
          ]),
        ],
      },
    ],
    traps: [
      ['For years it was tucked away upstairs', 1, 'Its old location.'],
      ['They used to be at the far end of the pool', 3, 'They have moved.'],
      ['In the old building, the gym was in that room', 5, 'The gym and studio have swapped.'],
      ['We had planned to put the first aid room next to the changing rooms', 8, 'That plan was dropped.'],
    ],
  }),
])
