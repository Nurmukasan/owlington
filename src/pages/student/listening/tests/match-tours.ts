import { matching, part, person, test } from '../build'

const rep = person('rep', 'Carla', 'Holiday rep', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')

export default test('match-tours', [
  part({
    n: 2,
    title: 'Excursions from a holiday resort',
    intro: 'You will hear a holiday representative describing day trips to a group of tourists.',
    speakers: [rep],
    blocks: [
      {
        lines: `
          rep: Good morning, everyone, and welcome to the resort. I'm Carla, I'll be your rep for the week, and I'd like to run through the excursions you can book with us at the desk in the lobby.
          rep: Let's start with the Old Town walking tour. It's been running for nearly twenty years, and it's led by a local historian who knows every corner of the place.
          rep: It goes ahead whatever the weather, so bring an umbrella just in case. But the streets up there are cobbled and very steep, so do leave the sandals at the hotel and put on a proper pair of trainers.
          rep: Next, the boat trip to the Blue Caves. The water inside is the most amazing colour, and you can swim if you want to.
          rep: The boat only takes twelve passengers, though, and it's usually full by Tuesday, so if you're keen, put your name down this morning.
          rep: Then there's the wine and olive tour. You visit two family farms up in the hills and see how the oil is pressed.
          rep: People always ask whether they need to bring sandwiches. You don't. At the second farm you sit down to a big farmhouse lunch, and that's in the price.
          rep: For something more active, there's the mountain bike day. The route's fine for beginners, and you don't need to be particularly fit, because it's mostly downhill.
          rep: We provide bikes and helmets. But I'm afraid our insurance company won't let anyone under sixteen take part, so it's not one for families with younger children.
          rep: The market trip runs on Saturday mornings. People assume a coach all the way to the capital must cost a lot, but at twelve euros, nothing else we offer comes close.
          rep: It's basically transport there and back, and once you arrive, you're free to wander round on your own. You'll be back at the hotel by two.
          rep: If you're interested in wildlife, you might like the dolphin watching trip. Some people worry it'll be called off if it's windy, but the boat's big and very stable.
          rep: What you do need to know is that the dolphins feed at dawn, so you'll have to be down at reception by half past five. Breakfast is served on board.
          rep: And finally, the evening of traditional music. It's held in a village square, with local musicians and dancers, and it's a tradition that goes back centuries, so don't expect anything modern.
          rep: It's a wonderful night out, but bear in mind that the coach doesn't bring you back here until well after midnight.
          rep: Right, if you'd like to book anything, I'll be at my desk until eleven. And if you have any problems during your stay, my phone number is on the noticeboard.
        `,
        groups: [
          matching(
            'What does Carla say about each excursion? Choose SEVEN answers from the box and write the correct letter, A–I, next to Questions 11–17.',
            'Information',
            [
              'Food is provided.',
              'Not everyone is allowed to take part.',
              'It returns at a late hour.',
              'Visitors need suitable footwear.',
              'Visitors must get up early.',
              'Early booking is advisable.',
              'It costs less than the others.',
              'It may be cancelled in bad weather.',
              'It has been introduced recently.',
            ],
            [
              ['Old Town walking tour', 'D', 'put on a proper pair of trainers', 'The streets are cobbled and steep; it runs in all weather and is not new.'],
              ['Blue Caves boat trip', 'F', "it's usually full by Tuesday", 'Only twelve passengers, so put your name down early.'],
              ['wine and olive tour', 'A', 'you sit down to a big farmhouse lunch', 'Lunch is included, so no sandwiches are needed.'],
              ['mountain bike day', 'B', "won't let anyone under sixteen take part", 'Fitness is not needed, but there is an age limit.'],
              ['market trip', 'G', 'nothing else we offer comes close', 'At twelve euros it is the cheapest.'],
              ['dolphin watching', 'E', 'be down at reception by half past five', 'The dolphins feed at dawn; wind is not a problem.'],
              ['traditional music evening', 'C', "the coach doesn't bring you back here until well after midnight", 'It is an old tradition, not a new trip.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['It goes ahead whatever the weather', 11, 'It is not cancelled in bad weather.'],
      ["you don't need to be particularly fit", 14, 'The limit is age, not fitness.'],
      ["Some people worry it'll be called off if it's windy", 16, 'It is not cancelled.'],
      ["it's a tradition that goes back centuries", 17, 'It is not new.'],
    ],
  }),
])
