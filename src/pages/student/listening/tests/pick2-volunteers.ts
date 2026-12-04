import { choose2, part, person, test } from '../build'

const coord = person('coord', 'Gary', 'Event organiser', 'm', 'en-AU', 'AsGY6GCuJNcXklospqtq')

export default test('pick2-volunteers', [
  part({
    n: 2,
    title: 'A beach clean-up day',
    intro: 'You will hear an organiser talking to volunteers before a beach clean-up.',
    speakers: [coord],
    blocks: [
      {
        lines: `
          coord: Morning, everyone, and thanks for turning up so early on a Sunday. I'm Gary, and I've been organising these clean-ups once a month for nearly two years now.
          coord: Today's our twentieth on this beach, and in that time we've pulled more than four tonnes of rubbish off the sand.
          coord: People usually assume we mostly find glass bottles, but they're actually quite rare these days.
          coord: If you count the items, the top two are bottle tops and cigarette ends, tiny things you'd hardly notice. Food wrappers come in third.
          coord: Fishing nets and rope are a different story. There aren't many of them, but they make up most of the weight.
          coord: Every item goes on a tally sheet, and at the end of the year we send the figures to a national marine charity, which uses them to push for changes in the law.
          coord: Right, safety. Everyone should have a pair of gloves. Keep them on the whole time, even if it gets hot, and wash your hands before you eat anything.
          coord: If you come across anything sharp, broken glass, or worse, a needle, don't touch it, not even with your gloves on.
          coord: Push one of the yellow flags into the sand right beside it, so it's easy to find again, and then tell one of the team leaders in the orange vests.
          coord: They've got a special container for that kind of thing, so don't put it in your own bag. And there's no need to take a photo of it, either.
          coord: Now, people often ask who pays for all this. The answer is nobody gets paid, including me.
          coord: The water at the tent is ours. We buy it out of the donations box, so help yourselves.
          coord: But the council does help us out. All the litter pickers and hoops you're holding come from their depot, on loan, and they go back on Monday.
          coord: And their lorry picks up the filled sacks from the car park at one o'clock, so you won't have to drag them home with you.
          coord: My daughter runs our page online, by the way, so if you've got any photos of today, send them to her.
          coord: We'll finish at twelve. We used to hand out T-shirts at the end, but the money for those ran out last year, and we stopped doing certificates a while ago too.
          coord: What I can promise is that the café on the seafront will give every one of you a cup of tea or coffee, on the house.
          coord: And the team that finds the strangest object gets a voucher for the bookshop in town. Last time it was a bowling ball, so the bar's quite high.
          coord: Unfortunately the parking isn't free, even for volunteers. We asked the council, but they wouldn't budge. Right, let's get started.
        `,
        groups: [
          choose2(
            'Which TWO kinds of rubbish are found most often?',
            ['plastic caps', 'fishing nets', 'the remains of cigarettes', 'glass bottles', 'food wrappers'],
            ['A', 'C'],
            [
              ['the top two are bottle tops and cigarette ends', 'By number of items.'],
              ['and cigarette ends, tiny things', 'Fishing gear is heaviest, glass is rare and wrappers come third.'],
            ],
          ),
          choose2(
            'Which TWO things should volunteers do if they find something sharp?',
            ['pick it up with gloves on', 'show where it is', 'photograph it', 'let a supervisor know', 'put it in their own bag'],
            ['B', 'D'],
            [
              ['Push one of the yellow flags into the sand right beside it', 'So it is easy to find again.'],
              ['tell one of the team leaders in the orange vests', 'They have a special container.'],
            ],
          ),
          choose2(
            'Which TWO things does the council do?',
            ['provide drinking water', 'loan tools', 'pay the volunteers', 'remove the collected waste', 'run the online page'],
            ['B', 'D'],
            [
              ['come from their depot, on loan', 'The litter pickers and hoops go back on Monday.'],
              ['their lorry picks up the filled sacks', 'From the car park at one o’clock.'],
            ],
          ),
          choose2(
            'Which TWO things will volunteers get after the clean-up?',
            ['something to drink', 'a T-shirt', 'a certificate', 'the chance of winning something', 'free parking'],
            ['A', 'D'],
            [
              ['a cup of tea or coffee, on the house', 'From the café on the seafront.'],
              ['the team that finds the strangest object gets a voucher', 'For the bookshop in town.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['People usually assume we mostly find glass bottles', 11, 'Glass is rare.'],
      ['they make up most of the weight', 11, 'Heaviest, not most common.'],
      ['not even with your gloves on', 13, 'Do not pick it up.'],
      ['The water at the tent is ours', 15, 'The organisers provide water, not the council.'],
      ['We used to hand out T-shirts at the end', 17, 'Not any more.'],
      ["the parking isn't free", 17, 'No free parking.'],
    ],
  }),
])
