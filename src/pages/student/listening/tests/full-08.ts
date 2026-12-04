import type { MapSpec } from '../practice-data'
import { choose2, form, limit, map, matching, mcq, notes, part, person, test } from '../build'

const HOUSE: MapSpec = {
  title: 'Ashcombe House, ground floor',
  description:
    'Plan of the ground floor of a historic house, with north at the top. Visitors enter through the main door, marked You are here, in the middle of the south wall, into the Great Hall. ' +
    'The Great Hall fills the centre of the house. A staircase rises from the north side of the hall. Two rooms are on the west side of the house and two on the east side. ' +
    'Along the north wall, behind the staircase, there are two more rooms, one either side. ' +
    'Letter A is the room in the south-west corner. Letter B is the room in the north-west corner. Letter C is the room behind the staircase on its west side. ' +
    'Letter D is the room behind the staircase on its east side. Letter E is the room in the north-east corner. Letter F is the room in the south-east corner. ' +
    'Letter G is in the Great Hall, just to the right of the main door.',
  ground: 'floor',
  shapes: [
    { kind: 'room', x: 30, y: 250, w: 170, h: 180 },
    { kind: 'room', x: 30, y: 30, w: 170, h: 200 },
    { kind: 'room', x: 220, y: 30, w: 95, h: 100 },
    { kind: 'room', x: 325, y: 30, w: 95, h: 100 },
    { kind: 'room', x: 440, y: 30, w: 170, h: 200 },
    { kind: 'room', x: 440, y: 250, w: 170, h: 180 },
    { kind: 'stage', x: 220, y: 150, w: 200, h: 280, label: 'Great Hall' },
    { kind: 'label', x: 320, y: 190, text: 'Stairs', small: true },
  ],
  points: { A: [115, 340], B: [115, 130], C: [267, 80], D: [372, 80], E: [525, 130], F: [525, 340], G: [370, 400] },
  here: [320, 420],
  hereLabel: 'MAIN DOOR',
}

