import type { MapSpec } from '../practice-data'
import { choose2, form, limit, map, matching, mcq, notes, part, person, table, test } from '../build'

const SCIENCE: MapSpec = {
  title: 'Brookfield Science Park',
  description:
    'Map of the science park grounds, with north at the top. The main gate, marked You are here, is in the middle of the south side. ' +
    'A road runs east from the gate to a car park in the south-east corner. A path leads north from the gate to the Main Hall in the centre of the site. ' +
    'A pond lies to the west of the Main Hall, and a wooded area covers the north-west corner. A large field fills the north-east. ' +
    'Letter A is just inside the gate, on the west side of the path. Letter B is on the north shore of the pond. Letter C is in the wooded area. ' +
    'Letter D is directly north of the Main Hall. Letter E is in the field, in the north-east corner. Letter F is east of the Main Hall, between it and the car park. ' +
    'Letter G is beside the car park, on its north side. Letter H is on the south-west edge of the pond.',
  shapes: [
    { kind: 'trees', x: 30, y: 30, w: 200, h: 140, label: 'Woods' },
    { kind: 'field', x: 420, y: 30, w: 190, h: 170, label: 'Field' },
    { kind: 'water', x: 60, y: 210, w: 160, h: 110, round: true, label: 'Pond' },
    { kind: 'building', x: 260, y: 180, w: 120, h: 100, label: 'Main Hall' },
    { kind: 'parking', x: 470, y: 330, w: 140, h: 100, label: 'P' },
    { kind: 'path', d: 'M320 440 V 280' },
    { kind: 'road', d: 'M320 440 H 470' },
    { kind: 'path', d: 'M320 180 V 90' },
  ],
  points: { A: [270, 400], B: [140, 195], C: [90, 145], D: [320, 75], E: [560, 70], F: [430, 240], G: [540, 310], H: [65, 330] },
  here: [320, 430],
  hereLabel: 'GATE',
}

