import { form, limit, part, person, test } from '../build'

const desk = person('desk', 'Amber', 'Gym receptionist', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const kofi = person('kofi', 'Kofi', 'Caller', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')

export default test('spell-gym', [
  part({
    n: 1,
    title: 'Joining a gym',
    intro: 'You will hear a man joining a gym over the phone.',
    speakers: [desk, kofi],
    blocks: [
      {
        lines: `
          desk: Good morning, Pulse Fitness, Amber speaking. How can I help?
          kofi: Hi. I'd like to join, please. I've been meaning to for months, and I've finally run out of excuses.
          desk: Well, we're glad to hear it. I can do the whole thing over the phone, if you've got ten minutes or so.
          kofi: Sure, that's fine. I'm on my lunch break.
          desk: Great. I've got your first name as Kofi, from the enquiry form you filled in on our website. What's your surname?
          kofi: It's Asante-Boateng. That's A-S-A-N-T-E, then a hyphen, then B-O-A-T-E-N-G. || It's Asante-Boateng. That's A, S, A, N, T, E, then a hyphen, then B, O, A, T, E, N, G.
          desk: Thanks. And your date of birth?
          kofi: The 13th... no, sorry, I always do that. It's the 30th of November, 1994. || The thirteenth... no, sorry, I always do that. It's the thirtieth of November, nineteen ninety-four.
          desk: No problem. We ask because there's a discount for under-twenty-fives, but I'm afraid you've just missed it.
          kofi: Story of my life.
          desk: We do have a student rate as well. Are you studying at all?
          kofi: Not any more, unfortunately. I finished my master's three years ago.
          desk: And what's your address?
          kofi: It's Flat 6, 112 Thornbury Road. That's T-H-O-R-N-B-U-R-Y. || It's flat six, one one two Thornbury Road. That's T, H, O, R, N, B, U, R, Y.
          desk: Is that the road behind the big supermarket?
          kofi: That's the one. It's about ten minutes on foot from you, which is partly why I picked this gym.
          desk: And the postcode?
          kofi: BS7 9QT. || B, S, seven, nine, Q, T.
          desk: Sorry, the line's not great. Was that a U?
          kofi: No, Q, as in queen.
          desk: Lovely. Could I take a phone number?
          kofi: Yes, it's 07700 851 263. || Yes, it's oh seven seven double oh, eight five one, two six three.
          kofi: Oh, wait, I've got that wrong. It's 07700 851 236. The last two are the other way round. || Oh, wait, I've got that wrong. It's oh seven seven double oh, eight five one, two three six. The last two are the other way round.
          desk: Thanks. We'll only use it if there's a problem with your payments, or if a class you've booked is cancelled.
          kofi: That's fine. I don't want lots of marketing calls.
          desk: Don't worry, we never do that. And finally an email address, so we can send you the contract.
          kofi: Well, there's my work one, but I'd rather not use that.
          kofi: My personal one is kofi.ab@quickmail.net. That's Q-U-I-C-K, then mail, all one word. || My personal one is kofi dot a b, at quickmail dot net. That's Q, U, I, C, K, then mail, all one word.
          desk: Perfect. The contract should reach you within the hour.
        `,
        groups: [
          form(
            'Pulse Fitness — new member',
            limit(2, true),
            [
              '= First name: Kofi',
              'Surname: [[Asante-Boateng]]',
              'Date of birth: [[30|30th]] November 1994',
              'Address: Flat 6, [[112]] [[Thornbury]] Road',
              'Postcode: [[BS7 9QT|BS79QT]]',
              'Phone: [[07700 851 236|07700851236]]',
              'Email: kofi.ab@[[quickmail]].net',
            ],
            [
              ["It's Asante-Boateng. That's A-S-A-N-T-E", 'A hyphenated surname: A-S-A-N-T-E, hyphen, B-O-A-T-E-N-G.'],
              ["It's the 30th of November, 1994", 'He first says the 13th by mistake, then corrects it.'],
              ["It's Flat 6, 112 Thornbury Road", 'The house number; Flat 6 is already printed.'],
              ["112 Thornbury Road. That's T-H-O-R-N-B-U-R-Y", 'The street name is spelt out letter by letter.'],
              ['BS7 9QT', 'The receptionist asks about U, but the letter is Q, as in queen.'],
              ["It's 07700 851 236", 'He corrects the last two digits.'],
              ['My personal one is kofi.ab@quickmail.net', 'He does not want to use his work address.'],
            ],
          ),
        ],
      },
      {
        lines: `
          desk: Now, we have two kinds of membership. Off-Peak is twenty-two pounds a month, and you can come in any time before four on weekdays, and all day at weekends.
          kofi: Ah, I'm at work until five, so that's no good to me.
          desk: Then you'd want our Anytime membership, which gives you access from six in the morning until ten at night, seven days a week.
          desk: That's thirty-four pounds a month.
          kofi: OK, I'll go for that one.
          desk: There's also a one-off joining fee of fifteen pounds, but we don't charge it if you sign up for a full year.
          kofi: I was thinking of just trying it for a month or two. But if it saves me fifteen pounds, I'll commit to the year.
          kofi: Does the monthly price include classes?
          desk: Most of them. Spinning and yoga are included; the boxing sessions are extra, because they're run by an outside coach.
          kofi: Fine. And is there any parking?
          desk: There's a small car park, but it fills up after work. Most people cycle. There are racks by the entrance.
          kofi: I'll probably walk anyway. It'll count as a warm-up.
          desk: Exactly. Now, when would you like to start? Everyone has a free induction first, where a trainer shows you how to use the equipment safely.
          kofi: Could I come in this Saturday?
          desk: I'm afraid inductions only run on weekdays. The earliest I can do is Monday the 2nd, at seven in the evening. || I'm afraid inductions only run on weekdays. The earliest I can do is Monday the second, at seven in the evening.
          kofi: Perfect, put me down for that. How long does it take?
          desk: About an hour. Wear trainers and something comfortable, and have a snack beforehand, but not a big meal.
          desk: Your membership number will be PF 5081. You'll need it to book classes on the app. || Your membership number will be P, F, five oh eight one. You'll need it to book classes on the app.
          kofi: Do I need to bring anything?
          desk: Just some photo ID, and a towel. We used to provide them, but people kept taking them home!
          desk: Oh, and the changing rooms have lockers, so bring a padlock, or you can buy one from reception for a few pounds.
          kofi: Fair enough. Thanks for your help, Amber.
          desk: You're welcome. See you on Monday.
        `,
        groups: [
          form(
            'Membership',
            limit(1, true),
            [
              'Type: Anytime, £[[34|thirty-four]] per month',
              'Induction: Monday [[2|2nd]], 7 pm',
              'Membership number: PF [[5081]]',
            ],
            [
              ["That's thirty-four pounds a month", 'Off-Peak (£22) is no good because he works until five.'],
              ['The earliest I can do is Monday the 2nd', 'Inductions do not run at weekends, so Saturday is impossible.'],
              ['Your membership number will be PF 5081', 'Read as single digits: five oh eight one.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['The 13th', 2, 'He corrects himself straight away.'],
      ['Was that a U?', 5, 'It is Q, as in queen.'],
      ["Yes, it's 07700 851 263", 6, 'Corrected: the last two digits are swapped.'],
      ["there's my work one", 7, 'He gives his personal address instead.'],
      ['Off-Peak is twenty-two pounds a month', 8, 'He works until five, so he chooses Anytime.'],
      ['Could I come in this Saturday?', 9, 'Inductions are only on weekdays.'],
    ],
  }),
])
