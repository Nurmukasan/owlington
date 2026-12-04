import { form, limit, part, person, test } from '../build'

const nurse = person('nurse', 'Gemma', 'Veterinary receptionist', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const owner = person('owner', 'Mr Rhodes', 'Pet owner', 'm', 'en-GB', 'HOLINJYuuNipXUTD7z8k')

export default test('spell-vet', [
  part({
    n: 1,
    title: 'Registering a pet with a vet',
    intro: 'You will hear a man phoning a veterinary clinic to register his dog.',
    speakers: [nurse, owner],
    blocks: [
      {
        lines: `
          nurse: Good morning, Harbourside Vets, Gemma speaking.
          owner: Oh, hello. We've just moved to the area, and I'd like to register my dog with you, if you're taking new patients.
          nurse: We certainly are. Welcome to Swansea! Can I start with your name?
          owner: It's Gerald Rhodes. That's R-H-O-D-E-S. || It's Gerald Rhodes. That's R, H, O, D, E, S.
          owner: People always want to write it like the road you drive on, but there's an H after the R.
          nurse: Got it. And what's your dog called?
          owner: Well, officially she's got a ridiculous name from the breeder, Lady Philippa of Wharfedale, but nobody uses that.
          owner: At home she's Pippa. P-I-double P-A. || At home she's Pippa. P, I, double P, A.
          nurse: That's much easier to shout across a park. What breed is she?
          owner: People usually think she's a small greyhound, but she's a whippet. W-H-I-double P-E-T. || People usually think she's a small greyhound, but she's a whippet. W, H, I, double P, E, T.
          nurse: Oh, lovely. They're such gentle dogs, though they can be very fast when they see a squirrel.
          owner: Tell me about it. She pulled me over in the park last week.
          nurse: How old is she?
          owner: She's three. Well, she'll be four in June, so not far off.
          nurse: And do you know roughly what she weighs?
          owner: At her last check-up she was twelve point one kilos, but she's lost a bit since then.
          owner: I put her on the bathroom scales on Sunday, holding her, and worked it out. She's 11.4 kilos now. || I put her on the bathroom scales on Sunday, holding her, and worked it out. She's eleven point four kilos now.
          nurse: That sounds about right for her size. Is she microchipped?
          owner: Yes. Hang on, I've got her paperwork here. This number at the top is her insurance policy, 4417, so that's not it.
          nurse: We only need the last four digits of the chip for now. We'll scan her when she comes in anyway.
          owner: Right. They're 0072. || Right. They're oh, oh, seven, two.
          nurse: Thanks. And where was she registered before? We'll ask them to send her records over.
          owner: She saw the breeder's vet as a puppy, up near York, but for the last two years she's been with the Mayfield Clinic in Leeds. That's M-A-Y-F-I-E-L-D. || She saw the breeder's vet as a puppy, up near York, but for the last two years she's been with the Mayfield Clinic in Leeds. That's M, A, Y, F, I, E, L, D.
          nurse: That's a long way to come. What brought you down here?
          owner: My wife got a job at the university, and we've always loved the coast. The dog's already discovered the beach, and she's been sandy ever since.
          nurse: And what's your new address?
          owner: It's 19 Quarry Lane. That's Q-U-A-double R-Y. || It's nineteen Quarry Lane. That's Q, U, A, double R, Y.
          nurse: Oh, up the hill behind the church? It's a lovely spot, but a steep walk.
          owner: It is. Good exercise for both of us, though.
          nurse: And the postcode?
          owner: SA3 4LW. || S, A, three, four, L, W.
          nurse: Sorry, was that an L or an N in the middle?
          owner: L, as in London.
          nurse: Lovely. Is she up to date with her vaccinations?
          owner: She had her booster in the spring, so she should be fine until next year. It'll all be in her records.
          nurse: Good. And do you use any flea or worm treatment?
          owner: We give her a tablet every few months. We've got a couple left, but we'll need more soon.
          nurse: We can sort that out when she comes in. We also run a health plan, which covers her vaccinations and treatments for a monthly fee. I'll send you a leaflet.
          owner: Thanks, I'll have a look. Our last vet had something similar, and it saved us quite a lot of money.
        `,
        groups: [
          form(
            'Harbourside Vets — registration',
            limit(2, true),
            [
              'Owner: Gerald [[Rhodes]]',
              'Pet’s name: [[Pippa]]',
              'Breed: [[whippet]]',
              'Age: [[3|three]]',
              'Weight: [[11.4]] kg',
              'Microchip (last four digits): [[0072]]',
              'Previous vet: the [[Mayfield]] Clinic, Leeds',
              'Address: 19 [[Quarry]] Lane',
              'Postcode: [[SA3 4LW|SA34LW]]',
            ],
            [
              ["It's Gerald Rhodes. That's R-H-O-D-E-S", 'There is an H after the R, unlike the word road.'],
              ["At home she's Pippa", 'The breeder’s long name is not used; double P in the middle.'],
              ["she's a whippet", 'People think she is a greyhound, but she is not.'],
              ["She's three", 'She will be four in June, but she is three now.'],
              ["She's 11.4 kilos now", 'The 12.1 kilos was her old weight.'],
              ["They're 0072", 'The 4417 at the top is her insurance policy.'],
              ['the Mayfield Clinic in Leeds', 'The breeder’s vet near York was only when she was a puppy.'],
              ["It's 19 Quarry Lane. That's Q-U-A-double R-Y", 'The street name is spelt out with a double R.'],
              ['SA3 4LW', 'The receptionist asks about N, but the letter is L.'],
            ],
          ),
        ],
      },
      {
        lines: `
          nurse: Finally, would you like to book a first check-up? It's free for new patients, and it's a good chance for her to get used to us.
          owner: Yes, please. Do you have anything on Saturday?
          nurse: Saturday morning's completely full, I'm afraid, and we close at twelve. I could do Thursday at quarter past three?
          owner: Hmm, I'll be at work then. Is there anything later in the week?
          nurse: Let me see. How about Friday, at twenty to five?
          owner: That works. I can leave the office a bit early.
          nurse: Great. Bring any medicine she's taking, and try not to feed her for a couple of hours beforehand, in case we need to take blood.
          owner: Will do. And if there's an emergency at night?
          nurse: Our phone line goes through to an out-of-hours service after seven, and they'll tell you where to go.
          owner: That's reassuring. Thanks very much, Gemma.
        `,
        groups: [
          form(
            'Appointment',
            limit(1, true),
            ['First check-up: Friday at [[4.40|4:40]] pm'],
            [['How about Friday, at twenty to five?', 'Twenty to five is 4.40. Saturday is full and Thursday is no good for him.']],
          ),
        ],
      },
    ],
    traps: [
      ['Lady Philippa of Wharfedale', 2, 'Her official name is not the one used.'],
      ["she'll be four in June", 4, 'She is three now.'],
      ['she was twelve point one kilos', 5, 'Her old weight.'],
      ['her insurance policy, 4417', 6, 'Not the microchip.'],
      ["the breeder's vet as a puppy", 7, 'Not her most recent vet.'],
      ['I could do Thursday at quarter past three?', 10, 'He is at work then.'],
    ],
  }),
])