const desk = person('desk', 'Carl', 'Bike hire assistant', 'm', 'en-GB', 'hEZploiPJinU5zriiU1l')
const rosa = person('rosa', 'Rosa', 'Caller', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const guide = person('guide', 'Margaret', 'House guide', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')
const tutor = person('tutor', 'Dr Shah', 'Tutor', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')
const ed = person('ed', 'Ed', 'Student', 'm', 'en-GB', 'x8sMQt44LP3HcQ1PTXuk')
const nina = person('nina', 'Nina', 'Student', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const prof = person('prof', 'Professor Hale', 'Lecturer', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')

export default test('full-08', [
  part({
    n: 1,
    title: 'Hiring bikes for a holiday',
    intro: 'You will hear a woman phoning a bike hire shop to arrange bikes for a family holiday.',
    speakers: [desk, rosa],
    blocks: [
      {
        lines: `
          desk: Coastline Cycles, Carl speaking.
          rosa: Hi, Carl. We're coming down to Cornwall for a week in August, and I'd like to hire some bikes for the family.
          desk: Lovely. How many are you after?
          rosa: Four. Two for the adults, one for my son, and one for my sister.
          desk: And how old is your son?
          rosa: He's just turned ten, but he's tall for his age.
          desk: OK. We'd normally give a ten-year-old the twenty-inch bike, but if he's tall, he'll be much more comfortable on the 24-inch wheels. || OK. We'd normally give a ten-year-old the twenty-inch bike, but if he's tall, he'll be much more comfortable on the twenty-four-inch wheels.
          rosa: Let's go with the bigger one, then. What do the adult bikes cost?
          desk: It's fourteen pounds a day, but if you take them for the whole week, it works out at £65 each. || It's fourteen pounds a day, but if you take them for the whole week, it works out at sixty-five pounds each.
          rosa: The week, definitely. Does that include helmets?
          desk: Yes, helmets come with every bike, and so do a lock and lights, in case you're out in the evening. Panniers are extra, if you want to carry shopping.
          desk: Most people do. All our bikes were serviced this spring, so they're in good condition, but if anything feels wrong when they arrive, just tell the driver.
          rosa: We'll manage with rucksacks. Now, my sister's bringing her toddler. Do you have child seats?
          desk: We've got seats that fit on the back of an adult bike. They're £5 a day. We also have trailers, which are eight, but for a two-year-old the seat's usually fine. || We've got seats that fit on the back of an adult bike. They're five pounds a day. We also have trailers, which are eight, but for a two-year-old the seat's usually fine.
          rosa: The seat, then. My son won't need anything like that, obviously.
          desk: Right. Can I take your name?
          rosa: Rosa Delahunty. That's D-E-L-A-H-U-N-T-Y. || Rosa Delahunty. That's D, E, L, A, H, U, N, T, Y.
          desk: Thanks. We deliver free for weekly hires. Where are you staying?
          rosa: We'd booked Rocky Point, but they cancelled on us last month, so we're now at a campsite called Sandy Bay.
          desk: Oh, that's a nice one, only ten minutes from the shop. And when do you get there?
          rosa: We're driving down on Friday the 8th, but we won't arrive until about midnight. Could you bring them the next day? || We're driving down on Friday the eighth, but we won't arrive until about midnight. Could you bring them the next day?
          desk: Of course. We'll drop them off between two and four on the Saturday.
          rosa: Great. Do you need a deposit?
          desk: Just a card number. We won't take anything unless a bike's damaged or goes missing.
        `,
        groups: [
          form(
            'Coastline Cycles — hire form',
            limit(1, true),
            [
              'Number of bikes: 4',
              'Child’s bike: [[24]]-inch wheels',
              'Weekly price for adult bike: £[[65|sixty-five]]',
              'Included: helmet, lock and [[lights]]',
              'Child seat: £[[5|five]] per day',
              'Customer name: Rosa [[Delahunty]]',
              'Delivery to: [[Sandy]] Bay campsite',
              'Delivery date: Saturday [[9|9th]] August, 2–4 pm',
            ],
            [
              ["he'll be much more comfortable on the 24-inch wheels", 'He is tall, so not the twenty-inch bike.'],
              ['it works out at £65 each', '£14 is the daily price.'],
              ['so do a lock and lights', 'Panniers are extra.'],
              ["They're £5 a day", 'The seat for the toddler; trailers are £8.'],
              ['D-E-L-A-H-U-N-T-Y', 'The surname is spelt out.'],
              ["we're now at a campsite called Sandy Bay", 'Rocky Point cancelled; “Bay” is printed.'],
              ['Could you bring them the next day?', 'They arrive on Friday the 8th at midnight, so delivery is on Saturday the 9th.'],
            ],
          ),
        ],
      },
      {
        lines: `
          rosa: Can you recommend any routes? We're not serious cyclists. My sister hasn't been on a bike for about ten years.
          desk: The one everyone loves is the Lighthouse Trail. It runs along what used to be the railway line to Porthallow, so there are no hills at all, which is perfect with children. It's about twelve miles there and back, and there's a café at the end.
          rosa: Does the café do proper food? My son's always starving.
          desk: Sandwiches and pasties, and the ice cream's famous. There are bike racks right outside.
          rosa: That sounds ideal. Anything a bit more adventurous?
          desk: There's the Forest Loop, up behind the village. It's beautiful, but the paths are just earth. I'd only take children round there if it's been dry for a few days; otherwise you'll spend more time pushing than riding.
          rosa: And the coast path? I've seen photos of it.
          desk: It's stunning, but it's for walkers only. Bikes aren't allowed, and to be honest it'd be dangerous.
          rosa: Fair enough. What happens if we get a puncture?
          desk: Each bike has a pump and a repair kit in the bag, but most people don't know how to use them, and that's fine. Just give us a ring. We've got a van, and someone will come out and either fix it or swap the bike, wherever you are.
          rosa: Brilliant. That's a weight off my mind. And is there anywhere safe to leave the bikes in the village?
          desk: There are racks by the harbour and outside the supermarket. Always lock them to something solid, though; we do get the odd theft in summer.
          desk: And when you've finished, just leave the bikes locked together at the campsite reception. We'll collect them on the last day.
          rosa: Perfect. Thanks, Carl. You've been really helpful, and I'm sure the kids will have a brilliant time.
          desk: Enjoy your holiday. Let's hope the sun shines for you.
        `,
        groups: [
          notes(
            'Route advice',
            limit(2),
            [
              '- Lighthouse Trail: level all the way, along a former [[railway line]]',
              '- Forest Loop: avoid unless the weather has been [[dry]]',
              '- breakdowns: staff come out in a [[van]]',
            ],
            [
              ['It runs along what used to be the railway line to Porthallow', 'No hills, so good for children.'],
              ["I'd only take children round there if it's been dry for a few days", 'Otherwise the earth paths are too muddy.'],
              ["We've got a van, and someone will come out", 'They fix or swap the bike wherever you are.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['give a ten-year-old the twenty-inch bike', 2, 'He is tall, so he gets the bigger wheels.'],
      ["It's fourteen pounds a day", 3, 'The daily price.'],
      ['Panniers are extra', 4, 'Not included.'],
      ['We also have trailers, which are eight', 5, 'They choose the seat.'],
      ["We'd booked Rocky Point", 7, 'That booking was cancelled.'],
      ["We're driving down on Friday the 8th", 8, 'Delivery is the next day.'],
      ["It's about twelve miles there and back", 8, 'Distance, not the route feature.'],
    ],
  }),

  part({
    n: 2,
    title: 'A tour of Ashcombe House',
    intro: 'You will hear a guide welcoming visitors to a historic house.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: Good morning, and welcome to Ashcombe House. My name's Margaret, and I've been a volunteer guide here for eleven years, so I hope I can answer most of your questions. The tour of the ground floor takes about forty minutes, and you're welcome to wander back to any room afterwards. Please keep to the carpeted walkways in each room.
          guide: The house was built in the 1780s for the Ashcombe family, who made their money from wool, and they lived here for nearly two hundred years. Today it belongs to a heritage trust that looks after more than three hundred historic buildings, and it's run day to day by a small team of staff and about sixty volunteers like me.
          guide: People often assume the family simply died out. In fact, the last owner, Lady Ashcombe, had two sons, but neither of them wanted to live in a draughty old house in the middle of nowhere. The government had offered to buy it from her years before, and she'd refused. What finally forced her hand in 1953 was that she couldn't find the money to fix the roof, which was letting in water all over the top floor. So she gave the house to the nation, on condition that it stayed open to the public.
          guide: You may be wondering why so many people come here. There are much bigger houses in the county, and our paintings are pleasant, but there's nothing famous; I'm afraid we have no Rembrandts. What makes Ashcombe unusual is that almost every chair, table and bed you'll see is the one that stood there in 1790. Most houses of this age had their contents sold off long ago.
          guide: Just a couple of requests before you go in. Photography's fine in most of the rooms, and other visitors don't usually mind. But please switch off your flash. The bright light fades the silk on the walls and the old paintings, and once the colour's gone, it can't be brought back.
          guide: Also, please don't touch the furniture, however tempting it is, and if you have a large bag, we'd be grateful if you could leave it in the lockers by the entrance.
        `,
        groups: [
          mcq([
            [
              'Why was the house given to the nation?',
              ['There was no heir.', 'The cost of upkeep was too great.', 'It was bought by the state.'],
              'B',
              "she couldn't find the money to fix the roof",
              'She had two sons, and she had refused the government’s offer.',
            ],
            [
              'What is unusual about Ashcombe House?',
              ['its size', 'It still contains its original furniture.', 'its art collection'],
              'B',
              "almost every chair, table and bed you'll see is the one that stood there in 1790",
              'Other houses are bigger, and the paintings are not famous.',
            ],
            [
              'Visitors are asked not to use flash because',
              ['it disturbs other people.', 'it causes damage to materials.', 'photography is banned in most rooms.'],
              'B',
              'The bright light fades the silk on the walls and the old paintings',
              'Photography is fine, and other visitors do not usually mind.',
            ],
          ]),
        ],
      },
      {
        lines: `
          guide: Now, here's a plan of the ground floor. We're standing just inside the main door, in the Great Hall, and you can see the staircase straight ahead of you.
          guide: If you look to your left, the nearer of the two rooms on that side is the library. It holds about four thousand books, some of them older than the house.
          guide: Beyond the library, on the same side, the room in the far corner is the dining room. The table's laid exactly as it was for a dinner in 1802. Look out for the silver salt cellars shaped like swans; children love them.
          guide: Walk past the staircase, and behind it you'll find two smaller rooms. The one on the same side as the dining room is the music room, with a harpsichord that's still played at our summer concerts.
          guide: Its neighbour was originally where the butler kept the family silver. These days it's our shop, so you can buy your postcards there.
          guide: Next door to the shop, in the corner, is the drawing room, where the family received their guests.
          guide: And the last room, between the drawing room and the front of the house, is the study. Lord Ashcombe's desk is still covered in his papers, and his collection of hand-drawn maps is on display in the glass cases by the window.
          guide: If you've got questions, there's an information point just inside, to your right as you come in. And the toilets and café are in the old stables, across the courtyard.
          guide: Tours of the upper floor run every hour on the hour, starting from the bottom of the staircase. The house closes at five, but the gardens stay open until dusk, and I'd thoroughly recommend a walk down to the lake. Enjoy your visit.
        `,
        groups: [
          map(HOUSE, [
            ['Library', 'A', 'the nearer of the two rooms on that side is the library', 'Left of the door, at the front: the south-west room, A.'],
            ['Dining room', 'B', 'Beyond the library, on the same side, the room in the far corner is the dining room', 'The north-west corner: B.'],
            ['Music room', 'C', 'The one on the same side as the dining room is the music room', 'Behind the stairs, on the west side: C.'],
            ['Shop', 'D', "These days it's our shop", 'The other room behind the stairs, on the east side: D.'],
            ['Drawing room', 'E', 'Next door to the shop, in the corner, is the drawing room', 'The north-east corner: E.'],
            ['Study', 'F', 'between the drawing room and the front of the house, is the study', 'The south-east room: F.'],
            ['Information point', 'G', "there's an information point just inside, to your right as you come in", 'Right of the main door: G.'],
          ]),
        ],
      },
    ],
    traps: [
      ['People often assume the family simply died out', 11, 'She had two sons.'],
      ['The government had offered to buy it from her years before', 11, 'She refused.'],
      ['There are much bigger houses in the county', 12, 'Size is not what makes it special.'],
      ["Photography's fine in most of the rooms", 13, 'Flash is the problem.'],
      ['originally where the butler kept the family silver', 17, 'Its old use; it is now the shop.'],
    ],
  }),

  part({
    n: 3,
    title: 'Online learning',
    intro: 'You will hear two students, Ed and Nina, discussing a presentation on online learning with their tutor, Dr Shah.',
    speakers: [tutor, ed, nina],
    blocks: [
      {
        lines: `
          tutor: Sit down, both of you. Sorry I'm late; my last meeting overran. So, Ed, Nina, how's the presentation on online learning coming along?
          nina: Pretty well, I think. We've finished the reading and done four interviews with people who've taken online courses.
          ed: Although finding people took longer than we expected. Lots of them agreed and then never replied. We also found a big survey of two thousand online students, which we'll mention briefly.
          tutor: Good. What are you going to say about the advantages?
          ed: Well, the obvious one is that people with jobs and kids can do it at whatever hour suits them. That came up in almost every article.
          nina: And there's the money side. You don't have to pay for buses or petrol to get to a campus every week, which really adds up.
          tutor: What about the cost of the courses themselves?
          ed: That's interesting, actually. Everyone assumes they're cheaper, but filming and editing all the videos costs universities a fortune, so they often aren't.
          nina: And some people think online courses are shorter, but they're not; the hours are usually just the same.
          tutor: And feedback? Some people claim learners get more of it online.
          ed: We didn't find that at all. If anything, the people we spoke to got less.
          tutor: OK. And the drawbacks?
          nina: The biggest one is that on some of the free courses, fewer than one in ten get to the end.
          ed: And the other is that, without classmates, a lot of people feel cut off. They miss having someone to grumble to before a deadline.
          tutor: What about technical problems? I'd have expected those to come up.
          nina: We did too, but they were much less of an issue than we thought. Most people have decent internet now.
          ed: We also wondered whether online students do worse in exams. But most studies found no real difference in test results.
          tutor: And the teachers? Are they less qualified?
          nina: Not usually. They tend to be the same people who teach on campus.
        `,
        groups: [
          choose2(
            'Which TWO advantages of online learning do the students mention?',
            ['It allows learners to fit study around other commitments.', 'Courses cost less to produce.', 'There are no commuting expenses.', 'Learners receive more feedback.', 'Courses take less time.'],
            ['A', 'C'],
            [
              ['people with jobs and kids can do it at whatever hour suits them', 'Flexibility around work and family.'],
              ["You don't have to pay for buses or petrol to get to a campus", 'Production is expensive, courses are not shorter, and there is less feedback.'],
            ],
          ),
          choose2(
            'Which TWO disadvantages do the students mention?',
            ['Many learners do not complete their course.', 'Exam scores are lower.', 'There are technical difficulties.', 'Learners experience a sense of isolation.', 'Teachers are less well qualified.'],
            ['A', 'D'],
            [
              ['fewer than one in ten get to the end', 'On some free courses.'],
              ['without classmates, a lot of people feel cut off', 'Technical problems, exam results and teachers were not issues.'],
            ],
          ),
        ],
      },
      {
        lines: `
          tutor: Tell me about the four interviews.
          nina: Alan's a retired engineer who did a course on astronomy. He paid for it himself, but he said the price wasn't really the point. What he loved was that he could play the recorded lectures over and over until he was sure he'd got it.
          ed: Then there's Bella, who did a business diploma. She said the videos were a bit amateur, to be honest, but she got far more out of chatting to the other people on the forum than from the lectures themselves.
          nina: Chris was the negative one. He signed up for a programming course, but nobody checked whether he'd done any of the work, so he just drifted off halfway through.
          ed: And Dana's a nurse. She does night shifts at the hospital, so being able to log on at four in the morning, when the ward was quiet, made all the difference. She said she'd never have managed a qualification any other way.
          tutor: That's a nice range, and four is enough for a short talk, as long as you don't claim they represent everyone. Now, for the presentation itself. What's the main message?
          ed: We were going to focus on the drop-out rates.
          tutor: Everyone does that. I'd say the finding that people who study online do just as well in exams as those in a classroom surprises people, so make that central.
          nina: OK. And for the slides, Ed was going to do a chart of the drop-out figures.
          tutor: It's been done to death. Why not put a line from each of your four interviewees on the slides, in their own words? It makes it real.
          ed: We could use photos of them too.
          tutor: You'd need their written permission for that, and it's a lot of hassle. The words are enough.
          nina: That's a good idea.
          tutor: And remember, you've got fifteen minutes in total, including questions, so don't try to cover everything. Pick your three strongest points.
          ed: We'll do a practice run on Friday. Thanks, Dr Shah.
        `,
        groups: [
          matching(
            'What did each learner value or criticise? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 25–28.',
            'Comments',
            [
              'interaction with fellow students',
              'the freedom to study at unusual hours',
              'going over content again',
              'a lack of external checks',
              'affordability',
              'how well the lectures were filmed',
            ],
            [
              ['Alan', 'C', 'he could play the recorded lectures over and over', 'He says the price was not the point.'],
              ['Bella', 'A', 'she got far more out of chatting to the other people on the forum', 'She criticised the videos, but valued the forum.'],
              ['Chris', 'D', "nobody checked whether he'd done any of the work", 'He drifted off halfway through.'],
              ['Dana', 'B', 'being able to log on at four in the morning', 'She works night shifts.'],
            ],
          ),
          mcq([
            [
              'What does the tutor say the students should emphasise?',
              ['the rate at which learners give up', 'that outcomes are similar for both modes of study', 'the need for better technology'],
              'B',
              'do just as well in exams as those in a classroom',
              'Drop-out rates are what everyone focuses on.',
            ],
            [
              'What does the tutor suggest putting on the slides?',
              ['a quotation from each learner', 'a chart of drop-out rates', 'photos of the interviewees'],
              'A',
              'put a line from each of your four interviewees on the slides, in their own words',
              'The chart has been done to death, and photos need permission.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['Everyone assumes they\'re cheaper', 21, 'Production is expensive.'],
      ['If anything, the people we spoke to got less', 22, 'Not an advantage.'],
      ['they were much less of an issue than we thought', 24, 'Technical problems were not a major disadvantage.'],
      ['most studies found no real difference in test results', 24, 'Not a disadvantage.'],
      ["the price wasn't really the point", 25, 'Alan did not value the low cost.'],
      ['the videos were a bit amateur', 26, 'Bella criticised the videos, but that is not what she valued.'],
      ['We were going to focus on the drop-out rates', 29, 'The tutor suggests something else.'],
    ],
  }),

  part({
    n: 4,
    title: 'Humpback whale song',
    intro: 'You will hear a lecture about the songs of humpback whales.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good afternoon. Today we're going to look at one of the most complex vocal displays in the animal kingdom: the song of the humpback whale. I'll cover how the song was discovered, how it's structured, why whales might sing, and finally the threats they face.
          prof: The songs were discovered more or less by accident. They were first picked up in the 1950s by navy engineers who were listening out for enemy submarines. It wasn't until the late sixties that scientists realised what they were hearing, and a recording released in 1970 became a surprise best-seller. That record, incidentally, played a part in the campaign to end commercial whaling.
          prof: Let me clear up a common misunderstanding first. Many people imagine that whole groups of whales sing together. In fact, it's only the males that sing, mostly during the breeding season in warm tropical waters.
          prof: A song may last up to twenty minutes, and a whale may repeat it for hours. What makes it so interesting is its structure. Individual sounds are grouped into short phrases.
          prof: A phrase repeated over and over makes up what researchers call themes.
          prof: Sing several of those in a fixed order, and you have a complete song. Some researchers have even argued that whale songs contain something like rhyme, with phrases that end in similar sounds.
          prof: Now, at any one time, all the singers in a population perform roughly the same song. But it doesn't stay the same. Over a season, the song changes gradually, and every whale picks up the changes, so the whole population stays in tune with one another.
          prof: Even more remarkable is what happens between populations. A team in Australia tracked song types over more than a decade, and found that new songs were passed from one population to the next across the South Pacific, from west to east, starting off the coast of eastern Australia and reaching French Polynesia within about two years. It's been described as a cultural revolution on an ocean scale. Nobody yet knows exactly how a new song is passed on, but the most likely explanation is that whales from different populations meet on shared migration routes and learn from each other.
          prof: So why do they sing? The usual explanation is that the song attracts females. The problem is that females rarely approach a singer. Some researchers now think the song is really directed at competitors, perhaps to announce their position and keep them at a distance.
          prof: Whatever the purpose, the song carries a long way. Low-frequency sound travels so well in water that some calls can be picked up hundreds of kilometres away. Some early researchers even suggested that whales might communicate across entire oceans, although that now seems unlikely.
          prof: That brings me to the threats. The biggest worry is noise from human activity, above all shipping. Studies show that whales sing less, or change their songs, when large vessels pass nearby, and the background noise in some oceans has doubled every decade since the 1960s. That's a huge increase in a very short time.
          prof: The good news is that this is a problem with a fairly simple partial solution. The sound a vessel makes falls dramatically if it travels at a lower speed, even by a few knots.
          prof: Rerouting the main sea lanes has been tried in one or two places, but it's expensive and controversial. Switching off engines obviously isn't an option at sea. So in a handful of harbours, captains are now asked to ease off near the feeding grounds, and early results are encouraging. In one trial off the coast of Canada, underwater noise dropped by around forty per cent in the zone where captains cooperated.
          prof: Next week, we'll be looking at how other marine mammals, particularly dolphins, use sound to find their way and to hunt. Please read the two articles on the reading list before then, and come ready to discuss them.
        `,
        groups: [
          notes(
            'Humpback whale song',
            limit(1),
            [
              '- first heard by people monitoring for [[submarines]]',
              '- the singers are always [[male|males]]',
              '- the song’s building blocks: sounds, phrases and [[themes]]',
              '- the tune develops [[gradually]] through the year',
              '- direction of spread: from [[west]] to east',
              '- possible purpose: signalling a whale’s [[position]] to others',
              '- low notes may be detectable at a distance of hundreds of [[kilometres|kilometers]]',
              '- the greatest acoustic threat comes from [[shipping]]',
              '- engines become much quieter at reduced [[speed]]',
            ],
            [
              ['navy engineers who were listening out for enemy submarines', 'It was discovered by accident.'],
              ["it's only the males that sing", 'Mostly in the breeding season.'],
              ['makes up what researchers call themes', 'Themes in a fixed order make a song.'],
              ['the song changes gradually', 'Every male picks up the changes.'],
              ['from west to east', 'From eastern Australia to French Polynesia.'],
              ['perhaps to announce their position', 'Females rarely approach a singing male.'],
              ['hundreds of kilometres away', 'Low-frequency sound travels well in water.'],
              ['noise from human activity, above all shipping', 'Whales sing less when vessels pass.'],
              ['if it travels at a lower speed', 'Even a few knots makes a difference.'],
            ],
          ),
          mcq([
            [
              'What are some ports now doing?',
              ['asking captains to change routes', 'requesting slower travel where whales gather', 'requiring engines to be switched off'],
              'B',
              'captains are now asked to ease off near the feeding grounds',
              'Rerouting is expensive, and switching off engines is not an option.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['Many people imagine that whole groups of whales sing together', 32, 'Only males sing.'],
      ['A song may last up to twenty minutes', 33, 'Length, not structure.'],
      ['The usual explanation is that the song attracts females', 36, 'Some researchers doubt it.'],
      ['Rerouting the main sea lanes has been tried', 40, 'Not what ports are doing.'],
    ],
  }),
])
