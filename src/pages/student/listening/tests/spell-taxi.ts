import { form, limit, part, person, test } from '../build'

const op = person('op', 'Darren', 'Taxi company operator', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')
const lin = person('lin', 'Ms Zhao', 'Caller', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')

export default test('spell-taxi', [
  part({
    n: 1,
    title: 'Booking an airport taxi',
    intro: 'You will hear a woman phoning a taxi company to book a car to the airport.',
    speakers: [op, lin],
    blocks: [
      {
        lines: `
          op: Castle Cars, good afternoon. Darren speaking.
          lin: Hi. I'd like to book a taxi to the airport for next week, please.
          op: No problem at all. Can I take your name?
          lin: Yes, it's Lin Zhao. That's Z-H-A-O. || Yes, it's Lin Zhao. That's Z, H, A, O.
          op: Sorry, was the first letter a J?
          lin: No, Z, as in zebra. People often get that wrong.
          op: Thanks. And where are we picking you up from?
          lin: Well, my flat's in the city centre, but I'm staying with my sister at the moment while mine's being painted.
          lin: So it'll be from her house: 27 Kingsley Gardens. That's K-I-N-G-S-L-E-Y. || So it'll be from her house: twenty-seven Kingsley Gardens. That's K, I, N, G, S, L, E, Y.
          op: Oh, near the hospital. I know it. Is there anywhere for the driver to park?
          lin: There's a driveway, so he can pull right up to the door. The house has a blue gate.
          op: Perfect. And which day is it for?
          lin: My ticket said Tuesday the 16th, but the airline changed the flight last week, so it's now the Wednesday, the 17th. || My ticket said Tuesday the sixteenth, but the airline changed the flight last week, so it's now the Wednesday, the seventeenth.
          op: That happens a lot at the moment. Half our customers seem to have had their flights changed this year.
          lin: It's very annoying. I had to cancel a hotel night because of it.
          op: What time does it leave?
          lin: Ten past eleven in the morning, and they want us there two hours before. So if you came at about eight, that should be plenty.
          op: I wouldn't risk it, to be honest. There are roadworks on the motorway all next week, and the queues have been terrible.
          op: I'd make it quarter past seven, to be on the safe side.
          lin: Oh dear. Well, I'd rather sit in the airport with a coffee than miss the plane. Let's do that.
          op: Good idea. Which terminal are you flying from?
          lin: My booking confirmation says Terminal 1, but I got an email yesterday saying the airline has moved everything to Terminal 3.
          op: Yes, that's right. They all moved at the start of the month. And do you have the flight number? Our drivers like to check for delays.
          lin: It's EI 2647, to Dublin. || It's E, I, two six four seven, to Dublin.
          lin: I'm coming back the following Sunday, but I'll book a car for that separately, once I know what time I land.
        `,
        groups: [
          form(
            'Castle Cars — airport booking',
            limit(2, true),
            [
              'Name: Lin [[Zhao]]',
              'Pick-up: 27 [[Kingsley]] Gardens',
              'Date: Wednesday [[17|17th]]',
              'Pick-up time: [[7.15|7:15]] am',
              'Terminal: [[3|three]]',
              'Flight number: [[EI 2647|EI2647]]',
            ],
            [
              ["it's Lin Zhao. That's Z-H-A-O", 'The operator asks about J, but it is Z, as in zebra.'],
              ["27 Kingsley Gardens. That's K-I-N-G-S-L-E-Y", 'Her sister’s house, not her own flat.'],
              ["so it's now the Wednesday, the 17th", 'The flight was moved from Tuesday the 16th.'],
              ["I'd make it quarter past seven", 'She suggests eight, but the operator warns about roadworks.'],
              ['the airline has moved everything to Terminal 3', 'Terminal 1 is on her old confirmation.'],
              ["It's EI 2647", 'Two letters and four digits.'],
            ],
          ),
        ],
      },
      {
        lines: `
          op: And how many of you are travelling?
          lin: Just me, but I've got two big suitcases. It's a three-week trip, and I never manage to pack light, however hard I try.
          lin: And I'd thought about leaving my golf clubs at home, but the courses over there are the whole reason I'm going.
          op: Then we'll need to send an estate car. A normal saloon won't have room for all that.
          lin: Does that cost more?
          op: A little. A saloon to the airport is thirty-nine pounds, but the estate is forty-eight.
          lin: That's fine. Can I pay by card?
          op: Yes, the driver takes cards, or you can pay online in advance.
          lin: I'll just pay in the car. Is a tip included?
          op: No, but it's entirely up to you. Our drivers will also help you with your bags, of course, so you won't need to lift anything.
          lin: That's good to hear. That bag weighs a ton.
          op: Lovely. Now, the driver will text you when he's on his way. What's the best number?
          lin: I'd better give you my mobile, because my sister's landline is always engaged. It's 07812 004 395. || I'd better give you my mobile, because my sister's landline is always engaged. It's oh seven eight one two, double oh four, three nine five.
          op: Thanks. I'll send a confirmation to that number in a minute.
          op: There'll be a receipt number on it, but that's just for our accounts department. The one you'll need if you want to change anything is your booking reference.
          op: That's CC 8130. || That's C, C, eight one three oh.
          lin: Great. And if the flight's delayed again?
          op: Just call us as soon as you hear, and we'll move the pick-up. There's no charge for changes made at least two hours before.
          lin: Perfect. Thanks so much, Darren.
          op: You're welcome. Have a good trip, and I hope the weather's kind to you over there.
          lin: So do I. Last time I went, it rained every single day, but I still played every morning.
          op: That's real dedication! Bye for now, then.
        `,
        groups: [
          form(
            'Booking details',
            limit(2, true),
            [
              'Luggage: two suitcases and [[golf clubs]]',
              'Fare: £[[48|forty-eight]] (estate car)',
              'Mobile: [[07812 004 395|07812004395]]',
              'Booking reference: CC [[8130]]',
            ],
            [
              ['my golf clubs', 'She thought about leaving them at home, but decided to take them.'],
              ['but the estate is forty-eight', 'Thirty-nine pounds is the price of a saloon.'],
              ["It's 07812 004 395", '“Double oh” means 00; her sister’s landline is not used.'],
              ["That's CC 8130", 'The receipt number is only for the accounts department.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['was the first letter a J?', 1, 'It is Z.'],
      ["my flat's in the city centre", 2, 'She is being collected from her sister’s house.'],
      ['My ticket said Tuesday the 16th', 3, 'The flight was moved.'],
      ['if you came at about eight', 4, 'The operator suggests an earlier time.'],
      ['My booking confirmation says Terminal 1', 5, 'The airline has moved terminals.'],
      ['A saloon to the airport is thirty-nine pounds', 8, 'An estate car is needed for the luggage.'],
    ],
  }),
])
