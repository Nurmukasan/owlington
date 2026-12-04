import { mcq, part, person, test } from '../build'

const prof = person('prof', 'Dr Stevens', 'Lecturer', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')

export default test('mcq-lecture', [
  part({
    n: 4,
    title: 'The economics of queues',
    intro: 'You will hear part of a lecture about why people queue and how organisations manage queues.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Today I want to look at something we all experience almost every day but rarely stop to think about, and that's queuing.
          prof: Economists and psychologists have been studying queues for decades, and some of what they've found is genuinely counter-intuitive.
          prof: Let's start with a well-known case from an airport in the United States. Passengers there complained constantly about how long it took to get their luggage.
          prof: So the airport did the obvious thing. It took on more baggage handlers, and the average wait fell to around eight minutes, which is well within the industry standard.
          prof: And yet the number of complaints barely changed.
          prof: When managers looked more closely, they found that passengers were walking for about a minute from the plane and then standing at the carousel for seven.
          prof: They considered putting television screens in the baggage hall to entertain people, but in the end they did something rather bolder.
          prof: The answer wasn't to speed up the bags at all. Instead, the airport moved the arrival gates away from the main building and sent the luggage to the furthest carousel.
          prof: Passengers now walked for six minutes and stood still for only two. Complaints almost vanished.
          prof: The lesson is that empty time feels longer than busy time, which is why you so often find mirrors beside lifts in hotels.
          prof: A second factor is uncertainty. A wait of unknown length feels far longer than one where you know what to expect.
          prof: Announcing how long the wait will be, even when it's long, makes people noticeably calmer.
          prof: Some managers believe this only works when the wait is short, but the research suggests otherwise.
          prof: The danger is getting the estimate wrong in one direction. Guess too high, and people are pleasantly surprised. Guess too low, and they get angry.
          prof: This is why some theme parks routinely display waiting times slightly longer than they expect.
          prof: Third, and perhaps most important, is fairness. What really makes people's blood boil isn't the length of the wait, or even a slow cashier.
          prof: It's watching someone sneak in ahead of them.
          prof: That explains the popularity of the single snake-shaped line that feeds several counters, which you'll see in many banks and post offices.
          prof: Is it quicker? Not necessarily. Overall it can even be slightly slower. It does save a bit of floor space in a small shop, but that's not why customers like it.
          prof: They like it because nobody can be unlucky and pick the slow line. Everyone's treated the same.
          prof: Finally, a word about priority passes, which many theme parks now sell, so that people can go straight to the front.
          prof: They bring in a great deal of money, and they're very popular with the people who buy them, obviously.
          prof: But researchers found that other visitors, who had to watch these people walk past them, rated their whole day lower, even if their own wait was no longer than usual.
          prof: So the extra income may come at a cost. Next week, we'll look at how online queues work, which raise some quite different questions.
        `,
        groups: [
          mcq([
            [
              'What was the effect of hiring extra baggage handlers?',
              ['Passengers stopped complaining.', 'Passengers remained dissatisfied.', 'Luggage arrived more slowly.'],
              'B',
              'the number of complaints barely changed',
              'The wait fell to about eight minutes, but people still complained.',
            ],
            [
              'How did the airport finally solve the problem?',
              ['by increasing the distance passengers had to cover', 'by installing screens in the baggage hall', 'by delivering luggage more quickly'],
              'A',
              'the airport moved the arrival gates away from the main building',
              'Screens were considered, and the speed of the bags was not changed.',
            ],
            [
              'According to the lecturer, giving an estimate of the wait',
              ['is only useful for short waits.', 'increases people’s tolerance.', 'often causes anger.'],
              'B',
              'makes people noticeably calmer',
              'It works for long waits too; only an estimate that is too low causes anger.',
            ],
            [
              'What causes customers the most annoyance?',
              ['the length of the wait', 'people jumping the line', 'slow staff'],
              'B',
              "It's watching someone sneak in ahead of them",
              'The lecturer says it is not the length of the wait or a slow cashier.',
            ],
            [
              'Why do customers prefer a single line feeding several counters?',
              ['It is always quicker.', 'It is perceived as more equal.', 'It takes up less room.'],
              'B',
              "Everyone's treated the same",
              'It can be slower, and the space saved is not the reason.',
            ],
            [
              'What does the lecturer say about priority passes?',
              ['They reduce a park’s income.', 'They can spoil the experience of other customers.', 'They are popular with all visitors.'],
              'B',
              'rated their whole day lower',
              'They earn money and are popular only with those who buy them.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['the average wait fell to around eight minutes', 31, 'Shorter waits did not stop complaints.'],
      ['They considered putting television screens in the baggage hall', 32, 'An idea that was not used.'],
      ['Some managers believe this only works when the wait is short', 33, 'The research suggests otherwise.'],
      ['Guess too low, and they get angry', 33, 'Only underestimates cause anger.'],
      ['It does save a bit of floor space', 35, 'Not the reason customers like it.'],
      ['They bring in a great deal of money', 36, 'Income goes up, not down.'],
    ],
  }),
])
