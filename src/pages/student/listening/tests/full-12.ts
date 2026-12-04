import type { MapSpec } from '../practice-data'
import { form, limit, map, matching, mcq, notes, part, person, test } from '../build'

const TOWN: MapSpec = {
  title: 'Lantern Festival, Market Square area',
  description:
    'Map of a town centre, with north at the top. Market Square is in the middle. The Town Hall, marked You are here, stands on the south side of the square. ' +
    'High Street runs east to west along the north side of the square. Church Lane leads north from the middle of High Street to a church at the top of the map. ' +
    'A river runs along the west edge of the map, crossed by a bridge at the western end of High Street. A park lies in the south-east corner. ' +
    'Letter A is on the bridge. Letter B is beside the church, on its east side. Letter C is in the middle of Market Square. Letter D is at the corner of High Street and Church Lane, on the east side. ' +
    'Letter E is at the eastern end of High Street. Letter F is in the park. Letter G is on the riverbank, south of the bridge. Letter H is in the north-west corner of the square.',
  shapes: [
    { kind: 'river', d: 'M40 20 C 60 140, 30 300, 55 450' },
    { kind: 'road', d: 'M40 150 H 620' },
    { kind: 'road', d: 'M330 150 V 40' },
    { kind: 'building', x: 290, y: 20, w: 80, h: 40, label: 'Church' },
    { kind: 'field', x: 180, y: 190, w: 300, h: 170, label: 'Market Square' },
    { kind: 'building', x: 270, y: 370, w: 120, h: 50, label: 'Town Hall' },
    { kind: 'green', x: 500, y: 300, w: 120, h: 130, label: 'Park' },
    { kind: 'label', x: 560, y: 140, text: 'High Street', small: true },
  ],
  points: { A: [50, 150], B: [400, 40], C: [330, 322], D: [365, 120], E: [600, 175], F: [585, 412], G: [75, 300], H: [200, 210] },
  here: [330, 435],
  hereLabel: 'TOWN HALL',
}

