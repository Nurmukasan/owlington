import type { MapSpec } from '../practice-data'
import { choose2, form, limit, matching, map, mcq, notes, part, person, test } from '../build'

const MUSEUM: MapSpec = {
  title: 'Riverside Museum, ground floor',
  description:
    'Plan of the museum ground floor, with north at the top. The main entrance, marked You are here, is in the middle of the south wall and opens into a lobby. ' +
    'North of the lobby is the large Main Hall in the centre of the building. Three rooms run down the west side of the building and three down the east side; ' +
    'the room in the south-west corner is the Shop. One more room lies at the far north end of the Main Hall, opposite the entrance. ' +
    'Letter A is the middle room on the west side. Letter B is the room in the north-west corner. Letter C is the room at the north end, opposite the entrance. ' +
    'Letter D is the room in the north-east corner. Letter E is the middle room on the east side. Letter F is the room in the south-east corner. ' +
    'Letter G is in the lobby, to the left of the entrance.',
  ground: 'floor',
  shapes: [
    { kind: 'room', x: 30, y: 320, w: 170, h: 110, label: 'Shop' },
    { kind: 'room', x: 30, y: 180, w: 170, h: 120 },
    { kind: 'room', x: 30, y: 30, w: 170, h: 130 },
    { kind: 'room', x: 220, y: 30, w: 200, h: 120 },
    { kind: 'room', x: 440, y: 30, w: 170, h: 130 },
    { kind: 'room', x: 440, y: 180, w: 170, h: 120 },
    { kind: 'room', x: 440, y: 320, w: 170, h: 110 },
    { kind: 'stage', x: 220, y: 170, w: 200, h: 180, label: 'Main Hall' },
    { kind: 'label', x: 380, y: 400, text: 'Lobby', small: true },
  ],
  points: { A: [115, 240], B: [115, 95], C: [320, 90], D: [525, 95], E: [525, 240], F: [525, 375], G: [262, 395] },
  here: [320, 410],
  hereLabel: 'ENTRANCE',
}

