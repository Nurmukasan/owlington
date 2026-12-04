import { form, limit, matching, mcq, notes, part, person, test } from '../build'

const staff = person('kate', 'Kate', 'Events assistant', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const dad = person('sam', 'Sam', 'Caller', 'm', 'en-AU', 'AsGY6GCuJNcXklospqtq')
const luke = person('luke', 'Daniel', 'Festival manager', 'm', 'en-GB', 'x8sMQt44LP3HcQ1PTXuk')
const amy = person('amy', 'Amy', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const josh = person('josh', 'Josh', 'Student', 'm', 'en-GB', 'hEZploiPJinU5zriiU1l')
const prof = person('prof', 'Dr Reed', 'Lecturer', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')

export default test('full-04', [
  part({
    n: 1,
    title: 'Booking a birthday party',
    intro: 'You will hear a man phoning an activity centre to book a birthday party for his daughter.',
    speakers: [staff, dad],
    blocks: [
      {
        lines: `
          kate: Good morning, Treetops Activity Centre, Kate speaking.
          sam: Oh, hi. I'm ringing about your children's parties. A friend's son had one with you last month and he hasn't stopped talking about it, so my daughter's desperate to have hers there too.
          kate: That's lovely to hear. I'll just bring up a booking form. What's your name, please?
          sam: Sam Okonedo.
          kate: Could you spell the surname for me?
          sam: Sure. O-K-O-N-E-D-O. || Sure. O, K, O, N, E, D, O.
          kate: Thanks. And how old will the birthday girl be?
          sam: Well, she's seven at the moment, but by the time of the party she'll be eight. Her birthday's the Thursday before.
          kate: Lovely. And had you got a date in mind?
          sam: We were hoping for the Saturday straight after her birthday. That's the 19th of October, I think. Let me just check the calendar. Yes, that's right. || We were hoping for the Saturday straight after her birthday. That's the nineteenth of October, I think. Let me just check the calendar. Yes, that's right.
          kate: Let me look. The morning's gone, I'm afraid, but there's an afternoon slot free.
          sam: The afternoon's fine. Actually, that's better, because some of the kids have football on Saturday mornings.
          kate: Good. Now, numbers. We can take up to twenty children, but the basic price covers twelve, and anything above that is charged per child.
          sam: Right. She's invited her whole class, which is twenty-six, but we've told her that's far too many. In the end we sent out invitations to fifteen. We probably won't get them all, but you'd better put that down.
          kate: I'll put that, and you can change it up to a week before.
          sam: Great.
          kate: And is there anything our kitchen staff should know about? Any allergies or special diets?
          sam: Let me think. One little boy can't have anything with nuts in it. His mum's very strict about it. There's also a girl who's vegetarian, but I think the pizza's fine for her.
          kate: Yes, we always do a cheese and tomato one anyway. I'll make a note of the allergy for the kitchen, though.
        `,
        groups: [
          form(
            'Treetops Activity Centre — party booking',
            limit(1, true),
            ['Name: Sam [[Okonedo]]', 'Age at party: [[8|eight]]', 'Date: Saturday [[19|19th]] October', 'Number invited: [[15|fifteen]]', 'Special diet: one child cannot eat [[nuts]]'],
            [
              ['O-K-O-N-E-D-O', 'The surname is spelt out.'],
              ["she'll be eight", 'She is seven now, but will be eight by the party.'],
              ["That's the 19th of October", 'The Saturday after her birthday.'],
              ['In the end we sent out invitations to fifteen', 'Twenty is the maximum, twelve is the basic price and twenty-six is the whole class.'],
              ["can't have anything with nuts in it", 'The vegetarian girl can eat the cheese pizza, so only the nut allergy is noted.'],
            ],
          ),
        ],
      },
      {
        lines: `
          sam: So what actually happens at the party?
          kate: The first hour is on the climbing wall, with two of our instructors. They're very good with nervous climbers, so don't worry if some of them have never done it before. After that, they go out into the woods behind the centre for a treasure hunt.
          sam: That sounds great. But what if the weather's awful? It's October, after all.
          kate: We've never had to cancel. If it's pouring, the instructors just hide the clues around the games hall instead, and the children seem to enjoy it just as much.
          sam: Good. And food?
          kate: At the end they have forty-five minutes in the party room. We do pizza, fruit and drinks, but we don't supply anything for the candles, I'm afraid. Parents bring their own cake; it's a hygiene rule.
          sam: That's fine. My wife's been planning to bake one for weeks anyway.
          kate: Now, the price. As I said, the basic package covers twelve children, and that's one hundred and sixty pounds. Each child over twelve is eleven pounds.
          sam: So with three extra, what's the total?
          kate: Let me work it out. That comes to £193. || Let me work it out. That comes to one hundred and ninety-three pounds.
          sam: OK. Do I need to pay all of that now?
          kate: No, just fifty pounds today to reserve the slot, and the balance on the day.
          sam: That's fine. I'll do that by card in a minute. Is there anything the children need to bring?
          kate: They'll need proper sports shoes for the wall. Trainers are perfect. We have had children turn up in sandals or wellington boots, and unfortunately they can't climb in those. And old clothes are a good idea, because it can get quite muddy out there.
          sam: I'll put that on the invitations. And how long does the whole thing last?
          kate: Three hours, from two until five. Parents can stay if they like; there's a café upstairs.
          sam: And is there parking at the centre?
          kate: Yes, plenty, and it's free at weekends. Some parents prefer to drop the children off and come back later, which is fine too, as long as someone's contactable by phone the whole time.
        `,
        groups: [
          notes(
            'Party details',
            limit(1, true),
            [
              '- after climbing: a search for clues outdoors in the [[woods]]',
              '- in bad weather: indoors in the games [[hall]]',
              '- families provide the birthday [[cake]]',
              '- full price: £[[193]]',
              '- footwear required: [[trainers]]',
            ],
            [
              ['they go out into the woods behind the centre for a treasure hunt', 'The treasure hunt happens outdoors after the climbing.'],
              ['hide the clues around the games hall instead', 'If it rains, the hunt moves indoors.'],
              ['Parents bring their own cake', 'The centre provides pizza, fruit and drinks, but not the cake.'],
              ['That comes to £193', '£160 for twelve children plus 3 × £11. £50 is only the deposit.'],
              ['Trainers are perfect', 'Sandals and wellington boots are not allowed on the climbing wall.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["she's seven at the moment", 2, 'She will be eight at the party.'],
      ['We can take up to twenty children', 4, 'The maximum, not the number invited.'],
      ['the basic price covers twelve', 4, 'Price detail, not the number invited.'],
      ['which is twenty-six', 4, 'The whole class was not invited.'],
      ["There's also a girl who's vegetarian", 5, 'The pizza is fine for her.'],
      ['We do pizza, fruit and drinks', 8, 'The centre provides these.'],
      ['just fifty pounds today', 9, 'Only the deposit.'],
      ['children turn up in sandals or wellington boots', 10, 'Not allowed.'],
    ],
  }),

  part({
    n: 2,
    title: 'Working at a summer festival',
    intro: 'You will hear a manager talking to people interested in working at a music festival.',
    speakers: [luke],
    blocks: [
      {
        lines: `
          luke: Good evening, everyone, and thanks for coming out on a wet Tuesday. I'm Daniel, and I'm responsible for staffing at the Riverside Music Festival. I'm going to talk you through the jobs we've got this summer and what we expect from you. Please help yourselves to tea and biscuits at the back while I talk.
          luke: A little background first. The festival started fifteen years ago, as a single day for local bands in a farmer's field. These days it runs over four days, we get around forty thousand visitors, and we take on nearly six hundred temporary staff.
          luke: People often ask me what's changed most over the years. The obvious answer would be the crowds, and of course they've grown enormously. But honestly, the bigger shift has been in how seriously we take our impact on the planet. Three years ago we banned single-use plastic completely, and the stages now run on solar panels and batteries instead of diesel generators. That's changed almost every job on site.
          luke: So, who are we looking for? Most of the roles don't require any festival experience at all; we'll show you what to do. There are two conditions, though. You need to be eighteen or over, and you have to commit to the whole event, all four days, plus a training day the weekend before. We can't take people for just one or two days, however keen they are.
          luke: Shifts are eight hours long, paid at the standard hourly rate. On your days off, you can go to the festival as a guest without paying. And you won't need to find anywhere to stay: there's a staff campsite, away from the public one, where you can pitch a tent without paying a penny. People tell us it's a lot quieter too, which helps when you're on an early shift.
          luke: Now, the deadline for applications is the end of this month. But please don't wait until then. Every member of staff has to complete our training before the festival, and there are only so many sessions we can run. Once they're full, they're full, and without the training, I'm afraid we simply can't give you a job.
        `,
        groups: [
          mcq([
            [
              'According to the speaker, what has changed most about the festival?',
              ['the size of the audience', 'its approach to the environment', 'the number of days it lasts'],
              'B',
              'the bigger shift has been in how seriously we take our impact on the planet',
              'The crowds have grown, but he says the bigger change is environmental.',
            ],
            [
              'What must all applicants be able to do?',
              ['show they have worked at festivals before', 'provide their own tent', 'work every day of the event'],
              'C',
              'you have to commit to the whole event, all four days',
              'Experience is not needed for most roles.',
            ],
            [
              'What does the speaker say about staff accommodation?',
              ['There is no charge for it.', 'It is close to the stages.', 'It is shared with the public.'],
              'A',
              'where you can pitch a tent without paying a penny',
              'The staff campsite is separate from the public one.',
            ],
            [
              'Why does the speaker advise people to apply soon?',
              ['The most popular jobs are filled first.', 'There is a limit on training places.', 'Early applicants are paid more.'],
              'B',
              'there are only so many sessions we can run',
              'Nobody can work without the training, and the sessions fill up.',
            ],
          ]),
        ],
      },
      {
        lines: `
          luke: Let me run through the main teams, because each one has slightly different requirements.
          luke: First, the car park team. You'll be guiding cars into spaces in the morning and helping traffic get away safely at night. No special skills are needed, but you're outside whatever the weather does, so make sure you pack a decent waterproof jacket and boots.
          luke: The information team looks after the help points around the site. You'll be answering questions, giving directions and, quite often, reuniting parents with lost children. We get a lot of visitors from abroad, so if you can speak anything other than English, it's a big plus.
          luke: The food and drink stalls are run by outside businesses, but we provide people to keep the eating areas clean and safe, and some of you will also be serving. Anyone who handles food has to have a basic hygiene certificate. If you haven't got one, don't worry: there's a short online course, and we cover the cost.
          luke: Then the stage crew. They help the bands' technicians set up and take down equipment. I won't pretend it's easy: you'll be carrying speakers and lighting rigs, so you need to be in good shape. The shows finish late, so expect to be working until two in the morning.
          luke: And finally, the recycling team. They sort everything that's thrown away on site, and they've been a real success story. When we started the scheme, almost everything went to landfill. Last year, the amount was less than half of what it used to be. Most of that team actually arrive a week early, to help get the site ready before the gates open.
          luke: Right, I'll take questions in a moment, but first, are there any of you who'd like to apply tonight?
        `,
        groups: [
          matching(
            'What does the speaker say about each team? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 15–19.',
            'Information',
            [
              'members need to be physically strong',
              'members can get a qualification paid for by the festival',
              'members should bring clothing for bad weather',
              'knowing another language is helpful',
              'members start work before the festival begins',
              'members must have a driving licence',
              'members work only during the day',
            ],
            [
              ['car park team', 'C', 'make sure you pack a decent waterproof jacket and boots', 'They are outside whatever the weather.'],
              ['information team', 'D', "if you can speak anything other than English, it's a big plus", 'Many visitors come from abroad.'],
              ['food and drink team', 'B', "there's a short online course, and we cover the cost", 'Food handlers need a hygiene certificate, which the festival pays for.'],
              ['stage crew', 'A', 'you need to be in good shape', 'They carry speakers and lighting rigs.'],
              ['recycling team', 'E', 'Most of that team actually arrive a week early', 'They help prepare the site before the gates open.'],
            ],
          ),
          mcq([
            [
              'What has the recycling team achieved?',
              ['Landfill waste has fallen by about a quarter.', 'Landfill waste has fallen by over 50%.', 'All waste is now recycled.'],
              'B',
              'the amount was less than half of what it used to be',
              'Less than half of the old amount means a cut of more than 50%.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['The obvious answer would be the crowds', 11, 'Not the biggest change.'],
      ["Most of the roles don't require any festival experience at all", 12, 'Not required.'],
      ['away from the public one', 13, 'The staff campsite is separate.'],
      ['No special skills are needed', 15, 'But they need waterproofs.'],
      ['expect to be working until two in the morning', 18, 'Not daytime only.'],
      ['almost everything went to landfill', 20, 'This was before the scheme.'],
    ],
  }),

  part({
    n: 3,
    title: 'A visit to a recycling plant',
    intro: 'You will hear two students, Amy and Josh, discussing a visit they made to a recycling plant for their environmental studies course.',
    speakers: [amy, josh],
    blocks: [
      {
        lines: `
          amy: So, Josh, what did you make of the recycling plant?
          josh: Honestly, it wasn't what I expected at all. I'd imagined somewhere filthy and stinking, and it was cleaner than our kitchen at home. But the thing that really got me was the conveyor belts. I'd assumed there'd be hundreds of people picking things out by hand, and there were about six.
          amy: Yes, the optical sorters were incredible, firing puffs of air at bits of plastic. Although the manager did say they still need people at the end of the line to catch what the machines miss.
          josh: True. And did you hear her say that around a fifth of everything that comes in has to be thrown away?
          amy: Because of dirty containers, wasn't it? Yoghurt pots with yoghurt still in them.
          josh: That's part of it, but she said that's not the main issue. The real headache is stuff that should never have been put in the recycling bin in the first place. She mentioned nappies, garden waste, even a car battery once.
          amy: That's what I think our report should be about. Not how the machines work, but what the public actually does.
          josh: I agree. And the machinery's already explained in detail in chapter six of the course book. There's not much we could add.
          amy: Exactly. So, how do we find out what people put in their bins? I thought a questionnaire, maybe for everyone in our hall of residence.
          josh: Mm, the problem is that people say what they think they should say. If you ask, "Do you rinse your containers?", everyone's going to say yes.
          amy: That's true. So what's the alternative?
          josh: We could get permission to look in the bins ourselves and record what's actually there.
          amy: Ugh. But you're right, it'd be much more accurate.
          josh: We'll wear gloves. And here's an idea: we could do it in two halls. One where the bins have big, clear labels showing what can go in, and one where they've just got the standard little sticker.
          amy: So we could see if the labels change people's behaviour. I like that. That'd give us a proper recommendation for the university.
          josh: When should we do it? The first week back after the break?
          amy: I don't think so. Everyone's unpacking then, and there'll be piles of cardboard boxes. It wouldn't be typical. Week six or seven would be better, when people have settled into a routine.
          josh: Fine. Halfway through it is.
        `,
        groups: [
          mcq([
            [
              'What surprised Josh most about the recycling plant?',
              ['how clean it was', 'how few workers were needed', 'how noisy the machines were'],
              'B',
              "I'd assumed there'd be hundreds of people picking things out by hand, and there were about six",
              'He mentions the cleanliness, but what “really got” him was how little sorting was done by people.',
            ],
            [
              'According to the manager, the main cause of contamination is',
              ['unwashed packaging.', 'items that do not belong in recycling.', 'faults in the sorting machines.'],
              'B',
              'stuff that should never have been put in the recycling bin in the first place',
              'Dirty containers are “part of it”, but not the main issue.',
            ],
            [
              'Why do the students decide not to focus on the technology?',
              ['The topic is dealt with in a set text.', 'It is too technical to explain.', 'The manager did not explain it clearly.'],
              'A',
              "the machinery's already explained in detail in chapter six of the course book",
              'There is not much they could add.',
            ],
            [
              'Why does Josh reject the idea of a questionnaire?',
              ['It would take too long to analyse.', 'People might not answer truthfully.', 'Too few students would take part.'],
              'B',
              'people say what they think they should say',
              'Everyone would claim to rinse their containers.',
            ],
            [
              'What will the students compare?',
              ['bins with different kinds of signs', 'recycling during term and holidays', 'two different recycling plants'],
              'A',
              "One where the bins have big, clear labels showing what can go in, and one where they've just got the standard little sticker",
              'This will show whether labels change behaviour.',
            ],
            [
              'When will they collect their data?',
              ['at the start of term', 'in the middle of term', 'at the end of term'],
              'B',
              'Week six or seven would be better',
              'The first week back is not typical because people are unpacking.',
            ],
          ]),
        ],
      },
      {
        lines: `
          amy: Before we get going, we should think about how to write it up. Dr Shaw gave us those four reports from last year's group as examples. Did you get through them?
          josh: I did. The food waste one was my favourite. You could see the main results in about ten seconds, because the graphs and tables were so well done.
          amy: I liked it too, though I thought the ending went on far too long. It just repeated everything we'd already read.
          josh: Fair point. What did you think of the cycling one?
          amy: The research was really thorough, but I kept losing track of where I was. The methods came after the results, and the background was right at the end. It was all over the place.
          josh: Yes, I found it confusing too. And the water report?
          amy: That was the one I'd want to copy. The suggestions at the end were so practical: put timers on the showers, fit cheaper taps, that kind of thing. The university could do all of them tomorrow.
          josh: That's true, although I thought they didn't have much evidence behind them.
          amy: Maybe. And the library energy one?
          josh: Pages and pages of data, and some of it was really interesting. But then it just ended. There was nothing about what anyone should actually do.
          amy: OK. So clear graphs, a short conclusion, everything in a logical order, and practical recommendations.
          josh: Sounds like a plan. Shall we meet on Friday to draft the introduction?
          amy: Friday's good. I'll book us a room in the library.
        `,
        groups: [
          matching(
            'What do the students say about each example report? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.',
            'Comments',
            [
              'It was poorly structured.',
              'Its data was presented very clearly.',
              'It made realistic proposals.',
              'It did not suggest any action.',
              'It used too few sources.',
              'It was too brief.',
            ],
            [
              ['the report on food waste', 'B', 'the graphs and tables were so well done', 'Josh praises its graphs and tables; Amy criticises its long ending.'],
              ['the report on cycling', 'A', 'It was all over the place', 'The sections were in a confusing order.'],
              ['the report on water use', 'C', 'The suggestions at the end were so practical', 'The university could act on them immediately.'],
              ['the report on energy in the library', 'D', "There was nothing about what anyone should actually do", 'Lots of data, but no recommendations.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['it was cleaner than our kitchen at home', 21, 'Not what surprised him most.'],
      ['Because of dirty containers', 22, 'Part of the problem, not the main issue.'],
      ['I thought a questionnaire', 24, 'Rejected.'],
      ['The first week back after the break?', 26, 'Rejected as not typical.'],
      ['the ending went on far too long', 27, 'A criticism, but the graphs were the strength.'],
      ["they didn't have much evidence behind them", 29, 'A weakness, but the proposals were good.'],
    ],
  }),

  part({
    n: 4,
    title: 'The history of map-making',
    intro: 'You will hear a lecture about the history of map-making.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: In today's lecture I'm going to give you an overview of the history of cartography, from its earliest beginnings right up to the apps on your phone.
          prof: The oldest maps that have survived are more than four thousand years old. One of the most famous is a small clay tablet from Babylon.
          prof: On it, the known world is drawn as a flat disc, with a ring of ocean around the edge. It was never meant to help anyone travel; it was a statement about how the universe was arranged.
          prof: Practical maps grew out of two very down-to-earth concerns: who owned land, and how much tax they should pay.
          prof: In ancient Egypt, the Nile flooded every year, and when the water went down, the boundaries between neighbouring farms had simply vanished. So officials had to go out and re-measure everything, year after year.
          prof: The Greeks took a more scientific approach. They already knew the Earth was a sphere, and one scholar worked out its circumference remarkably well.
          prof: He noticed that at noon on midsummer's day the sun was directly overhead in one city, while in another, further north, it cast a shadow. From the angle, he calculated the size of the whole planet.
          prof: His result was within a few per cent of the modern figure, which is astonishing when you consider that he had no instruments beyond a stick and careful observation.
          prof: Later Greek geographers came up with the idea of a grid of latitude and longitude, which, of course, we still use.
          prof: In medieval Europe, many maps went back to being symbolic, with Jerusalem drawn at the centre of the world.
          prof: At the same time, though, Mediterranean sailors were producing extraordinarily practical charts. These recorded every bay, headland and harbour along the coast, based on compass bearings and years of experience at sea.
          prof: Then came the great voyages of exploration in the fifteenth and sixteenth centuries, and suddenly there was enormous demand for maps. They became a profitable trade, and printing transformed it.
          prof: Before printing, every copy had to be drawn by hand, and each time something was copied, mistakes crept in. With printing, a thousand copies were cheap and exactly the same, so far fewer errors were passed on.
          prof: But mapmakers faced a fundamental problem: how do you show the curved surface of a globe on a flat sheet of paper? Every solution distorts something.
          prof: The best-known projection, published in 1569, preserved compass bearings, so a straight line on the map was a line of constant direction. For navigators, that was invaluable.
          prof: The price was a huge distortion in size towards the poles. Greenland, for instance, looks roughly the same size as Africa, whereas in reality the difference is about fourteen to one.
          prof: In the eighteenth and nineteenth centuries, governments started surveying their entire territory. Teams worked across the country taking precise measurements using a technique called triangulation, and the job often took several decades.
          prof: In Britain, the body that did this work was originally set up for military purposes, which is why its name still refers to ordnance, meaning weapons and equipment.
          prof: The twentieth century brought photographs taken from aircraft and, later, satellites, so that the whole planet could be recorded in detail.
          prof: Today's digital maps combine satellite images with information sent in by users, and they're updated constantly.
          prof: But some researchers believe all this convenience comes at a price. If a device always tells us where to turn, we may stop building a mental picture of the places we pass through.
          prof: In one experiment, people who followed a navigation app could recall far less about a route they'd just walked than people who'd used a paper map.
          prof: So, for next week, I'd like you to read the chapter on projections and come prepared to argue for or against the claim that every map is, in some sense, a political document. We'll begin with a short discussion of that before moving on to the history of globes.
        `,
        groups: [
          notes(
            'The history of map-making',
            limit(1),
            [
              '# Early maps',
              '- Babylon: everything people knew was shown as a [[disc]]',
              '- Egypt: annual floods erased farm [[boundaries]]',
              '# Greek and medieval maps',
              '- Greek measurement of the globe relied on a [[shadow]]',
              '- seafarers’ guides marked each [[harbour|harbor]]',
              '# Printing and projections',
              '- print reduced the spread of [[errors]]',
              '- 1569 design: especially valuable to [[navigators]]',
              '- Greenland shown as large as [[Africa]]',
              '# National surveys',
              '- national mapping relied on [[triangulation]]',
              '- in Britain, the national survey began as a [[military]] project',
              '# Digital maps',
              '- app users remembered less of a [[route]]',
            ],
            [
              ['the known world is drawn as a flat disc', 'It expressed a view of the universe rather than helping travellers.'],
              ['the boundaries between neighbouring farms had simply vanished', 'Officials had to re-measure the land every year.'],
              ['it cast a shadow', 'From the angle of the shadow, the size of the planet was worked out.'],
              ['every bay, headland and harbour along the coast', 'Practical charts based on compass bearings.'],
              ['so far fewer errors were passed on', 'Hand-copying let mistakes creep in.'],
              ['For navigators, that was invaluable', 'A straight line kept the same compass bearing, which helped sailors.'],
              ['looks roughly the same size as Africa', 'In reality the difference is about fourteen to one.'],
              ['a technique called triangulation', 'National surveys measured the land this way.'],
              ['originally set up for military purposes', '“Ordnance” means weapons and equipment.'],
              ['could recall far less about a route', 'Compared with people who used a paper map.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['It was never meant to help anyone travel', 31, 'Not a practical map.'],
      ['with Jerusalem drawn at the centre of the world', 34, 'Symbolic maps, not sailors’ charts.'],
      ['the difference is about fourteen to one', 37, 'The true ratio.'],
    ],
  }),
])
