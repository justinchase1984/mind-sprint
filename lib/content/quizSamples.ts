// lib/content/quizSamples.ts
// Practice questions for the quiz category pages. Written for these pages only;
// none of them appear in the daily quiz bank or in the Q&A articles.

export interface SampleQuestion {
  question: string
  answer: string
  explanation: string
}

export const QUIZ_SAMPLES: Record<string, SampleQuestion[]> = {
  "general-knowledge": [
    {
      question: "What does the 'www' at the start of many web addresses stand for?",
      answer: "World Wide Web",
      explanation:
        "Tim Berners-Lee proposed the World Wide Web in 1989 while working at CERN, the European physics laboratory near Geneva.",
    },
    {
      question: "Which is the only letter of the alphabet that does not appear in the name of any US state?",
      answer: "Q",
      explanation:
        "Every other letter turns up somewhere, from the J in New Jersey to the Z in Arizona, but no state name contains a Q.",
    },
    {
      question: "In which country did the paper-folding art of origami develop its best-known traditions?",
      answer: "Japan",
      explanation:
        "The word comes from the Japanese 'ori' (to fold) and 'kami' (paper), and the folded paper crane is its most famous design.",
    },
    {
      question: "What is the name of the international distress signal spelled out in Morse code as three dots, three dashes, three dots?",
      answer: "SOS",
      explanation:
        "SOS was chosen because the pattern is easy to send and recognise, not because the letters stand for a phrase.",
    },
    {
      question: "How many sides does a hexagon have?",
      answer: "Six",
      explanation:
        "The name comes from the Greek 'hex', meaning six. Honeybees build their honeycomb cells in this shape.",
    },
  ],
  "word-language": [
    {
      question: "What is the traditional Latin-style plural of 'cactus'?",
      answer: "Cacti",
      explanation:
        "Both 'cacti' and 'cactuses' are accepted in modern dictionaries, but 'cacti' follows the original Latin pattern.",
    },
    {
      question: "Which punctuation mark shows possession, as in 'the dog's lead'?",
      answer: "The apostrophe",
      explanation:
        "The apostrophe also marks missing letters in contractions such as 'don't' and 'it's'.",
    },
    {
      question: "What does the prefix 'hydro-' refer to, as in 'hydroelectric'?",
      answer: "Water",
      explanation:
        "It comes from the Greek word 'hydor', meaning water, and also appears in 'hydrate' and 'hydrant'.",
    },
    {
      question: "What is the word for an extreme fear of spiders?",
      answer: "Arachnophobia",
      explanation:
        "It combines the Greek 'arachne' (spider) and 'phobos' (fear).",
    },
    {
      question: "What do you call a word that is spelled the same as another but has a different meaning, such as 'bat' the animal and 'bat' used in sport?",
      answer: "A homonym",
      explanation:
        "Homonyms share a spelling or sound but not a meaning. 'Homograph' and 'homophone' are the more precise terms for each case.",
    },
  ],
  "pop-culture": [
    {
      question: "Which video game character first appeared in the 1981 arcade game 'Donkey Kong', where he was called Jumpman?",
      answer: "Mario",
      explanation:
        "Created by Shigeru Miyamoto at Nintendo, Mario went on to star in 'Super Mario Bros.' in 1985.",
    },
    {
      question: "In the Harry Potter books, what is the name of Harry's snowy owl?",
      answer: "Hedwig",
      explanation:
        "Hagrid buys Hedwig for Harry's eleventh birthday in Diagon Alley.",
    },
    {
      question: "Which Swedish group won the 1974 Eurovision Song Contest with 'Waterloo'?",
      answer: "ABBA",
      explanation:
        "The name is an acronym of the first letters of the four members' first names: Agnetha, Björn, Benny and Anni-Frid.",
    },
    {
      question: "Which animated film studio made 'Toy Story' (1995), the first feature-length film animated entirely by computer?",
      answer: "Pixar",
      explanation:
        "Pixar produced the film with Disney, and it was followed by sequels in 1999, 2010 and 2019.",
    },
    {
      question: "Which musical instrument does Lisa Simpson play in 'The Simpsons'?",
      answer: "The saxophone",
      explanation:
        "Lisa's saxophone solos have featured in the show's opening titles since it began in 1989.",
    },
  ],
  "history": [
    {
      question: "In which year did India gain independence from British rule?",
      answer: "1947",
      explanation:
        "Independence came at midnight on 15 August 1947, the same moment as the partition that created Pakistan.",
    },
    {
      question: "Who was crowned Emperor of the French in 1804?",
      answer: "Napoleon Bonaparte",
      explanation:
        "Napoleon crowned himself at Notre-Dame Cathedral in Paris, with Pope Pius VII looking on.",
    },
    {
      question: "Which civilisation built the mountain citadel of Machu Picchu?",
      answer: "The Inca",
      explanation:
        "Machu Picchu was built in the 15th century high in the Andes of Peru and was brought to wide international attention in 1911.",
    },
    {
      question: "What name is given to the plague pandemic that swept through Europe between 1347 and 1351?",
      answer: "The Black Death",
      explanation:
        "It is thought to have killed between a third and a half of Europe's population.",
    },
    {
      question: "Which Greek city-state, famous for its warrior culture, led the stand at the Battle of Thermopylae in 480 BC?",
      answer: "Sparta",
      explanation:
        "King Leonidas and his small force held the pass against a much larger Persian army for several days before being overwhelmed.",
    },
  ],
  "smart-numbers": [
    {
      question: "What is 15% of 60?",
      answer: "9",
      explanation:
        "10% of 60 is 6 and 5% is half of that, 3. Add them together to get 9.",
    },
    {
      question: "How many seconds are there in one hour?",
      answer: "3,600",
      explanation:
        "There are 60 seconds in a minute and 60 minutes in an hour, and 60 × 60 = 3,600.",
    },
    {
      question: "What is the square root of 144?",
      answer: "12",
      explanation:
        "12 × 12 = 144. A 'dozen dozen', or 144, is also called a gross.",
    },
    {
      question: "How many degrees do the interior angles of any triangle add up to?",
      answer: "180",
      explanation:
        "This holds for every triangle drawn on a flat surface, whatever its shape.",
    },
    {
      question: "If you double 7 and then square the result, what do you get?",
      answer: "196",
      explanation:
        "7 doubled is 14, and 14 × 14 = 196.",
    },
  ],
  "science": [
    {
      question: "Which part of a plant or animal cell holds most of its genetic material?",
      answer: "The nucleus",
      explanation:
        "The nucleus contains DNA packed into chromosomes. Bacterial cells have no nucleus; their DNA floats in the cytoplasm.",
    },
    {
      question: "Which scientist set out the three laws of motion in a book published in 1687?",
      answer: "Isaac Newton",
      explanation:
        "The laws appeared in his 'Principia Mathematica', which also described universal gravitation.",
    },
    {
      question: "Which type of blood cell helps the body fight infection?",
      answer: "White blood cells",
      explanation:
        "White cells, or leukocytes, make up less than 1% of blood but include the cells that attack germs and make antibodies.",
    },
    {
      question: "Which simple machine is a sloping surface used to raise loads with less effort?",
      answer: "An inclined plane",
      explanation:
        "Ramps trade a longer distance for a smaller force. Wedges and screws are variations on the same idea.",
    },
    {
      question: "How many chambers does the human heart have?",
      answer: "Four",
      explanation:
        "Two upper atria receive blood and two lower ventricles pump it out to the lungs and the rest of the body.",
    },
  ],
  "geography": [
    {
      question: "Which river flows through the city of Baghdad?",
      answer: "The Tigris",
      explanation:
        "The Tigris and the Euphrates together frame the region historically called Mesopotamia, 'the land between the rivers'.",
    },
    {
      question: "In which country is the city of Marrakesh?",
      answer: "Morocco",
      explanation:
        "Marrakesh lies at the foot of the Atlas Mountains and is known for its medina and the busy Jemaa el-Fnaa square.",
    },
    {
      question: "What is the largest desert in Asia?",
      answer: "The Gobi",
      explanation:
        "The Gobi stretches across northern China and southern Mongolia and is a cold desert, with harsh winters.",
    },
    {
      question: "Which European capital is built across 14 islands?",
      answer: "Stockholm",
      explanation:
        "Sweden's capital sits where Lake Mälaren meets the Baltic Sea and is linked by more than 50 bridges.",
    },
    {
      question: "Which country has the most natural lakes in the world?",
      answer: "Canada",
      explanation:
        "Canada is estimated to hold over half of the world's natural lakes, many carved out by glaciers.",
    },
  ],
  "sports": [
    {
      question: "How many players does each team have on court at one time in basketball?",
      answer: "Five",
      explanation:
        "Basketball was invented by James Naismith in 1891 in Springfield, Massachusetts.",
    },
    {
      question: "How long is a marathon, to the nearest kilometre?",
      answer: "42 kilometres",
      explanation:
        "The official distance of 42.195 km was fixed in 1921, based on the route used at the 1908 London Olympics.",
    },
    {
      question: "In which sport do players hit a shuttlecock over a net?",
      answer: "Badminton",
      explanation:
        "The sport takes its name from Badminton House in England, where it was played in the 19th century.",
    },
    {
      question: "In ten-pin bowling, what is it called when all ten pins are knocked down with the first ball of a frame?",
      answer: "A strike",
      explanation:
        "A perfect game is twelve strikes in a row.",
    },
    {
      question: "In which sport do players score a 'try' and form a 'scrum'?",
      answer: "Rugby",
      explanation:
        "Both rugby union and rugby league use tries and scrums, though the scoring values differ slightly.",
    },
  ],
  "nature-animals": [
    {
      question: "What do caterpillars turn into?",
      answer: "Butterflies or moths",
      explanation:
        "The change happens inside a chrysalis or cocoon, in a process called metamorphosis.",
    },
    {
      question: "What is a group of lions called?",
      answer: "A pride",
      explanation:
        "Lions are the most social of the big cats. A pride is usually built around related females and their cubs.",
    },
    {
      question: "What is a young frog called before it grows legs?",
      answer: "A tadpole",
      explanation:
        "Tadpoles live in water and breathe through gills before they change into frogs.",
    },
    {
      question: "Which bird is widely used as a symbol of peace?",
      answer: "The dove",
      explanation:
        "A white dove carrying an olive branch has stood for peace for centuries, and Pablo Picasso's dove drawing became a famous peace emblem in 1949.",
    },
    {
      question: "What is a male honeybee called?",
      answer: "A drone",
      explanation:
        "Drones do not sting or gather food. Their main role is to mate with a queen from another colony.",
    },
  ],
}