const sophie = person('sophie', 'Sophie', 'Booking agent', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const peter = person('peter', 'Peter', 'Caller', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')
const guide = person('guide', 'Mark', 'Museum guide', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')
const emma = person('emma', 'Emma', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const raj = person('raj', 'Raj', 'Student', 'm', 'en-GB', 'hEZploiPJinU5zriiU1l')
const lecturer = person('lecturer', 'Dr Hughes', 'Lecturer', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')

export default test('full-01', [
  part({
    n: 1,
    title: 'Booking a holiday cottage',
    intro: 'You will hear a man phoning a company that rents out holiday cottages.',
    speakers: [sophie, peter],
    blocks: [
      {
        lines: `
          sophie: Good morning, Seaview Cottages, Sophie speaking.
          peter: Oh, hello there. I'm ringing about one of the cottages on your website, for some time in July.
          sophie: Lovely. Did you have one in mind, or would you like me to suggest a few?
          peter: We'd really like Gull Cottage, the one with the blue door. My wife fell in love with the photos.
          sophie: Ah, yes, that one gets booked up very quickly. Let me just open a new enquiry. Can I take your name?
          peter: Yep, it's Peter Halloran.
          sophie: And how do you spell the surname?
          peter: H-A-L-L-O-R-A-N. || H, A, double L, O, R, A, N.
          sophie: Thanks. And what's the best number to reach you on?
          peter: Probably my mobile. It's 07812 339406. Oh, hang on, no, that's my old one, I keep giving it out. The new one's 07812 334906. || Probably my mobile. It's oh seven eight one two, three three nine, four oh six. Oh, hang on, no, that's my old one, I keep giving it out. The new one's oh seven eight one two, three three four, nine oh six.
          sophie: Got it. Now, dates. When were you hoping to come down?
          peter: The kids break up from school on the Friday, so ideally we'd drive down the next morning, Saturday the 7th.
          sophie: Let me have a look. Oh, that's a shame. Someone's got Gull that week, I'm afraid. The Saturday after, the 14th, it's completely clear, though.
          peter: Hmm. Well, I suppose a week's delay isn't the end of the world. Yes, let's go for that.
          sophie: And how long would you want it for? Most people do a week.
          peter: That was the plan. But seeing as we're starting a bit later than we'd wanted, could we stretch it to ten nights?
          sophie: There's nothing else booked in after you until the start of August, so that's no problem at all.
          peter: Brilliant.
          sophie: And it'll be how many of you?
          peter: Just three. Me, my wife and our son, who's nine.
          sophie: Lovely. And any animals coming with you? Some of our cottages don't take them.
          peter: Well, we've got a cat, but the neighbours feed her when we're away. The dog would definitely come, though, if that's allowed. He goes everywhere with us.
          sophie: That's fine. Gull is one of the ones where we're happy to have a well-behaved pet.
        `,
        groups: [
          form(
            'Seaview Cottages — booking enquiry',
            limit(1, true),
            [
              '= Cottage: Gull Cottage',
              'Name: Peter [[Halloran]]',
              'Mobile: [[07812 334906]]',
              'Arrival: Saturday [[14|14th]] July',
              'Length of stay: [[10|ten]] nights',
              'Bringing: one [[dog]]',
            ],
            [
              ['H-A-L-L-O-R-A-N', 'The surname is spelt out. “Double L” means you write both letters.'],
              ["The new one's 07812 334906", 'The first number he gives is his old one; he corrects it straight away.'],
              ['The Saturday after, the 14th', 'He wanted the 7th, but the cottage is taken that week, so he accepts the following Saturday.'],
              ['could we stretch it to ten nights', 'A week was the original plan; because they arrive later, he asks for ten nights.'],
              ['The dog would definitely come', 'The cat stays at home with the neighbours feeding her.'],
            ],
          ),
        ],
      },
      {
        lines: `
          peter: Can I ask you a few things about the place itself?
          sophie: Of course, go ahead.
          peter: In one of the pictures there's a little paved yard. Is that at the back?
          sophie: Ah, people often ask about that. That photo's actually of Puffin, next door. Gull's got a lot more room. There's a big garden behind it with a fence all the way round, so you won't have to worry about the dog running off.
          peter: Oh, even better. And we're coming by train, so we won't have the car for the first day or two. How far is it to get some groceries in?
          sophie: Well, the big supermarket's up in the town centre, but honestly that's a good twenty minutes uphill. Most guests just pop down to the little grocer's by the harbour. It's only five minutes on foot and it's got bread, milk, that sort of thing.
          peter: That'll do us. Now, sheets and towels. Do we need to bring our own?
          sophie: You can, or we can supply them. The full set, bedding and towels, is eighteen pounds per guest for the whole stay. || The full set, bedding and towels, is eighteen pounds per guest for the whole stay.
          peter: Mm. We've got plenty of beach towels, so we'll pack those. Could we have just the bedding?
          sophie: Yes. If it's just the bedding, it's £12 a head. I'll add that to the enquiry. || Yes. If it's just the bedding, it's twelve pounds a head. I'll add that to the enquiry.
          peter: Great. And my son's mad about cycling. Is there anywhere he could get hold of a bike?
          sophie: There used to be a shop on the high street, but it shut down last spring, unfortunately. Your best bet is the campsite out on the coast road. They hire them out by the day, and they've got children's sizes.
          peter: Perfect, we'll look into that. And the last thing: we probably won't arrive until about seven. Will there be anyone around?
          sophie: Our office closes at five on Saturdays, so we leave the keys at the café on the corner of Quay Street. They're open until ten. Just give your name at the counter.
          peter: That's easy enough. Thanks, Sophie, you've been really helpful.
          sophie: My pleasure. I'll send the confirmation to you by email later today, along with the deposit details.
        `,
        groups: [
          notes(
            'Gull Cottage: information',
            limit(1, true),
            [
              '- outside: an enclosed [[garden]]',
              '- closest food shop: near the [[harbour]]',
              '- sheets (no towels): £[[12]] per person',
              '- bicycles for rent at the [[campsite]]',
              '- arriving after 5 pm: collect keys from a [[café|cafe]]',
            ],
            [
              ["There's a big garden behind it with a fence all the way round", 'The paved yard in the photo belongs to the cottage next door.'],
              ["the little grocer's by the harbour", 'The supermarket is twenty minutes away in the town centre, so it is not the closest.'],
              ["If it's just the bedding, it's £12 a head", '£18 is the price with towels; they are bringing their own towels.'],
              ['the campsite out on the coast road', 'The bike shop on the high street has closed.'],
              ['we leave the keys at the café', 'The office closes at five, before they arrive.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['07812 339406', 2, 'His old number.'],
      ['Saturday the 7th', 3, 'The cottage is booked that week.'],
      ['Most people do a week', 4, 'They change the plan to ten nights.'],
      ["we've got a cat", 5, 'The cat stays at home.'],
      ["That photo's actually of Puffin", 6, 'The yard belongs to the cottage next door.'],
      ["the big supermarket's up in the town centre", 7, 'Twenty minutes away, not the closest.'],
      ['eighteen pounds per guest', 8, 'That price includes towels.'],
      ['There used to be a shop on the high street', 9, 'It has closed.'],
      ['Our office closes at five', 10, 'Keys are not collected from the office.'],
    ],
  }),

  part({
    n: 2,
    title: 'A museum reopens',
    intro: 'You will hear a guide welcoming visitors to a museum that has just reopened.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: Good morning, everyone, and welcome back to the Riverside Museum. My name's Mark, and I'll be around all day if you've got any questions. It's wonderful to see the place full of people again after such a long time.
          guide: Now, I know a lot of you have been wondering why we were shut for almost two years. Most people seem to have assumed it was because of the flooding a few winters ago, when the river came up and the basement stores were under water. That was a nasty shock, but it was all dried out and repaired within a couple of months.
          guide: What actually kept us closed was overhead. The old glass covering the Main Hall was found to be unsafe during a routine inspection, and in the end every single panel had to come out and be renewed. It's a Victorian structure, so the work had to be done very carefully, and that took far longer than any of us expected.
          guide: Of course, with the builders already here, we made some other improvements at the same time. The shop has almost doubled in size, though I must say hardly anyone seems to have noticed that. What almost everybody comments on as soon as they walk into the galleries is how different the paintings look. That's because we've put in a completely new system of lamps throughout, and the colours are now far closer to what the artists would have seen.
          guide: We'd also very much hoped to open a terrace on top of the building, with views across the river. Sadly, the money ran out, so that's still on the wish list.
          guide: A word about tickets. The permanent collection hasn't changed: you can still walk in without paying, as you always could. The temporary shows upstairs do carry a charge, I'm afraid, but youngsters under twelve go in without paying, and students and the over-sixty-fives get a reduction of about a third.
          guide: Several people have asked me about guided tours. We do two a day, one at eleven and one at three, and they're limited to twenty people, so it's worth putting your name down at the desk. And please don't wait by the front doors at tour time. It gets very crowded there, so your guide will come and collect you from just outside the shop. You can also get a coffee in the café while you wait, of course.
        `,
        groups: [
          mcq([
            [
              'Why was the museum closed for almost two years?',
              ['Water had damaged the basement.', 'The roof needed to be replaced.', 'A terrace was being added.'],
              'B',
              'every single panel had to come out and be renewed',
              'The flood damage was repaired within a couple of months. The glass covering the hall (its roof) had to be completely renewed, and that took the time.',
            ],
            [
              'What do most visitors notice first?',
              ['the improved lighting', 'the bigger shop', 'the view from the top floor'],
              'A',
              "we've put in a completely new system of lamps throughout",
              'Visitors comment on how different the paintings look because of the new lamps. Hardly anyone notices the bigger shop, and the terrace was never built.',
            ],
            [
              'Who does not have to pay to see the temporary exhibitions?',
              ['students', 'visitors over 65', 'young children'],
              'C',
              'youngsters under twelve go in without paying',
              'Students and over-65s only get a reduction. Everyone gets into the permanent collection free, but not the temporary shows.',
            ],
            [
              'Where should visitors meet for a guided tour?',
              ['at the front entrance', 'at the information desk', 'beside the shop'],
              'C',
              'your guide will come and collect you from just outside the shop',
              'People are asked not to wait by the front doors. The desk is where you book, not where you meet.',
            ],
          ]),
        ],
      },
      {
        lines: `
          guide: If you've picked up one of our new floor plans, I'll take you round the ground floor quickly. We're standing just inside the main entrance, at the bottom of the plan.
          guide: You'll probably want to get rid of heavy coats and bags first. There's no need to go any further for that: the cloakroom's right here in the lobby, on the left as you come in through the doors.
          guide: Now, if you go into the Main Hall and look over to your left, you'll see the shop in the corner nearest to us. Carry on past it, along the left-hand side of the hall, and the room after it is something we're very proud of, the new Children's Discovery Room, where everything is meant to be touched.
          guide: The room beyond that, up in the far left-hand corner, was the old library. It's been turned into offices, so I'm afraid there's nothing to see in there.
          guide: The lecture theatre is easy to find: walk straight ahead the whole length of the Main Hall, and it's the room facing you at the very end. We have free talks there on Thursday evenings.
          guide: For anyone who's been here before, the café is no longer beside the shop. It's moved to the far end of the building on the right, in the corner, which gets the afternoon sun.
          guide: Coming back down the right-hand side of the hall towards us, the room in the middle of that side is where you'll find our temporary exhibitions. The current one is photographs of the river over the last hundred years, and it's well worth a look.
          guide: And the toilets are in the corner on the right, closest to the entrance, so they're the first door you reach if you turn right out of the lobby.
          guide: Right, that's everything from me. Enjoy your visit, and do come and find me if you get lost.
        `,
        groups: [
          map(MUSEUM, [
            ['Cloakroom', 'G', "the cloakroom's right here in the lobby, on the left as you come in", 'It is in the lobby, to the left of the entrance: G.'],
            ["Children's Discovery Room", 'A', "the room after it is something we're very proud of, the new Children's Discovery Room", 'Past the shop on the left-hand side, the next room is A. B, in the far corner, is now offices.'],
            ['Lecture theatre', 'C', "it's the room facing you at the very end", 'Straight ahead the whole length of the Main Hall: C.'],
            ['Café', 'D', "It's moved to the far end of the building on the right, in the corner", 'It used to be beside the shop; now it is in the far right-hand corner: D.'],
            ['Temporary exhibitions', 'E', 'the room in the middle of that side is where you\'ll find our temporary exhibitions', 'The middle room on the right-hand side: E.'],
            ['Toilets', 'F', 'the toilets are in the corner on the right, closest to the entrance', 'The right-hand corner nearest the entrance: F.'],
          ]),
        ],
      },
    ],
    traps: [
      ['because of the flooding a few winters ago', 11, 'The flood damage was repaired quickly.'],
      ['The shop has almost doubled in size', 12, 'Hardly anyone notices it.'],
      ['students and the over-sixty-fives get a reduction', 13, 'A reduction, not free entry.'],
      ["please don't wait by the front doors", 14, 'Tours do not start there.'],
      ['was the old library', 16, 'Room B is now offices.'],
      ['the café is no longer beside the shop', 18, 'The café has moved.'],
    ],
  }),

  part({
    n: 3,
    title: 'A project on city bees',
    intro: 'You will hear two environmental science students, Emma and Raj, discussing a project on beekeeping in cities.',
    speakers: [emma, raj],
    blocks: [
      {
        lines: `
          emma: So, Raj, we really need to pin down a focus for this project. I keep coming back to beekeeping in cities. It's in the news all the time.
          raj: I'm happy with that. Did you see that piece saying the number of rooftop hives in some cities has more than doubled in ten years?
          emma: I did, but to be honest that's not what got me hooked. It was something I read last term, that urban hives can actually be more productive than rural ones. More honey from a hive on an office block than one on a farm. That seemed so unlikely that I wanted to know if it was true.
          raj: Mm, there's a logic to it, though. Parks and gardens have dozens of different plants, flowering one after another all year, while a lot of farmland is just one crop that flowers for a couple of weeks.
          emma: Right. But then I found a study saying that when too many hives go up in one area, the flowers run out, and the wild bees lose out because they're competing for the same food.
          raj: That's much more interesting. Rather than writing a guide to keeping bees on your roof, we could ask whether all these new hives are actually bad news for wild species.
          emma: Yes, that gives us an argument, not just a description. Let's go with that.
          raj: OK. Data, then. My first thought was that we could go round a few parks and count the bees.
          emma: I wondered about that, but think about what it would involve. There are something like two hundred types of wild bee in this country, and we'd have to tell them apart. Neither of us could do that reliably, and we haven't got time to learn.
          raj: Fair enough. So what instead?
          emma: I think we talk to the people who know: beekeepers, and the people who manage the parks. We could do maybe ten interviews.
          raj: And we could still do some fieldwork, just something simpler. We could record how many plants are in flower in each park at different times of year. That doesn't need an expert.
          emma: Good, I like that.
          raj: And the last thing is how we present it. Dr Patel said it's up to us, a talk or a poster.
          emma: My instinct is a talk. I'm much more comfortable speaking than designing things.
          raj: Me too, but remember what she said about the poster sessions? The examiners walk round and stop at each poster, so you end up with a much longer conversation with them than you'd get in the question time after a talk.
          emma: Oh, that's true. That could make a real difference to the mark. And I suppose we could put the park maps on it as well.
          raj: Exactly. So, poster?
          emma: Poster.
        `,
        groups: [
          mcq([
            [
              'What first made Emma interested in city beekeeping?',
              ['the increase in rooftop hives', 'a claim that city bees make more honey', 'a study of wild bees in parks'],
              'B',
              'urban hives can actually be more productive than rural ones',
              'Raj mentions the rise in rooftop hives, and the study about wild bees came later. What got Emma interested was the claim about honey yields.',
            ],
            [
              'What will the students’ project investigate?',
              ['how to keep bees successfully on buildings', 'the reasons for differences in honey production', 'the effect of city beekeeping on other species'],
              'C',
              'whether all these new hives are actually bad news for wild species',
              'They reject writing a guide to keeping bees, and the honey question is only background.',
            ],
            [
              'Why does Emma reject the idea of counting bees?',
              ['They lack the skills to identify them.', 'It would take too many visits.', 'They would need permission from the parks.'],
              'A',
              "Neither of us could do that reliably, and we haven't got time to learn",
              'They would have to tell about two hundred types apart, which neither can do.',
            ],
            [
              'Why do they decide to make a poster?',
              ['They are better at design than at speaking.', 'It allows more discussion with the examiners.', 'Their tutor advised them to.'],
              'B',
              "you end up with a much longer conversation with them than you'd get in the question time after a talk",
              'Both prefer speaking, and Dr Patel left the choice to them. The longer talk with the examiners decides it; the maps are just an extra.',
            ],
          ]),
        ],
      },
      {
        lines: `
          raj: Next job: Dr Patel's reading list. There are four sources, so shall we decide what to do with each?
          emma: Go on, then. First, the government report on pollinators.
          raj: That's the most thorough thing on the list, and it only came out last year. I think the whole project should be built on it.
          emma: Agreed. Then there's the City Beekeepers' Club website.
          raj: Hmm. It's useful for explaining how hives are set up and looked after, but they're hardly neutral, are they? They want everyone to keep bees. I'd only use it to give readers some context at the start.
          emma: Fine. What about the newspaper article on the honey festival?
          raj: I read it last night. It's really about the festival, the stalls and the cooking competition. There's nothing in it about wild bees at all. I wouldn't bother with it.
          emma: OK, it's out. And finally, the university study on wild bees in London parks.
          raj: Now, that's the one that's closest to our question, so at first I thought it should be central. But the data's twelve years old. There were maybe a third of the hives there are now.
          emma: So it can show what the situation used to be, but it can't carry the argument.
          raj: Exactly. Context, not evidence.
          emma: Right. While we're planning, can we talk about what went wrong last time? I don't want to make the same mistakes.
          raj: Definitely. For me the worst thing was the ending. We were still writing the last section at two in the morning before the deadline, and it was obvious to anyone reading it.
          emma: Yes, that was painful. This time let's get that bit drafted at least a week before. The other thing I remember is the bibliography. Half our sources were listed in a different style from the rest, and we lost marks for it.
          raj: That's right. It wasn't the length, at least. We were under the word count. And the tutor actually said our charts were the best part.
          emma: So, the conclusion and the references. Let's write those on the plan.
        `,
        groups: [
          matching(
            'What do the students decide to do with each source? Choose the correct letter, A, B or C.',
            'Decisions',
            ['use it as their main source', 'use it only for background', 'not use it at all'],
            [
              ['the government report', 'A', 'I think the whole project should be built on it', 'It is thorough and recent, so it will be the basis of the project.'],
              ["the Beekeepers' Club website", 'B', "I'd only use it to give readers some context at the start", 'It is not neutral, so it can only explain how hives work.'],
              ['the newspaper article', 'C', "I wouldn't bother with it", 'It is about the festival and says nothing about wild bees.'],
              ['the university study', 'B', 'Context, not evidence', 'It is on their topic but twelve years old, so it only shows what the situation used to be.'],
            ],
          ),
          choose2(
            'Which TWO problems from their last project do the students want to avoid?',
            ['finishing the final section too late', 'going over the word count', 'inconsistent referencing', 'unclear charts', 'choosing too broad a topic'],
            ['A', 'C'],
            [
              ['We were still writing the last section at two in the morning before the deadline', 'The ending was rushed, so this time they will draft it a week early.'],
              ['Half our sources were listed in a different style from the rest', 'They lost marks for the bibliography. Length and charts were not problems.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['the number of rooftop hives in some cities has more than doubled', 21, 'Raj’s point, not what interested Emma.'],
      ['Rather than writing a guide to keeping bees on your roof', 22, 'Rejected as the focus.'],
      ['My instinct is a talk', 24, 'They choose a poster.'],
      ['at first I thought it should be central', 28, 'The study is too old to be their main source.'],
      ["It wasn't the length, at least", 29, 'They were under the word count.'],
      ['our charts were the best part', 30, 'The charts were a strength.'],
    ],
  }),

  part({
    n: 4,
    title: 'The history of glass',
    intro: 'You will hear a lecture about the history of glass-making.',
    speakers: [lecturer],
    blocks: [
      {
        lines: `
          lecturer: Good morning, everyone. Today we're turning to a material that's so much a part of daily life that we rarely give it a second thought: glass.
          lecturer: Chemically, glass is mostly silica, in other words sand, which has been heated together with other substances until it melts and then allowed to cool without forming crystals. And it doesn't always need people to make it. When lightning hits a sandy beach, or when lava cools very rapidly, a natural glass can form. The best known is obsidian, a black volcanic glass, and long before anyone had learnt to manufacture glass, people were chipping it into blades, knives and arrowheads, because when it fractures it gives an edge sharper than steel. It was one of the earliest materials for tools anywhere in the world.
          lecturer: Deliberate glass-making seems to begin in Mesopotamia, roughly four and a half thousand years ago. And interestingly, the first objects weren't practical at all. Archaeologists have found almost nothing in the way of cups or windows from this period. What they find instead are beads, small, brightly coloured and clearly treasured as much as gemstones.
          lecturer: Hollow objects came a little later, and they were extremely laborious to produce. The craftsman would build a shape out of clay and dung, coat it in molten glass, let it harden, and then scrape the inner shape away. A single small bottle could take days. So for over a thousand years glass vessels stayed in the hands of the wealthy. They were the kind of thing a king might give to another king.
          lecturer: The turning point came in the first century BCE, somewhere on the eastern shores of the Mediterranean, when someone discovered that you could take a blob of molten glass on the end of a hollow pipe and inflate it. Suddenly a worker could produce a jug or a bowl in a matter of minutes. Prices collapsed, and glass went from luxury to everyday object. The Romans picked up the technique and spread it across their empire.
          lecturer: They were also the first to put glass in windows. But don't imagine Roman windows like ours. The panes were thick and uneven, and while they kept out the wind and let daylight in, you couldn't really see anything through them; the view was cloudy at best.
          lecturer: If we jump forward to medieval Europe, the great showpiece was stained glass. The rich reds, blues and greens were produced by stirring small quantities of metals, such as copper, cobalt or gold, into the melt. And these windows weren't just decoration: in a world where most people couldn't read, they told Bible stories in pictures.
          lecturer: In the fifteenth century the centre of the glass world was Murano, a small island in the Venetian lagoon. In 1291 the Venetian authorities had ordered every furnace out of the city itself. The official explanation was safety: Venice was a crowded city of wooden buildings, and a single furnace could start a fire that destroyed whole districts. But historians suspect another motive. On an island, the glass-makers were much easier to keep an eye on, and they were forbidden to leave the republic with their secrets.
          lecturer: Murano's great breakthrough was a glass so pure and colourless that it resembled rock crystal. And that clarity had important consequences. It allowed the Venetians to produce mirrors of a quality nobody had seen before, and for a time they were among the most expensive objects you could buy in Europe.
          lecturer: Clear glass also changed science. Spectacles had appeared in Italy in the late thirteenth century, but by the early seventeenth century people had discovered what happened when you combined two lenses. The result was the telescope, which opened up the night sky, and, shortly afterwards, the microscopes that revealed bacteria and the structure of living cells.
          lecturer: Finally, industrialisation. By the early twentieth century, machines could turn out thousands of bottles an hour. And in the 1950s a British company found a way to make perfectly flat sheets by pouring molten glass onto a bath of liquid tin, where it spreads out and cools with a mirror-smooth surface. Practically every window you look through today was made that way.
          lecturer: Next week, we'll look at what happens to glass after we've finished with it, and why it can be recycled endlessly without losing quality.
        `,
        groups: [
          notes(
            'The history of glass',
            limit(1),
            [
              '# Before glass was manufactured',
              '- obsidian from eruptions was shaped into cutting [[tools]]',
              '# Mesopotamia',
              '- earliest man-made items were decorative [[beads]]',
              '- containers were time-consuming to create, so they belonged to the [[wealthy]]',
              '# Glass-blowing (1st century BCE)',
              '- an item could now be made in [[minutes]]',
              '- Roman glazing let light through but was [[cloudy]]',
              '# Medieval Europe and Venice',
              '- colours came from adding [[metals]]',
              '- production was relocated to Murano officially to avoid [[fire]]',
              '- its transparent glass led to high-quality [[mirrors]]',
              '# Science and industry',
              '- optical instruments: first for astronomy, soon after [[microscopes]]',
              '- since the 1950s, flat panes cooled while floating on [[tin]]',
            ],
            [
              ['It was one of the earliest materials for tools anywhere in the world', 'Obsidian is a natural volcanic glass; people chipped it into blades, knives and arrowheads.'],
              ['What they find instead are beads', 'Cups and windows are mentioned only as things archaeologists do not find.'],
              ['glass vessels stayed in the hands of the wealthy', 'Each vessel took days to make, so only the rich had them.'],
              ['produce a jug or a bowl in a matter of minutes', '“Days” describes the older method, before blowing.'],
              ['the view was cloudy at best', 'The panes let daylight in, but you could not see through them clearly.'],
              ['stirring small quantities of metals', 'Copper, cobalt and gold are examples; the gap needs the general word.'],
              ['a single furnace could start a fire', 'Safety from fire was the official reason; controlling the glass-makers was a suspected second motive.'],
              ['It allowed the Venetians to produce mirrors', 'Murano’s very clear glass made top-quality mirrors possible.'],
              ['the microscopes that revealed bacteria', 'The telescope came first; microscopes followed shortly afterwards.'],
              ['onto a bath of liquid tin', 'The float process: molten glass spreads out on liquid tin and cools perfectly flat.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['almost nothing in the way of cups or windows', 32, 'The first objects were beads.'],
      ['A single small bottle could take days', 34, 'Before glass-blowing.'],
      ['such as copper, cobalt or gold', 36, 'Examples; the gap needs the general word.'],
      ['But historians suspect another motive', 37, 'Not the official reason.'],
      ['Spectacles had appeared in Italy', 39, 'Spectacles came before telescopes and microscopes.'],
    ],
  }),
])
