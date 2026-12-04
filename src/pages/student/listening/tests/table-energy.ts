import { limit, part, person, table, test } from '../build'

const anna = person('anna', 'Anna', 'Student', 'f', 'en-GB', 'pFZP5JQG7iQjIQuC4Bku')
const kai = person('kai', 'Kai', 'Student', 'm', 'en-GB', 'x8sMQt44LP3HcQ1PTXuk')

export default test('table-energy', [
  part({
    n: 3,
    title: 'Comparing home energy options',
    intro: 'You will hear two engineering students, Anna and Kai, comparing ways to heat homes for an assignment.',
    speakers: [anna, kai],
    blocks: [
      {
        lines: `
          anna: OK, Kai, shall we get this comparison table done? It's due on Friday, and I've still got a lab report to write.
          kai: Same here. So, four heating systems, with one main advantage and one main drawback each, plus how long they last.
          anna: Let's start with gas boilers, since that's what most people have. I'd have put reliability as the advantage.
          kai: They're reliable, sure, but so are the others, more or less. I think the real selling point is that they don't cost much to install.
          kai: Nearly every house in the country is already connected to the gas network, so it's usually just a matter of swapping the old boiler for a new one.
          anna: Fair enough. And the drawback is obvious: they burn fossil fuel, so carbon emissions.
          kai: Yes. And the lifespan is fifteen years at most, according to the manufacturers' figures.
          anna: OK. Next, heat pumps. These are the ones that take warmth from the outside air, even when it's freezing.
          kai: Their big strength is that they're incredibly efficient. For every unit of electricity you put in, you get about three units of heat out.
          anna: So is the problem the price? They're quite expensive, aren't they?
          kai: They are, but there are government grants that cover a lot of that now, so I wouldn't put cost.
          kai: The real issue is that they work at a lower temperature than a boiler, so in an old, draughty house they struggle to keep it warm.
          kai: Quite often you have to add insulation before it's worth fitting one at all.
          anna: Right. That's what happened to my uncle. He had one put in, and the house was still cold, so he ended up paying for new windows and lagging in the loft as well.
          kai: That's quite common, unfortunately. The installers should really check the house properly first.
          anna: And how long do they last?
          kai: The salespeople sometimes claim longer, but realistically you can expect about twenty years.
          anna: OK. Then there are wood pellet boilers. I'm not sure what to say about those. Isn't burning wood bad for the environment?
          kai: It's not as simple as that. The pellets are made from sawdust left over at sawmills, which would otherwise just be thrown away.
          anna: Oh, so it's a waste product. That's definitely the advantage, then.
          anna: And the downside? The smoke?
          kai: Modern ones are actually quite clean. What puts people off is that the fuel takes up an enormous amount of space.
          kai: A year's supply of pellets can fill a garage, so they're really only practical if you live in the countryside and have an outbuilding.
          anna: I hadn't thought of that. And someone has to deliver it, so you'd need decent road access for a lorry.
          kai: Exactly. It's not really an option for a flat in the city.
          anna: We don't know their lifespan, do we?
          kai: I couldn't find a reliable figure, so let's leave that box blank.
          anna: Fine. Last one: solar thermal panels. Not the ones that make electricity, the ones on the roof that heat water.
          kai: Once they're fitted, they cost next to nothing to run, because the sun's free.
          anna: But surely the problem is cloudy weather? We don't exactly get much sun here.
          kai: Actually, they still work reasonably well on a cloudy summer day. It's the winter months when they hardly do anything, because the days are so short.
          kai: So you'll always need a back-up for heating, usually a boiler or a heat pump.
          anna: And the lifespan's the longest of the four, isn't it? I read about a quarter of a century.
          kai: That matches what I found. They've got very few moving parts, so there's not much to go wrong.
          anna: Great. Shall we each write up two of them and then swap and check each other's?
          kai: Good plan. I'll do the heat pumps and the solar panels, since I did most of the reading on those. Then we can meet on Thursday afternoon in the library to put it all together.
        `,
        groups: [
          table(
            'Home heating systems',
            limit(1, true),
            ['System', 'Advantage', 'Disadvantage', 'Lifespan'],
            [
              ['gas boiler', 'inexpensive to [[install]]', 'carbon emissions', '15 years'],
              ['heat pump', 'extremely [[efficient]]', 'older homes may first need more [[insulation]]', '[[20|twenty]] years'],
              ['wood pellet boiler', 'fuel is a by-product: [[sawdust]]', 'bulky fuel needs plenty of [[space]]', '—'],
              ['solar thermal panels', 'almost free to [[run]]', 'output falls sharply in [[winter]]; a [[back-up|backup]] source is essential', '25 years'],
            ],
            [
              ["they don't cost much to install", 'Reliability is not the main advantage; most houses are already on the gas network.'],
              ["they're incredibly efficient", 'About three units of heat for every unit of electricity.'],
              ['you have to add insulation', 'Cost is covered by grants; the real problem is draughty houses.'],
              ['realistically you can expect about twenty years', 'Gas boilers last fifteen years at most.'],
              ['The pellets are made from sawdust left over at sawmills', 'It would otherwise be thrown away.'],
              ['the fuel takes up an enormous amount of space', 'Modern pellet boilers are quite clean, so smoke is not the problem.'],
              ['they cost next to nothing to run', 'The sun is free.'],
              ["It's the winter months when they hardly do anything", 'They still work on cloudy summer days.'],
              ["you'll always need a back-up for heating", 'Usually a boiler or a heat pump.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["I'd have put reliability as the advantage", 21, 'Kai says the real advantage is the low installation cost.'],
      ["They're quite expensive, aren't they?", 23, 'Grants cover the cost; the problem is insulation.'],
      ['fifteen years at most', 24, 'That is the gas boiler.'],
      ['The smoke?', 26, 'Modern ones are clean; space is the problem.'],
      ['But surely the problem is cloudy weather?', 28, 'They still work on cloudy summer days.'],
    ],
  }),
])
