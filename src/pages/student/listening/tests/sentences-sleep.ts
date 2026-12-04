import { limit, part, person, sentences, test } from '../build'

const prof = person('prof', 'Dr Okoye', 'Lecturer', 'm', 'en-GB', 'onwK4e9ZLuTAKqWW03F9')

export default test('sentences-sleep', [
  part({
    n: 4,
    title: 'Why we dream',
    intro: 'You will hear part of a lecture about sleep and dreaming.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Hello, everyone. We spend about a third of our lives asleep, and a surprising amount of that time dreaming. Today I want to look at what dreams are, and at some of the theories about why we have them.
          prof: Most adults need somewhere between seven and nine hours a night, although many of us get rather less.
          prof: Through the night, we move through the same sequence of stages again and again, and each round takes about ninety minutes.
          prof: The most vivid dreams happen in a stage known as REM, which stands for rapid eye movement, because under their closed lids, the sleeper's eyes dart from side to side.
          prof: During this stage, the brain is nearly as busy as when we're awake. Yet the body can't act on any of it, because the muscles are switched off.
          prof: It's a kind of temporary paralysis, and it's what stops us leaping out of bed and acting out whatever we happen to be dreaming about.
          prof: Most people have four or five of these REM periods each night, and each one lasts longer than the one before.
          prof: So the longest stretches of dreaming tend to come just before we wake up in the morning, which is one reason we often wake in the middle of a dream.
          prof: Interestingly, we dream in other stages of sleep as well, but those dreams tend to be shorter and duller, more like ordinary thinking, and people find them much harder to describe.
          prof: So why do we dream at all? There are several theories, and they're not necessarily in competition with each other.
          prof: One is that dreams help us deal with emotion. This would explain why so many dreams seem to replay worries from the previous day, often in a strange, disguised form.
          prof: In several studies, people who were kept out of REM sleep for a night responded much more strongly the next day when they were shown upsetting images, as if the feelings hadn't been processed.
          prof: A second theory connects dreaming with memory. In one well-known experiment, volunteers learnt their way round a virtual maze on a computer and were then allowed to take a nap.
          prof: The researchers were careful to check that the dreamers hadn't simply been more interested in the task to begin with.
          prof: Those who reported dreaming about the task found their way through it far faster afterwards than those who didn't.
          prof: A third idea is that dreams are a kind of rehearsal. Think about how often dreams involve being chased, falling, or being late for an exam.
          prof: Some researchers believe this is the brain practising how to respond to danger, in a setting where nothing can actually hurt us.
          prof: Not everyone thinks dreams have any purpose at all, though. You'll sometimes read that dreams are a side effect of the brain filing away the day's information.
          prof: But the classic sceptical view, put forward in the nineteen-seventies, goes further than that.
          prof: It says that during REM sleep, the brainstem fires off random signals, and the dream is simply the rest of the brain doing its best to turn them into a story.
          prof: Finally, a word about lucid dreams, in which the dreamer realises that they're dreaming. Around half of all people say they've had at least one.
          prof: Most lucid dreams are brief, because the excitement of realising usually wakes people up.
          prof: But with training, some people are able to stay in the dream and even control what happens in it, which has led some therapists to use lucid dreaming to treat nightmares.
          prof: The idea is that if a patient can recognise a recurring nightmare while it's happening, they can change the ending, and over time the nightmare loses its power.
          prof: In the next session, we'll look at sleep disorders, starting with insomnia, which affects about one adult in ten. Please read the two articles on the reading list before then, as we'll be discussing them in some detail.
        `,
        groups: [
          sentences(
            limit(2, true),
            [
              'A full sleep cycle lasts approximately [[90|ninety]] minutes.',
              'The letters REM refer to rapid [[eye movement|eye movements]].',
              'While we dream, our [[muscles]] are effectively disabled.',
              'REM periods are longest close to [[morning]].',
              'People denied REM sleep overreact to distressing [[images]].',
              'Dreaming about a [[maze]] was linked to better performance on it.',
              'Dreams may be a safe way to prepare for [[danger]].',
              'A sceptical theory says the content comes from meaningless [[signals]].',
              'Training enables some people to [[control]] the content of such dreams.',
            ],
            [
              ['each round takes about ninety minutes', 'Adults need seven to nine hours in total.'],
              ['REM, which stands for rapid eye movement', 'The eyes dart from side to side under the lids.'],
              ['the muscles are switched off', 'A temporary paralysis that stops us acting out dreams.'],
              ['just before we wake up in the morning', 'Each REM period lasts longer than the one before.'],
              ['when they were shown upsetting images', 'Without REM sleep, feelings seem not to be processed.'],
              ['learnt their way round a virtual maze', 'Those who dreamt about it were far faster afterwards.'],
              ['practising how to respond to danger', 'In a setting where nothing can actually hurt us.'],
              ['the brainstem fires off random signals', 'The rest of the brain turns them into a story.'],
              ['even control what happens in it', 'Most lucid dreams are brief.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['somewhere between seven and nine hours a night', 31, 'Total sleep, not the length of one cycle.'],
      ['four or five of these REM periods each night', 34, 'The number of periods, not when they are longest.'],
      ['dreams are a side effect of the brain filing away', 38, 'Not the sceptical view the lecturer describes.'],
    ],
  }),
])
