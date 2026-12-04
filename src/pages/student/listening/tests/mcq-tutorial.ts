import { mcq, part, person, test } from '../build'

const tutor = person('tutor', 'Dr Barker', 'Tutor', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')
const elsa = person('elsa', 'Elsa', 'Student', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const ravi = person('ravi', 'Ravi', 'Student', 'm', 'en-GB', 'hEZploiPJinU5zriiU1l')

export default test('mcq-tutorial', [
  part({
    n: 3,
    title: 'Planning a study of school gardens',
    intro: 'You will hear two education students, Elsa and Ravi, discussing their research project with their tutor.',
    speakers: [tutor, elsa, ravi],
    blocks: [
      {
        lines: `
          tutor: So, Elsa, Ravi, you want to look at school gardens. Remind me why.
          elsa: Well, loads of primary schools have started growing vegetables in the last few years, and we wondered what difference it actually makes.
          tutor: And what have you found in the literature so far?
          elsa: Most of what's been published is very positive, and it's quite recent, actually. Nearly all of it is from the last five years.
          elsa: But it's mostly teachers describing their own gardens and how much the children enjoyed it. Hardly anyone has counted anything.
          tutor: Yes, that's been my impression too. So what exactly do you want to find out?
          ravi: Our first idea was whether gardening changes what children eat. You actually liked that one, Dr Barker.
          tutor: I did. And the schools?
          ravi: They were happy with it too. But then we realised we'd need to know what the children were having for dinner at home every night.
          ravi: And there's just no reliable way to check that. Parents forget, or they say what they think you want to hear.
          elsa: So we've narrowed it down to whether gardening makes children more willing to try vegetables they don't know.
          tutor: That sounds much more manageable. How will you measure it?
          elsa: We thought about questionnaires for parents, but the return rate is usually terrible.
          ravi: And we looked at weighing what's left on the plates at lunchtime, but that tells you about appetite as much as anything.
          elsa: So we're going to put out little pots of vegetables they've never had, things like kohlrabi or fennel, and note down who's brave enough to put one in their mouth.
          ravi: Once in the autumn, before the gardening starts, and once again in the summer.
          tutor: Good. And who are you comparing them with?
          elsa: That's the problem. We wanted a school without a garden, but every school within twenty miles seems to have one.
          ravi: We did wonder about just dropping the comparison altogether.
          tutor: I wouldn't. Without it, you can't say the garden caused anything. You could go further afield, but that means a lot of travelling.
          tutor: There's a simpler option. At Hillside Primary, only Years 5 and 6 do the gardening, so the younger children could be your control.
          elsa: But they'd be younger. Isn't that a problem?
          tutor: It's a limitation, and you'd need to say so. But think about what you gain.
          ravi: Well, it would save on petrol, but that's not really the point, is it? They'd all have the same school lunches and the same teachers.
          ravi: So there's much less that could explain any difference we find. We'd actually have fewer children in total, but I think it's worth it.
          tutor: Exactly. Now, what's worrying you most at this stage?
          elsa: For me, it's consent. We need a signed form for every child, and some parents never read anything that comes home in a book bag.
          ravi: Consent's fine, I think. Schools do that all the time. What keeps me awake is the gardening club starting late.
          ravi: If they don't plant anything until May, we won't have our second set of tastings done before the deadline.
          tutor: Then speak to the head this week and get a firm date. And Elsa, send the forms out early, with a short, friendly explanation on one page.
          elsa: OK. And how long should the final report be?
          tutor: Eight thousand words, give or take ten per cent.
          tutor: Students always pour their energy into the literature review, but that's only a fifth of the mark.
          tutor: Where you'll gain or lose is in how you interpret your data, so leave plenty of time for that.
        `,
        groups: [
          mcq([
            [
              'What do the students say about earlier writing on school gardens?',
              ['It is mostly negative.', 'It is not supported by much research.', 'It is out of date.'],
              'B',
              'Hardly anyone has counted anything',
              'The writing is positive and recent, but it is mostly teachers’ descriptions.',
            ],
            [
              'Why did the students change their research question?',
              ['It would be too difficult to find out what children eat outside school.', 'The tutor rejected their first idea.', 'Schools would not cooperate.'],
              'A',
              "there's just no reliable way to check that",
              'The tutor and the schools both liked the first idea.',
            ],
            [
              'How will the students collect data?',
              ['by sending questionnaires to parents', 'by observing children’s willingness to sample unfamiliar food', 'by weighing food left after lunch'],
              'B',
              "note down who's brave enough to put one in their mouth",
              'Questionnaires have a poor return rate, and leftovers reflect appetite.',
            ],
            [
              'What does the tutor suggest about the comparison group?',
              ['compare age groups within a single school', 'travel to a more distant school', 'leave it out'],
              'A',
              'the younger children could be your control',
              'Dropping it would be a mistake, and travelling further would take too long.',
            ],
            [
              'Why does Ravi like the tutor’s suggestion?',
              ['It will cost less.', 'Fewer factors could affect the result.', 'It involves more children.'],
              'B',
              "there's much less that could explain any difference we find",
              'Saving petrol is “not really the point”, and there would be fewer children.',
            ],
            [
              'What is Ravi most worried about?',
              ['getting consent', 'the possibility of a delay', 'the length of the report'],
              'B',
              "If they don't plant anything until May",
              'Consent is Elsa’s worry; Ravi thinks it is fine.',
            ],
            [
              'What does the tutor say about the final report?',
              ['The literature review is worth the most marks.', 'Discussion of the findings carries the most weight.', 'It should be shorter than 8,000 words.'],
              'B',
              "Where you'll gain or lose is in how you interpret your data",
              'The literature review is only a fifth of the mark.',
            ],
          ]),
        ],
      },
    ],
    traps: [
      ['Most of what\'s been published is very positive', 21, 'Positive and recent, so A and C are wrong.'],
      ['You actually liked that one, Dr Barker', 22, 'The tutor did not reject the idea.'],
      ['We thought about questionnaires for parents', 23, 'Rejected because of the return rate.'],
      ['We did wonder about just dropping the comparison altogether', 24, 'The tutor advises against it.'],
      ['it would save on petrol', 25, 'Not the main reason.'],
      ["For me, it's consent", 26, 'Elsa’s worry, not Ravi’s.'],
      ['that\'s only a fifth of the mark', 27, 'The literature review is not the most important part.'],
    ],
  }),
])
