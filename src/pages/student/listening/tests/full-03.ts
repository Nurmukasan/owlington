import type { MapSpec } from '../practice-data'
import { choose2, limit, map, matching, mcq, notes, part, person, test } from '../build'

const ISLAND: MapSpec = {
  title: 'Gull Island',
  description:
    'Map of Gull Island, with north at the top. The ferry jetty, marked You are here, is in the middle of the south coast. A path runs north from the jetty to a farmhouse in the centre of the island. ' +
    'A lighthouse stands on the far north-east point. A large lake fills the north-west of the island, and a wood covers the south-west. Sandy beaches run along the east coast. ' +
    'Letter A is at the southern edge of the wood, west of the jetty. Letter B is on the eastern shore of the lake. Letter C is at the north end of the path, just past the farmhouse. ' +
    'Letter D is beside the lighthouse. Letter E is on the east coast, on the beach. Letter F is just east of the jetty, on the south coast. Letter G is next to the farmhouse, on its west side. Letter H is in the middle of the wood.',
  shapes: [
    { kind: 'water', x: 40, y: 40, w: 220, h: 150, round: true, label: 'Lake' },
    { kind: 'trees', x: 40, y: 250, w: 200, h: 170, label: 'Wood' },
    { kind: 'sand', x: 540, y: 140, w: 70, h: 240, label: 'Beach' },
    { kind: 'path', d: 'M320 430 V 150' },
    { kind: 'path', d: 'M320 150 C 400 120, 480 90, 560 70' },
    { kind: 'building', x: 290, y: 200, w: 70, h: 50, label: 'Farm' },
    { kind: 'building', x: 560, y: 40, w: 40, h: 50, label: 'Light-\nhouse' },
    { kind: 'label', x: 320, y: 455, text: 'Jetty', small: true },
  ],
  points: { A: [205, 410], B: [280, 120], C: [320, 125], D: [505, 105], E: [575, 300], F: [400, 425], G: [255, 225], H: [100, 385] },
  here: [320, 400],
  hereLabel: 'JETTY',
}

