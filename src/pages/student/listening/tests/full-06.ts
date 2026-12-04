import { flow, limit, matching, mcq, notes, part, person, sentences, table, test } from '../build'

const agent = person('agent', 'Josh', 'Letting agent', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')
const mia = person('mia', 'Mia', 'Caller', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const ruth = person('ruth', 'Ruth', 'Radio presenter', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const tutor = person('tutor', 'Dr Ellis', 'Tutor', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')
const kira = person('kira', 'Kira', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const prof = person('prof', 'Dr Webb', 'Lecturer', 'm', 'en-GB', 'JBFqnCBsd6RMkjVDRZzb')

export default test('full-06', [
  part({
    n: 1,
    title: 'Renting a flat',
    intro: 'You will hear a woman phoning a letting agency about renting a flat.',
    speakers: [agent, mia],
    blocks: [
      {
        lines: `
          agent: Good morning, Harbour Lettings, Josh speaking.
          mia: Hi there. I'm moving to the city for a new job, and I'm looking for a one-bedroom flat. I saw a few on your website, but I couldn't tell which ones were still available.
          agent: No worries, I can help with that. Let me set you up on our system first. Can I take your name?
          mia: It's Mia Lindqvist.
          agent: And could you spell the surname for me?
          mia: Sure. L-I-N-D-Q-V-I-S-T. My father's Swedish, so I'm used to spelling it. || Sure. L, I, N, D, Q, V, I, S, T. My father's Swedish, so I'm used to spelling it.
          agent: Thanks. And when would you need the place from?
          mia: The job starts on the first of September. My sister thinks I should come up in July and settle in, but I'm working my notice until the end of that month, so realistically it'll be the last week of August.
          agent: That's fine; that's a busy time, but there's plenty around. What sort of budget are you working with?
          mia: Well, I'd love to keep it under eight hundred, but having looked at the prices on your site, I don't think that's going to happen. I could go up to 900 a month, but not a penny more. || Well, I'd love to keep it under eight hundred, but having looked at the prices on your site, I don't think that's going to happen. I could go up to nine hundred a month, but not a penny more.
          agent: OK. Any particular part of town?
          mia: Not really. I don't know the city at all. The one thing is that I don't drive, so the flat has to be near good public transport. The office is right in the centre.
          agent: Most of our flats are, to be honest. Furnished or unfurnished?
          mia: I'm bringing all my own furniture, so either's fine. What really matters is that I've got a cat, and I know a lot of landlords won't accept animals.
          agent: Yeah, that does narrow it down a bit. Some of our owners are quite strict about that. But let me have a look. How long would you want the place for?
          mia: At least a year. The job's permanent, so I'd be happy to sign for longer if the landlord prefers.
          agent: Most of our owners like twelve months to start with, with the option to extend. There's normally a deposit of five weeks' rent, and we'd need a reference from your current landlord.
          mia: That's fine. I've been in my current place for three years and never missed a payment.
        `,
        groups: [
          notes(
            'Customer details',
            limit(1, true),
            [
              '- name: Mia [[Lindqvist]]',
              '- hoping to arrive in the final days of [[August]]',
              '- the most she can pay each month: £[[900]]',
              '- must be close to public [[transport]]',
              '- the owner must be happy for her to keep a [[cat|pet|pets]]',
            ],
            [
              ['L-I-N-D-Q-V-I-S-T', 'The surname is spelt letter by letter.'],
              ["it'll be the last week of August", 'Her sister suggests July, but she is working until the end of July.'],
              ['I could go up to 900 a month', 'She would like to pay under £800, but £900 is the limit.'],
              ['the flat has to be near good public transport', 'She does not drive.'],
              ["I've got a cat", 'Many landlords do not accept animals.'],
            ],
          ),
        ],
      },
      {
        lines: `
          agent: Right, I've got three that would suit you, and all of them allow animals.
          agent: The first one's on Mill Street, in an old warehouse that's been converted into flats. It's eight hundred and twenty a month. It's right at the top of the building, and from the living room you look straight out over the river. It's a real wow moment when you walk in.
          mia: That sounds lovely. Is there a lift?
          agent: Unfortunately not, and it's four floors up. Fine if you're fit, not so much if you're carrying shopping.
          mia: Hmm. I'll think about that one. What else?
          agent: The second's on Kenton Road. That's a bit cheaper, at 775. || The second's on Kenton Road. That's a bit cheaper, at seven hundred and seventy-five.
          mia: That's more like it.
          agent: It's on the ground floor, and there's a little garden at the back that's just for that flat. The only thing is that it's above a... no, sorry, I'm mixing it up with another place. It's next door to a restaurant, so it can be a bit noisy on Friday and Saturday nights.
          mia: I'm a heavy sleeper, so that's probably OK.
          agent: There's also a launderette on the corner and a supermarket at the end of the road, which is handy.
          agent: And the third one's in Quay Lane, at eight hundred and ninety. It's a modern block, nothing special to look at from the outside. But the heating's covered by the rent, and in a city as cold as this one, that can save you a fortune over the winter.
          mia: That's close to my limit, though. Could I see the first two on Saturday?
          agent: Saturday morning works. I'll text you the times this afternoon, and I'll send you the floor plans by email so you can see the layouts before you come.
          mia: Great, thanks so much.
        `,
        groups: [
          table(
            'Available flats',
            limit(2, true),
            ['Address', 'Rent per month', 'Good point', 'Drawback'],
            [
              ['Mill Street', '£820', 'can see the [[river]]', 'no [[lift]]'],
              ['Kenton Road', '£[[775]]', 'private [[garden]]', 'noise from a neighbouring business'],
              ['Quay Lane', '£890', 'price covers [[heating]]', 'unattractive building'],
            ],
            [
              ['you look straight out over the river', 'The top-floor flat in a converted warehouse.'],
              ['Is there a lift?', 'There is not, and the flat is four floors up.'],
              ["That's a bit cheaper, at 775", 'The Kenton Road flat.'],
              ["there's a little garden at the back that's just for that flat", 'The garden is for that flat only.'],
              ["the heating's covered by the rent", 'It saves money in winter.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['My sister thinks I should come up in July', 2, 'She cannot move until the end of July.'],
      ["I'd love to keep it under eight hundred", 3, 'Not the maximum.'],
      ["I'm bringing all my own furniture", 5, 'Furniture is not a requirement.'],
      ["it's above a", 9, 'He corrects himself: it is next door to a restaurant.'],
    ],
  }),

  part({
    n: 2,
    title: 'Eastgate Market',
    intro: 'You will hear a radio presenter talking about a historic city market.',
    speakers: [ruth],
    blocks: [
      {
        lines: `
          ruth: Good morning, and welcome to City Walks. This week I'm in the Eastgate Market, which is a hundred and thirty years old this month. My grandmother used to bring me here on Friday afternoons, so I'm rather fond of the place.
          ruth: The building itself is worth a look. The iron roof was made in Glasgow and shipped down in pieces, and if you look up, you can still see the original glass panels in the centre.
          ruth: When it was built, the idea was that farmers from the surrounding villages would bring in their meat and vegetables and sell them direct to the townspeople. That's how it started, but it didn't last long. For most of its history the market opened at four in the morning, and the buyers were shopkeepers and restaurant owners, loading up their vans with whole crates of produce. Ordinary shoppers didn't really come in until the nineteen-nineties.
          ruth: Twenty years ago, it very nearly disappeared. The council had plans to knock the building down and put up a car park. The traders themselves had more or less given up, and a heritage charity offered some money, but nowhere near enough. Then people living round here started a petition, collected twelve thousand signatures in a month, and the council backed down.
          ruth: Today the market's open six days a week. Saturday is by far the busiest day, and Wednesday, oddly enough, is the quietest. Deliveries come in early on Tuesday morning. Monday is given over entirely to scrubbing the place from top to bottom, so don't come then; the gates are locked.
          ruth: One thing that's changed recently is what happens to the food that doesn't sell. Some traders still knock a few pence off in the last hour, and peelings and so on go for compost. But for years, perfectly good food simply ended up in the bins. Now a volunteer group comes round at closing time and takes it to shelters and food banks across the city.
        `,
        groups: [
          mcq([
            [
              'Historically, the market’s main customers were',
              ['growers selling direct to the public.', 'businesses buying in bulk.', 'ordinary shoppers.'],
              'B',
              'the buyers were shopkeepers and restaurant owners, loading up their vans with whole crates of produce',
              'Farmers selling to townspeople was the original idea, but it did not last long.',
            ],
            [
              'What saved the market building?',
              ['pressure from local people', 'a decision by the traders', 'a grant from a charity'],
              'A',
              'people living round here started a petition',
              'The traders had given up, and the charity money was not enough.',
            ],
            [
              'Why is the market closed on Mondays?',
              ['Deliveries arrive that day.', 'The building is cleaned.', 'It is the quietest day.'],
              'B',
              'Monday is given over entirely to scrubbing the place from top to bottom',
              'Deliveries are on Tuesday and Wednesday is the quietest day.',
            ],
            [
              'What happens to unsold food now?',
              ['It is sold off cheaply.', 'It is turned into compost.', 'It is donated to people in need.'],
              'C',
              'takes it to shelters and food banks across the city',
              'Some traders reduce prices and peelings are composted, but most unsold food goes to shelters.',
            ],
          ]),
        ],
      },
      {
        lines: `
          ruth: Let me introduce you to a few of the stallholders. And if you've got time afterwards, there's a small museum corner by the east gate, with photographs of the market in its early days, which is free to visit.
          ruth: Just inside the main gate is Harlow's Bakery. Every other stall in this building has changed hands at least once, but the Harlow family have had the same pitch since the doors first opened. Their sourdough's famous, though be warned, it isn't cheap.
          ruth: Next to them is the Green Basket. You'll pay a bit more for your carrots here than at the supermarket, but nothing on this stall has travelled more than thirty miles. They've been talking about taking over the empty unit next door, but nothing's been decided.
          ruth: Across the aisle is Spice Route. They also give away recipe cards, which are worth collecting, but the real treat is that the owner will happily let you taste anything you like before you hand over any money.
          ruth: Round the corner you'll find the Fish Shed. The fish comes straight off the boats at Northport, and if you turn up after eleven, there's usually nothing left. Get here first thing.
          ruth: Mountain Cheese has over a hundred cheeses, and it's always busy. If you hate queuing, you can choose what you want on their website the night before and simply collect it.
          ruth: And finally, the Corner Café. Students often ask whether there's a discount, and sadly there isn't. But every penny of profit pays for apprenticeships for school-leavers, so your coffee is doing some good.
          ruth: The market's open from eight until six, Tuesday to Saturday, and from ten until four on Sundays. There's no car park, but the number twelve bus stops right outside.
          ruth: That's all from Eastgate this week. Next time, we'll be walking along the old canal, from the city basin out to the locks at Hanbury, so do join me then.
        `,
        groups: [
          matching(
            'What does the speaker say about each stall? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 15–20.',
            'Comments',
            [
              'Everything it sells is grown nearby.',
              'It is best to visit it early.',
              'It is the oldest business in the market.',
              'Customers can reserve goods in advance.',
              'It helps young people into work.',
              'Customers can sample before buying.',
              'It gives reductions to students.',
              'It has recently expanded.',
            ],
            [
              ["Harlow's Bakery", 'C', 'the Harlow family have had the same pitch since the doors first opened', 'Every other stall has changed hands.'],
              ['the Green Basket', 'A', 'nothing on this stall has travelled more than thirty miles', 'It is not expanding yet: nothing has been decided.'],
              ['Spice Route', 'F', 'the owner will happily let you taste anything you like', 'The recipe cards are a distractor.'],
              ['the Fish Shed', 'B', "if you turn up after eleven, there's usually nothing left", 'Get there first thing.'],
              ['Mountain Cheese', 'D', 'you can choose what you want on their website the night before', 'Then simply collect it.'],
              ['the Corner Café', 'E', 'every penny of profit pays for apprenticeships for school-leavers', 'There is no student discount.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['sell them direct to the townspeople', 11, 'The original plan, which did not last.'],
      ['The traders themselves had more or less given up', 12, 'Not what saved it.'],
      ['Wednesday, oddly enough, is the quietest', 13, 'Not Monday.'],
      ['Some traders still knock a few pence off', 14, 'Not what happens to most unsold food.'],
      ["They've been talking about taking over the empty unit next door", 16, 'Nothing decided yet.'],
      ['Students often ask whether there', 20, 'There is no discount.'],
    ],
  }),

  part({
    n: 3,
    title: 'Research on urban noise',
    intro: 'You will hear a student, Kira, discussing her research project with her tutor, Dr Ellis.',
    speakers: [tutor, kira],
    blocks: [
      {
        lines: `
          tutor: Come in, Kira. So, how's the project coming along? Last time you were looking at traffic noise and sleep.
          kira: I was, and I'd have needed permission to put sound sensors in people's bedrooms, which would've been tricky. But that wasn't really what stopped me. When I started reading, I realised dozens of people had already studied exactly that question.
          tutor: Yes, it's a crowded field. Still, it's a shame; you'd done a lot of reading.
          kira: I don't think it was wasted. Some of it's useful background for the new topic.
          tutor: Good. So what are you looking at now?
          kira: Whether trees and parks make a street feel quieter, even if the actual noise is the same.
          tutor: Interesting. Where did that come from? Not my lecture on urban design, I hope; I don't think I mentioned sound once.
          kira: No, it's more personal than that. My flat looks out over a park, and it always seems calmer than my friend's place, even though we're both right on a main road.
          tutor: That's a good starting point. Have you found much on it?
          kira: A fair amount. Most of it comes out of Scandinavia, and the studies did find that greenery makes a difference. The trouble is, nearly all of them played recordings to people sitting in a lab while showing them photos. Nobody was actually standing in a street.
          tutor: So you're going to do it outdoors. Which streets?
          kira: Oxford Road, which has a row of big plane trees, and Mill Lane, which has none. They carry about the same number of cars and buses. I took some sound measurements in both last week.
          tutor: And?
          kira: I expected the leafy one to come out quieter, to be honest. But the readings were within a decibel of each other. Both went up at rush hour, obviously.
          tutor: Good, that's exactly what you need: same noise, different surroundings. One thing to watch, though. If you interview people on Oxford Road on a bright afternoon and on Mill Lane in drizzle, you'll get different answers whatever the noise is doing.
          kira: I hadn't thought of that. I'll make sure I do both streets on the same days, one straight after the other.
        `,
        groups: [
          mcq([
            [
              'Why did Kira change her research question?',
              ['Her first topic had already been thoroughly investigated.', 'She could not get permission for her first topic.', 'Her tutor suggested a different topic.'],
              'A',
              'I realised dozens of people had already studied exactly that question',
              'Permission would have been tricky, but that was not what stopped her.',
            ],
            [
              'Where did the idea for her new project come from?',
              ['a lecture she attended', 'her own living situation', 'a friend’s research'],
              'B',
              'My flat looks out over a park',
              'The lecture did not mention sound; her friend’s flat is only a comparison.',
            ],
            [
              'What does Kira say about earlier studies?',
              ['They found no effect of trees.', 'Most took place in artificial conditions.', 'They were mainly carried out in Asia.'],
              'B',
              'nearly all of them played recordings to people sitting in a lab while showing them photos',
              'They found greenery made a difference, and most came from Scandinavia.',
            ],
            [
              'What did Kira find when she measured noise in the two streets?',
              ['The street with trees was quieter.', 'The levels changed only in the evening.', 'There was little difference between them.'],
              'C',
              'the readings were within a decibel of each other',
              'She expected the leafy street to be quieter.',
            ],
            [
              'What problem does the tutor point out?',
              ['Conditions on the day could influence responses.', 'The interviews may be too short.', 'Traffic levels may vary between streets.'],
              'A',
              "you'll get different answers whatever the noise is doing",
              'Sunshine or drizzle could change how people feel about a street.',
            ],
          ]),
        ],
      },
      {
        lines: `
          tutor: Talk me through the interviews themselves.
          kira: I'll stand at the same spot in each street and stop passers-by. I'll only talk to adults who live in the street or have a job there. Tourists react to everything as new, so I'll leave them out.
          tutor: Sensible. And ethics?
          kira: Before anything else, they sign a consent form. I've had it approved by the ethics committee already.
          tutor: Good. Then what?
          kira: Then they just stand still for two minutes, eyes open, and listen. I did try it with eyes closed, but people felt silly and kept giggling.
          tutor: I'm not surprised.
          kira: After that, they give the street a score for how loud it seems, from one to ten. I'll have a card with a scale printed on it, so they can point.
          tutor: And will you ask them to describe what they heard?
          kira: Yes, in their own words. Rather than scribbling notes, I'll record what they say on my phone, so I can concentrate on listening. Then I'll transcribe it all later.
          tutor: How long does each one take?
          kira: About a quarter of an hour. And as a thank-you, everyone gets a voucher for the café on the corner. The owner's agreed to give me thirty of them at half price.
          tutor: Very enterprising. How many people are you aiming for?
          kira: Thirty in each street, if I can manage it.
          tutor: That's a reasonable sample for a project of this size. Have you thought about how you'll analyse the descriptions?
          kira: I'm going to sort them into categories, like traffic, voices, birds and wind, and see which ones people mention more in each street. I'm also going to note the time and the weather for every interview, just in case.
          tutor: Good. Birdsong might turn out to be the key difference.
          tutor: Good. Let's meet again once you've done the first ten.
        `,
        groups: [
          flow(
            'Interview procedure',
            limit(1),
            [
              'Recruit adults who [[live]] nearby or are employed there',
              'Obtain signed [[consent]]',
              'A silent listening period of two [[minutes]]',
              'Loudness is rated using a numbered [[scale]]',
              'Their descriptions are captured using a [[phone]]',
              'Each person is thanked with a café voucher',
            ],
            [
              ['adults who live in the street or have a job there', 'Tourists are left out.'],
              ['they sign a consent form', 'Approved by the ethics committee.'],
              ['they just stand still for two minutes', 'Eyes open; eyes closed made people giggle.'],
              ['a card with a scale printed on it', 'They score loudness from one to ten.'],
              ["I'll record what they say on my phone", 'Instead of writing notes.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["I'd have needed permission to put sound sensors", 21, 'Not what stopped her.'],
      ['Not my lecture on urban design', 22, 'The idea came from her own flat.'],
      ['Most of it comes out of Scandinavia', 23, 'Location, not the problem.'],
      ['I expected the leafy one to come out quieter', 24, 'The readings were almost the same.'],
      ['I did try it with eyes closed', 28, 'Eyes stay open.'],
    ],
  }),

  part({
    n: 4,
    title: 'How habits form',
    intro: 'You will hear a lecture about how habits form and how they can be changed.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good afternoon. Today's topic is something all of us have, and most of us would like to change: habits. I'll cover what habits are, how they're formed in the brain, and then what the research says about changing them.
          prof: Let's start with how much of our lives they account for. One well-known diary study estimated that roughly forty per cent of what people do on a given day isn't really decided at all. It's simply repeated, often in the same place, while their minds are elsewhere.
          prof: That might sound worrying, but it's actually very efficient. Because routine actions run on autopilot, the brain has more capacity left over for things that are new or difficult.
          prof: We can see this shift in brain scans. When you're first learning something, say reversing a car into a tight space, the regions at the front of the brain, which are responsible for planning, are working very hard.
          prof: With practice, activity moves to deeper structures called the basal ganglia, and eventually you can park while holding a conversation.
          prof: This is also why habits are so hard to shift. Even when we decide to stop, the old pattern is still stored there, waiting for the right moment to be triggered again.
          prof: Researchers describe habits as a loop with three parts. First, there's the cue, which can be almost anything: where you are, what time it is, who you're with, or how you're feeling.
          prof: Boredom is a very common one. Think how often you reach for your phone when nothing's happening.
          prof: Second, there's the routine, the behaviour itself. And third, there's the reward. The reward is the signal that tells your brain: remember this.
          prof: So how long does it take to form a new habit? You may have heard it takes twenty-one days. That figure comes from a plastic surgeon in the nineteen-fifties, writing about how patients got used to their new faces, and there's no real science behind it.
          prof: In a study at University College London, volunteers chose a new daily behaviour, like drinking water at breakfast or going for a run before dinner, and the researchers tracked how long it took for it to feel automatic. On average, that turned out to be sixty-six days, though for some people it was well over two hundred.
        `,
        groups: [
          notes(
            'Habits',
            limit(1, true),
            [
              '- proportion of everyday actions that are automatic: around [[40|forty]] per cent',
              '- benefit: brain freed for unfamiliar or [[difficult]] tasks',
              '- beginners rely on the brain areas used for [[planning]]',
              '# The habit loop',
              '- triggers can be emotional states such as [[boredom]]',
              '- routine: the behaviour itself',
              '- the payoff makes the brain [[remember]] the sequence',
              '- in one experiment, the typical wait until an action felt natural: [[66|sixty-six]] days',
            ],
            [
              ['roughly forty per cent of what people do on a given day', 'It is repeated rather than decided.'],
              ['things that are new or difficult', 'Routine actions run on autopilot.'],
              ['which are responsible for planning', 'Later, activity moves to the basal ganglia.'],
              ['Boredom is a very common one', 'Cues can also be places, times or people.'],
              ['the signal that tells your brain: remember this', 'The reward is the third part of the loop.'],
              ['that turned out to be sixty-six days', 'Twenty-one days is a myth with no science behind it.'],
            ],
          ),
        ],
      },
      {
        lines: `
          prof: The same study produced another useful finding. People worried about breaking their streak, but missing the odd day hardly made any difference. What actually counted was doing it again and again in a consistent setting.
          prof: This tells us something about changing habits, too. People who've just moved house often find it easier to break a bad habit, because so many of the old cues have simply vanished.
          prof: Most of us can't move every time we want to change, of course. So the usual advice is not to fight the loop, but to work with it.
          prof: One approach, sometimes called habit stacking, is to attach a new behaviour to an old one. For instance, you might do a few stretches every time you put the kettle on.
          prof: Say you raid the biscuit tin whenever work gets stressful. Keep the trigger and the reward, but swap the biscuits for a quick walk round the block. You still get a break and a change of scene; you just get them in a different way.
          prof: Finally, a word about willpower. We tend to admire people with strong self-control and assume they spend their days heroically saying no.
          prof: But studies suggest they don't resist urges more often than the rest of us. Instead, they set up their lives so that they face fewer temptations in the first place.
          prof: They don't keep sweets in the house, and they leave their phone in another room while they work. In other words, the most effective strategy isn't strength of character. It's design.
          prof: I should add that none of this means personality is irrelevant, only that it matters rather less than we tend to assume.
          prof: Next week, we'll look at how companies use exactly these principles to keep us coming back to their apps.
        `,
        groups: [
          sentences(
            limit(2),
            [
              'Success depended mostly on repeating the behaviour in an unchanging [[setting]].',
              'A change of address helps people alter their behaviour since many familiar [[cues]] no longer exist.',
              'Someone who eats snacks when under stress could replace this with a [[walk]].',
              'People who seem disciplined simply arrange to meet fewer [[temptations]].',
            ],
            [
              ['doing it again and again in a consistent setting', 'Missing the odd day hardly mattered.'],
              ['so many of the old cues have simply vanished', 'Moving house removes old cues.'],
              ['swap the biscuits for a quick walk round the block', 'Keep the trigger and reward; change the routine.'],
              ['they face fewer temptations in the first place', 'They do not resist urges more often than others.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['You may have heard it takes twenty-one days', 36, 'A myth; the study found sixty-six.'],
      ['missing the odd day hardly made any difference', 37, 'Not what mattered.'],
      ["they don't resist urges more often than the rest of us", 40, 'They avoid temptations instead.'],
    ],
  }),
])
