import { choose2, flow, form, limit, matching, mcq, notes, part, person, table, test } from '../build'

const reception = person('ali', 'Ali', 'Receptionist', 'f', 'en-GB', 'EKpKHSkyNegCyjBRc55p')
const tom = person('tom', 'Tom', 'Caller', 'm', 'en-GB', 'XNoERKKR7sF9B3q5BGwL')
const naomi = person('naomi', 'Naomi', 'Garden coordinator', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const liam = person('liam', 'Liam', 'Student', 'm', 'en-AU', 'AsGY6GCuJNcXklospqtq')
const mills = person('mills', 'Dr Mills', 'Tutor', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')
const paul = person('paul', 'Professor Grant', 'Lecturer', 'm', 'en-GB', 'HOLINJYuuNipXUTD7z8k')

export default test('full-02', [
  part({
    n: 1,
    title: 'Joining a leisure centre',
    intro: 'You will hear a man phoning a leisure centre to ask about membership.',
    speakers: [reception, tom],
    blocks: [
      {
        lines: `
          ali: Good afternoon, Brookfield Leisure Centre, Ali speaking.
          tom: Oh, hi. I've just moved into the area, and a colleague said you're the best place round here, so I was thinking of joining.
          ali: Great. I can take some details over the phone and then email you the forms. Can I start with your name?
          tom: Yes, it's Tom Fairbrother.
          ali: Could you spell that for me?
          tom: Sure. F-A-I-R-B-R-O-T-H-E-R. || Sure. F, A, I, R, B, R, O, T, H, E, R.
          ali: Thanks. And your address?
          tom: It's 24 Kingsley Road. Oh, sorry, what am I saying? It's 42. I've only been there a week. || It's twenty-four Kingsley Road. Oh, sorry, what am I saying? It's forty-two. I've only been there a week.
          ali: No problem. Do you know the postcode?
          tom: I don't, I'm afraid. Can I put it on the form when you send it?
          ali: That's fine. Lots of people are in the same boat. And just so you know, we do need some proof of address before your card can be activated, so a bank letter or a utility bill would be fine once you've got one. Now, we have three kinds of membership. The cheapest is Off-Peak, at nineteen pounds a month, but that's only weekdays before four. Then there's Standard, which has no restrictions at all, and Family, which covers two adults and up to three children.
          tom: Well, I'm at work all day, so the first one's no good to me. And it's just me, so I think the one where I can come in whenever I like is the obvious choice.
          ali: Right. That one's £29 a month. Normally new members pay a twenty-pound joining fee on top, but we're waiving that for anyone who signs up before the end of the month. || Right. That one's twenty-nine pounds a month. Normally new members pay a twenty-pound joining fee on top, but we're waiving that for anyone who signs up before the end of the month.
          tom: Oh, that's handy. I'll get the forms back to you this week, then.
          ali: And is there anything in particular you'd want to use the centre for? It just helps us with our planning.
          tom: I used to play a lot of squash, but I did my knee in last year, and the physio said no more of that for a while. So it'll mainly be swimming, really. That's the one thing I'm allowed to do.
          ali: Well, the pool was refurbished in the spring, so you've timed it well. It's got new changing rooms too.
          tom: Good to know. Is there parking? I'll probably come straight from the office.
          ali: There's a car park at the back with about eighty spaces. It does fill up after six, but there's usually something on the street.
        `,
        groups: [
          form(
            'Brookfield Leisure Centre — new member',
            limit(1, true),
            [
              'Name: Tom [[Fairbrother]]',
              'Address: [[42]] Kingsley Road',
              'Type of membership: [[Standard]]',
              'Monthly cost: £[[29]]',
              'Main activity: [[swimming]]',
            ],
            [
              ['F-A-I-R-B-R-O-T-H-E-R', 'The surname is spelt out letter by letter.'],
              ["It's 42", 'He says 24 by mistake, then corrects himself.'],
              ["Then there's Standard, which has no restrictions at all", 'Off-Peak is only for weekdays before four, which does not suit him, and Family is for more people; he wants to come in whenever he likes.'],
              ["That one's £29 a month", '£19 is Off-Peak and £20 is the joining fee, which he will not pay.'],
              ["So it'll mainly be swimming", 'He has had to give up squash because of his knee.'],
            ],
          ),
        ],
      },
      {
        lines: `
          tom: Could you tell me a bit about the classes? I might try one or two.
          ali: Of course. The one most people start with is Aqua Fit, which is basically a workout in the shallow end. That's Tuesday nights at seven. There's no booking for that one; you just turn up and get in.
          tom: That sounds about right for me, actually.
          ali: Then on Wednesdays there's Pilates. It used to run at lunchtime, but hardly anyone could get there, so it's been moved to 6.15 in the evening. We stopped lending out equipment for that class last year, so you'll need to bring a mat along with you. || Then on Wednesdays there's Pilates. It used to run at lunchtime, but hardly anyone could get there, so it's been moved to quarter past six in the evening. We stopped lending out equipment for that class last year, so you'll need to bring a mat along with you.
          tom: OK, that's easy enough.
          ali: Thursday is indoor cycling, at half past seven. It's pretty intense, I have to warn you. If you've never done it before, come ten minutes early so the instructor can set the bike up for your height.
          tom: I think I'll leave that one for now. Is there anything at the weekend?
          ali: There's a gentle class on Saturday mornings called Stretch and Relax. That starts at 9 o'clock, and it's very popular with people coming back from injuries. || There's a gentle class on Saturday mornings called Stretch and Relax. That starts at nine o'clock, and it's very popular with people coming back from injuries.
          tom: Is that in the sports hall?
          ali: Not on Saturdays. The hall's full of children's football teams then, so the class moves upstairs to the small studio on the first floor.
          tom: That might be just the thing for my knee.
          ali: It might. And as a Standard member you don't pay anything extra for classes, except cycling, which is four pounds a session because of the cost of the bikes.
          tom: That all sounds good. Thanks very much for your help.
          ali: You're welcome. I'll send everything over this afternoon.
        `,
        groups: [
          table(
            'Classes',
            limit(2, true),
            ['Class', 'Day and time', 'Notes'],
            [
              ['Aqua Fit', 'Tuesday, 7 pm', 'reserving a place is not necessary: no [[booking]]'],
              ['Pilates', 'Wednesday, [[6.15|6:15|6.15 pm]] pm', 'take your own [[mat]]'],
              ['Cycling', 'Thursday, 7.30 pm', 'newcomers: come 10 minutes before the start; £4 a session'],
              ['Stretch and Relax', 'Saturday, [[9|9 am|nine]] am', 'room: studio on the [[first floor]]'],
            ],
            [
              ["There's no booking for that one", 'You can just turn up for Aqua Fit.'],
              ["it's been moved to 6.15 in the evening", 'Lunchtime was the old time.'],
              ["you'll need to bring a mat along with you", 'The centre no longer lends out equipment.'],
              ["That starts at 9 o'clock", 'Saturday morning at nine.'],
              ['the class moves upstairs to the small studio on the first floor', 'On Saturdays the sports hall is used for children’s football.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["It's 24 Kingsley Road", 2, 'He corrects the number to 42.'],
      ["the first one's no good to me", 3, 'Off-Peak is rejected.'],
      ['nineteen pounds a month', 4, 'The Off-Peak price.'],
      ['a twenty-pound joining fee', 4, 'Not the monthly cost, and it is waived.'],
      ['I used to play a lot of squash', 5, 'He no longer plays.'],
      ['It used to run at lunchtime', 7, 'The old time.'],
      ['Is that in the sports hall?', 10, 'Not on Saturdays.'],
    ],
  }),

  part({
    n: 2,
    title: 'A community garden',
    intro: 'You will hear a woman talking on local radio about a community garden.',
    speakers: [naomi],
    blocks: [
      {
        lines: `
          naomi: Thanks for having me on. I'm Naomi, and I coordinate the Hillside Community Garden, which opened three years ago on what used to be the car park behind the old railway station.
          naomi: A lot of people assume the garden was a council project, and the council has certainly been very supportive, but that's not where it came from. A few neighbours got fed up with looking at an empty, weedy site every day, and they wrote to the Gazette about it. The letter got printed, the council saw it, and within six months we had a lease. A building firm in town gave us forty tonnes of topsoil, which was incredibly generous, but by then the plans were already under way.
          naomi: Everything's done by volunteers. We've got about sixty regulars now, and what's changed most is who they are. When we started, it was nearly all retired people, which was lovely, but these days nearly half our members are mums and dads with little ones in tow. And there's still no charge to join, by the way. We'd like to keep it that way.
          naomi: It hasn't all been easy. That first summer was the driest for thirty years, and we lost a lot of seedlings. We've also had people tipping rubbish over the fence from time to time. But what really nearly finished us off was rabbits. They came in from the railway embankment every night and ate whatever we'd planted that day. In the end we had to dig a wire fence half a metre into the ground all the way round.
          naomi: People ask me what difference the garden has made, apart from looking nicer. Well, a couple of cafés on the high street now take our salad leaves and herbs every week, and that money pays for all our seeds. An estate agent told me it's pushed up house prices in the street, but I've honestly no idea whether that's true. And the primary school next door brings a class over every Friday afternoon. The head teacher told me that since they started coming, the kids' enthusiasm for anything to do with nature and how things grow has gone right up in their science lessons. We'd love to send vegetables to the hospital too, one day, but we simply don't grow enough yet.
        `,
        groups: [
          mcq([
            [
              'How did the community garden begin?',
              ['as part of a council plan', 'after residents complained in the press', 'when a company offered materials'],
              'B',
              'they wrote to the Gazette about it',
              'Neighbours wrote to the local paper; the council followed. The topsoil arrived after the plans were already under way.',
            ],
            [
              'What is the biggest change in the garden’s membership?',
              ['More young families have joined.', 'Most members are now retired.', 'Members are now asked to pay.'],
              'A',
              'nearly half our members are mums and dads with little ones in tow',
              'Retired people were the majority at the start, and there is still no charge to join.',
            ],
            [
              'What caused the garden the most serious problems?',
              ['a long period without rain', 'rubbish from outside', 'wild animals'],
              'C',
              'what really nearly finished us off was rabbits',
              'The dry summer and the rubbish were problems too, but the rabbits were the worst.',
            ],
          ]),
          choose2(
            'Which TWO benefits of the garden does Naomi mention?',
            [
              'It sells some of what it grows to local businesses.',
              'Property in the street has become more valuable.',
              'Pupils have become keener on a school subject.',
              'Fewer people drive in the neighbourhood.',
              'It provides food for a hospital.',
            ],
            ['A', 'C'],
            [
              ['a couple of cafés on the high street now take our salad leaves and herbs every week', 'The cafés’ money pays for the seeds.'],
              ["the kids' enthusiasm for anything to do with nature and how things grow has gone right up in their science lessons", 'The head teacher reports more interest in science.'],
            ],
          ),
        ],
      },
      {
        lines: `
          naomi: For anyone thinking of coming along, let me take you round the different areas, because they've all got their own personality.
          naomi: As soon as you're through the gate, you're in the herb garden. It's laid out in a big circle, and every plant was chosen for its scent rather than its looks. We worked with a local charity on the design, and it's become a real favourite with visitors who are blind or have poor eyesight. They tell us they can find their way round it just by smell.
          naomi: Behind the herbs are the vegetables. We've divided that area into small plots so a household can look after its own patch. Every one of them is taken at the moment, and there are about fifteen names ahead of you if you want one, so do get in touch sooner rather than later.
          naomi: Over to the left you'll see our fruit trees. They're still young, so the harvest is pretty small, but they're glorious in April, and that's when we have the picnic. It's become a fixture in the neighbourhood calendar; this will be the fourth.
          naomi: Right at the back, in the far corner, is the wild area. We leave it deliberately messy: long grass, heaps of logs, nettles for the butterflies. It's full of frogs and hedgehogs now. There's a small pond in the middle, though, so please make sure no youngster goes in there unless a grown-up's with them.
          naomi: Next to that is the greenhouse. We didn't buy a single piece of it. It's made entirely out of old window frames that people gave us when they were having double glazing put in. Thanks to that, we can grow tomatoes and peppers, which would never ripen outdoors here.
          naomi: And finally, along the back fence, there's the compost. Everything we cut down goes on it, and so do the peelings and coffee grounds the cafés send back to us. It's not the prettiest corner, but it's probably the most important.
        `,
        groups: [
          matching(
            'What does Naomi say about each area of the garden? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.',
            'Features',
            [
              'was built using second-hand materials',
              'currently has no space for new people',
              'was planned with people who have sight problems in mind',
              'is the setting for a yearly event',
              'is unsafe for unaccompanied children',
              'takes waste from local businesses',
              'was the first part of the garden to open',
            ],
            [
              ['the herb garden', 'C', "it's become a real favourite with visitors who are blind or have poor eyesight", 'The plants were chosen for scent, with a charity’s help, so visitors can find their way by smell.'],
              ['the vegetable area', 'B', 'Every one of them is taken at the moment', 'All plots are taken and there are about fifteen names on the list.'],
              ['the fruit trees', 'D', "that's when we have the picnic", 'The spring picnic is a fixture; this will be the fourth.'],
              ['the wild area', 'E', "please make sure no youngster goes in there unless a grown-up's with them", 'Because of the pond, children must be with an adult.'],
              ['the greenhouse', 'A', "It's made entirely out of old window frames that people gave us", 'Old donated window frames are second-hand materials.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['A lot of people assume the garden was a council project', 11, 'It began with the neighbours’ letter.'],
      ['A building firm in town gave us forty tonnes of topsoil', 11, 'This came after the plans were under way.'],
      ['it was nearly all retired people', 12, 'That was at the start.'],
      ['That first summer was the driest for thirty years', 13, 'A problem, but not the worst.'],
      ['pushed up house prices in the street', 14, 'Naomi does not know whether this is true.'],
      ['send vegetables to the hospital too, one day', 15, 'They do not grow enough yet.'],
      ['the peelings and coffee grounds the cafés send back to us', 20, 'This is the compost, which is not a question.'],
    ],
  }),

  part({
    n: 3,
    title: 'Planning a research project',
    intro: 'You will hear a student called Liam talking to his tutor, Dr Mills, about his research project on sleep and memory.',
    speakers: [liam, mills],
    blocks: [
      {
        lines: `
          mills: Come in, Liam, have a seat. So, where have you got to with the project?
          liam: Better than last time, I think. I've settled on sleep and memory in teenagers.
          mills: Teenagers? When we last spoke you were very keen on people over sixty.
          liam: I know. And I still think that'd be fascinating. But my sister's school has said they'd be happy to help, so I'd have a whole year group on the doorstep. Finding sixty-year-olds who'd give up a week would've been really hard.
          mills: That's a perfectly good reason. Practicality matters. And what have you made of the literature so far?
          liam: Well, I hadn't expected it to be so thin, honestly. A lot of the well-known studies only had about fifteen or twenty people in them. Some of the conclusions seem quite big for such small groups.
          mills: That's a fair criticism, and you could make that point in your introduction. So what will your study do differently?
          liam: The main thing is that the students will sleep at home, in their own beds. Nearly all the earlier work was done in sleep labs, and people just don't sleep normally with wires attached to their heads.
          mills: I agree that's a strength. The flip side is that you won't know what they get up to the night before: late-night films, energy drinks, whatever. You're giving up a lot of control.
          liam: Yes, I'll have to mention that as a limitation.
          mills: And how are you going to find out how long they actually sleep?
          liam: I'd originally planned to give them a diary, but apparently people are very bad at estimating that kind of thing. So the psychology department's lending me a set of wristbands. They pick up movement, and from that you can work out when someone's asleep.
          mills: Much more reliable. And the memory side?
          liam: They'll get a list of thirty words in the evening, and in the morning they write down as many as they can remember. I did think about using pictures, which might be more fun for them. But the word test's been used in loads of published studies, so I'll be able to set my figures alongside theirs.
          mills: Good, that's a sensible choice. One more thing before we look at the timetable: ethics. You're aware that most of them will be under eighteen?
          liam: Yes, so I'll need signed consent from a parent as well as from the students themselves.
        `,
        groups: [
          mcq([
            [
              'Why did Liam decide to study teenagers?',
              ['His tutor recommended them.', 'It would be easier to find participants.', 'Older people had already been studied enough.'],
              'B',
              "I'd have a whole year group on the doorstep",
              'His sister’s school has offered to help, while finding older volunteers would have been hard.',
            ],
            [
              'What surprised Liam about previous research?',
              ['how few people took part in many studies', 'how old most of the studies were', 'how long the experiments lasted'],
              'A',
              'A lot of the well-known studies only had about fifteen or twenty people in them',
              'He finds the groups small for such big conclusions.',
            ],
            [
              'What weakness does Dr Mills point out in Liam’s approach?',
              ['It will take too long to carry out.', 'It will cost more than a laboratory study.', 'He will not know how participants spend the evening.'],
              'C',
              "you won't know what they get up to the night before",
              'Sleeping at home is a strength, but he gives up control over what students do beforehand.',
            ],
            [
              'How will Liam find out how long the students sleep?',
              ['They will record it themselves.', 'A device will track their movements.', 'They will spend a night in a laboratory.'],
              'B',
              'the psychology department\'s lending me a set of wristbands',
              'He rejected diaries because people estimate their sleep badly.',
            ],
            [
              'Why has Liam chosen a word test?',
              ['The students will enjoy it more.', 'It takes less time to mark.', 'It will allow comparison with earlier work.'],
              'C',
              "I'll be able to set my figures alongside theirs",
              'Pictures might be more fun, but the word test has been used in many published studies.',
            ],
          ]),
        ],
      },
      {
        lines: `
          mills: Let's put the stages in order so you've got a clear plan.
          liam: OK. Before anything else, I'll send out information sheets explaining what the study involves, so the students and their parents can decide.
          mills: Then the forms come back, presumably.
          liam: Yes, and once I've got all the consent forms, I'll do a pilot with five volunteers. I'm sure there'll be things I haven't thought of.
          mills: There always are. People lose wristbands, forget the words are coming, that sort of thing.
          liam: After that, the main study. Everyone wears a band for seven nights in a row. I want a whole week, because one night on its own could be completely unusual. Someone might have had a party, or be ill.
          mills: Good. And the memory part comes at the end?
          liam: Yes. On the final evening they get the list, and then first thing the next morning I see how many they can remember.
          mills: Do you know yet how you'll get the words to them? On paper, or on a screen?
          liam: On paper, I think. Some of them won't have a laptop at home, and I don't want anyone left out.
          mills: And then you crunch the numbers.
          liam: Right. I'll split them into the ones who slept longest and the ones who slept least, and see if their scores differ.
          mills: Are you going to give the students anything back?
          liam: I thought I would. Everyone gets a short summary of their own results: how long they slept on average, how often they woke up. It's a way of saying thank you, and I think they'll find it interesting.
          mills: I'm sure they will. And then, of course, the writing up. Don't underestimate how long that takes.
        `,
        groups: [
          flow(
            'Stages of Liam’s study',
            limit(1),
            [
              'Families receive written [[information]] about what is involved',
              'Signed permission is collected',
              'A trial run takes place with a small group: the [[pilot]]',
              'Each participant’s rest is monitored for a [[week]]',
              'A word list is given out; recall is tested the following [[morning]]',
              'Results are analysed; each participant receives a personal [[summary]]',
            ],
            [
              ["I'll send out information sheets explaining what the study involves", 'This comes first, so families can decide.'],
              ["I'll do a pilot with five volunteers", 'The pilot comes after the consent forms are back.'],
              ['I want a whole week', 'One night on its own could be unusual.'],
              ['first thing the next morning I see how many they can remember', 'They get the list on the final evening.'],
              ['Everyone gets a short summary of their own results', 'A way of thanking the students.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['you were very keen on people over sixty', 21, 'His earlier idea.'],
      ["I'd originally planned to give them a diary", 24, 'Rejected.'],
      ['I did think about using pictures', 25, 'Rejected.'],
      ['one night on its own could be completely unusual', 28, 'The study lasts a week.'],
    ],
  }),

  part({
    n: 4,
    title: 'Building with earth',
    intro: 'You will hear part of a lecture about buildings made of earth.',
    speakers: [paul],
    blocks: [
      {
        lines: `
          paul: Good afternoon. Today I want to talk about one of the oldest building materials there is, and one that's suddenly attracting attention from architects again: earth. I'll start with how it's traditionally used, then look at why it's back in fashion, and finish with its problems and what's being done about them.
          paul: Something like a third of the world's population still lives in homes built largely of soil. People are usually surprised by that figure, because they picture earth houses as rare, or as something you'd only find in poor rural areas. But there are earth buildings in cities, and some have stood for many centuries.
          paul: Let me describe three traditional methods. The first is adobe. Mud and straw are mixed together, pressed into moulds to make blocks, and then left out to dry in the sun for several weeks. That's why you tend to find adobe in hot, dry regions. It simply doesn't work where it rains a lot.
          paul: The second method is called rammed earth. Here, slightly damp soil is poured into a frame made of two wooden boards and then compacted with a heavy tool, a few centimetres at a time. When the frame comes off, each layer is visible as a stripe, and a well-made wall can look rather like rock that's been cut through.
          paul: The third method, cob, doesn't use moulds or frames at all. Wet earth mixed with straw is piled up and shaped by hand, so the walls are often curved and very thick. In Devon, in the south-west of England, there are cob farmhouses that have been lived in for five hundred years.
          paul: So, why the renewed interest? Above all, it comes down to energy. Making cement and steel releases huge amounts of carbon dioxide, whereas earth can often be dug out of the site itself and needs hardly any processing.
          paul: There's also a practical benefit in hot climates. A thick earth wall soaks up heat during the day, so the rooms inside stay cool, and then gives it back slowly during the night. Many earth buildings get by with little or no air conditioning.
          paul: A less familiar advantage concerns moisture. Earth takes in moisture when the air is damp and releases it when the air gets dry, so the indoor humidity stays fairly constant. Some researchers think this may be helpful for people who suffer from breathing difficulties, such as asthma.
          paul: Of course, there are drawbacks. The main threat to an earth wall is water. If the base of a wall stays wet, the soil softens and the wall can slump. That's why traditional builders always set earth walls on a stone foundation and gave them a deep, overhanging roof. Builders in Devon have a saying: a cob house needs good boots and a good hat.
          paul: Earth also isn't as strong as concrete, so you won't see it used for anything tall. And in many countries the building codes simply don't mention it, which means architects face long delays and extra costs before they're allowed to use it.
          paul: Researchers are tackling some of these issues. One approach is to mix a small proportion of lime into the soil, which makes the finished wall far less likely to wash away. Engineers are also load-testing sample walls in laboratories to produce the figures that regulators ask for.
          paul: There's a cost issue too. Although the material itself is cheap, building with it is slow and needs a lot of skilled labour, and in countries where wages are high, that can make an earth house more expensive than a conventional one. So it isn't automatically the budget option people sometimes imagine.
          paul: Finally, there's something about earth that's difficult to measure. People who live in earth houses often say how peaceful they feel. Part of that is because such thick walls keep out a great deal of noise from the street. Whether earth will ever become a mainstream material again, we'll have to wait and see.
        `,
        groups: [
          notes(
            'Building with earth',
            limit(1),
            [
              '# Traditional methods',
              '# Adobe',
              '- blocks are hardened by the [[sun]]',
              '# Rammed earth',
              '- packed tightly between [[boards]]',
              '# Cob',
              '- no frame needed: built up by [[hand]]',
              '# Advantages',
              '- main reason for interest: saves [[energy]]',
              '- absorbs [[heat]] in the daytime, so less cooling required',
              '- steady humidity may benefit those with [[breathing]] problems',
              '# Disadvantages',
              '- greatest danger: [[water]], especially at ground level',
              '- too weak for [[tall]] structures',
              '- often not covered by building codes',
              '# Current research',
              '- [[lime]] is mixed in to improve resistance to rain',
              '- residents find these homes peaceful partly because of reduced [[noise]]',
            ],
            [
              ['left out to dry in the sun for several weeks', 'Adobe needs hot, dry weather.'],
              ['a frame made of two wooden boards', 'The soil is compacted between them, and the layers show.'],
              ['piled up and shaped by hand', 'Cob uses no moulds or frames.'],
              ['Above all, it comes down to energy', 'Cement and steel production releases a lot of carbon dioxide.'],
              ['A thick earth wall soaks up heat during the day', 'It releases the warmth slowly at night.'],
              ['people who suffer from breathing difficulties', 'Stable humidity may help, for example with asthma.'],
              ['The main threat to an earth wall is water', 'A wet base softens the soil.'],
              ["you won't see it used for anything tall", 'Earth is weaker than concrete.'],
              ['mix a small proportion of lime into the soil', 'The wall is less likely to wash away.'],
              ['such thick walls keep out a great deal of noise from the street', 'This is part of why residents feel peaceful.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['something you\'d only find in poor rural areas', 31, 'A mistaken assumption.'],
      ['compacted with a heavy tool', 32, 'The tool presses the soil; the frame is made of boards.'],
      ['doesn\'t use moulds or frames at all', 33, 'Cob is shaped by hand.'],
    ],
  }),
])
