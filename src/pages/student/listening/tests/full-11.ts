import { choose2, flow, form, limit, mcq, notes, part, person, table, test } from '../build'

const school = person('school', 'Hannah', 'Cookery school receptionist', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const leo = person('leo', 'Leo', 'Caller', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')
const host = person('host', 'Gavin', 'Radio presenter', 'm', 'en-AU', 'bnkqMLCB8HHkYK9Gd6Xj')
const tutor = person('tutor', 'Dr Moore', 'Tutor', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')
const ian = person('ian', 'Ian', 'Student', 'm', 'en-GB', 'hEZploiPJinU5zriiU1l')
const sofia = person('sofia', 'Sofia', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const prof = person('prof', 'Professor Adams', 'Lecturer', 'm', 'en-GB', '1P9lzrAhggxzcHA9jcDZ')

export default test('full-11', [
  part({
    n: 1,
    title: 'Enrolling on a cookery course',
    intro: 'You will hear a man phoning a cookery school to ask about evening courses.',
    speakers: [school, leo],
    blocks: [
      {
        lines: `
          school: Oakwood Cookery School, Hannah speaking.
          leo: Hi, I'm ringing about your evening courses. I've just moved into my own flat, and I've realised I can't really cook anything except toast.
          school: You'd be surprised how many people say that. Our courses are designed for complete beginners, so don't worry.
          leo: That's a relief. My mum's been sending me recipes, but they all assume you know what you're doing.
          school: Well, you've come to the right place. We've got four courses starting next month, one on each weeknight from Monday to Thursday.
          leo: Great. Could you tell me a bit about each one?
          school: Of course. On Mondays there's Kitchen Basics, which is the one most beginners choose. It runs for six weeks. You learn to use a knife properly, and to make simple sauces, which are the building blocks for almost everything else.
          leo: That sounds like me. What does it cost?
          school: It's £120, and that covers all your ingredients. || It's a hundred and twenty pounds, and that covers all your ingredients.
          leo: OK. And the others?
          school: On Tuesdays we have Italian Cooking. It used to be ten weeks, but we found people dropped out, so now it runs for eight. That's still longer than the others, because there's a lot to cover. It's a hundred and sixty pounds, and the highlight for most people is learning to roll your own pasta, without a machine.
          leo: I love Italian food, but I'm not sure I can commit to that many Tuesdays. What's on Wednesday?
          school: Vegetarian Kitchen. Six weeks, a hundred and ten pounds. There's not much tofu, if that's what you're worried about; it's mostly dishes built around beans and lentils, from all over the world.
          leo: My sister's vegetarian, so that might be handy when she visits. And Thursday?
          school: That's Baking Bread, four weeks, ninety pounds. That one starts later than the others, at 7.30 rather than half six, because the teacher runs a bakery during the day and can't get here any earlier. || That's Baking Bread, four weeks, ninety pounds. That one starts later than the others, at half past seven rather than half six, because the teacher runs a bakery during the day and can't get here any earlier.
          leo: I do love fresh bread. They all sound good, but I think I'd better start at the beginning. I'll go for the Monday one.
        `,
        groups: [
          table(
            'Oakwood Cookery School — evening courses',
            limit(2, true),
            ['Course', 'Day', 'Length', 'Price', 'Notes'],
            [
              ['Kitchen Basics', 'Monday', '6 weeks', '£[[120]]', 'chopping techniques and basic [[sauces]]'],
              ['Italian Cooking', 'Tuesday', '[[8|eight]] weeks', '£160', 'hand-made [[pasta]]'],
              ['Vegetarian Kitchen', 'Wednesday', '6 weeks', '£110', 'focus on beans and [[lentils]]'],
              ['Baking Bread', 'Thursday', '4 weeks', '£90', 'begins at [[7.30|7:30]] pm'],
            ],
            [
              ["It's £120, and that covers all your ingredients", 'The price for Kitchen Basics.'],
              ['to make simple sauces', 'As well as knife skills.'],
              ['so now it runs for eight', 'It used to be ten weeks.'],
              ['learning to roll your own pasta, without a machine', 'The Italian course.'],
              ["it's mostly dishes built around beans and lentils", 'The course is mostly beans and lentils, not tofu.'],
              ['at 7.30 rather than half six', 'The teacher runs a bakery during the day.'],
            ],
          ),
        ],
      },
      {
        lines: `
          school: Lovely. Let me take some details. What's your name?
          leo: Leo Achterberg. That's A-C-H-T-E-R-B-E-R-G. || Leo Achterberg. That's A, C, H, T, E, R, B, E, R, G.
          school: Thank you. Do you have any allergies, or anything you don't eat? We like to know in advance so we can plan the ingredients.
          leo: No allergies. And I'm not vegetarian or anything. I don't eat pork, though; that's for religious reasons.
          school: That's no problem at all. I'll make a note for the tutor. The recipes are sent round the week before, so if there's anything you can't eat, we'll swap it.
          leo: Great. How many people are in each class?
          school: Twelve at most, so the tutor can give everyone some attention.
          leo: Thanks. Do I have to pay everything now?
          school: For courses over a hundred pounds, you can split it. You pay half now to secure your place, and the rest any time up to the third week of the course.
          leo: That'd help. I've just paid my deposit on the flat.
          school: I understand. Moving's expensive. Now, a few practical things. We provide all the knives, pans and other equipment, so you don't need to bring any of that. Some people like to bring their own knives, but there's really no need.
          leo: OK. Anything I do need?
          school: Just an apron, and a plastic box or some kind of container, so you can take home what you've cooked. Most people have it for dinner the next day.
          leo: Brilliant. Is there parking?
          school: There's a small car park behind the building, but it fills up quickly. There's a bus stop right outside, though, and the buses run until midnight.
          leo: I'll come by bus, then. I haven't got a car at the moment anyway, and parking in town is a nightmare. Thanks, Hannah, you've been really helpful.
          school: You're welcome. We'll send you a confirmation email with a map. See you on Monday the sixth. Try to arrive about ten minutes early on the first night, so we can show you around.
        `,
        groups: [
          form(
            'Booking',
            limit(1),
            [
              'Name: Leo [[Achterberg]]',
              'Dietary information: does not eat [[pork]]',
              'Payment: half now, rest by the [[third|3rd]] week',
              'Bring: an apron and a [[container]]',
            ],
            [
              ['A-C-H-T-E-R-B-E-R-G', 'The surname is spelt out.'],
              ["I don't eat pork, though", 'No allergies, and he is not vegetarian.'],
              ['any time up to the third week of the course', 'Instalments are allowed for courses over £100.'],
              ['some kind of container, so you can take home what you\'ve cooked', 'All equipment is provided.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['It used to be ten weeks', 3, 'Now eight.'],
      ["There's not much tofu", 5, 'Beans and lentils.'],
      ['rather than half six', 6, 'The other courses start at 6.30.'],
      ["I'm not vegetarian or anything", 8, 'He does not eat pork.'],
      ['Some people like to bring their own knives', 10, 'Not needed.'],
    ],
  }),

  part({
    n: 2,
    title: 'A new tram line',
    intro: 'You will hear a radio presenter talking about a new tram line in the city.',
    speakers: [host],
    blocks: [
      {
        lines: `
          host: Good morning, and welcome to City Matters. After four years of roadworks, diversions and, let's be honest, a fair bit of complaining, the city's first tram line opens to passengers next Saturday. So today I'm going to tell you what to expect. Plenty of you have been in touch about it, so I know there's a lot of interest. Some of you may even remember the old trams that ran here until the nineteen-fifties.
          host: First, the money. The project was originally supposed to cost three hundred million pounds, and it's ended up closer to four hundred. Construction itself was actually finished on time, which surprised a lot of people. Steel prices went up, but that only added a little. The bulk of the overspend went on digging up water mains and electricity lines that turned out not to be where the old plans said they'd be.
          host: The line runs eleven kilometres, from the airport in the north, through the city centre, to the hospital and the university in the south. There are fourteen stops in total, and the full journey takes about thirty-five minutes.
          host: During the day, there'll be a tram every six minutes, and on Sundays every ten. After eight o'clock in the evening, it drops to four an hour.
          host: Hospital shift workers had asked for the first tram to run at six, which they'll get anyway. But in fact the earliest tram leaves the city at half past five, so that people can make the first departures from the airport.
          host: Now, tickets. You can buy them on the app or at any newsagent. Single fares are slightly lower than the bus. Children under five travel free, and there are discounts for the over-sixties. And for regular travellers, there's a new monthly pass. It costs exactly the same as the current bus pass, but the big change is that it's one card that works whether you're on a bus or a tram.
        `,
        groups: [
          mcq([
            [
              'What caused most of the extra cost of the project?',
              ['delays in construction', 'utilities in unexpected places', 'rising prices of materials'],
              'B',
              'The bulk of the overspend went on digging up water mains and electricity lines',
              'Construction finished on time, and steel prices added only a little.',
            ],
            [
              'How often will trams run in the evening?',
              ['every six minutes', 'every ten minutes', 'every fifteen minutes'],
              'C',
              'it drops to four an hour',
              'Four an hour means every fifteen minutes. Six minutes is daytime; ten is Sundays.',
            ],
            [
              'Why does the first tram leave at 5.30 am?',
              ['to suit hospital staff', 'to connect with early flights', 'to help students get to lectures'],
              'B',
              'so that people can make the first departures from the airport',
              'Hospital workers asked for six o’clock.',
            ],
            [
              'What does the speaker say about the monthly pass?',
              ['It is cheaper than the bus pass.', 'It can also be used on other public transport.', 'It can only be bought on the app.'],
              'B',
              "it's one card that works whether you're on a bus or a tram",
              'It costs the same as the bus pass and can be bought at newsagents.',
            ],
          ]),
        ],
      },
      {
        lines: `
          host: So how do people feel about it? Traders on the high street are hoping it'll bring more people into town, after years of losing customers to the out-of-town shopping centre. And the university says journeys from the station to the campus will take half the time they do now.
          host: Unsurprisingly, taxi drivers aren't happy. The union representing hospital staff says the night service doesn't run late enough. And residents in the north, near the airport, have mixed feelings; they like the link, but not the extra traffic.
          host: There have been complaints, of course. Fares aren't one of them, since they're actually lower than the bus. Some parking spaces were lost, but most have now been replaced. And there are six stops in the city centre, which most people seem to think is plenty.
          host: The real issues are these. People living near the sharp curve by the hospital say the screeching of the wheels keeps them awake, and the council has promised to install special equipment there to reduce it. And the big housing estates on the east side of the city aren't on the line at all. The council says a second line is being planned, but don't hold your breath.
          host: Finally, the opening weekend. You won't need a ticket at all on the first Saturday and Sunday, so it's a good chance to try it out. At the main city-centre stop, there'll be face painting, a magician and a bouncy castle.
          host: The mayor won't be there, as she's abroad on council business. People have asked for tours of the depot, but for safety reasons that isn't possible. And you may have heard that the council's planting two thousand trees along the route; that'll happen gradually over the next few years.
          host: If you've got questions, the council has set up a helpline, and there'll be staff in orange jackets at every stop during the first fortnight to help people find their way.
          host: That's all for today. Next week, we'll be looking at the plans for the old docks.
        `,
        groups: [
          choose2(
            'Which TWO groups are said to be positive about the tram?',
            ['retailers in the centre', 'hospital workers', 'those studying at the university', 'people in the north', 'taxi drivers'],
            ['A', 'C'],
            [
              ["Traders on the high street are hoping it'll bring more people into town", 'After years of losing customers.'],
              ['journeys from the station to the campus will take half the time', 'The university is pleased.'],
            ],
          ),
          choose2(
            'Which TWO complaints about the tram does the speaker mention?',
            ['high fares', 'disturbance at one point on the route', 'the loss of parking', 'parts of the city left out', 'too few central stops'],
            ['B', 'D'],
            [
              ['the screeching of the wheels keeps them awake', 'Near the sharp curve by the hospital.'],
              ["the big housing estates on the east side of the city aren't on the line at all", 'A second line is planned.'],
            ],
          ),
          choose2(
            'Which TWO things will happen on the opening weekend?',
            ['No fares will be charged.', 'The mayor will give a speech.', 'Trees will be planted.', 'There will be entertainment for families.', 'Tours of the depot will be offered.'],
            ['A', 'D'],
            [
              ["You won't need a ticket at all on the first Saturday and Sunday", 'A chance to try the tram.'],
              ["there'll be face painting, a magician and a bouncy castle", 'At the main city-centre stop.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['originally supposed to cost three hundred million pounds', 11, 'The original estimate, not the cause.'],
      ["During the day, there'll be a tram every six minutes", 12, 'Daytime.'],
      ['Hospital shift workers had asked for the first tram to run at six', 13, 'Not the reason.'],
      ['It costs exactly the same as the current bus pass', 14, 'Not cheaper.'],
      ['Unsurprisingly, taxi drivers aren\'t happy', 15, 'Not positive.'],
      ['Fares aren\'t one of them', 17, 'Not a complaint.'],
      ['The mayor won\'t be there', 19, 'No speech.'],
    ],
  }),

  part({
    n: 3,
    title: 'Planning a reading survey',
    intro: 'You will hear two students, Ian and Sofia, discussing a survey project with their tutor, Dr Moore.',
    speakers: [tutor, ian, sofia],
    blocks: [
      {
        lines: `
          tutor: Right, Ian, Sofia, sit down. I've looked at your proposal, and I think it's a really good topic. Tell me about the survey. What's the plan?
          sofia: We want to find out how much first-year students read, what they read, and in what form.
          tutor: Good. And how are you going to go about it?
          ian: First, we want to do some reading on what earlier surveys found, so we're not reinventing the wheel. There's quite a lot out there.
          tutor: There is. I'd start with the national literacy survey; it's got a section on university students.
          ian: Thanks, I hadn't come across that one.
          tutor: Sensible. Then?
          sofia: Then we'll put together a draft questionnaire. We thought about twenty questions.
          tutor: That's too many. People lose interest after about ten minutes. I'd aim for twelve at most.
          sofia: That'll be hard. We've got so many things we want to ask.
          tutor: Then you'll have to decide what really matters. That's a useful exercise in itself.
          ian: Before it goes out, we'll try it out on a handful of friends, maybe five, just to see whether anything's confusing or takes too long.
          tutor: Good. Anyone can write a question that makes sense to them and nobody else.
          sofia: After that, we'll put it online and send the link to all the first-year students through the student union.
          tutor: Make sure the union's happy with that; they're quite strict about what they send out.
          ian: We've already asked, and they said yes, as long as it's anonymous.
          tutor: How will you deal with the answers?
          ian: We looked at the university's statistics software, but it's far too complicated for what we need. So we're going to analyse the results using a spreadsheet.
          sofia: And finally present them as charts. We thought about tables, but they're a bit boring for a presentation.
          tutor: Fine. They're much easier for an audience to take in quickly.
        `,
        groups: [
          flow(
            'Survey plan',
            limit(1),
            [
              'Look at the findings of past studies by [[reading]]',
              'Produce a first [[draft]] of the questions',
              'Trial it with some [[friends]]',
              'Send the link to first-year students',
              'Process the answers in a [[spreadsheet]]',
              'Display findings visually in [[charts]]',
            ],
            [
              ['we want to do some reading on what earlier surveys found', 'To avoid repeating work.'],
              ["we'll put together a draft questionnaire", 'Twelve questions at most.'],
              ['a handful of friends, maybe five', 'To check nothing is confusing.'],
              ['analyse the results using a spreadsheet', 'The statistics software is too complicated.'],
              ['present them as charts', 'Tables are too boring.'],
            ],
          ),
        ],
      },
      {
        lines: `
          tutor: Before you start, it's worth having a hypothesis. What do you expect to find?
          ian: I think people will say they read less than they used to, because of social media. Everyone I know spends hours scrolling every evening.
          sofia: I'm not so sure. I think they read a lot, actually. I bet most of what they read is on their phones, posts and news and that kind of thing, rather than anything printed.
          tutor: That would be an interesting finding. But be careful. There's a well-known problem with surveys about reading. Response rates are usually fine with students, and unclear questions are what your pilot is for. The real issue is that, because reading's seen as virtuous, people tend to claim they do more of it than they really do.
          ian: So how do we get around that?
          tutor: Don't ask about their habits in general, or their favourite books. Ask them what they read yesterday, specifically. People are much more honest about a particular day.
          ian: And it's easier to answer, too.
          sofia: That's clever. What about audio books? I think they should count as reading.
          ian: I don't. Listening isn't really reading, is it?
          tutor: You don't have to settle that argument now. Why not give them a question of their own? Then you can report the figures either way.
          ian: That's fair.
          sofia: And it means we don't have to fall out about it.
          tutor: And when will you have the results? The deadline for the project is the end of March.
          sofia: We'd thought early February, but that's exam season, so nobody will answer.
          ian: Let's aim to have everything back by Valentine's Day. That gives us six weeks for the analysis.
          sofia: As long as we get a decent number of replies.
          tutor: How many are you hoping for?
          ian: At least two hundred. There are about two thousand first-years, so that's ten per cent.
          tutor: Good. Send me the draft questionnaire before you test it, and we'll meet again in a fortnight.
          sofia: Thanks, Dr Moore. We'll email it to you by the end of the week, once we've cut it down to twelve, and then we'll book a time to see you again.
        `,
        groups: [
          mcq([
            [
              'What does Sofia expect the survey to show?',
              ['People read less than in the past.', 'Most reading is done digitally.', 'People prefer books to articles.'],
              'B',
              'I bet most of what they read is on their phones',
              'Ian thinks people will say they read less.',
            ],
            [
              'What problem with reading surveys does the tutor mention?',
              ['People overstate their reading.', 'Few people reply.', 'Questions are often unclear.'],
              'A',
              'people tend to claim they do more of it than they really do',
              'Response rates are fine, and the pilot will catch unclear questions.',
            ],
            [
              'The tutor suggests asking about',
              ['reading habits in childhood.', 'what people read on the previous day.', 'people’s favourite books.'],
              'B',
              'Ask them what they read yesterday, specifically',
              'People are more honest about a particular day.',
            ],
            [
              'What do the students decide about audio books?',
              ['to leave them out', 'to ask about them separately', 'to count them as reading'],
              'B',
              'Why not give them a question of their own?',
              'Ian and Sofia disagree, and Ian accepts this as fair.',
            ],
            [
              'When do the students hope to have their results?',
              ['by early February', 'by the middle of February', 'by the end of March'],
              'B',
              "Let's aim to have everything back by Valentine's Day",
              'Valentine’s Day is 14 February. Early February is exam season; the end of March is the deadline.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['We thought about twenty questions', 22, 'The tutor says it is too many.'],
      ["We looked at the university's statistics software", 24, 'Too complicated.'],
      ['We thought about tables', 25, 'Too boring.'],
      ['I think people will say they read less than they used to', 26, 'Ian’s view, not Sofia’s.'],
      ["Listening isn't really reading", 29, 'Ian’s opinion.'],
      ["We'd thought early February", 30, 'Exam season.'],
    ],
  }),

  part({
    n: 4,
    title: 'Roman concrete',
    intro: 'You will hear a lecture about the concrete used in ancient Rome.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good afternoon. Today I want to talk about a material that's been puzzling engineers for decades: Roman concrete. I'll look at what makes it so durable, what its limitations are, and whether it has a future.
          prof: Take the Pantheon in Rome, built nearly two thousand years ago, whose roof is still the largest unreinforced concrete dome on earth. It's more than forty-three metres across, and for over thirteen centuries it held the world record outright. Or the harbour walls the Romans built along the Mediterranean coast, which are still standing after two millennia of being battered by waves.
          prof: Compare that with modern concrete, which often starts to fall apart within fifty to a hundred years, particularly when it's reinforced with steel that rusts. So what did the Romans know that we don't? Bridges, car parks and tower blocks built in the nineteen-sixties are already being demolished or expensively repaired.
          prof: Part of the answer lies in the ingredients. The Romans combined lime and water with a special volcanic ash from around the Bay of Naples. The Roman writer Vitruvius described the recipe in some detail, but his account leaves out a great deal, and for centuries nobody could reproduce the results.
          prof: When researchers first analysed the material, they assumed that the secret lay entirely in this volcanic ingredient, and it is important. But there was another clue they'd overlooked.
          prof: If you look closely at a piece of Roman concrete, you'll see small white lumps of lime scattered through it.
          prof: For a long time, archaeologists put these down to poor mixing, a sign of careless workmanship.
          prof: But a study published in 2023 suggested they're deliberate. The Romans seem to have used quicklime, which gives off a great deal of heat when it meets water, and it's this hot lime that produced them.
          prof: And they turn out to be the key to a remarkable property. When a crack forms and rainwater seeps in, it dissolves some of the lime from these lumps, which then recrystallises and fills the gap. In other words, the concrete can repair itself. In laboratory tests, cracked samples made to the Roman recipe sealed themselves within two weeks, while modern samples stayed cracked.
          prof: In harbour walls, something even more surprising happens. Seawater reacts with the volcanic material to produce new minerals that grow inside the structure and bind it together, so it actually gets stronger over time, rather than weaker. Divers studying a Roman pier off the Italian coast found it was more solid now than when it was built.
          prof: Of course, Roman concrete has its disadvantages. It's much weaker than modern concrete when it's new, so you couldn't build a skyscraper with it. And it takes a long time to harden, weeks rather than days, which would make modern construction schedules impossible. The right volcanic material is also hard to find outside a few regions, although researchers are experimenting with substitutes.
          prof: So why are engineers interested? Partly because of climate change. Today's cement industry is responsible for roughly eight per cent of all the carbon dioxide humans release, partly because it involves heating limestone in kilns to around fourteen hundred degrees.
          prof: The Roman recipe can be produced at much lower temperatures, so it releases considerably less carbon, and since much of its strength comes from slow chemical reactions rather than intense heat, it needs less energy overall.
          prof: Nobody's suggesting we replace modern concrete altogether; for most buildings it's still the obvious choice. But one promising application is in sea defences, where strength over centuries matters more than speed of construction, and where seawater would actually help rather than harm the material. With sea levels rising, that could be very valuable indeed. Several European research groups are already testing Roman-style blocks in harbours in Italy and Spain.
          prof: Next week we'll look at another ancient technology that's being rediscovered: lime plaster. Please read the article on the course website before then, and bring your questions.
        `,
        groups: [
          notes(
            'Roman concrete',
            limit(1, true),
            [
              '- the Pantheon has the biggest unreinforced [[dome]]',
              '- modern concrete may deteriorate within 50–100 years',
              '- key component: [[ash]] from volcanoes',
              '- inclusions once thought to result from sloppy [[mixing]]',
              '- lumps formed because the lime was [[hot]]',
              '- self-repair: lime carried by water seals each [[crack]]',
              '- with saltwater, extra [[minerals]] form',
              '- drawbacks: weak at first and slow to [[harden]]',
              '- modern cement’s share of global CO₂: [[8|eight]]%',
              '- Roman method requires lower [[temperatures]]',
              '- possible future use: [[defences|defenses]] against the sea',
            ],
            [
              ['the largest unreinforced concrete dome on earth', 'The Pantheon in Rome.'],
              ['a special volcanic ash from around the Bay of Naples', 'Combined with lime and water.'],
              ['archaeologists put these down to poor mixing', 'In fact the lumps were deliberate.'],
              ["it's this hot lime that produced them", 'Quicklime gets very hot when it meets water.'],
              ['When a crack forms and rainwater seeps in', 'Dissolved lime fills the gap.'],
              ['to produce new minerals that grow inside the structure', 'Harbour walls get stronger over time.'],
              ['it takes a long time to harden', 'It is also weak when new.'],
              ['roughly eight per cent of all the carbon dioxide humans release', 'Today’s cement industry.'],
              ['can be produced at much lower temperatures', 'So it releases less carbon.'],
              ['one promising application is in sea defences', 'Important as sea levels rise.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['they assumed that the secret lay entirely in this volcanic ingredient', 33, 'Not the explanation of the lumps.'],
      ['heating limestone in kilns to around fourteen hundred degrees', 39, 'Modern cement, not the Roman method.'],
    ],
  }),
])
