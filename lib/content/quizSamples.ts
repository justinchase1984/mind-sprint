// lib/content/quizSamples.ts
// Practice questions for the quiz category pages. Written for these pages only;
// none of them appear in the daily quiz bank or in the Q&A articles.

export interface SampleQuestion {
  question: string
  answer: string
  explanation: string
  // Optional extra background (1-3 sentences) shown under the explanation.
  detail?: string
}

export const QUIZ_SAMPLES: Record<string, SampleQuestion[]> = {
  "general-knowledge": [
    {
      question: "What does the 'www' at the start of many web addresses stand for?",
      answer: "World Wide Web",
      explanation:
        "Tim Berners-Lee proposed the World Wide Web in 1989 while working at CERN, the European physics laboratory near Geneva.",
      detail:
        "The letters are the initials of the system's name rather than an abbreviation of a company or country. Web addresses can also begin with other schemes, such as 'https', and the 'www' part is optional on many modern sites.",
    },
    {
      question: "Which is the only letter of the alphabet that does not appear in the name of any US state?",
      answer: "Q",
      explanation:
        "Every other letter turns up somewhere, from the J in New Jersey to the Z in Arizona, but no state name contains a Q.",
      detail:
        "Quiz fans like this one because it rewards checking your memory instead of guessing. Running through the alphabet one letter at a time is a handy way to confirm that a letter really is missing.",
    },
    {
      question: "In which country did the paper-folding art of origami develop its best-known traditions?",
      answer: "Japan",
      explanation:
        "The word comes from the Japanese 'ori' (to fold) and 'kami' (paper), and the folded paper crane is its most famous design.",
      detail:
        "Japan has a long tradition of ceremonial paper folding, and in the 20th century the educator Akira Yoshizawa helped popularise the now-familiar system of folding diagrams. Today origami is practised around the world and inspires ideas in mathematics, engineering and design.",
    },
    {
      question: "What is the name of the international distress signal spelled out in Morse code as three dots, three dashes, three dots?",
      answer: "SOS",
      explanation:
        "SOS was chosen because the pattern is easy to send and recognise, not because the letters stand for a phrase.",
      detail:
        "The signal was adopted at an international radio conference in 1906 and came into wide use soon afterwards. The popular phrases 'Save Our Souls' and 'Save Our Ship' were attached to the letters later as memory aids.",
    },
    {
      question: "How many sides does a hexagon have?",
      answer: "Six",
      explanation:
        "The name comes from the Greek 'hex', meaning six. Honeybees build their honeycomb cells in this shape.",
      detail:
        "Regular hexagons fit together with no gaps, which makes them efficient for building and for tiling. The same shape appears in basalt rock columns, such as those of the Giant's Causeway in Northern Ireland.",
    },
  ],
  "word-language": [
    {
      question: "What is the traditional Latin-style plural of 'cactus'?",
      answer: "Cacti",
      explanation:
        "Both 'cacti' and 'cactuses' are accepted in modern dictionaries, but 'cacti' follows the original Latin pattern.",
      detail:
        "Borrowed words often keep traces of the grammar of the language they came from. Over time, English speakers tend to add regular '-s' plurals alongside the older forms.",
    },
    {
      question: "Which punctuation mark shows possession, as in 'the dog's lead'?",
      answer: "The apostrophe",
      explanation:
        "The apostrophe also marks missing letters in contractions such as 'don't' and 'it's'.",
      detail:
        "Apostrophes are a frequent source of confusion. One well-known trap is 'its' versus 'it's': 'it's' is short for 'it is' or 'it has', while 'its' shows possession.",
    },
    {
      question: "What does the prefix 'hydro-' refer to, as in 'hydroelectric'?",
      answer: "Water",
      explanation:
        "It comes from the Greek word 'hydor', meaning water, and also appears in 'hydrate' and 'hydrant'.",
      detail:
        "Learning common prefixes and roots is one of the quickest ways to build vocabulary, because a single root can unlock the meaning of many related words.",
    },
    {
      question: "What is the word for an extreme fear of spiders?",
      answer: "Arachnophobia",
      explanation:
        "It combines the Greek 'arachne' (spider) and 'phobos' (fear).",
      detail:
        "Words ending in '-phobia' name many different fears, and the same Greek root appears in 'phobic'. Spotting familiar word parts like these makes long words much less intimidating.",
    },
    {
      question: "What do you call a word that is spelled the same as another but has a different meaning, such as 'bat' the animal and 'bat' used in sport?",
      answer: "A homonym",
      explanation:
        "Homonyms share a spelling or sound but not a meaning. 'Homograph' and 'homophone' are the more precise terms for each case.",
      detail:
        "A stricter distinction is often drawn between homophones, which sound alike but are spelled differently, such as 'sea' and 'see', and homographs, which share a spelling. In everyday use, 'homonym' covers both.",
    },
  ],
  "pop-culture": [
    {
      question: "Which video game character first appeared in the 1981 arcade game 'Donkey Kong', where he was called Jumpman?",
      answer: "Mario",
      explanation:
        "Created by Shigeru Miyamoto at Nintendo, Mario went on to star in 'Super Mario Bros.' in 1985.",
      detail:
        "Jumpman was a carpenter in that first game, rescuing a damsel held captive by the giant ape. His familiar name came soon afterwards, and he became one of the most recognisable characters in video games.",
    },
    {
      question: "In the Harry Potter books, what is the name of Harry's snowy owl?",
      answer: "Hedwig",
      explanation:
        "Hagrid buys Hedwig for Harry's eleventh birthday in Diagon Alley.",
      detail:
        "In the wizarding world, owls deliver post, and Hedwig acts as Harry's loyal messenger as well as his pet. The name is also shared with a medieval saint, Hedwig of Silesia.",
    },
    {
      question: "Which Swedish group won the 1974 Eurovision Song Contest with 'Waterloo'?",
      answer: "ABBA",
      explanation:
        "The name is an acronym of the first letters of the four members' first names: Agnetha, Björn, Benny and Anni-Frid.",
      detail:
        "Winning Eurovision turned ABBA into international stars, and the group went on to score hits across Europe and beyond. Their songs later inspired the stage musical and films of 'Mamma Mia!'.",
    },
    {
      question: "Which animated film studio made 'Toy Story' (1995), the first feature-length film animated entirely by computer?",
      answer: "Pixar",
      explanation:
        "Pixar produced the film with Disney, and it was followed by sequels in 1999, 2010 and 2019.",
      detail:
        "Before Toy Story, computer animation had mostly been used for short films, adverts and special effects. Its success helped make computer-generated animation a standard technique for animated features.",
    },
    {
      question: "Which musical instrument does Lisa Simpson play in 'The Simpsons'?",
      answer: "The saxophone",
      explanation:
        "Lisa's saxophone solos have featured in the show's opening titles since it began in 1989.",
      detail:
        "The Simpsons began as short sketches on 'The Tracey Ullman Show' before becoming its own series in December 1989. It holds the record as the longest-running American animated series.",
    },
  ],
  "history": [
    {
      question: "In which year did India gain independence from British rule?",
      answer: "1947",
      explanation:
        "Independence came at midnight on 15 August 1947, the same moment as the partition that created Pakistan.",
      detail:
        "Independence ended nearly two centuries of British rule over the subcontinent. The partition that followed led to huge movements of people across the new borders, and both countries mark 15 August as Independence Day, with Pakistan also marking 14 August.",
    },
    {
      question: "Who was crowned Emperor of the French in 1804?",
      answer: "Napoleon Bonaparte",
      explanation:
        "Napoleon crowned himself at Notre-Dame Cathedral in Paris, with Pope Pius VII looking on.",
      detail:
        "By 1804 Napoleon had already ruled France as First Consul for several years. His empire later stretched across much of continental Europe before his final defeat at Waterloo in 1815.",
    },
    {
      question: "Which civilisation built the mountain citadel of Machu Picchu?",
      answer: "The Inca",
      explanation:
        "Machu Picchu was built in the 15th century high in the Andes of Peru and was brought to wide international attention in 1911.",
      detail:
        "The site sits about 2,430 metres above sea level and includes temples, terraces and houses built from finely cut stone. It was named a UNESCO World Heritage Site in 1983.",
    },
    {
      question: "What name is given to the plague pandemic that swept through Europe between 1347 and 1351?",
      answer: "The Black Death",
      explanation:
        "It is thought to have killed between a third and a half of Europe's population.",
      detail:
        "The disease, caused by the bacterium Yersinia pestis, is thought to have reached Europe through trade routes from Asia. Its huge death toll reshaped economies and society, contributing to labour shortages and social change.",
    },
    {
      question: "Which Greek city-state, famous for its warrior culture, led the stand at the Battle of Thermopylae in 480 BC?",
      answer: "Sparta",
      explanation:
        "King Leonidas and his small force held the pass against a much larger Persian army for several days before being overwhelmed.",
      detail:
        "The defenders included Spartans, Thespians and Thebans. Although the battle was a Persian victory, the stand became one of the most famous examples of courage in ancient history.",
    },
  ],
  "smart-numbers": [
    {
      question: "What is 15% of 60?",
      answer: "9",
      explanation:
        "10% of 60 is 6 and 5% is half of that, 3. Add them together to get 9.",
      detail:
        "This 'build it from 10%' method works for many percentages. For 20%, double the 10% figure; for 25%, halve the number; and for 1%, move the decimal point two places to the left.",
    },
    {
      question: "How many seconds are there in one hour?",
      answer: "3,600",
      explanation:
        "There are 60 seconds in a minute and 60 minutes in an hour, and 60 × 60 = 3,600.",
      detail:
        "Units of time are a favourite in mental maths because they mix multiplication with everyday knowledge. Remembering that a day has 86,400 seconds can also help with longer conversions.",
    },
    {
      question: "What is the square root of 144?",
      answer: "12",
      explanation:
        "12 × 12 = 144. A 'dozen dozen', or 144, is also called a gross.",
      detail:
        "Perfect squares such as 25, 36, 49, 64, 81, 100, 121 and 144 are worth memorising, because they appear often in puzzles and make square root questions much quicker.",
    },
    {
      question: "How many degrees do the interior angles of any triangle add up to?",
      answer: "180",
      explanation:
        "This holds for every triangle drawn on a flat surface, whatever its shape.",
      detail:
        "If you know two angles of a triangle, you can find the third by subtracting their sum from 180. On a sphere, such as the Earth's surface, triangles can have angle sums greater than 180 degrees.",
    },
    {
      question: "If you double 7 and then square the result, what do you get?",
      answer: "196",
      explanation:
        "7 doubled is 14, and 14 × 14 = 196.",
      detail:
        "When a question combines several operations, work through them in the order they are given. Doubling first and squaring afterwards gives a different result from squaring first and then doubling, which would give 98.",
    },
  ],
  "science": [
    {
      question: "Which part of a plant or animal cell holds most of its genetic material?",
      answer: "The nucleus",
      explanation:
        "The nucleus contains DNA packed into chromosomes. Bacterial cells have no nucleus; their DNA floats in the cytoplasm.",
      detail:
        "Cells are the basic building blocks of living things. Plant cells also have a cell wall and chloroplasts, which animal cells lack, while both types contain structures that carry out tasks such as releasing energy.",
    },
    {
      question: "Which scientist set out the three laws of motion in a book published in 1687?",
      answer: "Isaac Newton",
      explanation:
        "The laws appeared in his 'Principia Mathematica', which also described universal gravitation.",
      detail:
        "The same book set out his law of universal gravitation, which explains why objects fall to the ground and why planets stay in orbit around the Sun. These ideas became the foundation of classical physics for more than two centuries.",
    },
    {
      question: "Which type of blood cell helps the body fight infection?",
      answer: "White blood cells",
      explanation:
        "White cells, or leukocytes, make up less than 1% of blood but include the cells that attack germs and make antibodies.",
      detail:
        "There are several types of white blood cell, each with a different job, from swallowing germs to coordinating the immune response. Red blood cells, by contrast, carry oxygen around the body.",
    },
    {
      question: "Which simple machine is a sloping surface used to raise loads with less effort?",
      answer: "An inclined plane",
      explanation:
        "Ramps trade a longer distance for a smaller force. Wedges and screws are variations on the same idea.",
      detail:
        "A longer, gentler slope needs less force but covers more distance than a steep one. Ancient builders are thought to have used ramps to move heavy stones, and ramps still help people using wheelchairs and pushchairs.",
    },
    {
      question: "How many chambers does the human heart have?",
      answer: "Four",
      explanation:
        "Two upper atria receive blood and two lower ventricles pump it out to the lungs and the rest of the body.",
      detail:
        "The right side of the heart pumps blood to the lungs to pick up oxygen, while the left side pumps oxygen-rich blood to the rest of the body. Valves between the chambers keep the blood flowing in one direction.",
    },
  ],
  "geography": [
    {
      question: "Which river flows through the city of Baghdad?",
      answer: "The Tigris",
      explanation:
        "The Tigris and the Euphrates together frame the region historically called Mesopotamia, 'the land between the rivers'.",
      detail:
        "Baghdad was founded in the 8th century as the capital of the Abbasid Caliphate and grew into one of the largest cities of the medieval world. It remains the capital of Iraq today.",
    },
    {
      question: "In which country is the city of Marrakesh?",
      answer: "Morocco",
      explanation:
        "Marrakesh lies at the foot of the Atlas Mountains and is known for its medina and the busy Jemaa el-Fnaa square.",
      detail:
        "Marrakesh was founded in the 11th century and gave Morocco its English name. Its medina, the historic old town, was added to the UNESCO World Heritage List in 1985.",
    },
    {
      question: "What is the largest desert in Asia?",
      answer: "The Gobi",
      explanation:
        "The Gobi stretches across northern China and southern Mongolia and is a cold desert, with harsh winters.",
      detail:
        "Despite its name, much of the Gobi is bare rock rather than sand dunes. It is one of the largest deserts in the world and is famous for fossils, including dinosaur eggs found there in the 1920s.",
    },
    {
      question: "Which European capital is built across 14 islands?",
      answer: "Stockholm",
      explanation:
        "Sweden's capital sits where Lake Mälaren meets the Baltic Sea and is linked by more than 50 bridges.",
      detail:
        "The old town, Gamla Stan, occupies one of the central islands and is known for its narrow lanes and colourful buildings. Stockholm is sometimes nicknamed the 'Venice of the North'.",
    },
    {
      question: "Which country has the most natural lakes in the world?",
      answer: "Canada",
      explanation:
        "Canada is estimated to hold over half of the world's natural lakes, many carved out by glaciers.",
      detail:
        "Much of northern Canada is dotted with lakes formed when glaciers retreated at the end of the last ice age. The exact total depends on how small a body of water is counted as a lake.",
    },
  ],
  "sports": [
    {
      question: "How many players does each team have on court at one time in basketball?",
      answer: "Five",
      explanation:
        "Basketball was invented by James Naismith in 1891 in Springfield, Massachusetts.",
      detail:
        "Naismith created the game as an indoor activity for winter, using peach baskets as goals. Basketball became an Olympic sport for men in 1936 and for women in 1976.",
    },
    {
      question: "How long is a marathon, to the nearest kilometre?",
      answer: "42 kilometres",
      explanation:
        "The official distance of 42.195 km was fixed in 1921, based on the route used at the 1908 London Olympics.",
      detail:
        "The legend linking the race to a messenger who ran from Marathon to Athens in 490 BC is one reason it is called a marathon. The modern event has been part of the Olympic Games since 1896.",
    },
    {
      question: "In which sport do players hit a shuttlecock over a net?",
      answer: "Badminton",
      explanation:
        "The sport takes its name from Badminton House in England, where it was played in the 19th century.",
      detail:
        "Badminton grew out of older games played with a shuttlecock, including battledore and shuttlecock. It became an Olympic sport at the 1992 Games in Barcelona.",
    },
    {
      question: "In ten-pin bowling, what is it called when all ten pins are knocked down with the first ball of a frame?",
      answer: "A strike",
      explanation:
        "A perfect game is twelve strikes in a row.",
      detail:
        "Scoring in bowling rewards consistency: a strike earns 10 points plus the pins knocked down with the next two balls. Twelve strikes in a row produce the maximum score of 300.",
    },
    {
      question: "In which sport do players score a 'try' and form a 'scrum'?",
      answer: "Rugby",
      explanation:
        "Both rugby union and rugby league use tries and scrums, though the scoring values differ slightly.",
      detail:
        "Rugby gets its name from Rugby School in England, where the game developed in the 19th century. The split between union and league came in 1895, largely over payments to players.",
    },
  ],
  "nature-animals": [
    {
      question: "What do caterpillars turn into?",
      answer: "Butterflies or moths",
      explanation:
        "The change happens inside a chrysalis or cocoon, in a process called metamorphosis.",
      detail:
        "The change is remarkable: much of the caterpillar's body is broken down and rebuilt into the adult insect. Moths and butterflies belong to the same insect order, Lepidoptera, whose name means 'scale wing'.",
    },
    {
      question: "What is a group of lions called?",
      answer: "A pride",
      explanation:
        "Lions are the most social of the big cats. A pride is usually built around related females and their cubs.",
      detail:
        "Unlike most other cats, lions live in groups. Females do much of the hunting, often working together, while males mainly defend the pride's territory.",
    },
    {
      question: "What is a young frog called before it grows legs?",
      answer: "A tadpole",
      explanation:
        "Tadpoles live in water and breathe through gills before they change into frogs.",
      detail:
        "As a tadpole grows, it develops legs, its tail shrinks and its gills are replaced by lungs. Many species lay their eggs in ponds or streams, where the young are safer from some predators.",
    },
    {
      question: "Which bird is widely used as a symbol of peace?",
      answer: "The dove",
      explanation:
        "A white dove carrying an olive branch has stood for peace for centuries, and Pablo Picasso's dove drawing became a famous peace emblem in 1949.",
      detail:
        "In the story of Noah's Ark, a dove returns carrying an olive leaf, a sign that the flood waters were going down. That image helped link the bird with peace in many cultures.",
    },
    {
      question: "What is a male honeybee called?",
      answer: "A drone",
      explanation:
        "Drones do not sting or gather food. Their main role is to mate with a queen from another colony.",
      detail:
        "A colony usually has one queen, thousands of female worker bees and, in warmer months, a smaller number of drones. When winter comes, drones are typically driven out of the hive.",
    },
  ],
}
