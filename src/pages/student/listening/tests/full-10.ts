import type { MapSpec } from '../practice-data'
import { flow, form, limit, map, matching, mcq, notes, part, person, test } from '../build'

const STADIUM: MapSpec = {
  title: 'Kingsmead Stadium',
  description:
    'Map of a sports stadium and its surroundings, with north at the top. The pitch is in the centre, surrounded by stands on all four sides. ' +
    'The main entrance, marked You are here, is in the middle of the south side, outside the South Stand. A road runs along the south of the site, and a car park lies in the south-west corner. ' +
    'A river runs along the east side of the site. A training ground is in the north-west corner. ' +
    'Letter A is outside the West Stand, halfway along. Letter B is at the north-west corner of the pitch, between the West and North Stands. Letter C is outside the North Stand, in the middle. ' +
    'Letter D is at the north-east corner, near the river. Letter E is outside the East Stand, beside the river. Letter F is at the south-east corner of the stadium. ' +
    'Letter G is next to the car park, on its east side. Letter H is in the training ground.',
  shapes: [
    { kind: 'field', x: 220, y: 140, w: 220, h: 180, label: 'Pitch' },
    { kind: 'building', x: 220, y: 90, w: 220, h: 40, label: 'North Stand' },
    { kind: 'building', x: 220, y: 330, w: 220, h: 40, label: 'South Stand' },
    { kind: 'building', x: 170, y: 140, w: 40, h: 180, label: 'W' },
    { kind: 'building', x: 450, y: 140, w: 40, h: 180, label: 'E' },
    { kind: 'green', x: 30, y: 30, w: 130, h: 130, label: 'Training' },
    { kind: 'parking', x: 30, y: 330, w: 120, h: 90, label: 'P' },
    { kind: 'river', d: 'M580 20 C 560 120, 600 260, 575 450' },
    { kind: 'road', d: 'M20 440 H 560' },
  ],
  points: { A: [130, 230], B: [190, 110], C: [330, 60], D: [500, 90], E: [530, 230], F: [480, 370], G: [175, 380], H: [95, 120] },
  here: [330, 405],
  hereLabel: 'MAIN ENTRANCE',
}

