import { choose2, form, limit, matching, mcq, notes, part, person, table, test } from '../build'

const sec = person('sec', 'Brian', 'Club secretary', 'm', 'en-GB', 'HOLINJYuuNipXUTD7z8k')
const ana = person('ana', 'Ana', 'Caller', 'f', 'en-GB', 'tPDVQaZ6fdDCUmYpHyYd')
const coord = person('coord', 'Fiona', 'Volunteer coordinator', 'f', 'en-AU', '2oKmj8Mq72d27JWiLtSX')
const tutor = person('tutor', 'Dr Novak', 'Tutor', 'm', 'en-GB', 'MnTN9XubPKNlI4AwhLj5')
const leah = person('leah', 'Leah', 'Student', 'f', 'en-GB', 'y1LQSw6x4O5I1qZEI77j')
const prof = person('prof', 'Dr Carver', 'Lecturer', 'f', 'en-GB', 'Xb7hH8MSUJpSbSDYk0k2')

export default test('full-09', [
  part({
    n: 1,
    title: 'Joining a camera club',
    intro: 'You will hear a woman phoning the secretary of a photography club.',
    speakers: [sec, ana],
    blocks: [
      {
        lines: `
          sec: Hello, Brian Walsh speaking.
          ana: Oh, hello. Is that the Riverside Camera Club? I got your number from the noticeboard in the library.
          sec: It is, yes. I'm the secretary. How can I help?
          ana: I've just moved to the area, and I've been taking photos for a couple of years, mostly on holiday. I'd love to get a bit more serious about it, so I wondered whether you take new members.
          sec: We certainly do. We're always happy to see new faces. We've been going since the seventies, and we've got members of every level, from complete beginners to people who've won national awards.
          ana: Great. Where do you meet?
          sec: Every Tuesday. We used to be in the library on Mill Road, which is probably why the notice is there, but we outgrew it. These days we're in the community hall on Wharf Street, opposite the old bus station.
          ana: I think I know it. What time do things start?
          sec: The doors open at seven, so people can have a cup of tea and a chat, but we actually get going at 7.30, and we finish at about ten. || The doors open at seven, so people can have a cup of tea and a chat, but we actually get going at half past seven, and we finish at about ten.
          ana: And how big is the club?
          sec: There are about sixty of us on the books, but not everyone comes every week. On a typical night, you'd see forty or so.
          ana: That's quite a lot. I have to admit I'm a bit nervous. I don't really know what all the settings on my camera do.
          sec: Don't worry, plenty of people start like that. Newcomers usually spend the first hour in the side room with one of our experienced members, working through the basics as a small group, and then join everyone else for the main session.
          ana: That sounds perfect. And how much does it cost to join?
          sec: Students pay twenty pounds a year, and anyone joining after January pays half the normal rate. But as it's October and you're not a student, I'm afraid it's the full amount, which is £45. || Students pay twenty pounds a year, and anyone joining after January pays half the normal rate. But as it's October and you're not a student, I'm afraid it's the full amount, which is forty-five pounds.
          ana: That's fine. Can I sign up now?
          sec: Of course. You can pay on your first night, by cash or card. What's your name?
          ana: Ana Ferreira. F-E-double R-E-I-R-A. || Ana Ferreira. F, E, double R, E, I, R, A.
          sec: Thanks, Ana. I'll add you to the email list. You'll get a newsletter every month with the programme and the competition results.
          ana: Lovely. Do I need to bring anything on my first evening?
          sec: Just your camera, and its manual if you've still got it. Some of the settings are easier to explain with the book in front of you.
        `,
        groups: [
          form(
            'Riverside Camera Club',
            limit(1, true),
            [
              'Meetings: every Tuesday at the community hall, [[Wharf]] Street',
              'Start time: [[7.30|7:30]] pm',
              'Average attendance: [[40|forty]] members',
              'For beginners: a separate [[group]] for the first hour',
              'Annual fee: £[[45|forty-five]]',
              'Name: Ana [[Ferreira]]',
            ],
            [
              ["we're in the community hall on Wharf Street", 'The club used to meet in the library on Mill Road.'],
              ['we actually get going at 7.30', 'The doors open at seven.'],
              ["you'd see forty or so", 'Sixty is the total membership.'],
              ['working through the basics as a small group', 'In the side room for the first hour.'],
              ["it's the full amount, which is £45", 'She is not a student and is joining in October.'],
              ['Ana Ferreira. F-E-double R-E-I-R-A', 'The surname is spelt out with a double R.'],
            ],
          ),
        ],
      },
      {
        lines: `
          ana: Could you tell me what's coming up?
          sec: Of course. On the fourteenth we've got a visiting speaker, Marcus Reed, a wildlife photographer who's just back from a whole season in the Arctic. He's been to Antarctica too, but this talk is all about the far north, polar bears and so on. It should be a great evening.
          ana: Wonderful. I've always wanted to see polar bears.
          sec: Then on the twenty-first, there's a practical night. We'd planned to do landscapes, but the weather in October is far too unpredictable, so this time it's portraits. We'll set up studio lights in the hall, so all you need to bring is your camera.
          ana: That'd be really useful for me.
          sec: And on the twenty-eighth, it's our monthly competition. The subject this time is reflections: in puddles, mirrors, shop windows, anything like that.
          ana: Can new members enter?
          sec: Absolutely. Each member can put in up to three prints. Last year we allowed five, but the judges complained it took all night.
          ana: Do they have to be printed? I've only got digital files.
          sec: For this one, yes. But there's a shop on the high street that'll print them for you overnight, and members get a discount.
          ana: Brilliant. Is there anywhere to park near the hall?
          sec: There's a small car park behind it, and it's free after six.
          ana: Great. I'll see you on Tuesday, then.
          sec: Look forward to it. And don't worry about being new; everyone's very friendly, and someone will show you around.
        `,
        groups: [
          table(
            'Club programme',
            limit(1, true),
            ['Date', 'Event', 'Details'],
            [
              ['14 October', 'talk', 'speaker has just returned from the [[Arctic]]'],
              ['21 October', 'practical evening', 'subject: [[portraits]]; lighting supplied'],
              ['28 October', 'competition', 'theme: [[reflections]]; maximum [[3|three]] entries per person'],
            ],
            [
              ["who's just back from a whole season in the Arctic", 'His talk is about the far north, not Antarctica.'],
              ["this time it's portraits", 'Landscapes were planned but dropped because of the weather.'],
              ['The subject this time is reflections', 'In puddles, mirrors and shop windows.'],
              ['Each member can put in up to three prints', 'It used to be five.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['We used to be in the library on Mill Road', 1, 'The old meeting place.'],
      ['The doors open at seven', 2, 'The meeting starts later.'],
      ['There are about sixty of us on the books', 3, 'Total membership, not attendance.'],
      ['Students pay twenty pounds a year', 5, 'She is not a student.'],
      ["He's been to Antarctica too", 7, 'The talk is about the Arctic.'],
      ["We'd planned to do landscapes", 8, 'Changed to portraits.'],
      ['Last year we allowed five', 10, 'The old rule.'],
    ],
  }),

  part({
    n: 2,
    title: 'Volunteering at a hospital',
    intro: 'You will hear a volunteer coordinator talking to people interested in volunteering at a hospital.',
    speakers: [coord],
    blocks: [
      {
        lines: `
          coord: Hi, everyone, and thanks for coming. I'm Fiona, and I coordinate the volunteer programme here at St Luke's. We've got about two hundred volunteers at the moment, and honestly, we couldn't run the place without them.
          coord: I want to start by explaining why volunteers matter so much. Some people come in expecting to spend their time filing, but the office staff handle all of that. And volunteers never do anything clinical. What a volunteer can do is pull up a chair and chat for half an hour, and that's something our nurses simply never have a spare moment for.
          coord: People often ask whether they need to know about medicine. You don't need to know a thing; you'll never be asked to do anything medical. Some people assume a nursing background helps on the wards, but honestly it makes no difference. Our training covers hygiene and fire safety, and that's about it.
          coord: We do ask everyone to commit to at least six months. The background checks we run on every volunteer cost us money, but that's not the reason, and it isn't a hospital rule either; it's our own policy. It's really for the sake of our long-stay patients, who get to know a face and look forward to seeing it each week.
          coord: So what do you need before you start? Most of our volunteers have never done anything like this before, so experience isn't required. We'll teach you basic first aid during training, so you don't need a certificate. And unless you want to join the patient transport scheme, which is run separately, you won't need a driving licence.
          coord: What we will need is the names of two people who've known you for at least a year, ideally an employer or a teacher. And before your first shift, you'll see one of our occupational health nurses, just to make sure you're protected against the infections you might come across on the wards.
          coord: The whole process, from application to first shift, usually takes about six weeks.
        `,
        groups: [
          mcq([
            [
              'According to Fiona, what do volunteers offer that staff cannot?',
              ['clinical expertise', 'unhurried company', 'administrative support'],
              'B',
              'pull up a chair and chat for half an hour',
              'Office staff do the filing, and volunteers never do anything clinical.',
            ],
            [
              'What does Fiona say about medical knowledge?',
              ['It is unnecessary.', 'It is an advantage on the wards.', 'It is covered in the training.'],
              'A',
              "You don't need to know a thing",
              'A nursing background makes no difference, and training covers hygiene and fire safety.',
            ],
            [
              'Why must volunteers commit to six months?',
              ['because of the cost of checks', 'for continuity of contact', 'because of hospital regulations'],
              'B',
              'who get to know a face and look forward to seeing it each week',
              'The checks cost money and it is not a hospital rule.',
            ],
          ]),
          choose2(
            'Which TWO things must volunteers have before they start?',
            ['a first-aid certificate', 'two referees', 'a driving licence', 'a medical assessment', 'previous experience'],
            ['B', 'D'],
            [
              ["What we will need is the names of two people who've known you for at least a year", 'Ideally an employer or a teacher.'],
              ["you'll see one of our occupational health nurses", 'To check protection against infections.'],
            ],
          ),
        ],
      },
      {
        lines: `
          coord: Now let me run through the roles we're recruiting for at the moment. Each one has slightly different requirements, so do think about which would suit you best.
          coord: First, ward visitors. You'd spend time with patients who don't get many visitors of their own. Many of them just want to tell someone about their grandchildren, or their garden, so the one thing we insist on is that you can let someone talk without jumping in. Some of our visitors have been coming every week for years, and the patients really notice when they're away.
          coord: Then there's meet and greet. You'd be at the main entrance, helping people find their way around. It's a big site, and you'll easily cover five or six miles in a morning, taking people from the entrance to the right department, so comfortable shoes are a must.
          coord: Hospital radio is very popular. You'd be choosing music, taking requests from the wards and chatting on air. Most of the programmes go out between six and ten at night, after visiting hours, so it suits people with day jobs. There's a proper studio on the top floor, and we'll show you how everything works.
          coord: The garden team looks after the courtyard gardens that patients can see from their windows. You don't need any horticultural certificate, just enthusiasm. It's perfect if you'd rather stay away from the wards.
          coord: And finally, mealtime helpers. You'd help patients who struggle to eat on their own. Because some of them have trouble swallowing, there's an extra course you have to complete first, over two Saturdays. After that, the shifts are at lunchtime on weekdays.
          coord: If you're interested in any of these, there are application forms at the back. Please take one, and don't hesitate to ask me anything. We also hold an open morning once a month, with a short tour of the wards, if you'd like to look round before you decide.
        `,
        groups: [
          matching(
            'What does Fiona say about each role? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.',
            'Information',
            [
              'involves a lot of walking',
              'requires additional training',
              'suits people who prefer not to be with patients',
              'requires good listening skills',
              'involves working in the evenings',
              'is only available at weekends',
              'requires a qualification',
            ],
            [
              ['ward visitor', 'D', 'you can let someone talk without jumping in', 'Many patients just want someone to talk to.'],
              ['meet and greet', 'A', "you'll easily cover five or six miles in a morning", 'It is a big site.'],
              ['hospital radio', 'E', 'Most of the programmes go out between six and ten at night', 'After visiting hours.'],
              ['garden team', 'C', "It's perfect if you'd rather stay away from the wards", 'No certificate is needed.'],
              ['mealtime helper', 'B', "there's an extra course you have to complete first", 'Over two Saturdays, but the shifts are on weekdays.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['Some people come in expecting to spend their time filing', 11, 'The office staff do that.'],
      ['Some people assume a nursing background helps on the wards', 12, 'It makes no difference.'],
      ['The background checks we run on every volunteer cost us money', 13, 'Not the reason.'],
      ["We'll teach you basic first aid during training", 14, 'No certificate needed.'],
      ["You don't need any horticultural certificate", 19, 'No qualification.'],
      ['over two Saturdays', 20, 'The course is at weekends, the shifts are not.'],
    ],
  }),

  part({
    n: 3,
    title: 'An essay on biomimicry',
    intro: 'You will hear a student, Leah, discussing an essay on biomimicry with her tutor, Dr Novak.',
    speakers: [tutor, leah],
    blocks: [
      {
        lines: `
          tutor: Come in, Leah. So, the essay on biomimicry. How's it going?
          leah: Slowly, to be honest. It's not that I can't find anything. If anything it's the opposite. There's so much out there that I can't decide what to cut.
          tutor: That's a better problem to have than the reverse. And the engineering?
          leah: That's actually quite straightforward, once you get past the jargon. It's the choosing that's hard.
          tutor: Then let's start with your argument. What's your main point?
          leah: Well, everyone talks about biomimicry as if it's going to produce amazing new inventions. But when I looked at the examples, most of the success stories took something people already used and made it work better.
          tutor: Interesting. What about cost?
          leah: That's not really my focus. If anything, copying nature often makes things more expensive, at least at first.
          tutor: OK. Have you come across anything that disagrees with you?
          leah: There's one article that argues the biggest gains come from brand-new inventions. I checked the author, and she's well respected, so I'm not sure what to do with it.
          tutor: Don't brush it aside. Give it a paragraph and explain why you're not convinced. A good essay always deals with the strongest counter-argument.
          leah: OK. And I've used a lot of company websites. Is that all right?
          tutor: They're fine for basic facts, and most of them are updated regularly. But remember, they're trying to sell you something, so they're hardly going to mention what didn't work. Balance them with journal articles.
          leah: I thought they'd be too technical for the essay, but they're actually very readable.
          tutor: Good. One last thing. Your conclusion at the moment just repeats the essay. I'd keep your own views out of it, but what I'd like to see is where this field might go in the next decade or two.
          leah: That's a good idea. I'll have a look at some recent research.
          tutor: And keep an eye on the word count. You're allowed three thousand, and from your plan it looks as if you'll go well over.
          leah: I know. That's partly why I need to be stricter with myself.
        `,
        groups: [
          mcq([
            [
              'What is Leah’s main difficulty with the essay?',
              ['finding enough material', 'selecting relevant content', 'understanding the technical details'],
              'B',
              "There's so much out there that I can't decide what to cut",
              'She has plenty of material, and the engineering is straightforward.',
            ],
            [
              'Leah’s main argument is that biomimicry is most useful for',
              ['creating new products.', 'enhancing designs that already exist.', 'reducing production costs.'],
              'B',
              'most of the success stories took something people already used and made it work better',
              'Copying nature often makes things more expensive.',
            ],
            [
              'What does the tutor advise Leah to do about the article that disagrees with her?',
              ['ignore it', 'respond to it in her essay', 'check who wrote it'],
              'B',
              'Give it a paragraph and explain why you\'re not convinced',
              'She has already checked the author.',
            ],
            [
              'Why does the tutor have doubts about company websites?',
              ['They are often out of date.', 'They may present a one-sided picture.', 'They are too technical.'],
              'B',
              "they're hardly going to mention what didn't work",
              'They are updated regularly and readable.',
            ],
            [
              'What does the tutor want Leah to add to her conclusion?',
              ['a summary of the main points', 'speculation about future applications', 'a personal opinion'],
              'B',
              'where this field might go in the next decade or two',
              'It already repeats the essay, and she should keep her views out.',
            ],
          ]),
        ],
      },
      {
        lines: `
          tutor: Which examples are you planning to use?
          leah: I've got five. The first is the bullet train in Japan. The early trains made a huge bang when they came out of tunnels, so the engineers redesigned the front to copy the beak of the kingfisher, which dives into water with hardly a splash. As a bonus, the new trains used noticeably less electricity.
          tutor: A classic. What else?
          leah: Self-cleaning paint. It's modelled on the lotus plant, whose leaves stay spotless even in muddy ponds, because water forms beads and rolls off, taking the dirt with it.
          tutor: Good.
          leah: Then there's the shopping centre in Zimbabwe that stays cool without air conditioning. The architect based it on the mounds that termites build, which have channels that let hot air escape.
          tutor: That one's in every textbook, but it's worth including. Do you know how much energy it saves?
          leah: About ninety per cent compared with a conventional building of that size, according to one report.
          leah: Then swimsuits. A company copied the skin of sharks, which is covered in tiny ridges that reduce drag. They were so effective that they were eventually banned in competitions.
          tutor: And the last?
          leah: A type of glue inspired by the feet of geckos, which can run across a ceiling without falling off. It sticks firmly but leaves no mark.
          tutor: Have you thought about spider silk? It's stronger than steel by weight.
          leah: People have been trying to copy it for decades, but there's still nothing on the market, so I left it out. And I read that the Eiffel Tower was based on a tree, but that turned out to be a myth.
          tutor: Wise. Stick to what's been proven. Send me a draft by the end of next week, and I'll give you some feedback before the deadline.
          leah: Thanks, that'd be really helpful. I'll try to get it to you by Thursday.
        `,
        groups: [
          matching(
            'Which part of nature inspired each design? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
            'Source in nature',
            ['a bird', 'a leaf', 'an insect home', 'a fish', 'a lizard', 'a spider web', 'a tree'],
            [
              ['the front of a high-speed train', 'A', 'copy the beak of the kingfisher', 'The kingfisher is a bird.'],
              ['self-cleaning paint', 'B', 'whose leaves stay spotless even in muddy ponds', 'The lotus leaf.'],
              ['a building without air conditioning', 'C', 'the mounds that termites build', 'Termite mounds let hot air escape.'],
              ['competition swimsuits', 'D', 'copied the skin of sharks', 'A shark is a fish.'],
              ['a type of glue', 'E', 'inspired by the feet of geckos', 'A gecko is a lizard.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ["That's actually quite straightforward", 21, 'The engineering is not the problem.'],
      ['the biggest gains come from brand-new inventions', 22, 'The opposing article, not her argument.'],
      ['I checked the author', 23, 'Already done.'],
      ['most of them are updated regularly', 24, 'Not the problem.'],
      ['Your conclusion at the moment just repeats the essay', 25, 'What she must change.'],
      ['People have been trying to copy it for decades', 30, 'Spider silk is not used.'],
    ],
  }),

  part({
    n: 4,
    title: 'The history of salt',
    intro: 'You will hear a lecture about the history of salt production and its importance.',
    speakers: [prof],
    blocks: [
      {
        lines: `
          prof: Good morning, everyone. Today we're going to look at a substance we tend to take for granted, but which has shaped economies, cities and even revolutions: salt.
          prof: Before refrigeration, salt was the main way of preserving food, particularly meat and fish, so a reliable supply could mean the difference between surviving a winter and starving. In some places it was so valuable that it was used as money. As a result, people found ingenious ways of producing it.
          prof: There are essentially three methods, and the one a society used depended largely on where it was.
          prof: The oldest and simplest is used along warm coastlines. Seawater is let into shallow ponds, and the sun simply evaporates the water, leaving the salt behind.
          prof: It's the cheapest way to do it, by a long way, but it only works where the climate cooperates: long, dry summers and very little rain.
          prof: In colder, wetter places, people had to take a more expensive route. Brine, either from the sea or from salty springs, was heated in big iron pans until the water boiled away, which took vast quantities of fuel.
          prof: At first that meant wood, and in parts of central Europe the salt industry has been blamed for stripping whole hillsides of trees. Later, coal took over.
          prof: The third method is mining. Underground deposits of rock salt are left behind when ancient seas dried up millions of years ago.
          prof: The oldest salt mine still in operation is at Hallstatt, in Austria, where people have been digging for about seven thousand years. Archaeologists have even found the leather bags and wooden tools that prehistoric miners left behind.
          prof: Today, most of the salt that's produced isn't eaten at all. It's used in the chemical industry and spread on icy streets. Only around a tenth of global production ends up on our plates.
        `,
        groups: [
          table(
            'Methods of salt production',
            limit(1),
            ['Method', 'Where used', 'Notes'],
            [
              ['evaporation driven by the [[sun]]', 'hot, dry regions', 'least expensive, but relies on the [[climate]]'],
              ['boiling', 'colder regions', 'required huge amounts of [[fuel]]; blamed for deforestation'],
              ['mining rock salt', 'underground', 'world’s oldest working site is in [[Austria]]'],
            ],
            [
              ['the sun simply evaporates the water', 'Seawater is let into shallow ponds.'],
              ['it only works where the climate cooperates', 'It is the cheapest method.'],
              ['which took vast quantities of fuel', 'First wood, later coal.'],
              ['at Hallstatt, in Austria', 'People have been digging there for about seven thousand years.'],
            ],
          ),
        ],
      },
      {
        lines: `
          prof: Salt has left its mark on our language and our landscape. The word salary probably comes from the Latin word for salt. You may have heard that Roman soldiers were paid in salt, but that popular story has very little evidence behind it.
          prof: What is certain is that salt shaped trade. Many of the earliest roads in Europe were laid out to carry it from the coast inland, and towns grew up wherever it was produced. In England, you can often spot them on a map, because their names end in "wich", like Northwich or Droitwich. In German-speaking countries, the same thing happens with names containing Hall or Salz.
          prof: Because everyone needed salt, governments found it an easy thing to make money from.
          prof: In France, a hated tax on salt, the gabelle, was one of the grievances that fuelled anger against the monarchy before the Revolution.
          prof: And in India, in 1930, Gandhi walked nearly four hundred kilometres to the sea to make salt in defiance of British law. It became one of the defining moments of the independence movement. Thousands joined him on the way, and more than sixty thousand people were later arrested for making salt illegally.
          prof: Let's turn to the present. Doctors now advise most of us to eat less salt, because it's linked to high blood pressure and heart disease. The recommended maximum for adults is about six grams a day, roughly a teaspoon, but most people eat considerably more.
          prof: The difficulty is that most of the salt we eat isn't sprinkled on at the table. It's already in processed foods such as bread, cheese and ready meals, so people often have no idea how much they're consuming.
          prof: In the United Kingdom, the government took a rather clever approach. Rather than banning anything, it persuaded manufacturers to cut salt a little at a time, year after year, so that nobody notices the taste changing.
          prof: Between 2003 and 2011, average salt consumption fell by about fifteen per cent, and researchers have linked that to a fall in deaths from strokes and heart attacks.
          prof: Next week, we'll look at another everyday commodity with a surprisingly dramatic history: sugar.
        `,
        groups: [
          notes(
            'Salt in history and today',
            limit(1),
            [
              '- “salary” is thought to derive from a [[Latin]] term',
              '- many early [[roads]] were built for this commodity',
              '- in England, salt towns often have names ending in “wich”',
              '- French resentment before 1789 was partly caused by a [[tax]]',
              '- 1930: Gandhi walked to the [[sea]] in protest',
              '- nowadays, the majority of our salt is hidden in [[processed]] food',
              '- reductions are made slowly so the [[taste]] seems unchanged',
            ],
            [
              ['probably comes from the Latin word for salt', 'The story about Roman soldiers lacks evidence.'],
              ['Many of the earliest roads in Europe were laid out to carry it', 'Towns grew where salt was produced.'],
              ['a hated tax on salt, the gabelle', 'One of the causes of anger before the Revolution.'],
              ['walked nearly four hundred kilometres to the sea', 'To make salt in defiance of British law.'],
              ["It's already in processed foods", 'Not sprinkled on at the table.'],
              ['so that nobody notices the taste changing', 'Salt is cut a little at a time.'],
            ],
          ),
        ],
      },
    ],
    traps: [
      ['In colder, wetter places', 31, 'Boiling, not evaporation.'],
      ['Later, coal took over', 33, 'Fuel at first was wood, later coal.'],
      ['You may have heard that Roman soldiers were paid in salt', 35, 'A popular story with little evidence.'],
      ["isn't sprinkled on at the table", 39, 'Most salt is in processed foods.'],
    ],
  }),
])
