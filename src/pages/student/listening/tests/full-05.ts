import type { MapSpec } from '../practice-data'
import { choose2, form, limit, map, mcq, notes, part, person, test } from '../build'

const LIBRARY: MapSpec = {
  title: 'Hartley Central Library, ground floor',
  description:
    'Plan of the library ground floor, with north at the top. The main entrance, marked You are here, is in the middle of the south wall. ' +
    'Just inside the entrance is the information desk. A wide central corridor runs north from the entrance to a staircase at the north wall. ' +
    'Three rooms lie on the west side of the corridor and three on the east side. A café is in the south-east corner. ' +
    'Letter A is the room in the south-west corner. Letter B is the middle room on the west side. Letter C is the room in the north-west corner. ' +
    'Letter D is beside the staircase, to its east. Letter E is the room in the north-east corner. Letter F is the middle room on the east side. ' +
    'Letter G is in the corridor, just north of the information desk. Letter H is outside the café, along the south wall.',
  ground: 'floor',
  shapes: [
    { kind: 'room', x: 30, y: 310, w: 220, h: 120 },
    { kind: 'room', x: 30, y: 170, w: 220, h: 120 },
    { kind: 'room', x: 30, y: 30, w: 220, h: 120 },
    { kind: 'room', x: 390, y: 30, w: 220, h: 120 },
    { kind: 'room', x: 390, y: 170, w: 220, h: 120 },
    { kind: 'room', x: 390, y: 310, w: 220, h: 120, label: 'Café' },
    { kind: 'stage', x: 270, y: 30, w: 100, h: 60, label: 'Stairs' },
    { kind: 'building', x: 285, y: 330, w: 70, h: 40, label: 'Info' },
  ],
  points: { A: [140, 370], B: [140, 230], C: [140, 90], D: [345, 115], E: [500, 90], F: [500, 230], G: [320, 290], H: [470, 410] },
  here: [320, 420],
  hereLabel: 'ENTRANCE',
}