const clerk = person('clerk', 'Rob', 'Lost property clerk', 'm', 'en-AU', 'bnkqMLCB8HHkYK9Gd6Xj')
const lucy = person('lucy', 'Lucy', 'Caller', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const warden = person('warden', 'Gareth', 'Island warden', 'm', 'en-GB', 'JBFqnCBsd6RMkjVDRZzb')
const hannah = person('hannah', 'Hannah', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const ben = person('ben', 'Ben', 'Student', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')
const oli = person('oli', 'Dr Fletcher', 'Lecturer', 'm', 'en-GB', '1P9lzrAhggxzcHA9jcDZ')

export default test('full-03', [
  part({
    n: 1,
    title: 'A lost bag',
    intro: 'You will hear a woman phoning the lost property office at a railway station.',
    speakers: [clerk, lucy],
    blocks: [
      {
        lines: `
          clerk: Lost property, Central Station, Rob speaking.
          lucy: Oh, hi. I'm calling because I left a bag on one of your trains yesterday, and I'm really hoping someone's handed it in.
          clerk: Well, let's see what we can do. I'll need to fill in a report first. Do you remember which service you were on?
          lucy: It was the Oxford train. I got here at about half eleven, so it must have been the 10.40. I remember running for it and thinking I'd only just make it. || It was the Oxford train. I got here at about half eleven, so it must have been the ten forty. I remember running for it and thinking I'd only just make it.
          clerk: And do you know which carriage you were in? It sometimes helps the cleaners.
          lucy: Somewhere near the front, I think. It was the quiet coach, because I remember someone being told off for talking on the phone.
          clerk: That's useful. Bags left in the quiet coach usually get found pretty quickly, because there are fewer people moving around.
          clerk: OK. And what sort of bag is it?
          lucy: It's one of those little rucksacks, you know, a small backpack, not a proper hiking one.
          clerk: Colour?
          lucy: Dark green. And it's got a brown leather strap across the front pocket, which is a bit unusual. That's probably the easiest way to spot it.
          clerk: That's helpful. Is there anything on it with your name?
          lucy: Yes, there's a luggage label tied to the top. It says Lucy Penrose.
          clerk: How do you spell your surname?
          lucy: P-E-N-R-O-S-E. || P, E, N, R, O, S, E.
          clerk: Thanks. And can you tell me what was in it?
          lucy: Let me think. Not my laptop, thank goodness. I'd taken that out to work on the train. There was a novel I'd just started, my reading glasses in a red case, and my camera, which is what I'm really upset about.
          clerk: Is it a valuable one?
          lucy: Not especially, but it's got every photo from my holiday in Scotland on it, and I hadn't backed them up.
          clerk: Ah, that's a shame. Anything else at all?
          lucy: Oh, yes, a scarf. A blue woollen one. I thought there was an umbrella too, but actually, now I think about it, I'm pretty sure that's at home in the hall.
          clerk: OK, I'll leave the umbrella off, then. If something turns up that isn't yours, it just slows things down.
          lucy: Is it likely to have been handed in, do you think? I've heard people say things just disappear on trains.
          clerk: You'd be surprised. Most things do turn up, especially bags. People are more honest than you'd think, and the cleaning staff check every carriage at the end of the line. Valuables like phones go missing more often, but a bag full of books and clothes isn't much use to anyone else.
        `,
        groups: [
          notes(
            'Lost property report',
            limit(2, true),
            [
              '# Journey',
              'Departed from Oxford at [[10.40|10:40]]',
              '# Description of bag',
              'Kind: small [[backpack]]',
              'Easy to recognise by its [[strap]]',
              'Name on tag: Lucy [[Penrose]]',
              '# Contents',
              'a book, glasses (red case), a [[camera]] and a woollen [[scarf]]',
            ],
            [
              ['so it must have been the 10.40', 'Half past eleven is when she arrived, not when the train left Oxford.'],
              ['a small backpack', 'She says it is not a hiking rucksack, just a small backpack.'],
              ["it's got a brown leather strap across the front pocket", 'The strap is the easiest way to recognise it.'],
              ['P-E-N-R-O-S-E', 'The surname is spelt letter by letter.'],
              ['and my camera', 'Her laptop was not in the bag.'],
              ['a scarf. A blue woollen one', 'The umbrella is left off: she thinks it is at home.'],
            ],
          ),
        ],
      },
      {
        lines: `
          clerk: Right, I'm looking on the system now. Nothing matching yet, I'm afraid, but bags from the Oxford line usually take a day or two to get to us, so don't give up.
          lucy: OK. Should I ring again tomorrow?
          clerk: No need. Let me take a number and we'll call you if it arrives.
          lucy: It's 0161 496 0723. || It's oh one six one, four nine six, oh seven two three.
          clerk: Great. If it does come in, you can pick it up from this office. We're here from seven in the morning till eight at night, Monday to Saturday. Sunday we shut early, at 4. || Great. If it does come in, you can pick it up from this office. We're here from seven in the morning till eight at night, Monday to Saturday. Sunday we shut early, at four.
          lucy: And is there a fee?
          clerk: There's a handling charge of three pounds an item. We can post things out, too, but then there's the postage on top.
          lucy: Oh, I'll come in. I work five minutes away. Is there anything I need to bring?
          clerk: We'll need to see some ID with your photo on. Most people bring a passport, but if you'd rather not carry that around, a driving licence is fine.
          lucy: I'll bring that, then. I never carry my passport.
          clerk: And you'll need your reference. Have you got a pen?
          lucy: Yes, go ahead.
          clerk: It's LP 3847. || It's L, P, three eight four seven.
          lucy: Lovely. Thanks so much for your help.
          clerk: No problem. Fingers crossed it turns up.
          lucy: One more thing. If it doesn't come in, is there anyone else I should contact?
          clerk: The train company has its own office at the other end of the line, so it's worth giving them a ring as well. But give it a few days first. We get most things eventually.
        `,
        groups: [
          notes(
            'Collecting the bag',
            limit(2, true),
            [
              'Contact number: [[0161 496 0723]]',
              'Sunday closing time: [[4|4 pm]] pm',
              'Charge: £3 per item',
              'ID with photo, e.g. [[driving licence|driving license]]',
              'Reference: [[LP 3847|LP3847]]',
            ],
            [
              ["It's 0161 496 0723", 'All eleven digits are needed; spaces do not matter.'],
              ['Sunday we shut early, at 4', 'On other days the office is open until eight.'],
              ['a driving licence is fine', 'She will not bring her passport.'],
              ["It's LP 3847", 'Letters and numbers together make the reference.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['I got here at about half eleven', 1, 'When she arrived, not when the train left.'],
      ['not a proper hiking one', 2, 'It is a small backpack.'],
      ['Not my laptop', 5, 'She had taken the laptop out.'],
      ['I thought there was an umbrella too', 6, 'It is at home.'],
      ['from seven in the morning till eight at night', 8, 'Monday to Saturday hours.'],
      ['Most people bring a passport', 9, 'She will bring her driving licence.'],
    ],
  }),

  part({
    n: 2,
    title: 'A volunteer week on Gull Island',
    intro: 'You will hear a warden talking to volunteers who have just arrived on an island nature reserve.',
    speakers: [warden],
    blocks: [
      {
        lines: `
          warden: Morning, everyone, and welcome to Gull Island. I'm Gareth, I'm the warden, and I'll be working alongside you all week.
          warden: Just a bit of history first. People farmed this island for something like two hundred years, but it was never an easy life, and the last family packed up and left in the nineteen sixties. For the next two decades nobody really knew what to do with the place. Then a wildlife charity raised the money and took it over, and that's when it became a reserve. It's now one of the most important breeding sites for seabirds anywhere on this coast.
          warden: Now, I know from your application forms that a lot of you are hoping to spend the week with binoculars, counting birds. You will get some of that, I promise, especially in the evenings. But what really can't wait any longer is the stonework. The walls that divide up the old fields are falling apart. While the farm had sheep, they kept the grass and the brambles down, but since they went, roots have been pushing between the stones and whole sections are collapsing.
          warden: A few rules, which I'm afraid are non-negotiable. In May and June, please keep to the marked paths at all times. Most of our seabirds don't build nests in trees; they lay their eggs in a shallow scrape in the grass, and they're so well camouflaged that you could step on one without ever knowing it was there.
          warden: No fires anywhere, not even on the beach. The tap water in the farmhouse comes from our own spring and it's perfectly safe, but the lake is a different matter, so please don't drink from it, however clear it looks.
          warden: Oh, and there's no mobile signal on most of the island, so if you need to make a call, the best spot is up by the lighthouse. There's also a radio in the farmhouse for emergencies.
          warden: We all eat together in the farmhouse kitchen, and everyone takes a turn at cooking. There's a rota pinned up by the door, so have a look at it when you get up so you know whether it's your day.
        `,
        groups: [
          mcq([
            [
              'When did the island become a nature reserve?',
              ['about two hundred years ago', 'in the 1960s', 'once the island had been empty for a generation'],
              'C',
              'For the next two decades nobody really knew what to do with the place',
              'The last family left in the 1960s; the charity took it over two decades later.',
            ],
            [
              'What is the most urgent task for the volunteers?',
              ['recording bird numbers', 'rebuilding field boundaries', 'clearing brambles'],
              'B',
              'But what really can\'t wait any longer is the stonework',
              'Bird counting will happen “in the evenings”, but the collapsing walls cannot wait.',
            ],
            [
              'Why must volunteers avoid walking off the paths in early summer?',
              ['Eggs on the ground are hard to see.', 'The paths are safer for walkers.', 'Rare plants grow beside them.'],
              'A',
              "they're so well camouflaged that you could step on one without ever knowing it was there",
              'The birds lay eggs in the grass, not in trees.',
            ],
          ]),
        ],
      },
      {
        lines: `
          warden: Right, you should all have a map. We're standing on the jetty, where the ferry comes in, at the bottom of the island.
          warden: Look east along the shore, so to your right, and you'll see a little wooden hut, about a hundred metres away. That's where you'll pick up your gloves and tools every morning.
          warden: The main track runs straight up the middle of the island to the farmhouse, which is where you'll be sleeping. On the west side of the house there's an old walled garden with a picnic table, and that's our meeting point. We'll gather there at eight every morning.
          warden: If you keep going on the track beyond the farmhouse, just before it bends off to the right towards the lighthouse, there's a wooden shelter with slits in the walls. That's the bird hide, and from there you can watch the cliffs without the birds knowing you're there.
          warden: Over to the west is the lake. On the side nearest the farmhouse, there's a small wooden platform at the water's edge. That's where we take our water samples every Thursday, so please don't use it for swimming.
          warden: The lighthouse is closed to the public, but just beside it there's a small weather station, and one of your evening jobs will be to note down the readings.
          warden: In the south-west corner of the island there's a wood. Some of you have asked about camping in there; I'm afraid it's not permitted. But right on the edge of the wood, at the end nearest the shore, is the compost toilet. It's the only one outside the farmhouse, so it's worth knowing where it is.
          warden: Finally, the east coast. That's where the seals come up onto the sand to rest. About halfway along the beach there's a viewing point with some boards explaining their behaviour. Please stay at least fifty metres from the animals.
        `,
        groups: [
          map(ISLAND, [
            ['Tool store', 'F', "you'll see a little wooden hut, about a hundred metres away", 'East of the jetty along the shore: F.'],
            ['Meeting point', 'G', "On the west side of the house there's an old walled garden with a picnic table", 'Beside the farmhouse, on its west side: G.'],
            ['Bird hide', 'C', 'just before it bends off to the right towards the lighthouse', 'At the end of the track, past the farmhouse: C.'],
            ['Water sampling platform', 'B', "On the side nearest the farmhouse, there's a small wooden platform at the water's edge", 'The lake’s east shore faces the farmhouse: B.'],
            ['Weather station', 'D', "just beside it there's a small weather station", 'Next to the lighthouse: D.'],
            ['Compost toilet', 'A', 'right on the edge of the wood, at the end nearest the shore', 'The southern edge of the wood: A. Camping in the wood (H) is not allowed.'],
            ['Seal viewing point', 'E', "About halfway along the beach there's a viewing point", 'Halfway along the east-coast beach: E.'],
          ]),
        ],
      },
    ],
    traps: [
      ['the last family packed up and left in the nineteen sixties', 11, 'The reserve came two decades later.'],
      ['hoping to spend the week with binoculars, counting birds', 12, 'Only in the evenings.'],
      ["Most of our seabirds don't build nests in trees", 13, 'The eggs are on the ground.'],
      ['Some of you have asked about camping in there', 19, 'Camping is not allowed; H is not used.'],
    ],
  }),

  part({
    n: 3,
    title: 'A presentation on the bicycle',
    intro: 'You will hear two design students, Hannah and Ben, discussing a presentation they are preparing on the history of the bicycle.',
    speakers: [hannah, ben],
    blocks: [
      {
        lines: `
          hannah: Ben, did you get a chance to read through what I sent you about the early bicycles?
          ben: I did. I had no idea the very first ones didn't even have pedals. You just sat on it and pushed off the ground with your feet, like a child's balance bike.
          hannah: Mad, isn't it? I thought we could open with a picture of one and ask everyone how they think you rode it.
          ben: Yeah, that'd get people's attention. So, content. We've only got fifteen minutes, so we can't do everything. What do you see as the main points?
          hannah: Well, for me the big story is the eighteen nineties, when suddenly everyone wanted one. And it wasn't really about getting from A to B. For women especially, it was the first time they could go wherever they liked without a chaperone or a horse and carriage.
          ben: Definitely include that. And it had a knock-on effect on what women wore, didn't it? Long skirts and cycling don't really go together.
          hannah: Exactly, that's when you get the first divided skirts and shorter hemlines. There were cartoons in the papers about it.
          ben: Some people claim the bike took horses off the streets, but I'm not convinced. Cars did that, really, twenty years later.
          hannah: True, let's not go there. What about the penny-farthing, with the giant front wheel? People were always falling off those.
          ben: I think the safety story has to stay in, because it explains why the design changed. But I'd happily drop all the racing material I found. Some of it's great, but it's a separate subject really.
          hannah: Fair enough. What about frames? You said you'd found loads on materials.
          ben: I have, from wood through to steel and then aluminium and carbon fibre. But honestly, the chemistry behind it would send most people to sleep. I'll just give the headlines and move on.
          hannah: Good. And should we finish with the future?
          ben: Probably. E-bikes are the obvious thing. And maybe the city hire schemes.
          hannah: I'd keep it to e-bikes. The hire schemes are more about town planning than design.
          ben: That's fair. Although we could mention them in one sentence at the end, if there's time.
          hannah: Let's see how long the rest takes first. My guess is we'll be struggling to fit everything in as it is.
        `,
        groups: [
          choose2(
            'Which TWO effects of the bicycle in the 1890s will the students include?',
            [
              'Women could travel more independently.',
              'There were fewer horses on city streets.',
              'Fashions changed.',
              'Railways lost passengers.',
              'New factory jobs were created.',
            ],
            ['A', 'C'],
            [
              ['it was the first time they could go wherever they liked without a chaperone or a horse and carriage', 'For women, the bicycle meant independence.'],
              ["that's when you get the first divided skirts and shorter hemlines", 'Clothing changed because of cycling.'],
            ],
          ),
          choose2(
            'Which TWO topics do the students decide to omit or deal with briefly?',
            ['bicycles with no pedals', 'competitive cycling', 'accidents on early bicycles', 'the science of frame materials', 'electric bicycles'],
            ['B', 'D'],
            [
              ["I'd happily drop all the racing material I found", 'Racing is a separate subject.'],
              ["I'll just give the headlines and move on", 'The chemistry of frame materials will be kept short.'],
            ],
          ),
        ],
      },
      {
        lines: `
          ben: OK, we'd better split the sections up. Shall we just go through them in order?
          hannah: Fine. The intro with the picture of the old bike. You found that picture, so I think that's got to be you.
          ben: Fair enough, I don't mind starting.
          hannah: Then the social history. I've done most of the reading on that, so I'll present it.
          ben: Great. Then the design changes. There are about six different models to get through.
          hannah: What if we alternate? You do one model, I do the next. It'd stop it getting monotonous.
          ben: I like that. And the materials section, I've basically written already.
          hannah: That's yours, then. Now, the e-bike part. I'm a bit worried about that one, because neither of us really understands the motors.
          ben: Could we ask Dr Lewis to find an engineering student to come and talk for a couple of minutes?
          hannah: Hmm, I'd rather we didn't rely on someone else. Let me spend this week reading up on it. If I get stuck, I'll shout.
          ben: OK, if you're sure.
          hannah: And the conclusion?
          ben: I think we should write that between us right at the end, once we know what we've actually ended up saying.
          hannah: Agreed. Shall we meet on Thursday to rehearse?
          ben: Thursday's good. Shall we book one of the seminar rooms so we can practise with the projector?
          hannah: Good idea. Last time the laptop wouldn't connect and we lost ten minutes. I'll email the office this afternoon.
          ben: And let's time ourselves properly. Fifteen minutes goes much faster than you think, and Dr Lewis cuts people off if they run over.
          hannah: Yes, I remember. Poor Sam's group didn't even get to their conclusion.
        `,
        groups: [
          matching(
            'Who will present each section? Choose the correct letter, A, B or C.',
            'Presenters',
            ['Hannah', 'Ben', 'both Hannah and Ben'],
            [
              ['the introduction', 'B', "I don't mind starting", 'Ben found the picture, so he will open.'],
              ['social history', 'A', "I'll present it", 'Hannah has done most of the reading.'],
              ['design changes', 'C', 'What if we alternate?', 'They will take turns with each model.'],
              ['materials', 'B', "That's yours, then", 'Ben has already written this section.'],
              ['electric bikes', 'A', 'Let me spend this week reading up on it', 'Ben suggests an engineering student, but Hannah prefers to do it herself.'],
              ['the conclusion', 'C', 'we should write that between us right at the end', 'They will write it together.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Some people claim the bike took horses off the streets', 21, 'Ben does not accept this, and they leave it out.'],
      ['the safety story has to stay in', 23, 'Safety is kept.'],
      ['And maybe the city hire schemes', 24, 'The hire schemes are dropped, but they were not one of the options.'],
      ['Could we ask Dr Lewis to find an engineering student', 29, 'Hannah will do it herself.'],
    ],
  }),

  part({
    n: 4,
    title: 'The sense of smell',
    intro: 'You will hear part of a lecture about the human sense of smell.',
    speakers: [oli],
    blocks: [
      {
        lines: `
          oli: Today I want to talk about what is probably the most neglected of our senses, and that's smell. Ask people which sense they'd give up if they had to, and smell is almost always the first to go. By the end of this session, I hope you'll think that's a mistake.
          oli: For most of the twentieth century, scientists assumed that humans had a rather feeble sense of smell compared with other mammals. You'll still see it stated in textbooks that we can distinguish about ten thousand odours.
          oli: Nobody seems to know where that number came from. When a team in New York tested it properly in 2014, using carefully controlled mixtures of chemicals, they concluded that the average person can, in principle, discriminate more than a trillion of them. That estimate has been challenged, but even the critics agree the old number was far too low.
          oli: So how does the system work? When you breathe in, airborne molecules reach a small patch of tissue at the very top of the nasal cavity.
          oli: That tissue contains several million specialised nerve cells, and on the surface of each one are receptors, proteins that bind to particular molecules.
          oli: We have about four hundred types of these receptors, which isn't many. The trick is that a single odour activates a whole set of them at once, and the brain reads the overall pattern, rather in the way you'd recognise a musical chord rather than the individual notes.
          oli: What makes this sense unusual is the route the signals take. Information from the eyes and ears passes through a kind of relay station in the brain before it reaches anywhere else. Signals from the nose skip that step and go straight to regions that handle emotion and memory.
          oli: That's probably why a particular smell, a certain soap or a grandmother's kitchen, can transport you back decades in a fraction of a second.
          oli: It's also far more important for eating than most people realise. The tongue on its own registers only a handful of basic tastes: sweet, sour, salty, bitter and savoury. Everything else, the difference between a strawberry and a raspberry, say, comes from molecules travelling up the back of the throat to the nose. It's the reason food seems so dull when you've got a cold. In other words, much of what we call flavour is really smell.
          oli: Our ability changes across our lifetime. It peaks somewhere between our thirties and sixties and then starts to fall away. Smoking makes that deterioration considerably faster, and there's also a small but consistent difference between the sexes, with women tending to outperform men, although nobody is entirely sure why.
          oli: Loss of smell became a much more widely discussed problem during the recent pandemic, when millions of people suddenly couldn't smell anything, in some cases for many months. Patients describe meals becoming joyless and say they feel cut off from people, and a significant number become depressed.
          oli: There's also a safety dimension. Someone who can't smell won't notice a gas leak, food that's gone off, or smoke from a fire in another room.
          oli: As for treatment, one approach with promising results is what's called smell training. Patients are given four strongly scented oils, typically rose, lemon, clove and eucalyptus, and they sniff each one carefully, twice a day, for several months. A good proportion improve, though we can't yet be sure how many would have recovered anyway.
          oli: It's worth adding that some people are born without any sense of smell at all, a condition known as anosmia. Many of them don't realise anything is missing until they're teenagers, because you can't miss something you've never experienced.
          oli: Finally, there's growing interest in smell as an early warning. In certain neurological conditions, such as Parkinson's disease, the ability to detect odours often fades years before any problems with movement appear. So a cheap, quick test of this sense might eventually become a routine tool in diagnosis.
        `,
        groups: [
          notes(
            'The sense of smell',
            limit(1),
            [
              '# Research',
              '- earlier belief: about 10,000 different smells',
              '- 2014 study: perhaps over a [[trillion]]',
              '# How smell works',
              '- detectors are located on [[nerve]] cells',
              '- smells are identified by their [[pattern]] of signals',
              '- signals go directly to areas dealing with feelings and [[memory]]',
              '- eating: what we perceive as [[flavour|flavor]] is largely a matter of aroma',
              '# Changes and loss',
              '- decline in later life is accelerated by [[smoking]]',
              '- people without the sense may become [[depressed]]',
              '- danger of missing [[smoke]], gas or spoiled food',
              '# Treatment and diagnosis',
              '- therapy involves daily exposure to aromas, e.g. [[eucalyptus]]',
              '- testing for loss may assist medical [[diagnosis]] in future',
            ],
            [
              ['more than a trillion of them', 'The 10,000 figure had no real basis.'],
              ['several million specialised nerve cells', 'The receptors are on the surface of these cells.'],
              ['the brain reads the overall pattern', 'Like recognising a chord rather than single notes.'],
              ['regions that handle emotion and memory', 'This is why smells bring back the past so quickly.'],
              ['much of what we call flavour is really smell', 'The tongue registers only five basic tastes.'],
              ['Smoking makes that deterioration considerably faster', 'It speeds up the decline after the sixties.'],
              ['a significant number become depressed', 'Meals become joyless and people feel cut off.'],
              ['smoke from a fire in another room', 'A safety risk for people who cannot smell.'],
              ['rose, lemon, clove and eucalyptus', 'Four strongly scented oils are used.'],
              ['a routine tool in diagnosis', 'Loss of smell can appear years before other symptoms.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['we can distinguish about ten thousand odours', 31, 'The old figure.'],
      ['passes through a kind of relay station', 34, 'Smell skips this step.'],
      ['with women tending to outperform men', 36, 'A difference between the sexes, not what speeds the decline.'],
    ],
  }),
])
