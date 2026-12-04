import { flow, limit, part, person, test } from '../build'

const guide = person('guide', 'Martin', 'Factory guide', 'm', 'en-GB', 'HOLINJYuuNipXUTD7z8k')

export default test('flow-chocolate', [
  part({
    n: 2,
    title: 'From bean to bar',
    intro: 'You will hear a guide explaining how chocolate is made during a factory tour.',
    speakers: [guide],
    blocks: [
      {
        lines: `
          guide: Good morning, everyone, and welcome to the Cocoa Works. I'm Martin, and for the next hour or so I'll be showing you how we turn a bitter little bean into the chocolate bars you see in the shops.
          guide: Before we go onto the factory floor, please put on the hairnets you were given at reception, and keep your hands away from the machines. Some of them get very hot, and a few of them move faster than you'd expect.
          guide: Now, the story actually begins thousands of kilometres away, on small farms in West Africa and South America.
          guide: Cocoa grows in large pods directly on the trunk of the tree. The farmers cut them down with long knives and split them open.
          guide: Inside, the beans are surrounded by a sweet white pulp. They're scooped out, heaped into piles on the ground and covered with banana leaves.
          guide: They stay like that for about a week. The pulp ferments, the beans get warm, and that's where the first hints of chocolate flavour come from. Without this stage, the beans just taste bitter.
          guide: After that, they have to be dried. Some farmers have tried speeding this up with wood fires, but that gives them a smoky taste, so the best beans are spread out in the sun for a week or so and turned by hand several times a day.
          guide: Then they're packed into sacks and shipped to us. The journey by sea takes three or four weeks, and the sacks are checked for damp as soon as they come off the lorry.
          guide: When a delivery arrives here, our first job is to get rid of anything that came along with the beans: stones, bits of twig, dust, sometimes even the odd coin.
          guide: People often assume we grind the beans next, but there's another step first. The beans are roasted in that big drum over there.
          guide: Every variety of bean needs its own time and temperature, and getting it right is a real skill. That's also where the wonderful smell you noticed when you came in comes from.
          guide: After that, a machine cracks the beans open and blows the shells away with a strong current of air.
          guide: What's left are small broken pieces we call nibs. You can taste some at the end. They're crunchy, and not at all sweet.
          guide: Those then go between heavy steel rollers, which crush them so finely that they turn into a thick brown paste.
          guide: That paste is about half fat, which is why it becomes liquid when it's warm. Some of that fat, the cocoa butter, is separated off and sold to cosmetics companies, who use it in creams and lip balms.
          guide: Then sugar goes in, and for our milk chocolate, milk powder as well. The exact amounts depend on the recipe, and those are kept very secret.
          guide: Next comes conching, which is probably the stage most people have never heard of. It was invented in Switzerland in the eighteen-seventies, and before that, all chocolate was rather rough. || Next comes conching, which is probably the stage most people have never heard of. It was invented in Switzerland in the eighteen-seventies, and before that, all chocolate was rather rough.
          guide: The mixture is stirred slowly in these long tanks for anything up to three days. If you skipped it, the chocolate would feel gritty on your tongue. Conching is what makes it smooth.
          guide: Then there's tempering. The chocolate is warmed and cooled again very carefully, to exact temperatures.
          guide: It sounds like a small thing, but it's what gives a good bar its shine, and the clean snap when you break a piece off.
          guide: Finally, the chocolate is poured into moulds, passed through a cooling tunnel, and wrapped by machine, at about two hundred bars a minute.
          guide: Right, that's the whole process. In a moment we'll go through to the tasting room, and after that you can make your own bar in the workshop, with whatever toppings you like. Last week a little girl made one with crisps on it, and apparently it was delicious. Follow me, and mind the step on your way out.
        `,
        groups: [
          flow(
            'How chocolate is made',
            limit(1),
            [
              'On the farm: beans heaped and hidden under [[leaves]] to ferment',
              'Natural drying in the [[sun]], then shipped in sacks',
              'At the factory: stones, twigs and [[dust]] taken out',
              'Beans [[roasted]] (time varies by variety)',
              'Husks blown away to leave [[nibs]]',
              'Crushed between [[rollers]] into a paste',
              '[[sugar]] mixed in, with extras depending on the type',
              'Conching (up to 3 days) gives a [[smooth]] texture',
              'Tempering: produces [[shine]] and snap',
              'Poured into [[moulds|molds]], cooled and wrapped',
            ],
            [
              ['covered with banana leaves', 'For about a week, while the pulp ferments.'],
              ['the best beans are spread out in the sun', 'Wood fires leave a smoky taste.'],
              ['stones, bits of twig, dust', 'The first job when a delivery arrives.'],
              ['The beans are roasted in that big drum', 'Grinding does not come next; roasting does.'],
              ['small broken pieces we call nibs', 'The shells are blown away by a current of air.'],
              ['heavy steel rollers', 'They crush the nibs into a thick paste.'],
              ['Then sugar goes in', 'Milk powder only for milk chocolate.'],
              ['Conching is what makes it smooth', 'Without it the chocolate feels gritty.'],
              ["it's what gives a good bar its shine", 'Careful warming and cooling also gives the snap.'],
              ['the chocolate is poured into moulds', 'Then cooled in a tunnel and wrapped by machine.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Some farmers have tried speeding this up with wood fires', 12, 'This gives a smoky taste.'],
      ['People often assume we grind the beans next', 14, 'Roasting comes first.'],
      ['the chocolate would feel gritty on your tongue', 18, 'What happens without conching.'],
    ],
  }),
])
