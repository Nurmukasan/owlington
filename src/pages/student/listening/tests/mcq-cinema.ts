import { mcq, part, person, test } from '../build'

const host = person('host', 'Simon', 'Radio presenter', 'm', 'en-GB', 'JBFqnCBsd6RMkjVDRZzb')

export default test('mcq-cinema', [
  part({
    n: 2,
    title: 'A community cinema',
    intro: 'You will hear a radio presenter talking about a community cinema that has reopened.',
    speakers: [host],
    blocks: [
      {
        lines: `
          host: This week on Town Talk, I'm at the Regal, the art deco cinema on Bridge Street, which reopened last month after standing empty for nearly twelve years.
          host: The Regal was built in 1936, and in its heyday more than a thousand people could watch a film here at once. || The Regal was built in nineteen thirty-six, and in its heyday more than a thousand people could watch a film here at once.
          host: There's a popular myth that television killed it off. And it's true that the council inspected the roof in the nineties, and there was talk of it being dangerous, but it passed.
          host: What really finished the Regal was the twelve-screen complex out by the ring road. Within two years, audiences here had halved.
          host: It's been rescued by a group of local volunteers, who set up a charity to buy the building.
          host: They'd pinned their hopes on a lottery grant, but in the end that covered less than a quarter of the price.
          host: A film distributor did offer to help, but only if the Regal agreed to show its films, and the volunteers turned that down.
          host: The bulk came from ordinary people in the town, many of them giving just a few pounds each.
          host: The restoration was a huge job. The seats had been ripped out and sold years ago, and the roof was letting in water.
          host: But what nearly defeated them was the ceiling. It's covered in decorative plaster, and they spent eight months trying to track down craftsmen who still knew how to do that kind of work.
          host: The new Regal has two smaller screens instead of one big one, and upstairs there's a bar.
          host: Some people assumed that was to attract a younger crowd, and they do hold the odd quiz night up there.
          host: But really it's about keeping the place going. The profit on drinks pays for the heating, which in a building this size is no small thing.
          host: As for what's on, the Regal doesn't try to compete with the multiplex for the latest Hollywood hits.
          host: Instead, you'll find classics, foreign-language films and documentaries, and short films made by students at the local schools.
          host: Tickets are half price on Tuesdays, and school groups come in on Thursday afternoons.
          host: And midweek, on Wednesday mornings, the Regal runs screenings where the lights stay half up and nobody minds a bit of crying. They're aimed at new mums and dads.
          host: I asked the chair of the charity, Margaret Doyle, what's been the best part. She said it isn't the films, lovely as they are, and it isn't the schools, though she loves having them.
          host: It's seeing pensioners who came here as children walking back through the doors. Some of them even had their first date in the back row.
          host: If you'd like to get involved, the Regal is always looking for helpers. You don't need any experience, because they'll train you, and you don't need to know anyone there.
          host: But they do ask you to give up a couple of evenings every month, as a minimum, so they can plan the rotas.
        `,
        groups: [
          mcq([
            [
              'Why did the Regal close?',
              ['People preferred to watch television.', 'A competitor opened on the edge of town.', 'The building was found to be unsafe.'],
              'B',
              'the twelve-screen complex out by the ring road',
              'Television is a myth, and the roof passed its inspection.',
            ],
            [
              'Where did the largest share of the purchase price come from?',
              ['a lottery grant', 'individual residents', 'a film company'],
              'B',
              'The bulk came from ordinary people in the town',
              'The lottery covered less than a quarter, and the distributor’s offer was refused.',
            ],
            [
              'What was the hardest part of the restoration?',
              ['replacing the seats', 'repairing the roof', 'locating specialist workers'],
              'C',
              'trying to track down craftsmen who still knew how to do that kind of work',
              'The seats and the roof were problems, but the ceiling nearly defeated them.',
            ],
            [
              'What is the main purpose of the new bar?',
              ['to help cover running costs', 'to attract a younger audience', 'to provide space for events'],
              'A',
              'The profit on drinks pays for the heating',
              'Younger people and quiz nights are mentioned, but the real reason is money.',
            ],
            [
              'Which type of film does the Regal avoid showing?',
              ['recent big-budget releases', 'documentaries', 'work by local pupils'],
              'A',
              'the latest Hollywood hits',
              'It leaves those to the multiplex; documentaries and school films are shown.',
            ],
            [
              'What is special about Wednesday mornings?',
              ['Tickets are cheaper.', 'There are showings for people with very young children.', 'Schools visit the cinema.'],
              'B',
              "They're aimed at new mums and dads",
              'Half price is on Tuesdays and school groups come on Thursdays.',
            ],
            [
              'What does the chair of the charity find most rewarding?',
              ['the return of people who knew the cinema long ago', 'the involvement of local schools', 'the range of films on offer'],
              'A',
              'seeing pensioners who came here as children walking back through the doors',
              'She says it is not the films or the schools.',
            ],
            [
              'What do new helpers need?',
              ['experience of working in a cinema', 'a willingness to work regularly', 'a recommendation from a member'],
              'B',
              'give up a couple of evenings every month',
              'No experience is needed, and they do not need to know anyone.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ["There's a popular myth that television killed it off", 11, 'A myth, not the reason.'],
      ["They'd pinned their hopes on a lottery grant", 12, 'It covered less than a quarter.'],
      ['the roof was letting in water', 13, 'Not the biggest problem.'],
      ['Some people assumed that was to attract a younger crowd', 14, 'Not the real purpose.'],
      ['Tickets are half price on Tuesdays', 16, 'Tuesday, not Wednesday.'],
      ["You don't need any experience", 18, 'Experience is not required.'],
    ],
  }),
])