const agent = person('agent', 'Priya', 'Customer services', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')
const dave = person('dave', 'David', 'Caller', 'm', 'en-AU', 'AsGY6GCuJNcXklospqtq')
const guide = person('guide', 'Ollie', 'Stadium tour guide', 'm', 'en-GB', 'hEZploiPJinU5zriiU1l')
const tara = person('tara', 'Tara', 'Student', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const max = person('max', 'Max', 'Student', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')
const prof = person('prof', 'Dr Ibsen', 'Lecturer', 'm', 'en-GB', 'JBFqnCBsd6RMkjVDRZzb')

export default test('full-10', [
  part({
    n: 1,
    title: 'Reporting a damaged delivery',
    intro: 'You will hear a man phoning a furniture company about a damaged delivery.',
    speakers: [agent, dave],
    blocks: [
      {
        lines: `
          agent: Good afternoon, HomeNest customer services, Priya speaking. How can I help?
          dave: Hi, Priya. We had a delivery from you yesterday, and I'm afraid part of it's damaged. We'd been waiting nearly six weeks for it, so it was a bit of a disappointment.
          agent: Oh, I'm sorry to hear that. Let me find your order. Do you have the order number?
          dave: Yes, it's on the paperwork here. HN 40327. No, hang on, I've got my glasses on the wrong way round. It's HN 40372. || Yes, it's on the paperwork here. H N, four oh three two seven. No, hang on, I've got my glasses on the wrong way round. It's H N, four oh three seven two.
          agent: Thank you. And the name on the order?
          dave: David Mbeki. That's M-B-E-K-I. || David Mbeki. That's M, B, E, K, I.
          agent: Thanks. I can see you ordered the Hartford dining set, with four chairs.
          dave: That's right. The chairs are absolutely fine. It's the table that's the problem.
          agent: What's wrong with it?
          dave: When we took the wrapping off, there was a long scratch right across the top. We thought we might be able to live with that, to be honest, and polish it out. But then we turned it over to screw everything together, and one of the legs is cracked, right through near the top. There's no way it'd take any weight.
          agent: That's definitely not acceptable. Was the box damaged at all? Sometimes things get knocked about in the van.
          dave: That's the odd thing. The box hasn't got a mark on it. It looks as if it was packed like that.
          agent: That's useful to know; I'll pass it on to the warehouse. Could you send us some photos of the damage? It speeds things up a lot.
          dave: Sure. How do I do that? Through your website?
          agent: You can upload them there, but it's a bit slow, to be honest. The quickest way is to reply to your order confirmation email and attach them. They go straight to our returns team.
          dave: OK, I'll do that this evening.
          agent: Thanks. I've also added a note to say the damage looks as if it happened before it left the warehouse, so it won't be blamed on the drivers.
          dave: Fine. I just want it sorted out as soon as possible.
        `,
        groups: [
          form(
            'HomeNest — damage report',
            limit(1, true),
            [
              'Order number: HN [[40372]]',
              'Customer name: David [[Mbeki]]',
              'Damaged item: dining [[table]]',
              'Damage: a long scratch and a cracked [[leg]]',
              'Condition of box: perfect',
              'Photos: send by replying to the confirmation [[email]]',
            ],
            [
              ["It's HN 40372", 'He corrects the order number he first read out.'],
              ['M-B-E-K-I', 'The surname is spelt out.'],
              ["It's the table that's the problem", 'The chairs are fine.'],
              ['one of the legs is cracked', 'As well as a scratch across the top.'],
              ['The quickest way is to reply to your order confirmation email', 'Uploading on the website is slow.'],
            ],
          ),
        ],
      },
      {
        lines: `
          agent: Now, we can sort this out in one of two ways. We can send you a new one, or you can have your money back for that item.
          dave: How long does it take to get the money back?
          agent: About five working days.
          dave: No, I'd rather have a replacement. We've got family coming for my daughter's birthday, and we need something to eat at.
          agent: Of course. Let me check delivery dates. The earliest I can do is Thursday the 17th.
          dave: I'm working all day on Thursday, and so is my wife.
          agent: Then there's Friday the following day, or Saturday the 26th, but Saturday deliveries cost an extra fifteen pounds.
          dave: Then the Friday's best. That's the 18th, isn't it? || Then the Friday's best. That's the eighteenth, isn't it?
          agent: It is. Will someone be in?
          dave: I'm not sure yet. But my neighbour, Mrs Clarke, is retired, and she's nearly always at home. She could take it in. That's C-L-A-R-K-E. || I'm not sure yet. But my neighbour, Mrs Clarke, is retired, and she's nearly always at home. She could take it in. That's C, L, A, R, K, E.
          agent: That's fine. She'll just need to show some identification to the driver.
          dave: And what about the broken one? It's taking up half the hallway.
          agent: The drivers will take it away when they deliver the new one. Please leave it near the front door, in the original packaging if you still have it, so they can load it quickly.
          dave: I've kept the box, so that's no problem. It's a bit battered from us opening it, but it should hold together.
          agent: And I'm afraid we can't refund the delivery charge, as it was a free delivery anyway. But we'd like to give you a voucher for twenty pounds off your next order, to apologise for the trouble.
          dave: That's kind. Thank you. Will it be the same driver?
          agent: Probably not; it depends on the route. But they'll ring about half an hour before they arrive.
          agent: You'll get an email confirming all of this within the hour.
          dave: Brilliant. Thanks for your help, Priya. You've been very patient with me.
        `,
        groups: [
          notes(
            'Replacement arrangements',
            limit(2, true),
            [
              '- customer prefers a [[replacement]] to his money back',
              '- new delivery: Friday [[18|18th]]',
              '- if nobody is home, a neighbour, Mrs [[Clarke]], can sign',
              '- leave the broken item by the [[front door]] in its box',
              '- compensation: a [[voucher]] for £20',
            ],
            [
              ["I'd rather have a replacement", 'He does not want a refund.'],
              ["That's the 18th, isn't it?", 'He works on Thursday, and Saturday costs extra.'],
              ['my neighbour, Mrs Clarke, is retired', 'She must show identification.'],
              ['Please leave it near the front door', 'The drivers will collect it.'],
              ["we'd like to give you a voucher for twenty pounds", 'The delivery charge cannot be refunded.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['HN 40327', 1, 'He misreads the number first.'],
      ['The chairs are absolutely fine', 3, 'Only the table is damaged.'],
      ['a long scratch right across the top', 4, 'Printed already; the second fault is the leg.'],
      ['You can upload them there', 5, 'Slower; the email is quickest.'],
      ['The earliest I can do is Thursday the 17th', 7, 'He is working.'],
      ['or Saturday the 26th', 7, 'Saturday costs extra.'],
    ],
  }),

  part({
    n: 2,
    title: 'A stadium tour',
    intro: 'You will hear a guide at the start of a tour of a football stadium.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: Morning, everyone, and welcome to Kingsmead Stadium. My name's Ollie, and I'll be your guide for the next ninety minutes or so.
          guide: Let me start with a bit of history. The club's played on this site since 1898, but the stadium you see today is only twelve years old. The old ground had three open terraces, and on a wet Saturday in January, you'd be soaked to the skin by half-time. The whole point of the rebuild was that nobody should ever again have to watch a match in the rain. There's now a roof over every single seat.
          guide: The architects visited stadiums in Germany and the Netherlands before they drew a single line, and you'll see a lot of that influence as we go round.
          guide: People often assume it must hold more people than before, but the capacity actually went down slightly, because seats take up more room than standing spaces. Access for wheelchair users improved enormously too, but that was really a bonus rather than the reason for rebuilding.
          guide: The stadium isn't just used for football, either. In the summer we host concerts. The charity match used to be in October, but it's moved to Easter. And each autumn, for one weekend in October, the pitch is covered in marquees and stalls selling dishes from all over the world. It's become one of the biggest events in the city.
          guide: Now, a couple of things before we set off. You're welcome to take photos almost everywhere, including the pitchside and the press room. The one exception is the home changing room. The lighting in there is terrible, so your pictures wouldn't come out well anyway, but that's not why. The players asked us to keep it private; they see it as their personal space, and we respect that. There's nothing in there of any value, so it's not a security thing.
          guide: And the tour involves quite a lot of stairs. There's no shorter version of the tour, I'm afraid, but every level has a lift, so you won't miss anything. If climbing stairs is a problem for anyone, have a quiet word with me before we set off, and I'll make sure we use the lift at each stage. And please don't walk on the grass itself; the groundsmen will never forgive me.
        `,
        groups: [
          mcq([
            [
              'What was the main aim of rebuilding the stadium?',
              ['to increase capacity', 'to protect all fans from the weather', 'to improve access for wheelchair users'],
              'B',
              'nobody should ever again have to watch a match in the rain',
              'Capacity went down, and better access was a bonus.',
            ],
            [
              'What takes place at the stadium every October?',
              ['a concert', 'a culinary event', 'a charity match'],
              'B',
              'stalls selling dishes from all over the world',
              'Concerts are in summer, and the charity match has moved to Easter.',
            ],
            [
              'Why can visitors not take pictures where the players get ready?',
              ['The team has asked for this.', 'The lighting is poor.', 'There are security concerns.'],
              'A',
              'The players asked us to keep it private',
              'The light is bad, but that is not the reason, and it is not about security.',
            ],
            [
              'Visitors who have difficulty with stairs should',
              ['join a shorter tour.', 'speak to the guide in advance.', 'stay on the ground floor.'],
              'B',
              'have a quiet word with me before we set off',
              'There is no shorter tour, and every level has a lift.',
            ],
          ]),
        ],
      },
      {
        lines: `
          guide: Let's have a look at the map before we start. We're at the main entrance, on the south side, outside the South Stand.
          guide: If you follow the outside of the stadium round to the left, you'll come to the ticket office, about halfway along the West Stand. It's open every weekday, and two hours before kick-off on match days.
          guide: Keep going round, past the corner, and right in the centre of the North Stand, on the outside, is the museum. That's where we'll finish today. It's got every shirt the club has ever worn, and the trophy cabinet, of course.
          guide: The club shop used to be beside the car park, but so many people walked past it that it's moved. It's now in the far corner on the river side, where the North and East Stands meet.
          guide: Halfway down the river side, facing the water, is the players' entrance. On match days there's a crowd there hours before kick-off, waiting for autographs.
          guide: Then, coming back towards us, the corner where the East Stand meets the South Stand is the restaurant. It's open to the public at lunchtimes, even when there's no match, and if you'd like to book for after the tour, just ask at reception.
          guide: Oh, and I skipped one. In the corner between the West Stand and the North Stand, there's the medical centre. It's there so that ambulances can get in quickly from the road past the training ground.
          guide: The whole tour is about a mile and a half of walking, so I hope you've got comfortable shoes on. Any questions? No? Right, follow me, and mind the step.
        `,
        groups: [
          map(STADIUM, [
            ['Ticket office', 'A', "you'll come to the ticket office, about halfway along the West Stand", 'Halfway along the West Stand: A.'],
            ['Museum', 'C', 'right in the centre of the North Stand, on the outside, is the museum', 'The middle of the North Stand: C.'],
            ['Club shop', 'D', "It's now in the far corner on the river side, where the North and East Stands meet", 'It moved from near the car park (G) to D.'],
            ["Players' entrance", 'E', "Halfway down the river side, facing the water, is the players' entrance", 'East side, beside the river: E.'],
            ['Restaurant', 'F', 'the corner where the East Stand meets the South Stand is the restaurant', 'South-east corner: F.'],
            ['Medical centre', 'B', "In the corner between the West Stand and the North Stand, there's the medical centre", 'The north-west corner of the pitch: B.'],
          ]),
        ],
      },
    ],
    traps: [
      ['People often assume it must hold more people than before', 11, 'Capacity went down.'],
      ['In the summer we host concerts', 12, 'Not October.'],
      ['The lighting in there is terrible', 13, 'Not the reason.'],
      ["There's no shorter version of the tour", 14, 'Not an option.'],
      ['The club shop used to be beside the car park', 17, 'The old location (G).'],
      ['the road past the training ground', 20, 'H is the training ground.'],
    ],
  }),

  part({
    n: 3,
    title: 'A work placement at a zoo',
    intro: 'You will hear two biology students, Tara and Max, discussing the work placements they did at a zoo.',
    speakers: [tara, max],
    blocks: [
      {
        lines: `
          tara: So, Max, how did you find the placement in the end? I didn't see you much after the first week.
          max: They had me on the early shift, so I'd gone by two most days.
          max: It was really good, actually. Better than I expected. I'd assumed I'd spend six weeks with a mop and a bucket, and there was a fair bit of that, but I did a lot more.
          tara: Did you get to work with the vets? You were hoping to.
          max: I was hoping, but I knew it was unlikely. And the talks for visitors were all done by the education staff, so I didn't do any of those either.
          tara: So what did you get out of it?
          max: The reptile house was the most fun, definitely. But the thing I'll actually use in my career was learning how they log every feed, every weight, every medicine in each animal's file. It's incredibly detailed, and I'd never thought about how much data a zoo produces.
          tara: I spent my last week with the education team, which was nice, but I agree about the paperwork. It's the bit nobody tells you about.
          max: What about you? Any problems?
          tara: Not really. The early starts were fine; I'm used to them from my job at the bakery; I've been getting up at five for two years. My only complaint is that the vets were always rushing between emergencies, so I barely spoke to them.
          max: Same here. I'd hoped to watch an operation, and it never happened. I found the six o'clock starts hard, though.
          tara: And they trusted us with quite a lot. I was doing the feeding round on my own by week three.
          max: Me too. It made me feel like a proper keeper by the end. What did you think of the zoo itself, though? Anything you'd change?
          tara: The signs are mostly about what animals eat, and that's fine; kids love that. But the zoo funds projects in Madagascar and Borneo, and you'd never know it from walking round. Nobody explains any of that to the public.
          max: I agree. They should be shouting about it. And I don't think they need to breed more animals; they're already doing as much as the space allows.
          tara: Maybe we could put that in our recommendations.
          max: Good idea. They might actually read them. Anyway, the report.
        `,
        groups: [
          mcq([
            [
              'What did Max expect his placement to involve?',
              ['mostly washing out enclosures', 'working with vets', 'giving talks to visitors'],
              'A',
              "I'd assumed I'd spend six weeks with a mop and a bucket",
              'He hoped to work with vets but knew it was unlikely.',
            ],
            [
              'What did Max find most useful?',
              ['learning to keep records', 'working in the reptile house', 'helping the education team'],
              'A',
              "how they log every feed, every weight, every medicine in each animal's file",
              'The reptile house was the most fun, not the most useful.',
            ],
            [
              'What problem did both students have?',
              ['They found the work tiring.', 'They rarely got to talk to the medical staff.', 'They were not given enough responsibility.'],
              'B',
              'the vets were always rushing between emergencies, so I barely spoke to them',
              'Max agrees: “Same here.” Only Max found the early starts hard.',
            ],
            [
              'What do the students think the zoo should do?',
              ['breed more endangered species', 'publicise its work abroad', 'improve the signs about animal diets'],
              'B',
              "you'd never know it from walking round",
              'The zoo funds projects overseas but does not tell visitors.',
            ],
          ]),
        ],
      },
      {
        lines: `
          max: Have you started the report yet?
          tara: I've made a start. There are six sections, and they're all quite different.
          max: The first one's the description of the organisation, isn't it?
          tara: Yes, and that's the easy bit. Most of it's on the zoo's website anyway, so it's just a case of putting it into my own words. Three hundred words at most.
          max: Then the daily routine.
          tara: That's the one that's giving me headaches, because no two days were alike. I don't know how to describe a typical day when there wasn't one.
          max: Maybe pick one day and say it's an example?
          tara: That might work. I'll ask the tutor whether that's acceptable. Then there's skills developed. I'd thought I'd need numbers for it, like how many feeds I did, but apparently not. The tutor said that's where most of the grade comes from, so I'm going to spend a lot of time on it.
          max: And the ethical issues?
          tara: The arguments for and against keeping animals in captivity. I could read about that all day. There's so much debate. Some people think zoos should be closed altogether, and others say they're the last hope for some species.
          max: Recommendations?
          tara: I want to talk to my supervisor at the zoo before I write anything, so that's going right at the end.
          max: And the reflection?
          tara: I knocked that off in an evening. It's only five hundred words. We were told photos are optional, so I didn't bother.
          max: I'll do mine this weekend, then. When's the deadline again?
          tara: The fourteenth, by midnight, online. Don't leave it to the last minute.
          max: Thanks, Tara.
        `,
        groups: [
          matching(
            'What does Tara say about each section of the report? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.',
            'Comments',
            [
              'She will postpone it until the end.',
              'It counts most towards the grade.',
              'The facts are readily available.',
              'It is causing her the most trouble.',
              'She finds it the most fascinating.',
              'It took little time.',
              'It requires numerical data.',
              'It needs images.',
            ],
            [
              ['description of the organisation', 'C', "Most of it's on the zoo's website anyway", 'She just has to put it into her own words.'],
              ['daily routine', 'D', "That's the one that's giving me headaches", 'No two days were alike.'],
              ['skills developed', 'B', "The tutor said that's where most of the grade comes from", 'Numbers are not needed.'],
              ['ethical issues', 'E', 'I could read about that all day', 'There is a lot of debate.'],
              ['recommendations', 'A', "so that's going right at the end", 'She wants to talk to her supervisor first.'],
              ['reflection', 'F', 'I knocked that off in an evening', 'Photos are optional.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Did you get to work with the vets?', 21, 'He knew it was unlikely.'],
      ['The reptile house was the most fun', 22, 'Not the most useful.'],
      ['I found the six o\'clock starts hard', 23, 'Only Max.'],
      ['The signs are mostly about what animals eat', 24, 'They do not want more diet signs.'],
      ["I'd thought I'd need numbers for it", 27, 'Not required.'],
      ['We were told photos are optional', 30, 'Not needed.'],
    ],
  }),

  part({
    n: 4,
    title: 'Urban heat islands',
    intro: 'You will hear a lecture about why cities are warmer than the surrounding countryside.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning. If you've ever stepped off a train in a city centre on a summer evening and felt the warmth coming up from the pavement, you've experienced what's called the urban heat island effect. Today I want to explain how it forms, what problems it causes, and what can be done about it.
          prof: On a still summer evening, a large city can be up to ten degrees warmer than the countryside around it. So where does that heat come from? It's a process with several stages. I should say that the effect isn't only a summer phenomenon; it exists in winter too, though it's less noticeable and can even be welcome.
          prof: It starts during the day. Materials like asphalt and concrete soak up far more of the sun's energy than grass or soil does, and they store it in their mass, rather like a storage heater.
          prof: At the same time, because there are so few plants, there's little evaporation, which in the countryside is one of nature's main ways of cooling the ground. In a forest, a large share of the incoming energy goes into turning water into vapour, rather than into raising the temperature.
          prof: When the surfaces release that heat in the evening, tall buildings trap it between them, especially in narrow streets, where there's only a small strip of open sky for it to escape into.
          prof: On top of all this, cities generate heat of their own: from traffic, from factories and, ironically, from the air conditioners that people install to keep cool, which pump hot air straight out into the street. In some American cities in winter, the waste heat from buildings and vehicles is comparable to what arrives from the sun.
          prof: The result is that the city stays warm all night, and the next morning starts from a higher base, so each day of a heatwave is hotter than the last.
        `,
        groups: [
          flow(
            'How an urban heat island forms',
            limit(1),
            [
              'Hard surfaces such as [[concrete]] absorb solar energy during daylight',
              'Lack of vegetation means less cooling through [[evaporation]]',
              'After sunset, high-rise blocks [[trap]] warmth',
              'Vehicles, industry and cooling systems add extra heat',
              'Temperatures remain high throughout the [[night]]',
            ],
            [
              ['Materials like asphalt and concrete soak up far more of the sun\'s energy', 'More than grass or soil.'],
              ["there's little evaporation", 'In the countryside, evaporation cools the ground.'],
              ['tall buildings trap it between them', 'Especially in narrow streets.'],
              ['the city stays warm all night', 'And the next morning starts warmer.'],
            ],
          ),
        ],
      },
      {
        lines: `
          prof: Why does this matter? Mainly because of health. During a heatwave, people need cooler hours to recover. If the temperature stays high after dark, the body has no chance to start recovering, and elderly people and those with heart conditions are especially at risk. In the European heatwave of 2003, tens of thousands of people died, many of them in cities.
          prof: There's an economic cost, too. Hotter cities burn more electricity for cooling, which puts pressure on supply exactly when demand is at its peak, and that can lead to power cuts.
          prof: So what can be done? The cheapest measure is to paint roofs white or another light colour, so that they reflect sunlight instead of absorbing it. Some cities now require this for all new flat roofs.
          prof: Trees are even better. They provide shade, and they also lower the air temperature through evaporation from their leaves. A street lined with mature trees can be several degrees cooler than one without.
          prof: Green roofs, covered with soil and plants, are increasingly popular, and they also help with rainwater. But they're expensive, and the building has to be strong enough to carry the extra weight of soil and water, so they're not suitable everywhere. Rooftop gardens in Chicago and Toronto are well-known examples.
          prof: Finally, in new districts, planners can lay out wider streets that follow the direction of the prevailing wind, so that moving air carries heat away from the centre. Traditional towns in hot, dry regions took a different approach, with very narrow alleys that stayed in shadow most of the day, and towers that caught the breeze and channelled it into houses.
          prof: Measured during a heatwave in Athens, the difference between the hottest and coolest neighbourhoods was more than twenty degrees, so these choices really matter. That's a bigger gap than the one between the city and the countryside.
          prof: In the next lecture, we'll look at some cities that have used these ideas successfully, including Singapore and Medellín. Please read the case study before you come.
        `,
        groups: [
          notes(
            'Effects and solutions',
            limit(1),
            [
              '- danger: the body cannot begin [[recovering]] when evenings stay warm',
              '- power use goes up because of [[cooling]]',
              '- pale rooftops [[reflect]] the sun’s rays',
              '- trees planted along roads give [[shade]]',
              '- planted rooftops: high cost, and the structure must bear added [[weight]]',
              '- roads oriented to let the [[wind]] carry warmth away',
            ],
            [
              ['the body has no chance to start recovering', 'Elderly people are especially at risk.'],
              ['Hotter cities burn more electricity for cooling', 'This puts pressure on supply.'],
              ['so that they reflect sunlight instead of absorbing it', 'Roofs painted white or a light colour.'],
              ['They provide shade', 'They also cool the air through evaporation.'],
              ['strong enough to carry the extra weight of soil and water', 'Green roofs are also expensive.'],
              ['follow the direction of the prevailing wind', 'Moving air carries heat away.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['up to ten degrees warmer', 31, 'The size of the effect.'],
      ['from the air conditioners that people install to keep cool', 34, 'Extra heat, not the final stage.'],
      ['more than twenty degrees', 40, 'A measurement, not a solution.'],
    ],
  }),
])
