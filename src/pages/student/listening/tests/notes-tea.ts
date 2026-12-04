import { limit, notes, part, person, test } from '../build'

const prof = person('prof', 'Dr Lowe', 'Lecturer', 'f', 'en-GB', 'IbXTsH7MlHi5GQco8zZH')

export default test('notes-tea', [
  part({
    n: 4,
    title: 'The global history of tea',
    intro: 'You will hear a lecture about the history of tea.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good afternoon. Today's lecture is about tea, which, after water, is the most widely consumed drink on the planet.
          prof: Let's begin with the plant itself. Every cup of tea you've ever had, whether it was green, black or white, came from a single species of camellia, which originally grew wild in the mountains of south-west China.
          prof: Many people assume these are different plants, but they aren't. What separates them is what happens to the leaves after they're picked: how long they're left to dry, whether they're crushed, and so on.
          prof: In other words, how they're processed.
          prof: Now, there's a popular image of ancient Chinese emperors sipping tea for pleasure. But for many centuries, it was drunk mainly as a medicine, for headaches, tiredness and stomach complaints.
          prof: It only became an everyday drink in about the eighth century, and one man had a lot to do with that.
          prof: By then, tea houses were opening in Chinese cities, and drinking it had become a social activity, with its own rules and its own equipment.
          prof: A scholar called Lu Yu produced the first book entirely devoted to tea, setting out how it should be grown, prepared and even served.
          prof: In those days, tea wasn't sold as loose leaves. It was pressed into hard bricks, which were easy to carry over long distances, and in parts of Tibet and Mongolia, these bricks were accepted as money right into the twentieth century.
          prof: Tea reached Europe at the start of the seventeenth century, brought by Dutch traders.
          prof: Coffee arrived at around the same time, and for a while the two drinks competed for customers in the coffee houses of London and Amsterdam.
          prof: At first it was so expensive that wealthy households kept it in locked boxes, and only the lady of the house had the key, so the servants couldn't help themselves.
          prof: In England, tea became fashionable at court partly because of a royal marriage.
          prof: In 1662, Charles the Second married a Portuguese princess, Catherine of Braganza, who had grown up drinking tea and brought the habit with her. || In sixteen sixty-two, Charles the Second married a Portuguese princess, Catherine of Braganza, who had grown up drinking tea and brought the habit with her.
          prof: As demand grew, Britain ran into a serious problem. China had almost no interest in British goods, so the tea had to be paid for some other way.
          prof: Chinese merchants wanted silver and nothing else, and by the late eighteenth century, Britain was running short of it.
          prof: The attempts to solve this problem eventually led to war, which we'll come back to next week.
          prof: For now, the important point is that Britain's dependence on a single foreign supplier made it very keen to find another source.
          prof: Meanwhile, the British looked for a way to grow tea themselves. In the 1820s, a variety of the plant was found growing wild in Assam, in the north-east of India, and the first British-owned estates were set up there. || Meanwhile, the British looked for a way to grow tea themselves. In the eighteen twenties, a variety of the plant was found growing wild in Assam, in the north-east of India, and the first British-owned estates were set up there.
          prof: Production later spread to Sri Lanka, and in the twentieth century to East Africa. Today, Kenya exports more black tea than any other country.
          prof: The way we make tea has changed too. According to the usual story, the tea bag was invented by accident in New York in the early nineteen hundreds.
          prof: A merchant sent samples to his customers in little bags sewn from silk, and instead of opening them, they dropped the bags straight into the pot.
          prof: Paper bags came later, and by the nineteen-fifties they had taken over most of the market. In Britain, well over ninety per cent of the tea drunk today is made with tea bags, which would have horrified the tea drinkers of earlier centuries.
          prof: Finally, in the last few decades, tea has enjoyed something of a revival, with specialist cafés and a new interest in rare varieties.
          prof: And of course there's bubble tea, which began in Taiwan in the nineteen-eighties. The chewy balls at the bottom of the cup are made from tapioca, and it's become hugely popular with young people all over the world.
        `,
        groups: [
          notes(
            'The history of tea',
            limit(1),
            [
              '- one species; varieties differ in how they are [[processed]]',
              '- in early China, drunk chiefly as a [[medicine]]',
              '- 8th century: Lu Yu wrote the earliest [[book]] on the subject',
              '- compressed tea even served as [[money]]',
              '- so costly in Europe it was stored in locked [[boxes]]',
              '- the English upper class adopted it after a king’s [[marriage]]',
              '- China accepted no form of payment except [[silver]]',
              '- first British-run estates: Assam, [[India]]',
              '- early tea bags: [[silk]]',
              '- Taiwanese drink with pearls made of [[tapioca]]',
            ],
            [
              ["how they're processed", 'Green, black and white tea all come from one plant.'],
              ['it was drunk mainly as a medicine', 'Not for pleasure, for many centuries.'],
              ['produced the first book entirely devoted to tea', 'In about the eighth century.'],
              ['these bricks were accepted as money', 'In parts of Tibet and Mongolia.'],
              ['kept it in locked boxes', 'So the servants could not take it.'],
              ['partly because of a royal marriage', 'Catherine of Braganza married Charles II in 1662.'],
              ['Chinese merchants wanted silver and nothing else', 'Britain was running short of it.'],
              ['in the north-east of India', 'Sri Lanka and Kenya came later.'],
              ['little bags sewn from silk', 'Paper bags came later.'],
              ['are made from tapioca', 'It began in Taiwan in the 1980s.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Many people assume these are different plants', 31, 'They are one plant.'],
      ["there's a popular image of ancient Chinese emperors sipping tea for pleasure", 32, 'It was mainly a medicine.'],
      ['Today, Kenya exports more black tea than any other country', 38, 'The first estates were in India.'],
      ['Paper bags came later', 39, 'The first bags were silk.'],
    ],
  }),
])
