import { matching, part, person, test } from '../build'

const ivy = person('ivy', 'Ivy', 'Student', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const tom = person('tom', 'Tom', 'Student', 'm', 'en-AU', 'IKne3meq5aSn9XLyUdCD')

export default test('match-seminar', [
  part({
    n: 3,
    title: 'Comparing city transport policies',
    intro: 'You will hear two urban planning students, Ivy and Tom, discussing cities they have studied.',
    speakers: [ivy, tom],
    blocks: [
      {
        lines: `
          ivy: Shall we go through the cities before the seminar? We've each read about three of them, so we'd better make sure we're not saying the same thing.
          tom: Good idea. Let's start with Copenhagen. Everyone knows about the cycling there, obviously.
          ivy: Yes, but the article I read was about how they actually got people onto bikes. It wasn't the hire schemes, which came quite late.
          ivy: It was that they stopped just painting a white line at the edge of the road. Most of their lanes have a kerb between the bikes and the cars, so even nervous riders feel safe.
          tom: Makes sense. My mum won't cycle here for exactly that reason. What about Bogotá?
          ivy: Well, Bogotá's also famous for closing main roads to cars every Sunday so people can walk and cycle, but that wasn't really the focus.
          ivy: The article was about the buses. They have their own lanes, and you pay at the station before you get on, so they move almost like trains.
          tom: And the point was that it cost the city a fraction of what a metro would have.
          ivy: Exactly. They got most of the benefits for something like a tenth of the price. What did you find on Singapore?
          tom: Singapore's quite extreme. Before you're allowed to own a car at all, you have to buy a permit, and the government decides how many to issue each year.
          tom: The permit sometimes costs more than the car itself.
          ivy: Wow. That wouldn't go down well here. And London?
          tom: London's congestion charge, where drivers pay to enter the centre. You'd think the story would be that it cut traffic.
          tom: And it did at first, but within a few years the traffic was almost back to where it started, partly because of roadworks.
          tom: What the article said really made a difference was that by law the income has to go back into transport, and most of it went into improving the bus network.
          ivy: That's a good contrast with Singapore. Freiburg was yours too, wasn't it?
          tom: Yes. There's a district called Vauban, built on an old army base. The houses there simply don't come with anywhere to leave a car.
          tom: If you really want one, you have to buy a space in a garage at the edge of the district, and it costs thousands, so most people don't bother.
          ivy: I like that. And Seoul was mine. In the middle of the city there was an elevated motorway built on top of an old stream.
          ivy: In 2003, the mayor had it pulled down and opened the stream up again. Now it's a long park, and people eat their lunch by the water. || In two thousand and three, the mayor had it pulled down and opened the stream up again. Now it's a long park, and people eat their lunch by the water.
          tom: And the traffic didn't get worse?
          ivy: That's what surprised everyone. It didn't. People found other routes or switched to the buses.
          tom: I was going to add Tallinn, where public transport is free for residents, but I think six cities is plenty.
          ivy: Agreed. Let's keep it to six and do it properly.
        `,
        groups: [
          matching(
            'Which policy is described for each city? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 21–26.',
            'Policies',
            [
              'getting rid of an urban highway',
              'restricting the number of private vehicles',
              'protected routes for cyclists',
              'reinvesting driver payments in public transport',
              'a low-cost substitute for an underground railway',
              'homes built without space for cars',
              'free public transport',
              'banning cars on certain days',
            ],
            [
              ['Copenhagen', 'C', 'Most of their lanes have a kerb between the bikes and the cars', 'Not painted lines, and not the hire schemes.'],
              ['Bogotá', 'E', 'it cost the city a fraction of what a metro would have', 'The Sunday road closures were not the focus of the article.'],
              ['Singapore', 'B', 'the government decides how many to issue each year', 'A permit is needed before owning a car.'],
              ['London', 'D', 'by law the income has to go back into transport', 'The fall in traffic did not last.'],
              ['Freiburg', 'F', "The houses there simply don't come with anywhere to leave a car", 'Parking is only in an expensive garage at the edge.'],
              ['Seoul', 'A', 'the mayor had it pulled down', 'The motorway was removed and the stream uncovered.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["Bogotá's also famous for closing main roads to cars every Sunday", 22, 'Not the policy discussed.'],
      ['You\'d think the story would be that it cut traffic', 24, 'The traffic reduction did not last.'],
      ['I was going to add Tallinn', 26, 'Free transport is in Tallinn, which is not one of the six.'],
    ],
  }),
])
