import { limit, notes, part, person, test } from '../build'

const prof = person('prof', 'Dr Hamid', 'Lecturer', 'm', 'en-GB', '1P9lzrAhggxzcHA9jcDZ')

export default test('notes-volcanoes', [
  part({
    n: 4,
    title: 'Living with volcanoes',
    intro: 'You will hear a lecture about why people live near volcanoes and how eruptions are predicted.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning, everyone. Let's begin with a number. Around eight hundred million people live within a hundred kilometres of an active volcano. That's roughly one person in ten on the planet.
          prof: Today I want to ask why so many people choose to live with that risk, and how scientists try to keep them safe.
          prof: You might expect the answer to be minerals, and it's true that some volcanic regions are mined for sulphur. But for most people, the real draw is farming.
          prof: When volcanic ash is exposed to rain and air for a few decades, it turns into extraordinarily fertile soil.
          prof: That's why some of the most productive farmland in the world lies on the slopes of volcanoes. On the island of Java, farmers can bring in three crops of rice in a single year, where elsewhere they might manage one.
          prof: Volcanic areas also provide energy. In Iceland, about ninety per cent of homes are heated by water pumped up from underground.
          prof: Geothermal power stations there also supply around a quarter of the country's electricity, which is impressive, but it's the warmth in people's houses that really changed daily life.
          prof: And then there's tourism. Visitors come to see lava, hot springs and dramatic scenery, and in some valleys in Italy and New Zealand, they're the main source of jobs.
          prof: So, how do scientists know when a volcano is about to erupt? There are several warning signs, and they're usually used together.
          prof: The first thing monitoring teams look for is seismic activity.
          prof: As magma forces its way upwards, it cracks the surrounding stone, and that produces earthquakes, sometimes hundreds a day, most of them too small for anyone to feel.
          prof: Second, the shape of the mountain changes. As molten material collects a few kilometres down, the ground above it is pushed upwards. It's rather like what happens to a balloon when you blow into it.
          prof: Instruments on the ground have measured this for decades, but these days satellites can pick up a change of just a few millimetres from space.
          prof: None of these signs is reliable on its own. A volcano can shake for months and then go quiet again, so the teams look for several changes happening together.
          prof: The third sign is gas. A rise in sulphur dioxide often means that fresh magma is getting close to the surface.
          prof: Collecting samples used to mean climbing into the crater, which was extremely dangerous. Some teams now send drones straight through the clouds of gas instead.
          prof: Even with all this, prediction is far from perfect. Scientists can usually say that an eruption is becoming likely, but not exactly when it will happen, or how big it will be.
          prof: That puts the authorities in a very difficult position. If they order people to leave and nothing happens, the next warning may be ignored.
          prof: Now, a common misconception is that lava is the main threat. In fact, lava usually moves slowly enough for people to walk away from it.
          prof: Far deadlier are what we call pyroclastic flows.
          prof: These are clouds of scorching gas mixed with ash and fragments of rock, which race down the slopes at well over a hundred kilometres an hour.
          prof: There's no outrunning those, which is why getting people out early is so important. In 1902, on the Caribbean island of Martinique, a single flow destroyed the town of Saint-Pierre in a matter of minutes, killing almost all of its twenty-eight thousand inhabitants. || In nineteen oh two, on the Caribbean island of Martinique, a single flow destroyed the town of Saint-Pierre in a matter of minutes, killing almost all of its twenty-eight thousand inhabitants.
          prof: And that brings me to education. Japan has sirens and text alerts, as many countries do, but what really makes the difference is preparation.
          prof: Children there practise evacuation drills at school, in the same way that children in other countries practise leaving the building when the fire alarm goes off.
          prof: Next week, we'll look at one eruption in detail, and at what went right and what went wrong in the response. Please read the case study on the course website before then.
        `,
        groups: [
          notes(
            'Living with volcanoes',
            limit(1, true),
            [
              '# Why people live near volcanoes',
              '- weathered ash becomes exceptionally [[fertile]] land',
              '- Java: up to [[3|three]] rice harvests annually',
              '- Iceland: about 90% of houses [[heated]] geothermally',
              '- tourism: often the biggest local provider of [[jobs]]',
              '# Warning signs',
              '- first sign: frequent minor [[earthquakes]]',
              '- surface inflates like a [[balloon]]',
              '- satellite data detects shifts of a few [[millimetres|millimeters]]',
              '- emissions now tested with [[drones]]',
              '# Dangers and safety',
              '- deadliest hazard: fast avalanches of searing gas, ash and [[rock]]',
              '- Japan: pupils rehearse evacuation [[drills]]',
            ],
            [
              ['it turns into extraordinarily fertile soil', 'Ash exposed to rain and air for decades.'],
              ['farmers can bring in three crops of rice in a single year', 'On Java, compared with one elsewhere.'],
              ['about ninety per cent of homes are heated by water pumped up from underground', 'Electricity is only about a quarter.'],
              ["they're the main source of jobs", 'Tourism in some valleys in Italy and New Zealand.'],
              ['that produces earthquakes', 'Most are too small to feel.'],
              ['what happens to a balloon when you blow into it', 'The ground is pushed upwards by collecting magma.'],
              ['a change of just a few millimetres from space', 'Satellites now do this.'],
              ['Some teams now send drones straight through the clouds of gas', 'Climbing into the crater was too dangerous.'],
              ['fragments of rock', 'They move at well over 100 km/h; lava is usually slower.'],
              ['Children there practise evacuation drills at school', 'Sirens and text alerts exist, but preparation matters most.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['You might expect the answer to be minerals', 31, 'The real reason is the soil.'],
      ["supply around a quarter of the country's electricity", 33, 'Not the gap: the homes are heated.'],
      ['lava usually moves slowly enough for people to walk away from it', 39, 'Lava is not the deadliest danger.'],
      ['Japan has sirens and text alerts', 40, 'Not what makes the difference.'],
    ],
  }),
])