const desk = person('desk', 'Jack', 'Booking assistant', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')
const kate = person('kate', 'Kate', 'Caller', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')
const org = person('org', 'Rachel', 'Festival organiser', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const ruby = person('ruby', 'Ruby', 'Student', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const finn = person('finn', 'Finn', 'Student', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')
const prof = person('prof', 'Dr Kemp', 'Lecturer', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')

export default test('full-12', [
  part({
    n: 1,
    title: 'Booking a kayak tour',
    intro: 'You will hear a woman phoning a company to book a kayak tour for a group of friends.',
    speakers: [desk, kate],
    blocks: [
      {
        lines: `
          desk: G'day, Bluewater Kayaks, Jack speaking.
          kate: Hi, Jack. I'm organising a day out for some friends next month, and we'd like to go on one of your kayak tours.
          desk: Great stuff. We run three. Do you know which one you're after?
          kate: I was looking at the Sunset Paddle on your website.
          desk: That's a lovely one, but it's only a couple of hours, just along the bay and back.
          kate: Hmm. We were hoping for a whole day, really. Something that goes out to the islands.
          desk: Then you want the Island Explorer. You paddle out round the three islands, and stop for lunch on a beach that you can only reach by water.
          kate: That sounds perfect.
          desk: It's beautiful out there. You often see dolphins, and there's a colony of seals on the furthest island.
          kate: Oh, my friends will love that. How long does it take altogether?
          desk: It's our longest tour, about five hours, depending on the wind.
          kate: And the price?
          desk: The Sunset tour is sixty dollars, but this one includes lunch and a guide for the whole day, so it's $95 per person. || The Sunset tour is sixty dollars, but this one includes lunch and a guide for the whole day, so it's ninety-five dollars per person.
          kate: OK. There'll be six of us, but I should warn you that four of them have never been in a kayak.
          desk: That's no problem at all. Most of our customers are beginners. We don't let them go in a single, though. Each beginner shares a double with someone who's paddled before, or with one of the guides.
          kate: That's reassuring.
          desk: And all our guides are qualified instructors, so you're in safe hands.
          kate: Do we need to be strong swimmers?
          desk: You need to be comfortable in the water, but you'll be wearing a life jacket the whole time.
          kate: Good. When could we go? Saturday the 20th would be ideal.
          desk: Let me look. I'm sorry, Saturday's fully booked. For six people, the earliest I've got is the day after, the Sunday. || Let me look. I'm sorry, Saturday's fully booked. For six people, the earliest I've got is the day after, the Sunday.
          kate: Sunday the 21st, then. That's fine for everyone. || Sunday the twenty-first, then. That's fine for everyone.
          desk: Great. The tour leaves at nine, but we need half an hour to fit everyone with life jackets and give a safety talk, so please be at the beach hut by 8.30. || Great. The tour leaves at nine, but we need half an hour to fit everyone with life jackets and give a safety talk, so please be at the beach hut by half past eight.
          kate: Early start, then. I'll make sure they know.
          desk: There's free parking behind the hut, and a café that opens at eight if anyone needs a coffee.
        `,
        groups: [
          form(
            'Bluewater Kayaks — booking',
            limit(1, true),
            [
              'Tour: Island [[Explorer]]',
              'Length: about [[5|five]] hours, with lunch on a beach',
              'Price per person: $[[95|ninety-five]]',
              'Group size: 6 (4 beginners)',
              'Beginners: in [[double]] kayaks',
              'Date: Sunday [[21|21st]]',
              'Arrive by: [[8.30|8:30]] am',
            ],
            [
              ['Then you want the Island Explorer', 'The Sunset Paddle is too short.'],
              ['about five hours, depending on the wind', 'The longest tour.'],
              ["so it's $95 per person", 'The Sunset tour is $60.'],
              ['Each beginner shares a double', 'Beginners are not allowed in singles.'],
              ['Sunday the 21st, then', 'Saturday the 20th is fully booked.'],
              ['please be at the beach hut by 8.30', 'The tour itself leaves at nine.'],
            ],
          ),
        ],
      },
      {
        lines: `
          desk: Can I take a name for the booking?
          kate: Kate Ingleby. That's I-N-G-L-E-B-Y. || Kate Ingleby. That's I, N, G, L, E, B, Y.
          desk: Thanks, Kate. Is there anything we should know about anyone's health? Injuries, medical conditions, that sort of thing?
          kate: Nobody's injured. One of my friends has mild asthma, but it's well controlled and she does a lot of sport. The bigger issue is that another friend gets seasick quite easily, even on a ferry.
          desk: Kayaks are usually better than boats for that, because you're so close to the water, but she might want to take a tablet beforehand, just in case.
          kate: I'll tell her. Is there a minimum age, out of interest? One of my friends has a ten-year-old who'd love it, though he's not coming this time.
          desk: It's twelve for this tour, so maybe next year.
          kate: OK. What should we bring?
          desk: We provide the paddling jackets, the life jackets and waterproof bags for your phones and keys. So you just need a hat and sunscreen, and a change of clothes, because I can promise you everyone gets wet.
          kate: Even the experienced ones?
          desk: Especially the experienced ones. They tend to show off.
          kate: Ha. And what if we need to cancel?
          desk: It used to be twenty-four hours' notice, but people kept cancelling at the last minute, so now it's free up to forty-eight hours before. After that, we keep half the cost. And of course, if we cancel because of the weather, you get everything back.
          kate: That's fair. Do you need a deposit?
          desk: No, you can pay on the day. We take cards or cash. I'll send you a confirmation by text.
          kate: Brilliant. Thanks, Jack.
          desk: No worries. See you on the twenty-first, and fingers crossed for good weather.
        `,
        groups: [
          form(
            'Further details',
            limit(1, true),
            [
              'Name: Kate [[Ingleby]]',
              'Health: one person gets [[seasick]] easily',
              'Bring: hat, sunscreen and a change of [[clothes]]',
              'Cancellation: free up to [[48|forty-eight]] hours before',
            ],
            [
              ['I-N-G-L-E-B-Y', 'The surname is spelt out.'],
              ['another friend gets seasick quite easily', 'The asthma is well controlled.'],
              ['and a change of clothes', 'Everyone gets wet.'],
              ["now it's free up to forty-eight hours before", 'It used to be twenty-four hours.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['I was looking at the Sunset Paddle', 1, 'Too short; they choose the Island Explorer.'],
      ['The Sunset tour is sixty dollars', 3, 'Not the Island Explorer price.'],
      ["We don't let them go in a single", 4, 'Beginners use doubles.'],
      ['Saturday the 20th would be ideal', 5, 'Fully booked.'],
      ['The tour leaves at nine', 6, 'They must arrive earlier.'],
      ['One of my friends has mild asthma', 8, 'Not the health issue noted.'],
      ['waterproof bags for your phones and keys', 9, 'Provided by the company.'],
      ['It used to be twenty-four hours', 10, 'The old rule.'],
    ],
  }),

  part({
    n: 2,
    title: 'A lantern festival',
    intro: 'You will hear a festival organiser talking to volunteers before a town lantern festival.',
    speakers: [org],
    blocks: [
      {
        lines: `
          org: Hello, everyone, and thank you so much for giving up your Saturday evening. I'm Rachel, and I chair the festival committee. Some of you have helped before, but for those who haven't, let me tell you a bit about how all this started.
          org: People often assume the festival was set up to raise money. It does raise quite a lot now, for local charities, but that's not how it began. Fourteen years ago, the children at St Mary's Primary made paper lanterns in class and walked them round the square one dark November evening with their parents. Other schools asked to join in the following year, and it just grew. Now we expect around eight thousand people, and some come from as far away as Scotland.
          org: Each year we have a theme, and this year it's the river. We did ask the schools for ideas, and space came top, but the committee felt we should mark something local. The town grew up around the old ford, where travellers crossed the river, so it felt right to celebrate that. It's also our tenth festival with a theme, but that's a coincidence. You'll see lanterns shaped like fish, boats and herons; the schools have been working on them for weeks.
          org: There's one important change this year. Last year a lantern went up in flames during the parade. Thankfully nobody was hurt, but it was frightening. So candles and real flames are now banned completely, and every lantern has a little LED light inside. The lanterns themselves are still made of paper and willow, as always, and the parade follows exactly the same route.
          org: Now, timings. The stalls open at four, and the parade itself sets off at six o'clock sharp. We need every volunteer here ninety minutes before the parade starts, so that we can brief you and get you to your positions.
          org: You'll each be given a high-visibility jacket. Please don't write on it. And at the end of the night, hand it in at the Town Hall before you go home; we use them year after year, and they're expensive to replace.
        `,
        groups: [
          mcq([
            [
              'How did the festival begin?',
              ['as an activity for pupils', 'as a celebration of the river', 'as a way of raising money'],
              'A',
              'the children at St Mary\'s Primary made paper lanterns in class',
              'It raises money now, but that is not how it began.',
            ],
            [
              'Why was the river chosen as this year’s theme?',
              ['It is the tenth festival with a theme.', 'It reflects how the town started.', 'The schools voted for it.'],
              'B',
              'The town grew up around the old ford, where travellers crossed the river',
              'The schools chose space, and the tenth year is a coincidence.',
            ],
            [
              'What change has been made this year?',
              ['Naked flames are no longer allowed.', 'The parade route is shorter.', 'Lanterns must be made of plastic.'],
              'A',
              'So candles and real flames are now banned completely',
              'The route and materials are the same.',
            ],
            [
              'What time must volunteers arrive?',
              ['4.00', '4.30', '6.00'],
              'B',
              'We need every volunteer here ninety minutes before the parade starts',
              'The parade starts at six, so volunteers arrive at 4.30. The stalls open at four.',
            ],
            [
              'What are volunteers asked to do with their jackets?',
              ['keep them as a souvenir', 'return them after the event', 'write their names on them'],
              'B',
              'hand it in at the Town Hall before you go home',
              'They are reused every year; volunteers should not write on them.',
            ],
          ]),
        ],
      },
      {
        lines: `
          org: I'd like everyone to know where the key points are, because people will be asking you all evening. Let's look at the map. We're at the Town Hall, on the south side of Market Square.
          org: Last year, the lanterns were collected on the riverbank, just south of the bridge, but it got very muddy. So this year everyone will gather with their lanterns on the bridge itself, at the western end of High Street. That's where the parade starts.
          org: If anyone feels unwell, the first aid tent will be right in the centre of the square, so it's easy to find from every direction. It's staffed by volunteers from the ambulance service, from four until the end.
          org: For younger children, there'll be lantern-making and face painting in the park, which is in the bottom right-hand corner of the map, beyond the square.
          org: The café on the corner of High Street and Church Lane will be open late, but the food stalls will all be at the far end of High Street, to the east, well away from the parade route. There'll be about twenty of them, selling everything from hot soup to Thai curry.
          org: And most important of all: lost children. If you find a child on their own, take them up Church Lane to the church. Our lost children point is right next to it, on the right-hand side as you walk up the lane towards the door. Every child should be handed to a member of staff wearing a green armband, never to another parent.
          org: Please make sure you know where that is before the crowds arrive. One last thing: the toilets are inside the Town Hall, and they'll be open all evening. Thank you all again; we couldn't do it without you. Right, any questions?
        `,
        groups: [
          map(TOWN, [
            ['Lantern collection point', 'A', 'everyone will gather with their lanterns on the bridge itself', 'On the bridge: A. Last year it was on the riverbank (G).'],
            ['First aid tent', 'C', 'the first aid tent will be right in the centre of the square', 'The middle of the square: C.'],
            ["Children's craft area", 'F', 'in the park, which is in the bottom right-hand corner of the map', 'In the park: F.'],
            ['Food stalls', 'E', 'the food stalls will all be at the far end of High Street, to the east', 'The east end of High Street: E. The café is D.'],
            ['Lost children point', 'B', 'right next to it, on the right-hand side as you walk up the lane towards the door', 'Walking north, the right is east: B.'],
          ]),
        ],
      },
    ],
    traps: [
      ['People often assume the festival was set up to raise money', 11, 'Not how it began.'],
      ['space came top', 12, 'Not chosen.'],
      ["It's also our tenth festival with a theme", 12, 'A coincidence.'],
      ['The stalls open at four', 14, 'Not the volunteers’ time.'],
      ['Please don\'t write on it', 15, 'Not allowed.'],
      ['the lanterns were collected on the riverbank', 16, 'Last year (G).'],
      ['The café on the corner of High Street and Church Lane', 19, 'The café is D, not the food stalls.'],
    ],
  }),

  part({
    n: 3,
    title: 'A presentation on microplastics',
    intro: 'You will hear two environmental science students, Ruby and Finn, preparing a presentation on microplastics.',
    speakers: [ruby, finn],
    blocks: [
      {
        lines: `
          ruby: OK, Finn, the presentation's on Thursday, so we'd better get organised. We've both done the reading. What stood out for you?
          finn: Honestly? I knew they were tiny, and I'd expected them to last for hundreds of years. What I didn't expect was that they've turned up in snow in the Arctic and on mountain tops, miles from anywhere. The wind carries them.
          ruby: I read that some had even been found in human blood.
          finn: That came up in two of the articles.
          ruby: That's scary. For me, it was where they actually come from. I'd assumed it was mostly plastic bags and bottles breaking down in the sea.
          finn: Me too. And every time you wash a fleece, thousands of fibres go down the drain.
          ruby: Right, but that article from the environment agency said that in many countries the largest single source is the rubber that wears off vehicle wheels on the road. It gets washed into rivers when it rains.
          finn: I'd never thought of that.
          ruby: Apparently it's especially bad near motorways.
          ruby: What did you make of the health side?
          finn: It's hard to say. One article claimed that breathing them in might be worse than eating them, but that was pure speculation. And some people say the whole thing's been exaggerated.
          ruby: I think the honest position is that nobody knows yet how much harm they do. The studies are only just getting going.
          finn: Agreed. We should say that clearly, rather than trying to scare people. Dr Patel always says we should separate what's known from what's guessed.
          ruby: And the solutions? There were quite a few.
          finn: Banning synthetic clothes would never happen; people wouldn't stand for it. Fitting something to washing machines that catches the fibres seemed the most realistic to me. France is going to make it compulsory in new machines.
          ruby: That makes sense. It's cheap, and it doesn't ask people to change their habits.
          finn: And unlike most of the other ideas, it could start as early as next year.
        `,
        groups: [
          mcq([
            [
              'What surprised Finn most about microplastics?',
              ['how small they are', 'their presence in remote places', 'how long they last'],
              'B',
              "they've turned up in snow in the Arctic and on mountain tops, miles from anywhere",
              'He knew they were tiny and expected them to last.',
            ],
            [
              'According to one article, the biggest source of microplastics in many countries is',
              ['plastic bags.', 'car tyres.', 'synthetic clothes.'],
              'B',
              'the largest single source is the rubber that wears off vehicle wheels on the road',
              'Ruby had assumed it was bags and bottles.',
            ],
            [
              'What do the students agree about the health effects?',
              ['The evidence is still incomplete.', 'The effects are less serious than claimed.', 'Breathing microplastics is worse than eating them.'],
              'A',
              'nobody knows yet how much harm they do',
              'The breathing claim is speculation.',
            ],
            [
              'Which solution does Finn think is most practical?',
              ['cleaning the oceans', 'devices that trap fibres from laundry', 'banning synthetic clothes'],
              'B',
              'Fitting something to washing machines that catches the fibres seemed the most realistic to me',
              'A ban would never be accepted.',
            ],
          ]),
        ],
      },
      {
        lines: `
          finn: We need to say something about the articles we used. Shall we go through them?
          ruby: Yes. Hollis first. I thought that was the best introduction. You don't need a science degree to follow it, and the diagrams really help.
          finn: It's also the shortest, which helps.
          finn: Agreed. Then Nakamura. The statistics were heavy going, I'll admit, but they tested thousands of fish from every ocean, so the results are hard to argue with.
          ruby: Some of the graphs were brilliant, too.
          ruby: Then Okoro. That one worried me at first.
          finn: Because of the conclusions?
          ruby: No, the conclusions seemed reasonable. But it turns out the research was paid for by a company that sells water filters. That doesn't mean it's wrong, but we should mention it.
          finn: Definitely. And Brandt?
          ruby: I thought there was a mistake in one of the tables, but I'd just misread it. The real problem is that it was written a decade ago, and a lot has happened since.
          finn: OK. And Lindgren. At first I thought it disagreed with the others, but it doesn't really. What I liked is that she actually puts forward something we could do about it. That's where the washing-machine idea comes from.
          ruby: Good. Shall we finish with the idea of cleaning up the oceans? It gets a lot of attention.
          finn: I'd say that's the best long-term answer, to be honest.
          ruby: I'm not convinced. Cost isn't the issue; there's plenty of money going into those projects. But nets can't pick up something smaller than a grain of sand, which is what most of it is.
          finn: Fair point. Let's put both views on the last slide.
          ruby: Should we do a quiz at the start?
          finn: We've only got ten minutes. Let's not.
          ruby: Fine. I'll do the first half, on sources and health, and you do the articles and solutions.
          finn: Deal. Let's run through it on Wednesday evening, and time ourselves, so we don't go over the ten minutes again like last term.
        `,
        groups: [
          matching(
            'What do the students say about each article? Choose FIVE answers from the box and write the correct letter, A–H, next to Questions 25–29.',
            'Comments',
            [
              'Its funding raises doubts.',
              'It is no longer current.',
              'It is accessible to non-specialists.',
              'Its data set is extensive.',
              'It suggests a way forward.',
              'Its findings conflict with the others.',
              'It has factual mistakes.',
              'It is too specialised.',
            ],
            [
              ['Hollis', 'C', "You don't need a science degree to follow it", 'The diagrams help.'],
              ['Nakamura', 'D', 'they tested thousands of fish from every ocean', 'The statistics are heavy going, but the sample is large.'],
              ['Okoro', 'A', 'the research was paid for by a company that sells water filters', 'The conclusions seem reasonable.'],
              ['Brandt', 'B', 'it was written a decade ago', 'The supposed mistake was a misreading.'],
              ['Lindgren', 'E', 'she actually puts forward something we could do about it', 'It does not really disagree with the others.'],
            ],
          ),
          mcq([
            [
              'What does Ruby think about cleaning up the oceans?',
              ['It would be too expensive.', 'Most of the pollution cannot be captured.', 'It is the best long-term solution.'],
              'B',
              'nets can\'t pick up something smaller than a grain of sand',
              'Cost is not the issue, and the long-term view is Finn’s.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['I knew they were tiny', 21, 'Not the surprise.'],
      ["I'd assumed it was mostly plastic bags and bottles", 22, 'Not the biggest source.'],
      ['every time you wash a fleece', 22, 'A source, but not the biggest.'],
      ['some people say the whole thing\'s been exaggerated', 23, 'Not what they agree.'],
      ['The statistics were heavy going', 26, 'Not too technical to use.'],
      ['That one worried me at first', 27, 'The issue is the funding.'],
      ['I thought there was a mistake in one of the tables', 28, 'A misreading.'],
      ["I'd say that's the best long-term answer", 30, 'Finn’s view, not Ruby’s.'],
    ],
  }),

  part({
    n: 4,
    title: 'The paperback book',
    intro: 'You will hear a lecture about the history of the paperback book.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning. Today I want to look at an invention so ordinary that we hardly notice it: the paperback book. I'll argue that it changed not just publishing, but who reads, and what they read. I'll start with what came before, then look at the launch of Penguin in the nineteen-thirties, and finally at what's happened since.
          prof: Books with paper covers aren't new, of course. In the nineteenth century, cheap novels were sold at railway stations, for people to read on long journeys. But these were mostly sensational stories, and nobody took them seriously. They were often called yellowbacks, because of the colour of their covers.
          prof: The real revolution came in 1935, when an English publisher called Allen Lane launched Penguin Books.
          prof: The story goes that he was stuck at a station in Devon, looking for something decent to read on the train home, and found nothing but magazines and trashy fiction. His idea was to sell good books, serious literature and non-fiction, at a price anyone could afford. Whether the story is entirely true is another matter, but it's certainly a good one, and Lane told it many times.
          prof: He priced them at sixpence each, the same as a packet of cigarettes, which was a very deliberate comparison. At the time, an ordinary new novel might cost seven shillings and sixpence.
          prof: Other publishers were horrified. They thought that if good books were that cheap, nobody would buy hardbacks any more, and the whole industry would collapse. Many refused to sell him the rights to their titles. One even described cheap editions as a threat to civilisation, and others simply waited for him to fail.
          prof: Bookshops weren't interested either; there wasn't enough profit in a sixpenny book. What saved him was an order for more than sixty thousand copies from Woolworths, which ran department stores all over the country. The first ten titles included novels by Ernest Hemingway and Agatha Christie, and within a year Penguin had sold three million copies.
          prof: The covers were also new. Instead of pictures, they used simple colour-coded bands, so readers could see at a glance what kind of book it was.
          prof: Orange meant fiction, dark blue meant biography, and green meant crime. The penguin logo itself was sketched by a junior member of staff who was sent to London Zoo to draw the birds.
          prof: During the Second World War, paperbacks really came into their own. Millions were shipped overseas to soldiers, who needed something light to carry and something to fill the long hours of waiting. Penguin even produced special editions explaining how to survive in the jungle or identify enemy aircraft.
          prof: After the war, they appeared in supermarkets and at airports, which meant they reached people who would never have gone into a bookshop. Publishers also discovered that a striking cover could sell a book on its own, and covers became much more colourful and dramatic.
          prof: And they changed education. Lecturers could suddenly expect students to buy twenty books a term instead of three, and the lists of texts on university courses grew accordingly.
          prof: In the nineteen-sixties, paperbacks were also at the centre of a famous court case, when Penguin was prosecuted for publishing an uncensored novel. It won, and the case is often seen as a turning point for freedom of expression in Britain.
          prof: Many people expected e-books to finish the paperback off. Sales did fall for a while. But in some countries, sales of printed books have actually gone up among young readers in recent years, partly thanks to social media. Some publishers now argue that a physical book has become something people like to own and display, rather than simply read.
          prof: Next week, we'll be looking at the history of the newspaper, and asking whether it will survive the next twenty years. Please read the two chapters on the reading list before then, and think about where you yourselves get your news.
        `,
        groups: [
          notes(
            'The paperback book',
            limit(1, true),
            [
              '- 1800s: inexpensive fiction for train passengers, sold at [[stations]]',
              '- [[1935]]: serious books become affordable',
              '- each was as cheap as [[cigarettes]]',
              '- rivals predicted people would stop buying [[hardbacks]]',
              '- rescue came from a [[department]] store chain',
              '- green covers indicated [[crime]]',
              '- light weight made them ideal for [[soldiers|troops]]',
              '- sold in shops for groceries and at [[airports]]',
              '- students were set longer reading [[lists]]',
              '- printed copies are selling better with [[young]] people',
            ],
            [
              ['cheap novels were sold at railway stations', 'For people to read on journeys.'],
              ['The real revolution came in 1935', 'Penguin Books was launched.'],
              ['the same as a packet of cigarettes', 'He priced each book at sixpence.'],
              ['nobody would buy hardbacks any more', 'Other publishers were horrified.'],
              ['which ran department stores all over the country', 'Woolworths; bookshops were not interested.'],
              ['and green meant crime', 'Orange was fiction, dark blue biography.'],
              ['Millions were shipped overseas to soldiers', 'They needed something light to carry.'],
              ['they appeared in supermarkets and at airports', 'Reaching people who never visited bookshops.'],
              ['the lists of texts on university courses grew accordingly', 'Students could buy many more books.'],
              ['sales of printed books have actually gone up among young readers', 'Despite e-books.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Many refused to sell him the rights to their titles', 34, 'A reaction, not the fear.'],
      ["Bookshops weren't interested either", 35, 'The order came from department stores.'],
      ['Orange meant fiction', 36, 'Fiction was orange.'],
      ['Sales did fall for a while', 40, 'Not the recent trend.'],
    ],
  }),
])
