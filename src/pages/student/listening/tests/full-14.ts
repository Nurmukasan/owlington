import type { MapSpec } from '../practice-data'
import { flow, form, limit, map, matching, mcq, notes, part, person, test } from '../build'

const MUSEUM: MapSpec = {
  title: 'Museum of Transport, main hall',
  description:
    'Plan of the museum main hall, with north at the top. The entrance, marked You are here, is in the south-west corner. ' +
    'Inside the entrance is a reception desk. A large open gallery fills the centre of the hall. Along the north wall there are three rooms side by side. ' +
    'Along the east wall there are two rooms, one above the other. A café is in the south-east corner. ' +
    'Letter A is the room at the west end of the north wall. Letter B is the middle room on the north wall. Letter C is the room at the east end of the north wall. ' +
    'Letter D is the upper room on the east wall. Letter E is the lower room on the east wall, next to the café. Letter F is in the centre of the gallery. ' +
    'Letter G is along the south wall, between the entrance and the café. Letter H is beside the reception desk, to its north.',
  ground: 'floor',
  shapes: [
    { kind: 'room', x: 30, y: 30, w: 170, h: 110 },
    { kind: 'room', x: 220, y: 30, w: 170, h: 110 },
    { kind: 'room', x: 410, y: 30, w: 200, h: 110 },
    { kind: 'room', x: 470, y: 160, w: 140, h: 110 },
    { kind: 'room', x: 470, y: 280, w: 140, h: 80 },
    { kind: 'room', x: 470, y: 370, w: 140, h: 60, label: 'Café' },
    { kind: 'stage', x: 130, y: 160, w: 320, h: 200, label: 'Gallery' },
    { kind: 'building', x: 40, y: 330, w: 70, h: 40, label: 'Desk' },
  ],
  points: { A: [115, 85], B: [305, 85], C: [510, 85], D: [540, 215], E: [540, 320], F: [290, 305], G: [300, 410], H: [75, 300] },
  here: [60, 420],
  hereLabel: 'ENTRANCE',
}

