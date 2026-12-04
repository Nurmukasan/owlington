import type { MapSpec } from '../practice-data'
import { choose2, form, limit, map, matching, mcq, notes, part, person, table, test } from '../build'

const FARM: MapSpec = {
  title: 'Willowbrook Farm open day',
  description:
    'Map of a farm, with north at the top. The car park, marked You are here, is in the south-west corner. A farm track runs east from the car park along the south of the map, then turns north up the east side. ' +
    'The farmhouse is in the centre of the map. A large barn stands north of the farmhouse. An orchard covers the north-west corner. A stream runs from north to south through the middle of the map, west of the farmhouse, with a small bridge across it. ' +
    'Fields fill the east side. ' +
    'Letter A is beside the car park, on its north side. Letter B is in the orchard. Letter C is inside the barn. Letter D is at the bridge over the stream. ' +
    'Letter E is beside the farmhouse, on its east side. Letter F is in the north-east field. Letter G is at the bend where the track turns north, in the south-east corner. Letter H is on the stream bank, north of the bridge.',
  shapes: [
    { kind: 'parking', x: 30, y: 350, w: 130, h: 80, label: 'P' },
    { kind: 'trees', x: 30, y: 30, w: 170, h: 150, label: 'Orchard' },
    { kind: 'river', d: 'M240 20 C 220 140, 260 260, 235 450' },
    { kind: 'building', x: 300, y: 220, w: 110, h: 70, label: 'Farmhouse' },
    { kind: 'building', x: 290, y: 60, w: 130, h: 90, label: 'Barn' },
    { kind: 'field', x: 470, y: 30, w: 140, h: 160 },
    { kind: 'field', x: 470, y: 210, w: 140, h: 150 },
    { kind: 'road', d: 'M160 400 H 600 V 30' },
    { kind: 'path', d: 'M200 300 H 300' },
  ],
  points: { A: [95, 330], B: [75, 148], C: [385, 135], D: [240, 300], E: [440, 255], F: [540, 110], G: [580, 420], H: [230, 190] },
  here: [95, 395],
  hereLabel: 'CAR PARK',
}