const jade = person('jade', 'Jade', 'Hotel events coordinator', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')
const paul = person('paul', 'Martin', 'Caller', 'm', 'en-GB', 'HOLINJYuuNipXUTD7z8k')
const host = person('host', 'Helen', 'Head librarian', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')
const zoe = person('zoe', 'Zoe', 'Student', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const omar = person('omar', 'Omar', 'Student', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')
const prof = person('prof', 'Professor Lang', 'Lecturer', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')

export default test('full-05', [
  part({
    n: 1,
    title: 'Booking a conference room',
    intro: 'You will hear a man phoning a hotel to book a room for a work training day.',
    speakers: [jade, paul],
    blocks: [
      {
        lines: `
          jade: Good afternoon, Willow Park Hotel, events office. This is Jade.
          paul: Oh, hello. I'm organising a day of workshops for my team, and a colleague mentioned that you hire out meeting rooms by the day.
          jade: We do. Let me take a few details and I'll see what's free. Can I have your name first?
          paul: It's Martin Thackeray.
          jade: And how do you spell your surname?
          paul: T-H-A-C-K-E-R-A-Y. || T, H, A, C, K, E, R, A, Y.
          jade: Thank you. Is this a company booking?
          paul: Yes. You might have us on your system as Northgate Insurance, because we've used you before, but we merged with another firm last spring, so the invoice needs to go to Eastbrook Insurance now.
          jade: Right, I'll put the new name. And when were you hoping to come?
          paul: Ideally the first Tuesday in March, so the 3rd. || Ideally the first Tuesday in March, so the third.
          jade: Let me look. I'm sorry, every room's taken that day; there's a medical conference on. The following day is completely free, though.
          paul: Hmm. Our trainer only works Tuesdays and Wednesdays, so it'll have to be the 4th, then. || Hmm. Our trainer only works Tuesdays and Wednesdays, so it'll have to be the fourth, then.
          jade: Lovely. How many will there be?
          paul: That's the tricky bit. There are about forty in the department, but some of them will be covering the phones. Twenty-eight have confirmed so far, and I'm waiting to hear from two more, so could you put down thirty?
          jade: Of course. In that case the Cedar Room won't work; it seats twenty-four at the most. There's the Beech Suite, but that's really meant for weddings and it's a lot more expensive. The one I'd give you is on the first floor, looking over the garden. It's called the Oak Room.
          paul: That sounds ideal. Is it the one with the big windows? I think we had a meeting there a couple of years ago.
          jade: It might have been. It was redecorated last autumn, so it'll look a bit different now, but it's still the brightest room we have.
          jade: The room's yours from eight o'clock. Most groups start at around half past nine.
          paul: Our trainer likes plenty of time to set up, so we'll be there from the moment it opens.
          jade: That's fine. And a phone number, in case anything changes?
          paul: You'd better not use my mobile; the signal in our building is terrible. Ring the office instead. It's 0161 498 2273. || You'd better not use my mobile; the signal in our building is terrible. Ring the office instead. It's oh one six one, four nine eight, two two seven three.
          jade: Thanks.
        `,
        groups: [
          form(
            'Willow Park Hotel — room booking',
            limit(1, true),
            [
              'Name: Martin [[Thackeray]]',
              'Company: [[Eastbrook]] Insurance',
              'Date: Wednesday [[4|4th]] March',
              'Number of people: [[30|thirty]]',
              'Room: the [[Oak]] Room',
              'Contact number: [[0161 498 2273|01614982273]]',
            ],
            [
              ['T-H-A-C-K-E-R-A-Y', 'The surname is spelt letter by letter.'],
              ['the invoice needs to go to Eastbrook Insurance now', 'Northgate was the old name before the merger.'],
              ["so it'll have to be the 4th, then", 'Tuesday the 3rd is fully booked, so they take the Wednesday.'],
              ['so could you put down thirty?', 'Forty in the department, twenty-eight confirmed, but he books for thirty.'],
              ["It's called the Oak Room", 'The Cedar Room is too small and the Beech Suite is for weddings.'],
              ["It's 0161 498 2273", 'The office number, not his mobile.'],
            ],
          ),
        ],
      },
      {
        lines: `
          paul: Right. What does the day rate actually cover?
          jade: The room itself, obviously, plus a projector and screen, and there's a flip chart if you'd like one. Wireless internet is included as well; some hotels charge for that, but we don't.
          paul: Good, because a lot of the session will be done on laptops. What about refreshments?
          jade: Tea and coffee come round twice, once mid-morning and once in the afternoon, with biscuits. Lunch is separate. There's a hot two-course meal in the restaurant at fifteen pounds, or a sandwich buffet brought up to the room.
          paul: And how much is the buffet?
          jade: It was eight seventy-five last year, but it's gone up, I'm afraid. It's £9.50 a head now. || It was eight seventy-five last year, but it's gone up, I'm afraid. It's nine pounds fifty a head now.
          paul: That's still the better option. Nobody wants to walk down to the restaurant and lose half an hour.
          jade: We can bring it up a little earlier or later if your timetable changes on the day. Just let the waiter know.
          jade: Shall I note any dietary requirements?
          paul: Let me check my list. Three of the group don't eat meat, and someone's written gluten here. Oh, sorry, no, that's crossed out. It's dairy she can't have.
          jade: I'll pass that on to the kitchen. Now, getting here. Our car park has only about twenty spaces, and we share them with hotel guests, so I'd really discourage people from driving.
          paul: There's a bus from the city centre, isn't there?
          jade: There is, but it only runs every hour. Most people come by train; the station's a five-minute walk.
          paul: I'll put that in the email to everyone.
          jade: And finally, the deposit: twenty per cent, within a week of booking. I'll email you a payment link this afternoon.
          paul: Perfect. Thanks very much for your help.
        `,
        groups: [
          notes(
            'Booking details',
            limit(2, true),
            [
              '- at no extra cost: projector, screen and [[wireless internet|internet]]',
              '- cold lunch option: £[[9.50|9.5]] per person',
              '- one participant must avoid [[dairy]]',
              '- recommended way to arrive: by [[train]]',
            ],
            [
              ['Wireless internet is included as well', 'Included in the day rate, like the projector and screen.'],
              ["It's £9.50 a head now", 'The buffet was £8.75 last year; the hot meal is £15.'],
              ["It's dairy she can't have", 'Gluten was crossed out; the three vegetarians are a separate note.'],
              ['Most people come by train', 'The car park is small and the bus is only hourly.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['You might have us on your system as Northgate Insurance', 2, 'The old company name.'],
      ['Ideally the first Tuesday in March', 3, 'Every room is taken that day.'],
      ['Twenty-eight have confirmed so far', 4, 'He books for thirty.'],
      ['the Cedar Room', 5, 'Too small.'],
      ["You'd better not use my mobile", 6, 'He gives the office number.'],
      ['It was eight seventy-five last year', 8, 'The old price.'],
      ["that's crossed out", 9, 'Not gluten.'],
      ['There is, but it only runs every hour', 10, 'The bus is not recommended.'],
    ],
  }),

  part({
    n: 2,
    title: 'A new central library',
    intro: 'You will hear the head librarian giving a talk to visitors at the opening of a new library.',
    speakers: [host],
    blocks: [
      {
        lines: `
          host: Good morning, everyone, and welcome to the new Hartley Central Library. I'm Helen Marsh, the head librarian, and I'm delighted to see so many of you here on our very first day.
          host: As most of you know, the old library on Castle Street served the town for almost a century. When we announced the move, a lot of people assumed it must be about to collapse. In fact, the structure was perfectly sound. The heating bills were high, I admit, but what it really lacked was room for computers and for people working together, and there was no way to add that without knocking down half the walls.
          host: Before the architects drew a single line, we asked the public what they wanted. More than two thousand residents filled in our survey. We expected them to ask for more books, and some did. Plenty of people wanted us to stay open later in the evenings too. But what came top, by a long way, was peace and quiet: somewhere people could sit and concentrate without being disturbed.
          host: You'll notice straight away how bright it is in here. Visitors tend to assume the glass roof over the corridor is there to look impressive, and I suppose it does. It doesn't actually keep the heat in particularly well. But on a sunny day we can switch off almost every lamp in the building, which makes a real difference to our electricity bill.
          host: A word about membership. It's still free to anyone who lives or works in Hartley, and that won't change. In the past you had to bring a utility bill to the desk to prove your address. These days you can fill in the form on our website, and we'll post your card to you within a week.
          host: I should also mention that the old building hasn't been sold. It's going to become an arts centre, run by the town council, and it should open next spring.
        `,
        groups: [
          mcq([
            [
              'Why did the library move to a new building?',
              ['The old building was in poor repair.', 'The old building could not accommodate new kinds of activity.', 'Running costs had become too high.'],
              'B',
              'what it really lacked was room for computers and for people working together',
              'People assumed it was about to collapse, but it was sound; the heating bills were high, but that was not the reason.',
            ],
            [
              'What did residents most want in the new library?',
              ['a larger book collection', 'extended opening times', 'somewhere silent to work'],
              'C',
              'what came top, by a long way, was peace and quiet',
              'Some asked for more books and later opening, but quiet came top.',
            ],
            [
              'The main benefit of the glass roof is that it',
              ['cuts energy use.', 'keeps the building warm.', 'gives the building a striking appearance.'],
              'A',
              'we can switch off almost every lamp in the building',
              'It looks impressive and does not keep heat in, but it saves electricity.',
            ],
            [
              'What has changed about joining the library?',
              ['There is now a fee.', 'Applicants no longer have to visit in person.', 'Only residents may join.'],
              'B',
              'These days you can fill in the form on our website',
              'Membership is still free, and people who work in the town can also join.',
            ],
          ]),
        ],
      },
      {
        lines: `
          host: Right, let me give you a quick tour from where we're standing, at the main doors, with the information desk just in front of us.
          host: If you turn left as you come in and walk to the end of that wall, the room in the corner belongs to our youngest readers. We put the children's library there so that families with buggies don't have to go far.
          host: Carry on up the corridor from there and the next door on the same side opens into the study centre. That's the quiet space everyone asked for, with individual desks, and phones have to be switched off.
          host: Beyond that, the last room on that side, tucked into the corner against the back wall, is the local history room. That's where you'll find old maps and newspapers, and our volunteers can help you trace your family tree.
          host: Directly across from local history, in the opposite corner, is the computer suite, with forty machines you can use free for an hour at a time.
          host: The room between that and the café is the meeting room. Community groups can book it without charge in the evenings. It's very popular on Tuesdays and Thursdays, so ask at the desk as early as you can.
          host: Some of you have asked about returning books when we're closed. People often look for a slot by the café entrance, where the old book bin used to stand, but that's gone. The returns machine is in the corridor, only a few steps past the information desk as you walk away from the entrance.
          host: Finally, the stairs are straight ahead of you at the far end of the corridor. If you'd rather not climb them, the lift is immediately to their right as you face them.
          host: That's everything on this floor. Please do have a wander, and the staff in the green jackets will be happy to help. There's also a free guided tour of the upper floors at eleven, starting from the bottom of the stairs.
        `,
        groups: [
          map(LIBRARY, [
            ["Children's library", 'A', 'the room in the corner belongs to our youngest readers', 'Left of the entrance, at the end of the south wall: the south-west corner, A.'],
            ['Study centre', 'B', 'the next door on the same side opens into the study centre', 'Next along on the west side: B.'],
            ['Local history room', 'C', 'tucked into the corner against the back wall, is the local history room', 'The last room on the west side, at the north wall: C.'],
            ['Meeting room', 'F', 'The room between that and the café is the meeting room', 'Between the computer suite (E) and the café: F.'],
            ['Returns machine', 'G', 'The returns machine is in the corridor, only a few steps past the information desk', 'In the corridor, just north of the desk: G. The old bin by the café (H) has gone.'],
            ['Lift', 'D', 'the lift is immediately to their right as you face them', 'Facing north, right of the stairs is east: D.'],
          ]),
        ],
      },
    ],
    traps: [
      ['a lot of people assumed it must be about to collapse', 11, 'The structure was sound.'],
      ['The heating bills were high, I admit', 11, 'Not the main reason.'],
      ['We expected them to ask for more books', 12, 'Not what came top.'],
      ["It doesn't actually keep the heat in particularly well", 13, 'Not the purpose of the roof.'],
      ['in the opposite corner, is the computer suite', 18, 'The computer suite is E.'],
      ['where the old book bin used to stand', 19, 'The returns point is no longer there.'],
    ],
  }),

  part({
    n: 3,
    title: 'A marketing case study',
    intro: 'You will hear two business students, Zoe and Omar, discussing a case study about a sportswear company.',
    speakers: [zoe, omar],
    blocks: [
      {
        lines: `
          zoe: Omar, have you had a chance to read the Strider case study? We really need to plan this presentation.
          omar: I read it twice, actually. It's a great story. A tiny firm making shoes for serious athletes, and ten years later you see them on every high street.
          zoe: What I wanted to understand was how they grew so fast. I'd assumed they'd poured money into TV adverts, but they spent almost nothing on that.
          omar: And it can't have been price. Their shoes cost more than most of the competition.
          zoe: No. What they did was hand out free pairs to people in running clubs, and those runners told everyone they knew.
          omar: Which only works if the product's good, of course. Nobody recommends shoes that fall apart.
          zoe: True. Then it all went a bit wrong when they expanded.
          omar: Some commentators blame the price of rubber going up that year, don't they?
          zoe: They do, but the figures in the appendix show that didn't make much difference. The real disaster was that shops were waiting months for stock they'd already paid for. And amazingly, the shoes themselves were as good as ever.
          omar: Yes. And then their original customers started complaining. I'd like to concentrate on that, really: how the loyal runners felt the company had stopped being theirs.
          zoe: Same here. The factory side is interesting, but it's a bit technical for a twelve-minute talk, and the stuff about which retailers they chose is mostly just lists.
          omar: Agreed. So how do you think the management dealt with the backlash?
          zoe: Bringing back the original range was clever. But I'm not sure pulling out of supermarkets completely was such a smart move. It cost them a fortune in sales.
          omar: I see why you'd say that, but I think it was the only way to win back the serious runners. In the long run it protected the brand.
          zoe: Maybe. We could present both views, I suppose.
        `,
        groups: [
          mcq([
            [
              'According to the students, Strider grew quickly mainly because of',
              ['a large advertising budget.', 'customers promoting it to others.', 'prices below its competitors.'],
              'B',
              'those runners told everyone they knew',
              'Almost nothing was spent on adverts, and the shoes cost more than most.',
            ],
            [
              'What was the main problem when the company expanded?',
              ['rising costs of materials', 'failure to meet delivery dates', 'a decline in quality'],
              'B',
              "shops were waiting months for stock they'd already paid for",
              'The rubber price made little difference, and quality stayed the same.',
            ],
            [
              'Which aspect of the case do both students want to focus on?',
              ['how the brand lost its original image', 'how the factory was managed', 'which shops sold the product'],
              'A',
              'how the loyal runners felt the company had stopped being theirs',
              'Zoe agrees (“Same here”); the factory is too technical and the retailers are just lists.',
            ],
            [
              'What does Zoe think about leaving the supermarkets?',
              ['It saved the company.', 'It was possibly an error.', 'It came too late.'],
              'B',
              "I'm not sure pulling out of supermarkets completely was such a smart move",
              'She thinks they lost too many sales; Omar disagrees.',
            ],
          ]),
        ],
      },
      {
        lines: `
          omar: Right, research. Apart from the case study, what else should we look at?
          zoe: Strider puts its yearly accounts on its website, with sales broken down year by year. That'd make a good chart.
          omar: Good. And there's a magazine that ran a series of long interviews with the woman who started it all. She talks quite openly about why she did what she did.
          zoe: Great. What about all the comments people leave on shopping sites?
          omar: I'd steer clear of those. Half of them are probably written by the company or its rivals.
          zoe: Fair enough. I did think about surveying runners at the Saturday park run, but we really haven't got time. And the course textbook has exactly one paragraph on branding, so that's no help.
          omar: Now, the marking sheet. What exactly are we being judged on?
          zoe: Let me read it out. First, presenting statistics clearly and accurately. And second, being able to weigh up whether the choices managers made were sensible.
          omar: What about teamwork? I thought that was on there.
          zoe: It is, but only for the written group report, not the talk. And there's nothing about slides this year. Last year's sheet had marks for design.
          omar: Then let's not spend hours making them pretty. There's a question session afterwards too, isn't there?
          zoe: Yes, but it says that's just for feedback; it doesn't count.
          omar: OK. Dr Aziz also wants some kind of audience activity. Any ideas?
          zoe: I thought we could put up three logos and get people to guess which company each belongs to.
          omar: It'd be fun, but it's got nothing to do with our argument. How about getting everyone to put their hands up, for or against pulling out of the supermarkets? Then do it again at the end and see if anyone's changed sides.
          zoe: Oh, I like that. Much better than splitting them into groups; that would be chaos in that tiny seminar room.
          omar: Last thing: who does what?
          zoe: We've got twelve minutes. Six minutes each, then: you take the background, and I'll take the analysis.
          omar: Done. Let's rehearse on Thursday.
        `,
        groups: [
          choose2(
            'Which TWO sources will the students use, apart from the case study?',
            ['figures published by the company', 'opinions posted by shoppers', 'conversations with the founder in the press', 'a questionnaire for local runners', 'a standard textbook'],
            ['A', 'C'],
            [
              ['Strider puts its yearly accounts on its website', 'Sales broken down by year, for a chart.'],
              ['a series of long interviews with the woman who started it all', 'Shoppers’ comments may be fake; there is no time for a survey; the textbook has one paragraph.'],
            ],
          ),
          choose2(
            'Which TWO skills will be marked in the presentation?',
            ['working as a team', 'handling numerical evidence', 'visual design', 'judging the quality of decisions', 'responding to questions'],
            ['B', 'D'],
            [
              ['presenting statistics clearly and accurately', 'The first criterion.'],
              ['being able to weigh up whether the choices managers made were sensible', 'Teamwork is for the report, design was last year, and the questions do not count.'],
            ],
          ),
          mcq([
            [
              'What audience activity will the students include?',
              ['guessing which logo belongs to which brand', 'voting on a choice the company made', 'discussing in small groups'],
              'B',
              'How about getting everyone to put their hands up, for or against pulling out of the supermarkets?',
              'The logo game is off-topic and groups would be chaos.',
            ],
            [
              'How will the students divide the presentation?',
              ['Each takes a different section for an equal time.', 'Each prepares the same number of slides.', 'Each presents the sources they read.'],
              'A',
              "you take the background, and I'll take the analysis",
              'Six minutes each, with a different part for each student.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ["I'd assumed they'd poured money into TV adverts", 21, 'They spent almost nothing on that.'],
      ['Their shoes cost more than most of the competition', 21, 'Not cheap.'],
      ['Some commentators blame the price of rubber', 22, 'Made little difference.'],
      ['the shoes themselves were as good as ever', 22, 'Quality did not fall.'],
      ["I'd steer clear of those", 25, 'Shoppers’ comments are rejected.'],
      ['but only for the written group report', 27, 'Teamwork is not marked in the talk.'],
      ['put up three logos', 29, 'Rejected.'],
    ],
  }),

  part({
    n: 4,
    title: 'Coral reefs',
    intro: 'You will hear a lecture about coral reefs and the threats they face.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: This morning I want to look at coral reefs: what they are, why they matter, and what is happening to them. I'll start with some basic biology, then look at why reefs are valuable, and finish with the threats and some possible responses.
          prof: Many people think coral is a kind of plant, or even a type of rock, and you can see why. It doesn't move, and it's hard to the touch.
          prof: In fact, a coral is an animal, a tiny creature called a polyp, which belongs to the same family as the jellyfish.
          prof: Each polyp surrounds itself with a hard casing of limestone, and over thousands of years, the casings of countless generations pile up into a reef.
          prof: Now, a reef only works because of a partnership. Living inside the polyp are microscopic algae, single-celled organisms that make food through photosynthesis.
          prof: In return for shelter, the algae hand over most of the food they produce, and that's where the coral gets the bulk of its energy. Incidentally, they're also responsible for the coral's colour.
          prof: Because the algae depend on light, reef-building corals only grow where the water is shallow and clear, generally less than fifty metres down.
          prof: They also need high temperatures, which is why the great majority of reefs lie in the tropics.
          prof: Interestingly, there are also corals in cold, deep water off Norway and Scotland, but these don't depend on algae and grow far more slowly, so they're a rather different story, and I won't say much about them today.
          prof: Reefs cover less than one per cent of the ocean floor, yet they're home to around a quarter of all marine species. That's why they're often called the rainforests of the sea.
          prof: They also matter a great deal to people. A reef acts as a natural barrier, breaking the force of waves before they reach the coast.
          prof: And in many countries, reefs support two major industries, fishing and tourism, which together employ millions.
          prof: Some economists have tried to put a figure on all this, and their estimates run into hundreds of billions of dollars a year, although I'd treat such numbers with some caution.
          prof: So, to the threats. By far the most serious is rising sea temperature. When the water stays too warm for too long, the polyp expels its algae, and without them it turns white. We call this bleaching.
          prof: Mass bleaching used to be rare. The first big events were recorded in the nineteen-eighties, but now they happen every few years, which gives reefs very little time to recover in between.
          prof: A bleached coral isn't dead yet, but if the heat doesn't ease within a few weeks, it will starve.
          prof: A second threat is acidification. As the sea absorbs carbon dioxide from the atmosphere, it becomes more acidic, and corals find it harder to build their skeletons.
          prof: There are local problems too. Soil washed off farmland makes the water cloudy, which blocks sunlight, and fertilisers encourage seaweed, which competes with coral for space.
          prof: What can be done? One promising approach is known as coral gardening.
          prof: Fragments are raised on underwater racks that look rather like trees, and then planted out on damaged reefs.
          prof: Researchers are also searching for heat-tolerant corals. Some reefs in the Red Sea survive temperatures that would kill corals elsewhere, and the hope is that these could be bred and used to restore other sites.
          prof: There are other ideas too, some of them quite controversial, such as shading reefs with a thin film on the surface of the water, or spraying sea water into the air to make clouds brighter. So far these have only been tested on a small scale.
          prof: But the scientists involved are quite open about the limits of all this. Restoration can buy time; only cutting emissions will save reefs in the long run.
          prof: For next week, please read the article on the Great Barrier Reef surveys, and think about how we actually measure the health of a reef.
        `,
        groups: [
          notes(
            'Coral reefs',
            limit(1),
            [
              '# Biology',
              '- coral’s closest relatives: [[jellyfish]]',
              '- outer case formed from [[limestone]]',
              '- polyp’s main [[energy]] source: tiny algae living inside it',
              '- conditions needed: warm, not deep, and [[clear]]',
              '# Importance',
              '- house about a [[quarter]] of sea life',
              '- shield shorelines by weakening [[waves]]',
              '# Threats',
              '- after losing its partners, the polyp may [[starve]]',
              '- acidity interferes with the growth of [[skeletons]]',
              '- earth running off fields reduces the [[sunlight]] reaching corals',
              '# Solutions',
              '- coral gardening: young pieces hung on frames resembling [[trees]]',
            ],
            [
              ['which belongs to the same family as the jellyfish', 'A polyp is an animal, not a plant or a rock.'],
              ['a hard casing of limestone', 'Each polyp builds its own casing.'],
              ["that's where the coral gets the bulk of its energy", 'The algae hand over most of the food they make.'],
              ['only grow where the water is shallow and clear', 'The algae need light.'],
              ['around a quarter of all marine species', 'Reefs cover less than one per cent of the ocean floor.'],
              ['breaking the force of waves before they reach the coast', 'A natural barrier.'],
              ['it will starve', 'A bleached coral has lost its algae; it is not dead yet.'],
              ['corals find it harder to build their skeletons', 'More acidic water from absorbed carbon dioxide.'],
              ['makes the water cloudy, which blocks sunlight', 'Soil washed off farmland.'],
              ['Fragments are raised on underwater racks that look rather like trees', 'Then planted out on damaged reefs.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Many people think coral is a kind of plant', 31, 'It is an animal.'],
      ["they're also responsible for the coral's colour", 33, 'Colour is extra; the question is about energy.'],
      ["A bleached coral isn't dead yet", 37, 'It starves if the heat continues.'],
      ['fertilisers encourage seaweed', 39, 'Seaweed competes for space; soil blocks the light.'],
    ],
  }),
])