const agent = person('agent', 'Nadia', 'Recruitment consultant', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')
const ryan = person('ryan', 'Ryan', 'Job seeker', 'm', 'en-AU', 'AsGY6GCuJNcXklospqtq')
const guide = person('guide', 'Colin', 'Museum guide', 'm', 'en-GB', 'HOLINJYuuNipXUTD7z8k')
const maya = person('maya', 'Maya', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const luca = person('luca', 'Luca', 'Student', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')
const prof = person('prof', 'Dr Faulkner', 'Lecturer', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')

export default test('full-14', [
  part({
    n: 1,
    title: 'Registering with a job agency',
    intro: 'You will hear a man registering with a recruitment agency for temporary work.',
    speakers: [agent, ryan],
    blocks: [
      {
        lines: `
          agent: Bright Path Recruitment, Nadia speaking.
          ryan: Hi, Nadia. I've just arrived in the UK, and a friend told me you find people temporary work in restaurants and hotels. I've got a bit of money saved, but I'd like to start working as soon as possible.
          agent: That's right, it's most of what we do. Let me take some details. What's your name?
          ryan: Ryan Gallagher. That's G-A-double L-A-G-H-E-R. || Ryan Gallagher. That's G, A, double L, A, G, H, E, R.
          agent: Thanks, Ryan. You're Australian, I'm guessing?
          ryan: Yep, from Perth. I'm on a working holiday visa.
          agent: We get a lot of Australians. Most of them stay longer than they planned!
          ryan: That's what everyone tells me. I've only been here a week, and I already love it.
          agent: And how long does that run for?
          ryan: It started last week, and it's for twelve months. I'm hoping to extend it for a second year later on, but that's not guaranteed.
          agent: That's fine. Most of our jobs are short contracts anyway, a few weeks at a time.
          agent: OK. What experience have you got?
          ryan: I did six months of bar work when I was at uni, but mostly I was a waiter, for three years, in quite a busy seafood restaurant.
          agent: Did you do any training of new staff?
          ryan: A bit, yes. In my last year I looked after the new waiters on the weekend shifts.
          agent: That's useful. Would you consider kitchen work as well?
          ryan: Honestly, I'm hopeless in a kitchen. I'd only slow everyone down.
          agent: What about working on the front desk in a hotel? We get a lot of requests for reception staff.
          ryan: Sure, I'd give that a go. I'm good with people.
          agent: It's mostly checking guests in and out and answering questions, and you'd get training on the computer system.
          agent: Great. Do you have any qualifications that might help?
          ryan: I had a first-aid certificate, but it's run out. I did a course in food safety last year, though, and I've got the certificate with me.
          agent: Perfect; restaurants always ask about that. Now, when are you available? Can you do evenings and weekends?
          ryan: Evenings and weekends are fine. Weekday mornings are tricky, though. I've signed up for Spanish classes at the language school, and they run until ten every day, Monday to Friday.
          agent: No problem; most restaurant shifts start later anyway. How will you get to work? Some of our clients are quite far out.
          ryan: I sold my car before I left home, and I'm not buying another one here. I've got myself a bike, so I'll be cycling.
        `,
        groups: [
          form(
            'Bright Path Recruitment — registration',
            limit(2, true),
            [
              'Name: Ryan [[Gallagher]]',
              'Visa: [[12|twelve]] months',
              'Experience: worked as a [[waiter]] for 3 years',
              'Would also try: hotel [[reception]]',
              'Qualification: certificate in [[food safety]]',
              'Not available: weekday mornings (language [[classes]])',
              'Transport: [[bike|bicycle]]',
            ],
            [
              ['Ryan Gallagher. That\'s G-A-double L-A-G-H-E-R', 'The surname is spelt out with a double L.'],
              ["it's for twelve months", 'He hopes to extend it, but that is not guaranteed.'],
              ['mostly I was a waiter, for three years', 'He also did six months of bar work.'],
              ['We get a lot of requests for reception staff', 'He agrees to try hotel front-desk work; not kitchen work.'],
              ['I did a course in food safety last year', 'His first-aid certificate has expired.'],
              ["I've signed up for Spanish classes", 'They run until ten on weekdays.'],
              ["I've got myself a bike", 'He sold his car.'],
            ],
          ),
        ],
      },
      {
        lines: `
          agent: The next step is a short interview, so we can get to know you. Could you come in on Thursday?
          ryan: Thursday's fine. What time?
          agent: Is quarter past eleven all right? Your class will be finished by then.
          ryan: That's perfect.
          agent: Our office is at 84... sorry, I always do that. We're at 48 Castle Street. || Our office is at eighty-four... sorry, I always do that. We're at forty-eight Castle Street.
          agent: It's on the second floor, above the bank. There's a buzzer by the door.
          ryan: Is there anywhere to leave my bike?
          agent: There are racks right outside the bank.
          ryan: Got it. Do I need to bring anything?
          agent: Please bring your passport, so we can check your visa.
          agent: And we'll need your bank details, so we can set up your payments.
          ryan: Sure. Should I bring a reference from my last job?
          agent: If you've got one, bring it, but it's not essential. We'll do our own checks.
          ryan: And how does pay work?
          agent: You'll be paid by us, not by the restaurant or hotel, every week. The money goes into your account every Friday, for the work you did the week before.
          ryan: And is it an hourly rate?
          agent: Yes. It depends on the job, but most restaurant work starts at around twelve pounds an hour, plus tips.
          ryan: That's good to know. And how soon could I start?
          agent: If the interview goes well, we could have you working next week. It's a busy time of year.
          ryan: Brilliant. See you on Thursday, then.
          agent: See you then, Ryan. And welcome to the UK. If anything changes before Monday, just give us a call.
        `,
        groups: [
          notes(
            'Interview',
            limit(1, true),
            [
              '- day: Thursday, at 11.15',
              '- office: [[48]] Castle Street',
              '- bring: passport and bank [[details]]',
              '- wages paid weekly, on [[Friday|Fridays]]',
            ],
            [
              ['We\'re at 48 Castle Street', 'She corrects herself after saying 84.'],
              ["we'll need your bank details", 'And his passport.'],
              ['The money goes into your account every Friday', 'For the previous week’s work.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["I'm hoping to extend it for a second year", 2, 'Not guaranteed.'],
      ['I did six months of bar work', 3, 'Waiting was his main job.'],
      ['Would you consider kitchen work as well?', 4, 'He declines.'],
      ["I had a first-aid certificate, but it's run out", 5, 'Expired.'],
      ['Evenings and weekends are fine', 6, 'Mornings are the problem.'],
      ['Our office is at 84', 8, 'She corrects herself.'],
      ['Should I bring a reference from my last job?', 9, 'Optional.'],
    ],
  }),

  part({
    n: 2,
    title: 'A museum of transport',
    intro: 'You will hear a guide welcoming visitors to a transport museum.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: Good morning, everyone, and welcome to the Museum of Transport. I'm Colin, and I've been a volunteer here since we opened, twenty-two years ago. The tour today takes about an hour, and afterwards you're free to explore on your own.
          guide: This building has quite a history. It was built in 1902 as a depot for the city's trams, and you can still see the rails in the floor of the gallery. During the war, part of it was used to make aircraft parts. When the trams stopped running in the nineteen-fifties, the council turned it into a garage for its buses, and that's what it was right up until we moved in.
          guide: The tram tracks outside the main door were relaid by volunteers in 2005, and on summer weekends we run rides along a short stretch of the old route.
          guide: People are often surprised to hear that we get nothing at all from the government. Donations help, and there's a box by the door if you'd like to contribute. But what really keeps us going is what you spend after the tour, on souvenirs and cups of tea. It costs about four hundred thousand pounds a year just to keep the doors open, so every cup really does help.
          guide: The highlight for many visitors is our restored trams. We've got a team of over a hundred volunteers, and money isn't really the problem for restoration work, as we get grants for it. But a single tram can still take ten years. Nobody's made tram parts for seventy years, so almost every bolt and panel has to be made individually in our workshop. Our most recent project, a double-decker from 1911, was finished last spring, after eleven years of work.
          guide: A couple of rules before you go in. Children under twelve must stay with an adult at all times. And please stay off the exhibits, except the ones marked with a green notice saying All aboard. Some of these vehicles are more than a hundred years old, and they're very fragile. Photography is welcome everywhere, and there's free wifi in the café.
        `,
        groups: [
          mcq([
            [
              'What was the building used for immediately before it became a museum?',
              ['a tram depot', 'a place to keep buses', 'a factory'],
              'B',
              "the council turned it into a garage for its buses, and that's what it was right up until we moved in",
              'It was built as a tram depot, and part of it was a factory during the war.',
            ],
            [
              'Where does most of the museum’s money come from?',
              ['the government', 'donations', 'the shop and café'],
              'C',
              'what you spend after the tour, on souvenirs and cups of tea',
              'There is no government money, and donations only help.',
            ],
            [
              'Why does restoring a tram take so long?',
              ['There are few volunteers.', 'Components cannot simply be bought.', 'The museum lacks money.'],
              'B',
              'almost every bolt and panel has to be made individually in our workshop',
              'There are over a hundred volunteers, and grants pay for restoration.',
            ],
            [
              'Visitors may climb on vehicles',
              ['only where this is indicated.', 'if a guide is with them.', 'if they are over twelve.'],
              'A',
              'except the ones marked with a green notice saying All aboard',
              'The under-twelves rule is about staying with an adult.',
            ],
          ]),
        ],
      },
      {
        lines: `
          guide: Let me show you where everything is. We're at the entrance, in the south-west corner, with the reception desk just inside.
          guide: Along the back wall of the hall, there are three rooms. The one directly ahead of you as you come in, in the far left-hand corner, holds our horse-drawn carriages.
          guide: Next to it, in the middle of that wall, is the room with our bicycles, including a penny-farthing you can sit on, and some of the very first electric bikes, which might surprise you.
          guide: The third room along, in the corner furthest from where we're standing, is the railway room, with a working model of the old city line. It runs every half hour, and children can press the button to start it.
          guide: Now, if you follow the right-hand side of the hall back towards the front, the first of the two rooms you come to is our workshop. There's a viewing window, so you can watch the volunteers at work. Today they're working on the brakes of an old bus.
          guide: The room after that, next to the café, is the education room, which is mostly used by school groups.
          guide: In the middle of the open gallery is the star of the collection: Tram Number 7, the oldest working tram in the country. On the first Sunday of every month, it runs on the track outside.
          guide: The lockers are along the front wall, between the entrance and the café. And the toilets are just beyond the reception desk, as you head towards the back of the hall.
          guide: The café closes half an hour before the museum does, so don't leave it too late, and the shop closes at the same time. If you need help, just ask any of the volunteers in red waistcoats. Right, off you go, and enjoy yourselves.
        `,
        groups: [
          map(MUSEUM, [
            ['Carriage room', 'A', 'The one directly ahead of you as you come in, in the far left-hand corner, holds our horse-drawn carriages', 'The west end of the north wall: A.'],
            ['Bicycle room', 'B', 'in the middle of that wall, is the room with our bicycles', 'The middle of the north wall: B.'],
            ['Railway room', 'C', 'in the corner furthest from where we\'re standing, is the railway room', 'The north-east corner, the east end of the north wall: C.'],
            ['Workshop', 'D', 'the first of the two rooms you come to is our workshop', 'Coming down the east side, the upper room: D. E is the education room.'],
            ['Tram Number 7', 'F', 'In the middle of the open gallery is the star of the collection', 'The centre of the gallery: F.'],
            ['Toilets', 'H', 'the toilets are just beyond the reception desk, as you head towards the back of the hall', 'North of the desk: H. G is the lockers.'],
          ]),
        ],
      },
    ],
    traps: [
      ['It was built in 1902 as a depot', 11, 'Its original purpose.'],
      ['part of it was used to make aircraft parts', 11, 'During the war, not immediately before.'],
      ['Donations help', 12, 'Not the main source.'],
      ["We've got a team of over a hundred volunteers", 13, 'Not the reason.'],
      ['Children under twelve must stay with an adult', 14, 'Not about climbing.'],
      ['the education room', 18, 'E, not the workshop.'],
      ['The lockers are along the front wall', 20, 'G, not the toilets.'],
    ],
  }),

  part({
    n: 3,
    title: 'A business plan for a café',
    intro: 'You will hear two business students, Maya and Luca, discussing a business plan for a café.',
    speakers: [maya, luca],
    blocks: [
      {
        lines: `
          maya: Right, Luca, let's go through the plan before we hand it in. First, the location. Are we definitely going with the shop by the station?
          luca: We've got until Friday, so there's still time to change things. But I think so. We visited both at eight in the morning, just to compare.
          luca: The rent's higher than the one on the high street, and it's actually a bit smaller too.
          maya: But thousands of commuters walk past that door every day. On the high street we'd be lucky to get a few hundred.
          luca: Exactly. That's what matters. And when the trains are delayed, people have even more time to kill.
          maya: Then there's the competition. There's a big chain coffee shop just across the road.
          luca: We can't undercut them on price; they buy their beans by the tonne. But everyone complains about the queues there. If people can get in and out in two minutes, they'll come to us.
          maya: I timed it last week. It took me eleven minutes to get a latte there.
          maya: Which is why I want to keep the menu really small. Coffee, tea, and three or four pastries.
          luca: It'd save money on stock as well.
          maya: True, but that's not the main thing. Every extra item on the menu means longer at the till, which defeats the whole point.
          luca: And it means we'd only need two people behind the counter.
          luca: Agreed. What about the discount for reusable cups?
          maya: I think it's a good idea. Commuters won't carry a cup around all day, and office workers mostly have a kettle at work. But the college crowd are really into that kind of thing, and they'll come in for the discount.
          luca: There's a sixth-form college five minutes away, so that makes sense. We could even put a poster up there.
          maya: Let's see if they allow it. Now, opening hours.
          luca: Go on.
          maya: Half six in the morning till three in the afternoon.
          luca: Some people will ask why we don't stay open later. The station's open till midnight.
          maya: After about three, the trains are full of people heading home, and nobody stops for a coffee on the way back. It's not about staff costs; we'd pay the same either way. There just wouldn't be anyone to serve.
        `,
        groups: [
          mcq([
            [
              'Why did the students choose the shop near the station?',
              ['The rent is lower.', 'It has more potential customers passing.', 'It is larger.'],
              'B',
              'thousands of commuters walk past that door every day',
              'The rent is higher and the shop is smaller.',
            ],
            [
              'How do the students plan to compete with the chain coffee shop?',
              ['by charging lower prices', 'by reducing waiting times', 'by offering more choice'],
              'B',
              "If people can get in and out in two minutes, they'll come to us",
              'They cannot undercut the chain on price.',
            ],
            [
              'Why do they want a small menu?',
              ['to reduce costs', 'to avoid slowing things down', 'to attract students'],
              'B',
              'Every extra item on the menu means longer at the till',
              'Saving on stock is “not the main thing”.',
            ],
            [
              'Who will the reusable cup discount mainly attract?',
              ['commuters', 'students', 'office workers'],
              'B',
              "the college crowd are really into that kind of thing, and they'll come in for the discount",
              'Commuters and office workers are unlikely to use it.',
            ],
            [
              'Why will the café close at three?',
              ['Demand drops later in the day.', 'Staff costs are too high.', 'The station closes early.'],
              'A',
              'nobody stops for a coffee on the way back',
              'It is not about staff costs, and the station is open till midnight.',
            ],
          ]),
        ],
      },
      {
        lines: `
          luca: The last section is the money. Where's it all coming from, and what's it for?
          maya: The bank loan's the biggest chunk. That'll pay for the espresso machine, the fridges, and the tables and chairs.
          luca: Then there's my uncle. He's lending us enough to cover what we owe the landlord for the first three months, and he's happy to wait two years to be paid back.
          maya: Does he want interest?
          luca: No, just the money back, eventually.
          maya: That's very generous of him. And the government grant?
          luca: That's the tricky one. It can only be spent on courses for the people we employ, like barista courses and food hygiene.
          maya: That's quite restrictive.
          luca: It is, but it's something we'd have to pay for anyway.
          maya: OK. And the crowdfunding?
          luca: I've been reading about that. People who give through those websites like to see their money on the walls: the paint, the pictures, the sign above the door. So I think that's where it should go.
          maya: Nice. And our own savings?
          luca: I don't think we should touch those unless something goes badly wrong, like the machine breaking down in the first month.
          maya: Agreed. It'd make me feel safer having something put aside.
          maya: What about marketing? Shouldn't some money go on that?
          luca: We'll do social media ourselves, for free. And the suppliers give us thirty days to pay for the coffee and milk, so we don't need money up front for that either.
          maya: Then I think we're done. Shall I print it out?
          luca: Let's read it through once more first. And we should ask Dr Clarke to look at the finance section; she said she'd be happy to.
          maya: Good idea. I'll email her tonight, and we can meet again on Thursday to finish it off.
        `,
        groups: [
          matching(
            'What will each source of money be used for? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
            'Uses',
            ['equipment and furniture', 'rent', 'staff training', 'decoration', 'emergencies', 'advertising', 'stock'],
            [
              ['bank loan', 'A', 'the espresso machine, the fridges, and the tables and chairs', 'The biggest part of the money.'],
              ["Luca's uncle", 'B', 'enough to cover what we owe the landlord for the first three months', 'Payments to the landlord are rent.'],
              ['government grant', 'C', 'It can only be spent on courses for the people we employ', 'Barista and hygiene courses.'],
              ['crowdfunding', 'D', 'like to see their money on the walls', 'Paint, pictures and the sign.'],
              ['personal savings', 'E', 'unless something goes badly wrong', 'Kept for problems.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["The rent's higher than the one on the high street", 21, 'Not why they chose it.'],
      ["We can't undercut them on price", 22, 'Not their strategy.'],
      ["It'd save money on stock as well", 23, 'Not the main reason.'],
      ["Commuters won't carry a cup around all day", 24, 'Not the target group.'],
      ["The station's open till midnight", 25, 'Not the reason.'],
      ["We'll do social media ourselves, for free", 30, 'No money needed for advertising.'],
    ],
  }),

  part({
    n: 4,
    title: 'Desalination',
    intro: 'You will hear a lecture about turning seawater into drinking water.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good afternoon. Only about three per cent of the water on Earth is fresh, and most of that is locked up in ice. So as populations grow and droughts become more common, more and more countries are turning to the sea for their drinking water. Today I'll explain how desalination works, and then look at its problems. Desalination plants already supply most of the drinking water in countries such as Israel and Saudi Arabia, and there are now more than fifteen thousand of them around the world.
          prof: There are two main methods. The older one, still used in parts of the Middle East, is thermal desalination. Seawater is heated until it turns into steam, and the steam is then cooled to produce fresh water. It works, but it uses enormous amounts of energy, so it's mostly found where energy is cheap and plentiful.
          prof: Most new plants use a different method, called reverse osmosis, and that's what I'll describe in detail.
          prof: The water is drawn in through pipes that reach some distance out to sea. At the intake, screens keep fish and other sea creatures out of the pipes. The intake is often placed deep, where there's less sediment and fewer animals.
          prof: Next, the water passes through filters made of sand, which take out mud, seaweed and anything else large enough to block the system later on. In some plants, a second, finer stage follows.
          prof: Then comes the key stage. The water is forced at enormous pressure through a membrane with holes so tiny that salt can't get through. The membranes are thin sheets of plastic, rolled up inside long tubes, and a large plant contains thousands of them.
          prof: The water that comes out is almost pure, which sounds good, but it tastes flat and lacks minerals our bodies need.
          prof: So some are put back in, partly for taste, but mainly for health.
          prof: Finally, it's held in tanks before going into the public supply. From start to finish, the whole process takes less than an hour.
        `,
        groups: [
          flow(
            'Reverse osmosis',
            limit(1),
            [
              'Intake: [[screens]] stop marine animals entering',
              'First cleaning stage uses [[sand]]',
              'Salt is left behind by a [[membrane]]',
              'Minerals restored, mainly for [[health]]',
              'Final storage in [[tanks]]',
            ],
            [
              ['At the intake, screens keep fish and other sea creatures out of the pipes', 'The pipes reach out to sea.'],
              ['the water passes through filters made of sand', 'They remove mud and large particles.'],
              ['The water is forced at enormous pressure through a membrane', 'Salt cannot pass through.'],
              ['but mainly for health', 'Also for taste.'],
              ["it's held in tanks before going into the public supply", 'The last stage.'],
            ],
          ),
        ],
      },
      {
        lines: `
          prof: So what are the problems? The biggest drawback is that forcing water through membranes takes huge amounts of electricity, which makes desalinated water several times more expensive than water from rivers or underground. Even so, in some places it's the cheapest option available, simply because there's no other source.
          prof: That's changing, though. Many of the newest plants recover energy from the high-pressure waste stream and reuse it, and some now run on solar panels. Costs have fallen dramatically over the last twenty years. In Australia, one plant is powered entirely by a wind farm built specially for it.
          prof: The second problem is waste. For every litre of fresh water, a plant produces about one and a half litres of extremely salty water, known as brine.
          prof: Because it's heavier than seawater, it sinks when it's pumped back, and it can smother creatures living on the sea floor, especially near the outlet pipes. In parts of the Gulf, where many plants discharge into shallow, enclosed water, the sea near the coast is measurably saltier than it was fifty years ago.
          prof: Some plants now spread the waste through many small outlets, so that it mixes with the sea more quickly. It's more expensive, but it greatly reduces the damage.
          prof: And there's another idea that's getting a lot of attention. The waste is full of dissolved substances that are worth money. Researchers are now looking at extracting useful ones, such as magnesium, which is used in industry, so that the waste becomes a resource instead. Lithium, used in batteries, is another possibility, though extracting it isn't yet economic.
          prof: Next week, we'll look at the other side of the equation: how cities can reduce the amount of water they use in the first place. Please read the article on the reading list before then, and bring any questions you have about today's material. We'll start with those before moving on.
        `,
        groups: [
          notes(
            'Problems and solutions',
            limit(1),
            [
              '- main drawback: heavy consumption of [[electricity]]',
              '- a few modern facilities are now [[solar]]-driven',
              '- by-product: highly concentrated [[brine]]',
              '- discharge can damage life on the sea [[floor]]',
              '- valuable elements like [[magnesium]] could be extracted',
            ],
            [
              ['takes huge amounts of electricity', 'Desalinated water is several times more expensive.'],
              ['some now run on solar panels', 'They also recover energy from the waste stream.'],
              ['extremely salty water, known as brine', 'About 1.5 litres per litre of fresh water.'],
              ['it can smother creatures living on the sea floor', 'Brine sinks because it is heavier.'],
              ['such as magnesium, which is used in industry', 'The waste could become a resource.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Seawater is heated until it turns into steam', 31, 'Thermal desalination, not reverse osmosis.'],
      ['several times more expensive than water from rivers', 36, 'The consequence, not the cause.'],
    ],
  }),
])