const club = person('club', 'Ellie', 'Club manager', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const mark = person('mark', 'Mark', 'Parent', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')
const farmer = person('farmer', 'Bill', 'Farmer', 'm', 'en-AU', 'bnkqMLCB8HHkYK9Gd6Xj')
const tutor = person('tutor', 'Dr Quinn', 'Tutor', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')
const noah = person('noah', 'Noah', 'Student', 'm', 'en-GB', 'x8sMQt44LP3HcQ1PTXuk')
const prof = person('prof', 'Professor Bryce', 'Lecturer', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')

export default test('full-15', [
  part({
    n: 1,
    title: 'An after-school club',
    intro: 'You will hear a father phoning an after-school club to enrol his son.',
    speakers: [club, mark],
    blocks: [
      {
        lines: `
          club: Good afternoon, Little Explorers After-School Club, Ellie speaking.
          mark: Oh, hi. I'm ringing about a place for my son next term. A friend from work said you might still have a few spaces?
          club: We do, though they're going quite quickly at the moment. Can I take some details?
          mark: Sure, go ahead.
          club: What's your son's name?
          mark: It's Theo Whitcombe. That's W-H-I-T-C-O-M-B-E. || It's Theo Whitcombe. That's W, H, I, T, C, O, M, B, E.
          club: Lovely. And how old is he?
          mark: He's seven. Oh, no, sorry, he had his birthday last month. He's eight now. I keep forgetting.
          club: That happens to everyone! Which school does he go to?
          mark: Well, he was at Hillcrest until the summer, but we moved house in August, so he's just started at Parkside.
          club: That's handy. We're actually based at that school, so he won't need to go anywhere when lessons finish. One of our staff collects the children from their classrooms.
          mark: That was one of the reasons I called you, to be honest. I didn't want him walking anywhere on his own.
          club: Now, which days are you looking for?
          mark: I was going to say Tuesdays as well, but his grandmother's offered to have him that afternoon. So it'd be Mondays, Wednesdays and Thursdays.
          club: That's no problem. We've got room on all three of those.
          mark: Great. How many children are there usually?
          club: It varies, but we never have more than ten children for each adult, and on most days it's fewer than that.
          club: Next, does he have any allergies, or any medical conditions we should know about?
          mark: No allergies. He's got asthma, though it's not serious.
          mark: There's an inhaler in the front pocket of his school bag, and he knows how to use it.
          club: OK. All our staff are first-aid trained, so that won't be a problem.
          mark: Good to know.
          club: Then I need a phone number we can use in an emergency.
          mark: Right. Our home number's 01632 960 534, but nobody's in during the day. || Right. Our home number's oh one six three two, nine six oh, five three four, but nobody's in during the day.
          mark: So you're better off with my mobile. That's 07946 381 552. || So you're better off with my mobile. That's oh seven nine four six, three eight one, five five two.
          club: Got it. And who'll be picking him up?
          mark: Mostly me. Sometimes my partner, Jo, if I'm working late. You close at six, don't you?
          club: Six o'clock, yes. If you're ever going to be late, just give us a ring, and we'll keep him busy.
        `,
        groups: [
          form(
            'Little Explorers — enrolment form',
            limit(1, true),
            [
              'Child’s name: Theo [[Whitcombe]]',
              'Age: [[8|eight]]',
              'School: [[Parkside]] Primary',
              'Days required: Monday, [[Wednesday|Wednesdays]], Thursday',
              'Medical: [[asthma]] (mild; reliever kept in bag)',
              'Emergency contact (mobile): [[07946 381 552|07946381552]]',
            ],
            [
              ["Theo Whitcombe. That's W-H-I-T-C-O-M-B-E", 'The surname is spelt out letter by letter.'],
              ["He's eight now", 'He first says seven, then remembers his recent birthday.'],
              ["so he's just started at Parkside", 'He moved there from Hillcrest after the summer.'],
              ["So it'd be Mondays, Wednesdays and Thursdays", 'Tuesday is dropped because his grandmother will have him.'],
              ["He's got asthma, though it's not serious", 'He has no allergies but keeps an inhaler in his bag.'],
              ["That's 07946 381 552", 'The home number is no use because nobody is in during the day.'],
            ],
          ),
        ],
      },
      {
        lines: `
          mark: Can you tell me a bit about what they actually do? Theo gets bored quite easily.
          club: Sure. Every afternoon has its own theme. Mondays are for sport.
          club: We used to take them out to the playing field, but it turns into a swamp in winter.
          club: So now we're allowed to use the hall instead, and they play team games: dodgeball, relay races, that sort of thing.
          mark: He'll be in his element.
          club: On Wednesdays we cook. Nothing complicated: pizza toast, fruit kebabs, flapjacks.
          club: They eat most of it before they leave, to be honest, but each child goes home with a card that shows how to make it again.
          mark: So I might get some flapjacks at the weekend?
          club: If you're lucky! Then Thursday is nature club. When the weather's decent, we're out in the school garden, hunting for minibeasts, planting bulbs, filling the bird feeders.
          mark: And when it isn't?
          club: We did try board games on wet afternoons, but the kids found them a bit dull.
          club: So now, if it's pouring, they stay in and do art, making pictures and collages out of leaves, twigs and pine cones, whatever they collected the week before.
          mark: Sounds messy.
          club: It is, very! We provide aprons, though, so his uniform should survive.
          mark: And what about the fees?
          club: Well, it was eleven pounds a session until January, but our costs have gone up.
          club: So it's now twelve. That covers a hot meal at four, too, so you won't need to feed him when he gets home.
          mark: That's a big help. What sort of food?
          club: Things like pasta bake, shepherd's pie, curry and rice. There's always a vegetarian option, and fruit for afterwards.
          mark: Perfect. Is there anything else I need to do?
          club: I'll email you a registration pack this evening. Just sign it and bring it in on his first day.
          mark: Brilliant. Thanks so much, Ellie.
          club: You're welcome. We look forward to meeting him.
        `,
        groups: [
          table(
            'Weekly activities',
            limit(1, true),
            ['Day', 'Activity', 'Details'],
            [
              ['Monday', 'sport', 'indoor team games in the [[hall]]'],
              ['Wednesday', 'cooking', 'recipe instructions given out on a [[card]]'],
              ['Thursday', 'nature club', 'wet-weather alternative: [[art]]'],
              ['Fee', '£[[12|twelve]] per session', 'includes a hot meal'],
            ],
            [
              ["now we're allowed to use the hall instead", 'The playing field gets too muddy in winter.'],
              ['each child goes home with a card', 'The card shows how to make the snack again.'],
              ['they stay in and do art', 'Board games were tried but the children found them dull.'],
              ["So it's now twelve", 'It used to be eleven pounds before January.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["He's seven", 2, 'He corrects himself: he has just had a birthday.'],
      ['he was at Hillcrest until the summer', 3, 'His old school, before the move.'],
      ['I was going to say Tuesdays as well', 4, 'His grandmother will have him on Tuesdays.'],
      ["but nobody's in during the day", 6, 'The home number is not the one to use.'],
      ['We used to take them out to the playing field', 7, 'The field is no longer used.'],
      ['We did try board games on wet afternoons', 9, 'The children found them dull, so they were dropped.'],
      ['it was eleven pounds a session until January', 10, 'The old price.'],
    ],
  }),

  part({
    n: 2,
    title: 'A farm open day',
    intro: 'You will hear a farmer talking to visitors at the start of a farm open day.',
    speakers: [farmer],
    blocks: [
      {
        lines: `
          farmer: Morning, everyone, and welcome to Willowbrook Farm. I'm Bill. My great-grandfather bought this place back in the nineteen twenties, so we've been here a while now.
          farmer: We started doing open days about six years ago. The idea was simple: a lot of people, especially kids, have no real idea where their food comes from. I had one little boy last year who was amazed that potatoes grow underground.
          farmer: Now, if you'd come here ten years ago, you'd have seen a very different place. Back then, there wasn't a single animal on the farm. It was all crops.
          farmer: Wheat's still our main crop, mind you, and it pays most of the bills. But relying on one thing is risky. A wet harvest or a bad year for prices, and you're in real trouble.
          farmer: So we decided to spread our bets.
          farmer: These days we milk about ninety head of cattle, twice a day, every day of the year, Christmas included.
          farmer: And five years ago we converted the old stables, so that people could buy straight from us. You'll find it later on.
          farmer: A lot of you have asked about a café. We'd love to have one, and we've drawn up plans, but the council still hasn't said yes, so for now it's a flask of tea, I'm afraid.
          farmer: People also ask whether we've grown. The answer is not really. We rent a couple of fields from the neighbour now and then, but land round here costs a fortune, so buying more isn't something we can do.
          farmer: Something else you might notice as you walk round is the hedges. In my grandfather's day, the government actually paid farmers to rip them out, to make the fields bigger for the machines.
          farmer: We've gone the other way, and planted well over a kilometre of new ones.
          farmer: People assume they're there to stop the cows wandering off, but no, we use electric fencing for that.
          farmer: And some farmers cut theirs back for firewood, but ours are far too young for that yet.
          farmer: What they do is give birds somewhere to nest, and insects somewhere to spend the winter. We've counted twice as many kinds of butterfly since they went in.
          farmer: The other big thing is the wind. Before the crop comes up in spring, the fields are bare.
          farmer: And on a blowy day you used to see the topsoil lifting off and drifting across the road. With the hedges breaking up the wind, that's pretty much stopped.
          farmer: As for making the place look pretty for visitors, well, nobody comes to a farm to look at a hedge, do they?
          farmer: Oh, and you'll see the solar panels on the barn roof. Those went up last year, and they run the whole milking parlour.
        `,
        groups: [
          choose2(
            'Which TWO changes has the farm made in the last ten years?',
            ['It now produces milk.', 'It no longer grows wheat.', 'It sells its produce directly to customers.', 'It has opened a café.', 'It has bought extra land.'],
            ['A', 'C'],
            [
              ['These days we milk about ninety head of cattle', 'Ten years ago there were no animals at all.'],
              ['so that people could buy straight from us', 'The old stables were converted five years ago.'],
            ],
          ),
          choose2(
            'Which TWO benefits of the new hedges does Bill mention?',
            ['They make the farm look attractive to visitors.', 'They provide a habitat for wildlife.', 'They are a source of firewood.', 'They protect the land from erosion.', 'They keep livestock in the fields.'],
            ['B', 'D'],
            [
              ['give birds somewhere to nest, and insects somewhere to spend the winter', 'There are now twice as many kinds of butterfly.'],
              ['you used to see the topsoil lifting off', 'The hedges break up the wind, so this has mostly stopped.'],
            ],
          ),
        ],
      },
      {
        lines: `
          farmer: Right, let me show you where everything is. Have a look at the map. We're standing in the car park, down in the bottom left-hand corner.
          farmer: First things first. If anyone gets hurt, there's a medical tent just as you come out of the car park, on the side nearest the orchard.
          farmer: Lost children, by the way, will be taken there, not to the farmhouse, so please make sure yours know that.
          farmer: Now, the sheep-shearing. Last year we did it out in the field, but it rained all day and the fleeces got soaked.
          farmer: So this year it'll be under cover, in the big building just behind the farmhouse, to the north of it. There are demonstrations at eleven and at two.
          farmer: If you've brought a picnic, you'll probably head for the bridge over the stream. Everyone does, and it gets very crowded.
          farmer: So this year we've put the tables a little way upstream, on the bank, north of the bridge. It's quieter, and there's more shade.
          farmer: The farm shop is attached to the farmhouse, on the side facing the fields. Everything in it comes from this farm: milk, cheese, apple juice, even the honey.
          farmer: You're welcome to wander through the orchard, top left, but please don't pick anything. The apples won't be ready for another month.
          farmer: For the children, and the adults who are still children at heart, there's a maize maze. It's in the field furthest from where we're standing, so it's quite a walk. Give yourself at least half an hour inside.
          farmer: And the tractor rides. You might think they'd start here in the car park, but the trailers are too wide to turn round here.
          farmer: So they leave from the point where the track bends and heads north, right down in the bottom right-hand corner.
          farmer: Rides go every twenty minutes, and the last one's at four. Right, enjoy your day, and mind where you step in the fields!
        `,
        groups: [
          map(FARM, [
            ['First-aid post', 'A', "there's a medical tent just as you come out of the car park", 'On the orchard side of the car park, so north of it: A.'],
            ['Sheep-shearing', 'C', 'in the big building just behind the farmhouse', 'Under cover in the barn, north of the farmhouse: C.'],
            ['Picnic tables', 'H', "we've put the tables a little way upstream", 'On the bank north of the bridge, not at the bridge itself: H.'],
            ['Farm shop', 'E', 'on the side facing the fields', 'The fields are to the east of the farmhouse: E.'],
            ['Maize maze', 'F', "It's in the field furthest from where we're standing", 'The field furthest from the south-west car park is in the north-east: F.'],
            ['Start of tractor rides', 'G', 'the point where the track bends and heads north', 'The bend in the south-east corner: G.'],
          ]),
        ],
      },
    ],
    traps: [
      ["Wheat's still our main crop", 11, 'They still grow wheat; they just no longer grow only crops.'],
      ["the council still hasn't said yes", 11, 'The café has not opened yet.'],
      ['we use electric fencing for that', 13, 'The hedges are not what keeps the cows in.'],
      ['Last year we did it out in the field', 16, 'This year the shearing is under cover.'],
      ["you'll probably head for the bridge over the stream", 17, 'The tables have been moved away from the bridge.'],
    ],
  }),

  part({
    n: 3,
    title: 'Colour and taste',
    intro: 'You will hear a psychology student, Noah, discussing an experiment on colour and taste with his tutor.',
    speakers: [tutor, noah],
    blocks: [
      {
        lines: `
          tutor: Come in, Noah. You wanted to talk about your colour and taste project?
          noah: Yes, thanks. I've finished collecting the data, and I've made a start on the analysis.
          tutor: Good. Remind me what the set-up was.
          noah: So, everyone got exactly the same orange drink, but served in cups of different colours: red, blue, white, and plain clear glass.
          tutor: And what did you ask them?
          noah: Originally I was going to ask how much they liked it, but enjoyment's so personal, it's hard to compare between people.
          noah: So in the end they just gave each drink a sweetness score, from one to ten.
          tutor: That seems sensible.
          noah: I did think about asking how fruity it tasted as well, but the questionnaire was getting too long.
          tutor: And what did you find?
          noah: Well, the blue cups made the drink seem less sweet, which I'd expected from what I'd read.
          noah: And the red ones got the highest scores, by quite a margin, which also matches earlier studies.
          tutor: So nothing unexpected?
          noah: Actually, there was one thing. At the end I asked which drink seemed the most natural, and I was sure it would be the clear glass, because there's no colour at all.
          noah: But it was the white cup that came out on top, and quite clearly, too.
          tutor: Hm, that's interesting. You could discuss that in your report. How many people took part in the end?
          noah: Forty. I was hoping for sixty.
          tutor: What went wrong? Was it money?
          noah: No, the drinks only cost about twenty pounds altogether. And nobody dropped out, either.
          noah: The problem was that I ran it in May, when everyone's revising. Most people just didn't have half an hour to spare.
          tutor: Well, forty is perfectly acceptable for a project of this size. Did the participants know what you were looking at?
          noah: No. I just told them it was a study about soft drinks. The ethics committee were fine with that, as long as I explained everything afterwards, which I did.
          tutor: And why not tell them at the start?
          noah: It wasn't to save time, or anything like that.
          noah: If they'd known it was about the cups, some of them would have tried to work out what I was hoping for, and given me that.
          tutor: Exactly. That's an important control, and you should explain it clearly in your method section.
        `,
        groups: [
          mcq([
            [
              'What were the volunteers finally asked to rate?',
              ['how much they enjoyed the drink', 'how much sugar it seemed to contain', 'how strongly it tasted of fruit'],
              'B',
              'they just gave each drink a sweetness score',
              'Enjoyment was rejected as too personal, and fruitiness would have made the questionnaire too long.',
            ],
            [
              'What surprised Noah about the results?',
              ['the effect of the blue cups', 'which cup people found least artificial', 'the size of the lead for the red cups'],
              'B',
              'it was the white cup that came out on top',
              'He expected the clear glass to seem most natural; the blue and red results matched earlier studies.',
            ],
            [
              'Why did Noah have fewer participants than he had planned?',
              ['He could not afford more drinks.', 'Some people withdrew from the study.', 'He collected the data at a busy time.'],
              'C',
              "I ran it in May, when everyone's revising",
              'The drinks were cheap and nobody dropped out.',
            ],
            [
              'Why did Noah not reveal the aim of the study at the start?',
              ['to make the sessions shorter', 'because the ethics committee required it', 'to stop people adjusting their answers'],
              'C',
              'some of them would have tried to work out what I was hoping for',
              'It was not about time, and the ethics committee only asked him to explain afterwards.',
            ],
          ]),
        ],
      },
      {
        lines: `
          tutor: Right. Let's think about how you'll explain the results. What ideas have you got?
          noah: Well, the first is the fruit idea. In nature, red often means ripe, so our brains have learnt to expect sugar when we see it.
          tutor: I'd go along with that. It's the explanation with the most evidence behind it.
          noah: Yes, I think so too.
          noah: Then there's the possibility that people just like red, so they enjoy the drink more and rate it higher.
          tutor: Hmm, I'm not sure. Favourite colours are very personal, and they vary so much.
          noah: True, but in my questionnaire, red was the most popular favourite by a long way, so I think it could be part of it.
          tutor: Then mention it, but be careful how strongly you put it.
          tutor: What about culture? In some countries, blue is closely linked to medicine, and medicine is bitter. I think that could be quite significant.
          noah: Maybe. But nearly all my volunteers grew up here, so I doubt it made much difference in my study.
          tutor: Fair enough, though it's worth a sentence in the discussion.
          noah: The other thing that worries me is the room. The lab has a big window, so the light changed a lot during the day.
          noah: That might have affected how people saw the colours.
          tutor: I really wouldn't worry about that. Every colour was tested at every time of day, so any effect would cancel out.
          noah: OK. Then there's practical uses. I was thinking food manufacturers could take advantage of this.
          noah: If a red label makes a product taste sweeter, they could put less sugar in it, and customers wouldn't notice.
          tutor: Yes, that's a really valuable point, especially with all the concern about sugar at the moment.
          tutor: One more thing. All your volunteers were students, weren't they?
          tutor: I think you'd get a more convincing result if you repeated it with older and younger people.
          noah: I'm not convinced age would change much, to be honest. Taste is pretty basic.
          tutor: Possibly, but you can't know that until you test it. Anyway, send me a draft when you're ready.
        `,
        groups: [
          matching(
            'Who has each opinion? Choose the correct letter, A, B or C.',
            'People',
            ['Noah only', 'the tutor only', 'both Noah and the tutor'],
            [
              ['Red is associated with fruit that is ready to eat.', 'C', "I'd go along with that", 'Noah suggests it and agrees again: “I think so too.”'],
              ['Liking for a colour may affect the score.', 'A', 'so I think it could be part of it', 'The tutor doubts it because favourite colours vary so much.'],
              ['Cultural links with colours could matter.', 'B', 'I think that could be quite significant', 'Noah doubts it, since nearly all his volunteers grew up locally.'],
              ['Daylight changes may have influenced the findings.', 'A', 'That might have affected how people saw the colours', 'The tutor says any effect would cancel out.'],
              ['Manufacturers could use the results to cut sugar.', 'C', "that's a really valuable point", 'Noah suggests it and the tutor agrees strongly.'],
              ['The experiment should include a wider range of ages.', 'B', "you'd get a more convincing result if you repeated it with older and younger people", 'Noah is not convinced that age would change much.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Originally I was going to ask how much they liked it', 21, 'He changed his mind about this question.'],
      ['I was sure it would be the clear glass', 22, 'His expectation, not the result.'],
      ['nobody dropped out, either', 23, 'Withdrawal was not the reason.'],
      ['The ethics committee were fine with that', 24, 'The committee did not require it.'],
      ["I really wouldn't worry about that", 28, 'The tutor rejects the idea about the light.'],
    ],
  }),

  part({
    n: 4,
    title: 'Ice cores and climate',
    intro: 'You will hear a lecture about what ice cores tell us about the history of the climate.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning. Today I want to look at one of the most valuable records we have of the Earth's past climate, and that's ice cores.
          prof: In the interior of Antarctica and Greenland, it's so cold that the snow which falls in winter doesn't melt in summer.
          prof: So it builds up, year after year, over immense periods of time.
          prof: As each new layer is added, its weight squeezes the older snow beneath it, and gradually that snow turns into solid ice, in places several kilometres thick.
          prof: To study it, scientists drill down and bring up long cylinders of ice, which we call cores.
          prof: The deepest have gone down more than three kilometres.
          prof: And the longest continuous record from a single core goes back around eight hundred thousand years, though a new European project hopes to push that back beyond a million.
          prof: So how do we know how old a particular piece of ice is?
          prof: In the upper part of a core, it's relatively straightforward. Snow that falls in summer looks slightly different from winter snow, so each year leaves a visible band.
          prof: That means you can simply count back, much as you would with the rings of a tree.
          prof: Further down, though, the ice has been squeezed so much that the bands become too thin to see.
          prof: There, dating depends on computer models of how ice flows, combined with chemical markers, which can be matched against other records.
          prof: Why are cores so valuable? First, when snow is compressed into ice, small pockets of air get sealed inside.
          prof: If you hold a slice of a core up to the light, the ice is full of tiny bubbles.
          prof: Each one is a genuine sample of the atmosphere at the moment it was trapped, so we can measure directly how much carbon dioxide and methane the air contained in the distant past.
          prof: Second, the ice itself acts as a kind of thermometer.
          prof: Water molecules come in slightly different forms, some heavier than others, and the share of heavy ones in the snow depends on how cold it was when the snow fell.
          prof: So by analysing the chemistry of the ice, we can work out the temperature, layer by layer.
          prof: So, what have we learned? The cores show that the climate has swung back and forth between ice ages and milder periods.
          prof: Ocean sediments tell us that before about a million years ago, these swings came roughly every forty-one thousand years.
          prof: But throughout the period the ice covers, a full cycle has lasted about 100,000 years. || But throughout the period the ice covers, a full cycle has lasted about one hundred thousand years.
          prof: And here's the striking part. Throughout that whole period, carbon dioxide and how warm the planet was have gone up and down together.
          prof: When the world warmed, carbon dioxide rose; when it cooled, carbon dioxide fell.
          prof: But never, in the entire record, did carbon dioxide come anywhere near the level it's at today. The current concentration is about forty per cent higher than the highest value in the cores.
          prof: Cores also record sudden events.
          prof: After a large volcanic eruption, the ice from that year often contains a thin layer of ash, and sometimes sulphur, which can be used to date the eruption precisely.
          prof: And when the world was colder, it was also drier and windier, so more dust was blown onto the ice sheets from deserts thousands of kilometres away.
          prof: Finally, a warning. Ice cores aren't only drilled in the polar regions. Mountain glaciers in the Alps, the Andes and the Himalayas hold their own records.
          prof: But many of these glaciers are now melting so fast that meltwater is running through the ice and destroying the chemical signals inside it.
          prof: Some scientists suggested storing cores from these glaciers in freezers in European laboratories, but a single power cut could wipe out decades of work.
          prof: So an international project has started taking samples from the most threatened glaciers and shipping them south.
          prof: In Antarctica, they'll be kept in a cave dug into the snow beside a research station, at around minus fifty degrees, without any need for electricity.
          prof: The idea is that future researchers, with techniques we can't yet imagine, will still be able to study them long after the glaciers themselves have gone.
          prof: Next week, we'll turn to another natural archive: the growth layers inside coral.
        `,
        groups: [
          notes(
            'Ice cores',
            limit(1, true),
            [
              '- longest samples reach over [[3|three]] km',
              '- upper ice: yearly bands read like the growth rings of a [[tree]]',
              '- lower ice: age found from simulations plus chemical [[markers]]',
              '- minute air [[bubbles]] preserve samples of the ancient atmosphere',
              '- proportion of heavier molecules indicates past [[temperature]]',
              '- warm and cold phases recur on a [[100,000|100000]]-year cycle',
              '- greenhouse gas levels and warmth have moved [[together]]',
              '- major eruptions leave bands of [[ash]]',
              '- heavy [[dust]] deposits point to arid, stormy conditions',
              '- samples from at-risk mountain ice will go into an Antarctic [[cave]]',
            ],
            [
              ['The deepest have gone down more than three kilometres', 'The 800,000 years is the age of the record, not the depth.'],
              ['much as you would with the rings of a tree', 'Summer and winter snow look different, so each year leaves a band.'],
              ['combined with chemical markers', 'Deeper bands are too thin to see, so computer models are used too.'],
              ['the ice is full of tiny bubbles', 'Each one is a real sample of the ancient atmosphere.'],
              ['we can work out the temperature', 'The share of heavy water molecules depends on how cold it was.'],
              ['a full cycle has lasted about 100,000 years', 'The 41,000-year rhythm is older and comes from ocean sediments.'],
              ['have gone up and down together', 'When the world warmed, carbon dioxide rose.'],
              ['contains a thin layer of ash', 'Sometimes sulphur too, which helps date the eruption.'],
              ['so more dust was blown onto the ice sheets', 'Colder periods were also drier and windier.'],
              ["they'll be kept in a cave dug into the snow", 'Freezers in Europe were rejected because of the risk of power cuts.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['around eight hundred thousand years', 31, 'The age of the record, not the length of the core.'],
      ['roughly every forty-one thousand years', 36, 'The older pattern, before the period the ice covers.'],
      ['in freezers in European laboratories', 40, 'This idea was rejected.'],
    ],
  }),
])
