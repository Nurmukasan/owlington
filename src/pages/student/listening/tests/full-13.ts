import { choose2, form, limit, matching, mcq, notes, part, person, sentences, table, test } from '../build'

const warden = person('warden', 'Steve', 'Hostel manager', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')
const teacher = person('teacher', 'Mrs Patel', 'Teacher', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')
const ranger = person('ranger', 'Lucy', 'Wetland centre manager', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const tutor = person('tutor', 'Dr Grey', 'Tutor', 'm', 'en-GB', 'JBFqnCBsd6RMkjVDRZzb')
const amira = person('amira', 'Amira', 'Student', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const jon = person('jon', 'Jon', 'Student', 'm', 'en-GB', 'x8sMQt44LP3HcQ1PTXuk')
const prof = person('prof', 'Dr Rowe', 'Lecturer', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')

export default test('full-13', [
  part({
    n: 1,
    title: 'Booking a school trip to a hostel',
    intro: 'You will hear a teacher phoning a youth hostel to book a school trip.',
    speakers: [warden, teacher],
    blocks: [
      {
        lines: `
          warden: Glenmore Youth Hostel, Steve speaking.
          teacher: Good morning. My name's Mrs Patel, and I'd like to book a stay for a school group in May.
          warden: Lovely. We get a lot of school groups in the spring. It's a great time to come, before the midges arrive. Which school are you calling from?
          teacher: I brought a group from Oakfield a couple of years ago, when I worked there, but I've moved since. I'm at Hillside School now, in Dundee.
          warden: Right, I'll set up a new booking. When were you thinking of coming?
          teacher: We'd pencilled in the 5th, but the exam timetable's changed, so we've had to push it back a week. So it'd be from Monday the 12th of May, for three nights. || We'd pencilled in the fifth, but the exam timetable's changed, so we've had to push it back a week. So it'd be from Monday the twelfth of May, for three nights.
          warden: That's fine; we've got space that week. And how many of you will there be?
          teacher: Thirty-six altogether. That's 32 students and four members of staff. || Thirty-six altogether. That's thirty-two students and four members of staff.
          warden: OK. For a group that size, the staff get private rooms, and the students go in dormitories that sleep eight, with their own showers.
          teacher: That's fine. Boys and girls in separate rooms, I assume?
          warden: Of course, on separate corridors, too.
          teacher: And is there somewhere the students can meet in the evenings?
          warden: There's a common room with games and a big fire, and a drying room for wet boots.
          teacher: Great. Could you give me the full address? I need it for the parents' letter.
          warden: Sure. It's Glenmore Youth Hostel, Lochside Road. Not Loch Road; that's in the next village, and people do get them mixed up. Then Aviemore, and the postcode is PH22 1QU. || Sure. It's Glenmore Youth Hostel, Lochside Road. Not Loch Road; that's in the next village, and people do get them mixed up. Then Aviemore, and the postcode is P H two two, one Q U.
          teacher: Thanks. And how do we get to you? We'll be coming by coach.
          warden: The coach can drive right up to the front door. There's a turning area, so the driver won't have any trouble.
          teacher: Is there a shop nearby? The students will want sweets, I'm sure.
          warden: There's a small one in the village, about ten minutes' walk, but it closes at five.
        `,
        groups: [
          form(
            'Glenmore Youth Hostel — group booking',
            limit(2, true),
            [
              'School: [[Hillside]] School',
              'Arrival: Monday [[12|12th]] May (3 nights)',
              'Number of students: [[32|thirty-two]]',
              'Rooms: students in [[dormitories]] of 8',
              'Address: Lochside Road, postcode [[PH22 1QU|PH221QU]]',
            ],
            [
              ["I'm at Hillside School now", 'Oakfield was her previous school.'],
              ['from Monday the 12th of May', 'The 5th was the original plan.'],
              ["That's 32 students and four members of staff", 'Thirty-six is the total.'],
              ['the students go in dormitories that sleep eight', 'Staff get private rooms.'],
              ['the postcode is PH22 1QU', 'Letters and numbers read in groups.'],
            ],
          ),
        ],
      },
      {
        lines: `
          teacher: Now, meals. What do you offer?
          warden: Breakfast is included. Most groups also order a packed lunch for their days out. That was four ninety-five last year, but it's gone up, I'm afraid. It's £5.50 now. || Breakfast is included. Most groups also order a packed lunch for their days out. That was four ninety-five last year, but it's gone up, I'm afraid. It's five pounds fifty now.
          teacher: That's fine. And dinner?
          warden: Evening meals are eight pounds fifty, and they're proper hot meals, two courses.
          teacher: We'll have those too.
          warden: Just let us know about any allergies a week before you come, so the cook can plan.
          teacher: Two students are vegetarian, and one can't eat nuts.
          warden: That's no problem at all. What about activities?
          teacher: Yes, what do you offer?
          warden: On your first evening, one of our staff takes everyone round the loch, so the students get their bearings. There's no charge for that.
          teacher: Lovely. We were hoping to do some canoeing.
          warden: We can arrange that with the outdoor centre next door. The usual price is twenty pounds a head, but they do a special rate for schools, which is fifteen.
          teacher: Good. And I've heard you do bike hire?
          warden: We do, at ten pounds a day, but the roads round here are quite busy for young cyclists.
          teacher: Then we'll leave the bikes. Anything else?
          warden: If the sky's clear, I'd really recommend the star-gazing. A local astronomer brings his telescopes along, and it costs three pounds each.
          teacher: Where does that happen?
          warden: It takes place up on the hill, just behind the hostel, away from the lights. It's a short walk, but tell the students to bring warm clothes; it gets cold up there, even in May.
          teacher: That sounds wonderful. I'll put all of that in the letter.
          warden: Great. I'll email you a booking form this afternoon.
          teacher: Do you need a deposit?
          warden: Ten per cent when you return the form, and the rest a month before you arrive.
          teacher: Perfect. Thanks so much, Steve. The students are going to love it; most of them have never been to the Highlands before.
          warden: Then they're in for a treat. We look forward to meeting them all in May.
          teacher: Bye for now.
        `,
        groups: [
          table(
            'Meals and activities',
            limit(2, true),
            ['Item', 'Cost per person', 'Notes'],
            [
              ['packed lunch', '£[[5.50]]', 'for days out'],
              ['evening meal', '£8.50', 'two courses'],
              ['guided walk', 'no charge', 'happens on the [[first evening]]'],
              ['canoeing', '£[[15|fifteen]] (school rate)', 'arranged with a nearby centre'],
              ['star-gazing', '£3', 'led by an [[astronomer]]; takes place on a [[hill]]'],
            ],
            [
              ["It's £5.50 now", 'It was £4.95 last year.'],
              ['On your first evening, one of our staff takes everyone round the loch', 'The walk is free.'],
              ['they do a special rate for schools, which is fifteen', 'The normal price is £20.'],
              ['A local astronomer brings his telescopes along', 'It costs £3 each.'],
              ['It takes place up on the hill, just behind the hostel', 'Students need warm clothes.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['I brought a group from Oakfield', 1, 'Her previous school.'],
      ["We'd pencilled in the 5th", 2, 'The date changed.'],
      ['Thirty-six altogether', 3, 'Write only the number of students.'],
      ['Not Loch Road', 5, 'Lochside Road.'],
      ['That was four ninety-five last year', 6, 'The old price.'],
      ['The usual price is twenty pounds a head', 8, 'The school rate is lower.'],
      ['at ten pounds a day', 8, 'Bike hire, which they will not take.'],
    ],
  }),

  part({
    n: 2,
    title: 'A wetland nature reserve',
    intro: 'You will hear the manager of a wetland nature reserve talking to visitors.',
    speakers: [ranger],
    blocks: [
      {
        lines: `
          ranger: Hi, everyone, and welcome to Marsh End Wetland Centre. I'm Lucy, the manager, and I'll give you a quick introduction before you head out. The reserve covers about two hundred hectares, and there are just over eight kilometres of paths, so you won't see it all today.
          ranger: It's hard to believe now, but fifty years ago, men were digging gravel out of the ground right where you're standing. When the company moved on, the pits filled with water, and nature did the rest. Within ten years, the first reed beds had appeared, and the herons followed soon after. Some visitors assume it was a rubbish dump, because of the smell that sometimes drifts across from the water treatment works next door, but that's never been part of the reserve. And the fields around us are still farmed, as they always have been.
          ranger: People often think of wetlands as wasteland, somewhere useless that ought to be drained. In fact, they're incredibly valuable. In heavy rain, they soak it up like a sponge, and then let it out gradually over the following weeks, which protects the town downstream. They also filter pollution out of the water before it reaches the river. They don't do anything for the coast, of course; we're sixty miles inland.
          ranger: Our visitor numbers have doubled in the last three years. We did open some new paths, but numbers were already rising before that, and school visits have stayed about the same. What's really made the difference is that people can watch the herons nesting, live, on our website, and then they want to see them for real.
          ranger: When's the best time to come? In winter, thousands of ducks and geese arrive from the Arctic, which is spectacular. Summer afternoons tend to be quiet. But if it's songbirds you're after, get here at dawn in April or May; the noise is incredible.
          ranger: Finally, a request. We don't allow dogs, apart from assistance dogs. I know that disappoints some people. But several of our rarest species lay their eggs on the ground, and even a dog on a lead can scare them off the nest.
        `,
        groups: [
          mcq([
            [
              'What was the site used for before it became a reserve?',
              ['farming', 'a quarry', 'a rubbish tip'],
              'B',
              'men were digging gravel out of the ground right where you\'re standing',
              'The fields around it are farmed, and the smell comes from a water treatment works.',
            ],
            [
              'How do wetlands help to prevent flooding?',
              ['They store water and discharge it slowly.', 'They direct water into rivers.', 'They protect the coast from waves.'],
              'A',
              'they soak it up like a sponge, and then let it out gradually',
              'The centre is sixty miles inland.',
            ],
            [
              'Why have visitor numbers grown recently?',
              ['new paths', 'online live footage', 'more school visits'],
              'B',
              'people can watch the herons nesting, live, on our website',
              'Numbers were rising before the paths opened; school visits are steady.',
            ],
            [
              'When should people visit to hear birdsong?',
              ['winter evenings', 'early in the day in spring', 'summer afternoons'],
              'B',
              'get here at dawn in April or May',
              'Winter is for ducks and geese; summer afternoons are quiet.',
            ],
            [
              'Why are dogs not allowed?',
              ['They frighten visitors.', 'They upset birds that breed at ground level.', 'They damage the paths.'],
              'B',
              'several of our rarest species lay their eggs on the ground',
              'Even a dog on a lead can scare them off the nest.',
            ],
          ]),
        ],
      },
      {
        lines: `
          ranger: Let me tell you about the hides, so you can plan your route. There are five around the reserve, and each one's a bit different.
          ranger: Heron Hide is the closest to the visitor centre, just two minutes along the boardwalk. It has a ramp and extra-wide doors, so it's the one we recommend if you use a wheelchair.
          ranger: Kingfisher Hide is my personal favourite, but it only seats four, so you may have to wait your turn on a busy day. It's right on the edge of the stream, and if you're patient, you'll see a flash of blue.
          ranger: Reed Hide is the best place to see otters, especially in winter, when they're more active during the day. But it's past its best, I'm afraid, and it'll be replaced with a brand-new one next year, once the otters' breeding season is over.
          ranger: Lake View Hide is the big two-storey building on the far side of the main lake. Groups often ask to reserve it, but we can't do that, because it's the most popular. On the top floor there are telescopes, which you're welcome to use free of charge.
          ranger: And Woodland Hide is a little different, because it looks out over the trees rather than the water. The feeders there attract blue tits, finches and woodpeckers, and youngsters just can't get enough of it. It's also the warmest hide, as it's sheltered from the wind, so it's a good place to start on a cold day.
          ranger: Maps are on the table by the door, and there's a sightings board in the café, so please add anything interesting you see. The café's open until four, and the shop sells bird food, books and local honey. Enjoy your visit, and do come and tell me what you've seen on your way out.
        `,
        groups: [
          matching(
            'What does Lucy say about each hide? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.',
            'Features',
            [
              'has equipment visitors can borrow',
              'is suitable for wheelchairs',
              'has limited space',
              'is popular with children',
              'is going to be rebuilt',
              'is closed in winter',
              'can be booked by groups',
            ],
            [
              ['Heron Hide', 'B', "it's the one we recommend if you use a wheelchair", 'It has a ramp and wide doors.'],
              ['Kingfisher Hide', 'C', 'it only seats four', 'You may have to wait your turn.'],
              ['Reed Hide', 'E', "it'll be replaced with a brand-new one next year", 'It is not closed in winter; that is when otters are active.'],
              ['Lake View Hide', 'A', "there are telescopes, which you're welcome to use free of charge", 'Groups cannot reserve it.'],
              ['Woodland Hide', 'D', "youngsters just can't get enough of it", 'Small birds visit the feeders.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Some visitors assume it was a rubbish dump', 11, 'It was not.'],
      ['People often think of wetlands as wasteland', 12, 'A misconception.'],
      ['We did open some new paths', 13, 'Not the main reason.'],
      ['In winter, thousands of ducks and geese arrive', 14, 'Not the best time for birdsong.'],
      ['Heron Hide is the closest to the visitor centre', 16, 'Its feature is wheelchair access.'],
      ['Groups often ask to reserve it', 19, 'Not possible.'],
    ],
  }),

  part({
    n: 3,
    title: 'Natural dyes',
    intro: 'You will hear two textile students, Amira and Jon, discussing their project on natural dyes with their tutor, Dr Grey.',
    speakers: [tutor, amira, jon],
    blocks: [
      {
        lines: `
          tutor: Come in, both of you. So, how's the natural dye project going?
          tutor: I saw some of your samples in the lab last week, and the colours looked promising.
          amira: Thanks. We've been experimenting with food waste: onion skins, avocado stones and blueberries.
          tutor: And which has worked best?
          jon: For me, onion skins, without a doubt. They give a lovely golden yellow, and we get them from the canteen for nothing. They do fade a bit in sunlight, though.
          amira: We've collected about three kilos so far.
          amira: I'd heard avocado stones give pink, which is why we tried them.
          tutor: And did they?
          amira: Eventually. Once we got there, it was a really strong, rich colour, and it survived the washing test perfectly. But we had to leave the stones simmering for three days before the pink was anything like deep enough.
          tutor: That's typical. Avocado needs time; some dyers leave it for a week. What about the light test?
          jon: We put samples of each on the windowsill for a fortnight. The onion yellow faded a little. But the blueberry sample was barely there at the end; you could hardly tell it had ever been dyed.
          amira: Which was disappointing, because it looked gorgeous when it first came out of the pot.
          tutor: Did you use a mordant?
          amira: Yes, alum, like you suggested. It transformed the onion colour, but it hardly changed the blueberry at all.
          tutor: Interesting. What fabrics did you use?
          jon: Mostly cotton, because it's cheap. But the colours were quite pale.
          tutor: That's not surprising. Wool and silk take up natural colours much more readily than cotton or linen, because of their protein structure. Polyester barely takes them at all. Cotton needs a lot more preparation.
          amira: So that's why the silk sample was so much brighter.
          tutor: Exactly. It's worth explaining that in the presentation; the audience will find it interesting.
        `,
        groups: [
          mcq([
            [
              'Why does Jon prefer onion skins?',
              ['They produce a pink colour.', 'They cost nothing and work well.', 'They do not fade.'],
              'B',
              'They give a lovely golden yellow, and we get them from the canteen for nothing',
              'Avocado stones produce pink, and the onion colour does fade a little.',
            ],
            [
              'What problem did the students have with avocado stones?',
              ['The colour was weak.', 'It was a slow process.', 'The colour changed when washed.'],
              'B',
              'we had to leave the stones simmering for three days',
              'The final colour was strong and survived washing.',
            ],
            [
              'What happened to the blueberry dye in the light test?',
              ['It darkened.', 'It was barely visible afterwards.', 'It turned yellow.'],
              'B',
              'the blueberry sample was barely there at the end',
              'The onion yellow faded only a little.',
            ],
            [
              'What effect did the mordant have?',
              ['It improved all the colours.', 'It mainly helped the onion dye.', 'It had no effect.'],
              'B',
              'It transformed the onion colour, but it hardly changed the blueberry at all',
              'The mordant was alum.',
            ],
            [
              'According to the tutor, which fabrics absorb natural dyes most easily?',
              ['fibres from animals', 'plant fibres', 'synthetic fibres'],
              'A',
              'Wool and silk take up natural colours much more readily than cotton or linen',
              'Cotton is a plant fibre and needs more preparation; polyester barely takes them.',
            ],
          ]),
        ],
      },
      {
        lines: `
          tutor: Now, the presentation. What are you planning to show?
          jon: We've dyed six silk scarves with different kitchen waste, so we'll hang those up at the front. They look amazing, if I say so myself.
          tutor: Make sure they're labelled with the source of each colour.
          amira: And we'll pass round the swatches that sat on the windowsill, so people can see the fading for themselves.
          tutor: What about the photographs of polluted rivers I mentioned?
          amira: We'd love to, but we couldn't get permission to use them. And we tried filming the dyeing process, but the lab lighting was so awful you couldn't see anything.
          jon: We'll mention costs briefly, but we're not doing a chart. We'll also have a short handout with the recipes, in case anyone wants to try at home.
          tutor: Fine. And you need to be balanced. What are the drawbacks of natural dyes? Natural dyes are generally more expensive for manufacturers, for a start.
          jon: Yes, and growing enough plants for the whole fashion industry would take up farmland we need for food. I don't want to suggest they're the whole answer.
          amira: And scaling it up to factory level is really hard. Every batch comes out slightly different.
          tutor: What about the workers?
          amira: It's actually synthetic dyes that cause most of the health problems for workers. And natural dyes are much kinder to rivers, so we're not putting pollution as a disadvantage. We read a report on dye factories in South Asia, and it was quite shocking.
          jon: They do work on cotton too, by the way. It just takes more preparation.
          tutor: Good. And how's the teamwork going? Any problems?
          amira: Not really. We meet twice a week, and we've split everything fifty-fifty.
          jon: The only headache has been getting into the dye lab. Every slot in the week is taken, so we've been going in on Saturdays. It's fine, but the building's freezing at weekends, and the café's closed.
          tutor: I'll see if I can find you an extra slot. Well done, both of you. Remember, it's ten minutes, plus five for questions.
          jon: We'll practise on Thursday, and time ourselves properly this time, so we don't overrun.
        `,
        groups: [
          choose2(
            'Which TWO things will the students show in their presentation?',
            ['a display of scarves', 'photographs of polluted rivers', 'samples from the light test', 'a film of the dyeing process', 'a chart of costs'],
            ['A', 'C'],
            [
              ["We've dyed six silk scarves with different kitchen waste", 'They will hang them at the front.'],
              ['the swatches that sat on the windowsill', 'So people can see the fading.'],
            ],
          ),
          choose2(
            'Which TWO disadvantages of natural dyes do the students mention?',
            ['They require large areas for crops.', 'They are harmful to workers.', 'They are difficult to manufacture in bulk.', 'They cause water pollution.', 'They only work on silk.'],
            ['A', 'C'],
            [
              ['would take up farmland we need for food', 'Jon does not want to suggest they are the whole answer.'],
              ['scaling it up to factory level is really hard', 'Every batch is slightly different.'],
            ],
          ),
          mcq([
            [
              'What problem have the students had?',
              ['arranging meetings', 'getting time in a specialist room', 'sharing the work fairly'],
              'B',
              'The only headache has been getting into the dye lab',
              'They meet twice a week and share the work equally.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ["I'd heard avocado stones give pink", 21, 'Avocado, not onion.'],
      ['They do fade a bit in sunlight', 21, 'Not why Jon prefers them.'],
      ['it survived the washing test perfectly', 22, 'Not the problem.'],
      ['The onion yellow faded a little', 23, 'Not the blueberry.'],
      ['we couldn\'t get permission to use them', 26, 'No photos.'],
      ['Natural dyes are generally more expensive for manufacturers', 28, 'The tutor’s point, not the students’.'],
      ["It's actually synthetic dyes that cause most of the health problems", 28, 'Not a disadvantage of natural dyes.'],
      ['We meet twice a week', 30, 'Meetings are not the problem.'],
    ],
  }),

  part({
    n: 4,
    title: 'How animals navigate',
    intro: 'You will hear a lecture about how migrating animals find their way.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning, everyone. Every year, billions of animals travel thousands of kilometres, often to exactly the same spot they left months before. Today I want to look at how they do it, starting with birds. Some of these journeys are astonishing. The bar-tailed godwit flies from Alaska to New Zealand, more than eleven thousand kilometres, without stopping to eat or drink.
          prof: Many birds use the sun as a compass.
          prof: But because the sun moves across the sky during the day, a bird also needs a sense of time, an internal clock, to work out where it should be at any given moment. Experiments in which birds' daily rhythms were shifted by a few hours showed that they then flew off in the wrong direction.
          prof: Birds that migrate at night use the stars instead. In a famous series of experiments in a planetarium, researchers showed that young birds aren't born knowing the constellations.
          prof: They learn them, by watching which part of the night sky rotates least, and treating that point as north.
          prof: The third tool is magnetism. Birds can detect the Earth's magnetic field, and use it like a compass even when the sky is cloudy.
          prof: The Earth's magnetic field also gets stronger as you move from the equator towards the poles.
          prof: So in principle, it could give them a kind of map as well, telling them roughly how far north or south they are.
          prof: How do they sense it? We're still not sure. One theory involves tiny particles of iron in the beak. But the leading idea at the moment is that a light-sensitive chemical reaction lets them actually see the field, perhaps as patches of light and shade across their vision, and that this happens in the eye.
          prof: Birds aren't the only animals that use magnetism. Sea turtles hatch on the sand, scramble into the sea, and may spend twenty or thirty years wandering the oceans.
          prof: Female turtles seem to memorise the magnetic signature of the stretch of coast where they hatched, and decades later, they come back to the very same beach to lay their eggs.
          prof: Salmon, too, use magnetism at sea to find their way back to the right stretch of coast.
          prof: But once they reach the mouth of their river, they switch to a different sense: smell. Every river has its own chemical signature, and they follow it upstream, sometimes for hundreds of kilometres.
        `,
        groups: [
          notes(
            'How animals navigate',
            limit(1),
            [
              '# Birds',
              '- the sun compass requires a built-in [[clock]]',
              '- star patterns are something they must [[learn]]',
              '- magnetism may also serve as a [[map]]',
              '- detection might happen inside the [[eye]]',
              '# Other animals',
              '- female turtles navigate back to their birth [[beach]]',
              '- in rivers, salmon rely on [[smell]]',
            ],
            [
              ['an internal clock', 'The sun moves across the sky during the day.'],
              ['They learn them', 'Young birds are not born knowing the constellations.'],
              ['it could give them a kind of map as well', 'Field strength changes between the equator and the poles.'],
              ['this happens in the eye', 'A light-sensitive chemical reaction.'],
              ['they come back to the very same beach to lay their eggs', 'They memorise its magnetic signature.'],
              ['they switch to a different sense: smell', 'At sea they use magnetism.'],
            ],
          ),
        ],
      },
      {
        lines: `
          prof: Insects migrate too, and the most famous example is the monarch butterfly.
          prof: Each autumn, monarchs travel up to four thousand kilometres from Canada and the United States to forests in central Mexico, where millions of them spend the winter clustered on the same trees. Scientists still don't fully understand how they find them, though the sun and magnetism probably both play a part.
          prof: What makes this extraordinary is the return. It's made in relays, by several generations, so no individual butterfly ever sees both ends of the journey. Yet somehow, each autumn, a new set finds its way back to the very same forests. Each of the summer broods lives only a few weeks, except the last one, which can live for up to eight months.
          prof: Finally, I want to say something about the threats that humans pose to migration. Habitat loss is the biggest single problem, as wetlands and forests along migration routes disappear.
          prof: Artificial light confuses migrants that travel after dark, and huge numbers die every year after flying into lit buildings, particularly in big cities that lie on major migration routes. On a single night in 2023, nearly a thousand birds were killed at one building in Chicago.
          prof: The solution here is surprisingly simple. Chicago and Toronto, among others, now ask office towers to switch off their lights during the spring and autumn migrations, and the number of dead birds found at the foot of skyscrapers has fallen sharply. Switching them off saves money, too, so it's an easy argument to win.
          prof: Next week, we'll look at the effect of climate change on the timing of migration. Please read chapter nine before then.
        `,
        groups: [
          sentences(
            limit(2, true),
            [
              'Monarchs may cover up to [[4,000|4000|four thousand]] kilometres when they fly south.',
              'Getting back to the north requires a succession of [[generations]].',
              'Large numbers die when they crash into [[lit buildings|buildings]].',
              'Several cities encourage businesses to turn off [[lights]] at key times of year.',
            ],
            [
              ['monarchs travel up to four thousand kilometres from Canada and the United States', 'To forests in central Mexico.'],
              ["It's made in relays, by several generations", 'No individual makes the round trip.'],
              ['after flying into lit buildings', 'Artificial light confuses them.'],
              ['ask office towers to switch off their lights', 'During the spring and autumn migrations.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['One theory involves tiny particles of iron in the beak', 34, 'Not the leading idea.'],
      ['Salmon, too, use magnetism at sea', 36, 'At sea, not in the river.'],
    ],
  }),
])