const clerk = person('clerk', 'Grace', 'Holiday company adviser', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')
const neil = person('neil', 'Neil', 'Caller', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')
const guide = person('guide', 'Tom', 'Education officer', 'm', 'en-AU', 'bnkqMLCB8HHkYK9Gd6Xj')
const lena = person('lena', 'Lena', 'Student', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const sam = person('sam', 'Sam', 'Student', 'm', 'en-GB', 'x8sMQt44LP3HcQ1PTXuk')
const prof = person('prof', 'Dr Okafor', 'Lecturer', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')

export default test('full-07', [
  part({
    n: 1,
    title: 'Booking a walking holiday',
    intro: 'You will hear a man phoning a holiday company about a walking holiday in the Lake District.',
    speakers: [clerk, neil],
    blocks: [
      {
        lines: `
          clerk: Good morning, Fellside Holidays, Grace speaking.
          neil: Oh, hello. I'm interested in your five-day walking holiday in the Lakes. I've got the brochure, but my wife and I wanted to know a bit more about the route before we book.
          clerk: Of course. It's one of our most popular trips. You walk from inn to inn, and we move your luggage for you each day.
          neil: That sounds civilised. How fit do we need to be?
          clerk: Reasonably. If you can walk for five or six hours with a break for lunch, you'll be fine. We do say it's not suitable for children under twelve. And every inn is right on the route, so you never have to go into a town at the end of the day to find your bed.
          neil: Good. So where do we start?
          clerk: Day one is from Ambleside to Grasmere. It's a gentle introduction, really. It's only about eight miles, and most of it's fairly flat, alongside Rydal Water.
          neil: Good. We're not exactly mountain goats.
          clerk: Day two's the tough one, I'm afraid. Grasmere to Patterdale is thirteen miles, with a long climb up to a pass. In good weather the views are spectacular. If it's wet or windy, though, there's a lower path along the valley floor, and your guidebook shows you where to turn off.
          neil: Right. And day three?
          clerk: That's a rest day in Patterdale. You can hire bikes there, but the roads are very steep. Most guests hop on the boat across Ullswater instead and have a wander round Howtown.
          neil: Lovely. Then what?
          clerk: Day four takes you over the moors. The route used to end at Haweswater, but the hotel there closed, so now you finish in a little village called Bampton. That's B-A-M-P-T-O-N. || That's B, A, M, P, T, O, N.
          neil: And is there anything to see on the moors?
          clerk: Keep your eyes open as you cross the high ground, because there's a herd of red deer up there. If you're lucky, you'll see them in the early morning.
          neil: My wife will love that. She's a keen photographer, so she'll be stopping every five minutes.
          clerk: Then I'd recommend setting off early each day. It stays light until late in summer, but some of the inns stop serving food quite early in the evening.
          clerk: And on day five it's a short walk down to Penrith, where you can catch a train home.
        `,
        groups: [
          table(
            'Five-day walking holiday',
            limit(2, true),
            ['Day', 'Route', 'Notes'],
            [
              ['1', 'Ambleside to Grasmere', 'not demanding: roughly [[8|eight]] miles'],
              ['2', 'Grasmere to Patterdale', 'hard climb; if conditions are poor, follow the [[valley]] instead'],
              ['3', 'Rest day', 'popular option: a [[boat]] trip on the lake'],
              ['4', 'Patterdale to [[Bampton]]', 'chance to spot red [[deer]]'],
              ['5', 'to Penrith', 'short walk to the railway station'],
            ],
            [
              ["It's only about eight miles", 'Day one is a gentle introduction.'],
              ["there's a lower path along the valley floor", 'The alternative if it is wet or windy.'],
              ['Most guests hop on the boat across Ullswater instead', 'Bikes can be hired, but the roads are steep.'],
              ['now you finish in a little village called Bampton', 'The hotel at Haweswater closed.'],
              ["there's a herd of red deer up there", 'Best seen in the early morning.'],
            ],
          ),
        ],
      },
      {
        lines: `
          neil: That sounds perfect. What does it cost?
          clerk: For bed and breakfast, it's £460 per person. If you'd like dinner included as well, it goes up to five hundred and forty. || For bed and breakfast, it's four hundred and sixty pounds per person. If you'd like dinner included as well, it goes up to five hundred and forty.
          neil: Most of the inns do food anyway, don't they? We'll just have breakfast and choose somewhere each evening.
          clerk: That's what most couples do. There are some lovely pubs along the way, and it means you're not tied to the inn.
          clerk: Fine. There's a deposit of fifty pounds each to secure the booking. When would you like to start?
          neil: We'd thought about the 5th of June, but that's my nephew's wedding. Could we start a week later? || We'd thought about the fifth of June, but that's my nephew's wedding. Could we start a week later?
          clerk: Let me check. Yes, that's fine. I'll put you down for the 12th, for two people. || Let me check. Yes, that's fine. I'll put you down for the twelfth, for two people.
          neil: Great.
          clerk: Can I have your surname?
          neil: Pritchard. P-R-I-T-C-H-A-R-D. || Pritchard. P, R, I, T, C, H, A, R, D.
          clerk: And your address, so I can post the route maps?
          neil: It's 27 Elm Grove, in Chester. Elm like the tree. || It's twenty-seven Elm Grove, in Chester. Elm like the tree.
          clerk: Thank you. Will you be driving up?
          neil: No, we'll come by train. We'd rather not leave the car somewhere for five days.
          clerk: Then you'll come into Windermere station. A taxi to Ambleside costs about twenty-five pounds, but honestly there's no need. The number 555 bus goes from right outside the station every twenty minutes, and it only takes a quarter of an hour.
          neil: We'll do that, then. Do we need to bring anything special?
          clerk: Good boots, waterproofs and a small daypack. We send a full kit list with the confirmation.
          neil: Lovely. Thanks, Grace, you've been very helpful.
          clerk: My pleasure. I'll email you the confirmation today, and the route maps should reach you by post within about a week.
        `,
        groups: [
          form(
            'Booking details',
            limit(2, true),
            [
              'Cost per person: £[[460]] (bed and breakfast)',
              'Start date: [[12|12th]] June',
              'Surname: [[Pritchard]]',
              'Address: 27 [[Elm Grove]], Chester',
              'Travel from Windermere station: by [[bus]]',
            ],
            [
              ["it's £460 per person", 'Dinner would make it £540; they choose bed and breakfast.'],
              ["I'll put you down for the 12th", 'The 5th is the nephew’s wedding.'],
              ['P-R-I-T-C-H-A-R-D', 'The surname is spelt out.'],
              ["It's 27 Elm Grove, in Chester", 'The number and town are printed.'],
              ['The number 555 bus goes from right outside the station', 'A taxi is possible but unnecessary.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Grasmere to Patterdale is thirteen miles', 1, 'Day two, not day one.'],
      ['You can hire bikes there', 3, 'The roads are steep; most take the boat.'],
      ['The route used to end at Haweswater', 4, 'The hotel closed.'],
      ['it goes up to five hundred and forty', 6, 'With dinner; they choose B&B.'],
      ['the 5th of June', 7, 'The nephew’s wedding.'],
      ['A taxi to Ambleside costs about twenty-five pounds', 10, 'Not necessary.'],
    ],
  }),

  part({
    n: 2,
    title: 'Brookfield Science Park',
    intro: 'You will hear an education officer talking to teachers about school visits to a science park.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: G'day, everyone, and thanks for coming along to our teachers' open evening. I'm Tom, and I organise the school visits here at Brookfield. I've been here since the day it opened, so I've watched it grow from almost nothing.
          guide: A bit of background first. People often assume the site used to be farmland, because of all the fields around it. And the visitor centre looks a lot like an old school building. In fact, for nearly a hundred years this ground was where the town's bricks were made, and the visitor centre was the office block. When the works closed, the land was cleaned up, and the science park opened six years ago.
          guide: So what makes a visit here different from a trip to a museum? Unlike most museums round here, we do charge, I'm afraid, although it's only four pounds a child. But every activity is run by someone who does science for a living, not by volunteers reading from a card. They're all researchers from the university next door, and they bring their real equipment.
          guide: The other big difference is what happens afterwards. Each child goes home with a booklet of their own measurements, so teachers can carry on the work in class over the following weeks.
          guide: We get asked about sleepovers all the time, but we haven't got the facilities, sadly. And there's a short film about the site in the Main Hall, but we only show it if it's raining.
          guide: Now, a couple of things that are new this year. Feedback from teachers told us that some children found the day overwhelming, so we've set aside a room where anyone who finds the crowds too much can take a break with a member of staff.
          guide: And you no longer have to phone us. Teachers can now check which dates are free and book a visit through our website, any time of day.
          guide: We did look into running a minibus to collect schools, but the insurance was far too expensive. The café is the same size, but it serves hot meals now. And we're hoping to extend the car park next year, though that depends on funding.
        `,
        groups: [
          mcq([
            [
              'What was the site used for in the past?',
              ['agricultural land', 'a manufacturing site', 'an educational establishment'],
              'B',
              "for nearly a hundred years this ground was where the town's bricks were made",
              'People assume it was farmland, and the visitor centre was offices, not a school.',
            ],
          ]),
          choose2(
            'Which TWO things make the visits different from a normal museum?',
            ['Sessions are run by working researchers.', 'There is no admission charge.', 'Pupils take their findings back to school.', 'Groups can stay overnight.', 'A film is shown on every visit.'],
            ['A', 'C'],
            [
              ['every activity is run by someone who does science for a living', 'Not volunteers.'],
              ['Each child goes home with a booklet of their own measurements', 'Teachers continue the work in class.'],
            ],
          ),
          choose2(
            'Which TWO new features does Tom mention?',
            ['an enlarged café', 'a calm space', 'transport from schools', 'a way to reserve visits on the internet', 'more parking'],
            ['B', 'D'],
            [
              ["we've set aside a room where anyone who finds the crowds too much can take a break", 'For children who find the day overwhelming.'],
              ['book a visit through our website', 'Teachers no longer need to phone.'],
            ],
          ),
        ],
      },
      {
        lines: `
          guide: Let me show you round the grounds on the map. We're at the main gate on the south side.
          guide: When your coach arrives, it'll stop on the north side of the car park, over to your right. The children walk from there to the registration building, which is just inside the gate, on the left of the path as you walk up it. That's where they get their name badges.
          guide: Most groups start with pond dipping. There used to be a platform on the south-west edge of the pond, but it was rotting, so we built a new one on the opposite side, along the top of the pond, facing the hall.
          guide: Beyond the pond, the north-west corner of the site is all woodland, and right in the middle of the trees you'll find our bug hotel. It's a big stack of logs and bricks, and the children love looking for beetles in it.
          guide: The field in the north-east corner is where we do the kite activity on windy days.
          guide: Back at the Main Hall, if you walk round to the back of the building, straight up the path, you'll come to the weather station. The children take readings there every hour.
          guide: And finally, on the other side of the hall from the pond, in the space between the hall and the car park, is the solar garden, with panels the children can move to see how the angle affects the power.
          guide: Oh, and one more thing. All visits finish by half past two, so you'll be back at school before the end of the day. If you'd like to stay on for a picnic, the area by the field is fine, as long as you take your rubbish home with you.
          guide: Right, any questions before we walk round?
        `,
        groups: [
          map(SCIENCE, [
            ['Registration building', 'A', 'just inside the gate, on the left of the path as you walk up it', 'West of the path just inside the gate: A.'],
            ['Pond-dipping platform', 'B', 'we built a new one on the opposite side, along the top of the pond', 'Opposite the old south-west platform (H): the north shore, B.'],
            ['Bug hotel', 'C', "right in the middle of the trees you'll find our bug hotel", 'The woods in the north-west corner: C.'],
            ['Weather station', 'D', "if you walk round to the back of the building, straight up the path, you'll come to the weather station", 'North of the Main Hall: D.'],
            ['Solar garden', 'F', 'in the space between the hall and the car park, is the solar garden', 'East of the hall: F.'],
          ]),
        ],
      },
    ],
    traps: [
      ['People often assume the site used to be farmland', 11, 'It was a brick works.'],
      ['we do charge', 12, 'Visits are not free.'],
      ['We get asked about sleepovers all the time', 12, 'No facilities.'],
      ['We did look into running a minibus', 14, 'Too expensive.'],
      ['There used to be a platform on the south-west edge of the pond', 17, 'H is the old platform.'],
      ["it'll stop on the north side of the car park", 20, 'G is the coach stop.'],
    ],
  }),

  part({
    n: 3,
    title: 'Planning river fieldwork',
    intro: 'You will hear two geography students, Lena and Sam, planning a day of fieldwork on a river.',
    speakers: [lena, sam],
    blocks: [
      {
        lines: `
          lena: Right, Sam, we need to sort out who's doing what on the river day. There's quite a list.
          sam: Go on, then.
          lena: First, the water speed. I don't mind doing that, if you like.
          sam: Well, I used the flow meter on the field trip last year, and it's quite fiddly to set up. It might be quicker if I do it.
          lena: Then it's all yours. What about photographs? We need one at every site, pointing upstream.
          sam: I could use my phone.
          lena: Your phone's got a cracked lens, hasn't it? My camera's much better, and I've got a waterproof case for it. Leave that to me.
          sam: Fair enough. Then there's width and depth.
          lena: That needs one person on each bank holding the tape, and someone with the measuring pole in the middle.
          sam: There are only two of us, so we'll have to share that one between us and just take it in turns with the pole.
          lena: Yes, there's no other way. And sediment samples: picking up stones from the riverbed and measuring them. I'm going to be honest, I hate sticking my hands in freezing water. Would you mind?
          sam: I'll survive. I've got thick gloves somewhere.
          lena: Thank you. There's also the questionnaire for people walking along the river, but Dr Hale said that was optional, so let's see how much time we've got.
          sam: Agreed. If we finish early, we'll do it.
          lena: And we mustn't forget the first-aid kit. The department won't let us go without one.
          sam: I'll pick it up from the office on Thursday, along with the tape and the pole.
          lena: Great. I think that covers the jobs, then.
        `,
        groups: [
          matching(
            'Who will do each task? Choose the correct letter, A, B or C.',
            'People',
            ['Lena', 'Sam', 'both Lena and Sam'],
            [
              ['measuring water speed', 'B', 'It might be quicker if I do it', 'Sam has used the flow meter before; Lena agrees.'],
              ['taking photographs', 'A', 'Leave that to me', 'Lena’s camera is better than Sam’s cracked phone.'],
              ['measuring width and depth', 'C', "we'll have to share that one between us", 'They take turns with the pole.'],
              ['collecting sediment samples', 'B', "I'll survive. I've got thick gloves somewhere", 'Lena hates cold water, so Sam agrees to do it.'],
            ],
          ),
        ],
      },
      {
        lines: `
          sam: Now, the hypothesis. The textbook says rivers get faster as you go downstream, and we're supposed to test that.
          lena: I'm not sure it'll work on the Brook, though. The textbook's quite old, but that's not really the issue; rivers don't change that fast. It's that there's an old mill dam about halfway down, and below it the water's much slower than you'd expect.
          sam: And the river's only twelve kilometres long.
          lena: That's plenty for our purposes. But the dam could mess up the whole pattern.
          sam: So should we pick a different river?
          lena: I'd say we make the dam part of the project. Nobody else in the group will have thought of it, so it'd make ours stand out.
          sam: Dr Hale did mention there are marks for spotting something unexpected, although she never said anything about dams. It's quite awkward to get to, mind you. There's no path on that side.
          lena: We'll manage. What are you most worried about on the day?
          sam: Not the weather, for once. The forecast's fine. But if it's rained a lot the week before, we might not be able to wade in at all.
          lena: Let's check the river levels online the night before. And equipment?
          sam: The department's insured it, so I'm not bothered about breaking anything. But last year the meter died halfway through the day, so let's bring a pack of AA cells for it.
          lena: Good idea. They only let each group borrow one meter, so we can't take a backup. What about recording the data? Should we buy waterproof notebooks?
          sam: They're really expensive. We'll just put ordinary ones in plastic folders.
          lena: Fine. And the write-up. I normally leave the introduction to the end.
          sam: So do I, but I think this time we should get the background written while the reading's still fresh in our minds, so before we set off.
          lena: You're right. Last, where do we start? The car park's at the bottom end, which would be handy for unloading.
          sam: But then we'd be walking upstream with all the kit, and starting at the dam makes no sense either. Let's begin up at the spring where the river rises and follow it down.
          lena: OK, that's settled. I'll book the minibus, and I'll message Dr Hale to tell her what we've decided about the dam.
          sam: Good. I think she'll be pleased.
        `,
        groups: [
          mcq([
            [
              'Why does Lena doubt the hypothesis?',
              ['The textbook is out of date.', 'A man-made barrier could alter the results.', 'The river is too short.'],
              'B',
              "there's an old mill dam about halfway down",
              'The textbook is old, but that is not the issue; the length is “plenty”.',
            ],
            [
              'Why do the students decide to include the dam in the project?',
              ['to make their work distinctive', 'because the tutor asked them to', 'because it is easy to reach'],
              'A',
              "so it'd make ours stand out",
              'The tutor never mentioned dams, and it is awkward to get to.',
            ],
            [
              'What is Sam most worried about?',
              ['bad weather on the day', 'the river being unsafe to enter', 'damage to their equipment'],
              'B',
              'we might not be able to wade in at all',
              'The forecast is fine and the equipment is insured.',
            ],
            [
              'What will the students take with them?',
              ['replacement batteries', 'a second flow meter', 'waterproof notebooks'],
              'A',
              "let's bring a pack of AA cells for it",
              'They can only borrow one meter, and waterproof notebooks are too expensive.',
            ],
            [
              'When will they write the introduction?',
              ['before the fieldwork', 'on the day of the trip', 'after the analysis'],
              'A',
              'so before we set off',
              'Both normally leave it to the end, but not this time.',
            ],
            [
              'Where will the students start their fieldwork?',
              ['at the dam', 'at its source', 'at the car park'],
              'B',
              'Let\'s begin up at the spring where the river rises and follow it down',
              'The car park would mean carrying kit upstream.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ["I don't mind doing that, if you like", 21, 'Sam does it instead.'],
      ['I could use my phone', 22, 'Lena takes the photographs.'],
      ['There are only two of us', 23, 'They share the task.'],
      ['the questionnaire for people walking along the river', 24, 'Not one of the four tasks asked about.'],
      ["The textbook's quite old", 25, 'Not the issue.'],
      ['Not the weather, for once', 27, 'The forecast is fine.'],
      ["The car park's at the bottom end", 30, 'Not the starting point.'],
    ],
  }),

  part({
    n: 4,
    title: 'Bamboo as a building material',
    intro: 'You will hear a lecture about the use of bamboo in construction.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning. Today I'm going to talk about a material that has been used in construction for thousands of years, and is now attracting a great deal of attention from engineers: bamboo. I'll look at why it's attracting interest, what its strengths are, and then the obstacles that have so far prevented its wider use.
          prof: Let's begin with the plant itself. Despite its appearance, bamboo isn't a tree at all. It's a giant grass, and that explains a lot about how it behaves. There are more than a thousand species, growing naturally on every continent except Europe and Antarctica, from sea level right up to the snowline in the Himalayas.
          prof: Some species can grow almost a metre in a single day, which makes them among the fastest-growing plants on earth. More importantly for builders, a stem can be harvested when it's somewhere between three and five years old, whereas a hardwood tree takes decades to reach a usable size.
          prof: Now to its mechanical properties. Bamboo is hollow, and you might expect that to make it weak. In fact, pound for pound, in other words relative to its weight, it can actually beat steel when it's being stretched. Its ability to resist being squashed is also impressive, roughly comparable to that of concrete.
          prof: It also bends a great deal before it breaks. That makes it a natural choice in regions prone to earthquakes, because a light, flexible house is far less likely to come down on the people inside it.
          prof: There are environmental advantages too. Growing bamboo absorbs large quantities of carbon dioxide. Some estimates suggest that a plantation captures more carbon per hectare than a young forest, although the figures vary widely depending on the species and the climate.
          prof: And when you cut a stem, the plant simply sends up new shoots from its root system, so you never have to replant.
          prof: The dense mat of roots also binds the soil on steep slopes, which cuts down erosion, a serious problem in many of the regions where bamboo grows.
          prof: So why isn't it used everywhere? There are several problems. The first is durability. The stems are full of sugar, and beetles and termites love it. Untreated bamboo can be destroyed within two or three years. In humid climates, fungi are an additional threat, especially where the stems touch the ground.
          prof: Traditionally, builders left the stems standing in water for several weeks, which washed out some of the starch, but it was slow and only partly effective. Nowadays the usual method is to treat them with a natural salt solution based on boron, which is cheap and makes the bamboo unattractive to insects. Treated properly, a bamboo building can last half a century or more.
          prof: The second problem is that, unlike steel beams or concrete blocks, bamboo doesn't come in standard sizes. Every stem has a slightly different diameter and wall thickness, so engineers struggle with their calculations, and most building codes simply leave it out. Several countries, including Peru and India, have now written their own codes for bamboo, but these are still the exception rather than the rule.
          prof: Finally, there's the question of joints. Hollow stems can split if you put nails in them, so you can't simply join them the way you would join timber.
          prof: One elegant solution comes from Colombia, where builders pour cement into the hollow ends before bolting the pieces together. This spreads the load and stops the stems from cracking.
          prof: Using this method, Colombian architects have built bridges and even large public halls entirely from bamboo, and some of them have stood for more than twenty years. The most famous, a pavilion built for an exhibition in Mexico, was taken apart afterwards and put back together in Colombia, where it's still in use today.
          prof: In the next session, we'll look at a few of those buildings in detail, and consider whether bamboo could ever be used on a large scale in Europe.
        `,
        groups: [
          notes(
            'Bamboo as a building material',
            limit(1, true),
            [
              '# Growth',
              '- botanically, it belongs to the [[grass]] family',
              '- stems cut at an age of 3 to [[five|5]] years',
              '# Strength',
              '- may outperform steel if its [[weight]] is taken into account',
              '- light, bendy structures cope well with [[earthquakes]]',
              '# Environment',
              '- absorbs a lot of carbon dioxide',
              '- harvesting leaves it alive: no need to [[replant]]',
              '- root network holds soil and limits [[erosion]]',
              '# Problems',
              '- pests are drawn to the [[sugar]] it contains',
              '- modern protection uses a mineral [[salt]]',
              '- regulations rarely cover it as it lacks uniform [[sizes]]',
              '- Colombian technique: the cavities are filled with [[cement]]',
            ],
            [
              ["It's a giant grass", 'It looks like a tree, but it is not one.'],
              ["somewhere between three and five years old", 'Hardwood trees take decades.'],
              ['relative to its weight, it can actually beat steel', 'When it is being stretched.'],
              ['a natural choice in regions prone to earthquakes', 'Light, flexible houses are less likely to collapse.'],
              ['so you never have to replant', 'New shoots grow from the roots.'],
              ['which cuts down erosion', 'The roots bind the soil on steep slopes.'],
              ['The stems are full of sugar, and beetles and termites love it', 'Untreated bamboo is quickly destroyed.'],
              ['treat them with a natural salt solution based on boron', 'Soaking in water was the slow, traditional method.'],
              ["doesn't come in standard sizes", 'So most building codes leave it out.'],
              ['builders pour cement into the hollow ends before bolting the pieces together', 'Nails can split hollow stems.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Some species can grow almost a metre in a single day', 32, 'Growth speed, not harvest time.'],
      ['builders left the stems standing in water for several weeks', 38, 'The traditional method.'],
      ['Hollow stems can split if you put nails in them', 40, 'The problem, not the solution.'],
    ],
  }),
])
