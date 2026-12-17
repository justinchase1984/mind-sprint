// pages/geography-quiz.tsx
import Head from 'next/head'
import Link from 'next/link'
import SampleQuestions from '../components/SampleQuestions'
import { QUIZ_SAMPLES } from '../lib/content/quizSamples'

const PAGE_URL =
  'https://www.dailymindsprint.com/geography-quiz'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Free Geography Quiz | Mind Sprint',
  url: PAGE_URL,
  description:
    'Test your geography knowledge with a free quiz covering countries, capitals, rivers, mountains, landmarks, oceans and places around the world.',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Mind Sprint',
    url: 'https://www.dailymindsprint.com/',
  },
}

export default function GeographyQuizPage() {
  return (
    <>
      <Head>
        <title>
          Free Geography Quiz | Mind Sprint
        </title>

        <meta
          name="description"
          content="Take a free geography quiz covering countries, capitals, rivers, mountains, landmarks, oceans and places around the world."
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href={PAGE_URL}
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content="Free Geography Quiz | Mind Sprint"
        />

        <meta
          property="og:description"
          content="Test your world geography knowledge with 10 multiple-choice questions covering countries, capitals, landmarks and physical geography."
        />

        <meta
          property="og:url"
          content={PAGE_URL}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                structuredData
              ),
          }}
        />
      </Head>

      <main>
        {/* Hero */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '4rem 1rem 2.5rem',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: 42,
              marginBottom: 10,
            }}
          >
            🗺️
          </div>

          <h1
            style={{
              fontSize:
                'clamp(32px, 5vw, 46px)',
              margin:
                '0 0 1rem',
              lineHeight: 1.15,
            }}
          >
            Free Geography Quiz
          </h1>

          <p
            style={{
              fontSize:
                'clamp(16px, 2.2vw, 18px)',
              color: '#555',
              lineHeight: 1.7,
              maxWidth: 650,
              margin:
                '0 auto 1.75rem',
            }}
          >
            Test your knowledge of
            countries, capitals,
            landmarks, rivers,
            mountains and places
            around the world with Mind
            Sprint&apos;s Geography
            Challenge.
          </p>

          <Link
            href="/puzzle/1?challenge=7"
            legacyBehavior
          >
            <a
              style={{
                display:
                  'inline-block',
                padding:
                  '12px 26px',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: 6,
                border:
                  '1px solid #000',
                background: '#111',
                color: '#fff',
                textDecoration:
                  'none',
              }}
            >
              Start Geography Quiz
            </a>
          </Link>

          <p
            style={{
              marginTop: '1rem',
              fontSize: 13,
              color: '#777',
            }}
          >
            Free to play · No account
            required
          </p>
        </section>

        {/* Overview */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '1.5rem 1rem',
          }}
        >
          <h2
            style={{
              textAlign: 'center',
            }}
          >
            Test Your Geography
            Knowledge
          </h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Geography is about more
            than locating countries on
            a map. It includes the
            cities, landscapes,
            waterways, borders and
            physical features that
            make different parts of
            the world unique.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Mind Sprint&apos;s
            Geography Challenge mixes
            questions from around the
            world. You might be asked
            about a capital city,
            mountain range, river,
            island, famous location or
            geographical boundary.
          </p>
        </section>

        {/* What to expect */}
        <section
          style={{
            maxWidth: 900,
            margin: '0 auto',
            padding:
              '2rem 1rem',
          }}
        >
          <h2
            style={{
              textAlign: 'center',
              marginBottom:
                '1.5rem',
            }}
          >
            Where the Questions Take You
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1rem',
            }}
          >
            <div
              style={{
                border:
                  '1px solid #e6e6e6',
                borderRadius: 10,
                padding: '1.25rem',
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                }}
              >
                🌍 Countries &amp;
                Capitals
              </h3>

              <p
                style={{
                  color: '#666',
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                Countries, capital
                cities, borders and
                locations from across
                different continents.
              </p>
            </div>

            <div
              style={{
                border:
                  '1px solid #e6e6e6',
                borderRadius: 10,
                padding: '1.25rem',
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                }}
              >
                ⛰️ Physical Geography
              </h3>

              <p
                style={{
                  color: '#666',
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                Mountains, rivers,
                deserts, oceans,
                islands and other
                natural features of
                our planet.
              </p>
            </div>

            <div
              style={{
                border:
                  '1px solid #e6e6e6',
                borderRadius: 10,
                padding: '1.25rem',
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                }}
              >
                📍 Places &amp;
                Landmarks
              </h3>

              <p
                style={{
                  color: '#666',
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                Well-known cities,
                regions, landmarks and
                geographical locations
                from around the world.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '2.5rem 1rem',
          }}
        >
          <h2
            style={{
              textAlign: 'center',
            }}
          >
            How the Geography
            Challenge Works
          </h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            The Geography Challenge
            contains 10
            multiple-choice
            questions. Choose one
            answer for each question
            and receive immediate
            feedback before moving to
            the next one.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            After answering, Mind
            Sprint also shows a short
            &quot;Did You Know?&quot;
            fact related to the
            question, giving you
            another interesting piece
            of information about the
            world.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Score at least 8 out of 10
            to pass the Geography
            Challenge and continue to
            Sports and Nature &amp;
            Animals in the Mind Sprint
            daily quiz.
          </p>
        </section>


        {/* Sample questions */}
        <SampleQuestions
          heading={"Sample Geography Questions With Answers"}
          intro={"A short tour from the Middle East to North Africa, Asia, Scandinavia and North America. Each answer comes with a one-line note on why it is right."}
          questions={QUIZ_SAMPLES["geography"]}
          variant="list"
          playHref="/puzzle/1?challenge=7"
          playLabel="Ready for the real thing? Start today’s challenge."
        />
        {/* CTA */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '2.5rem 1rem',
            textAlign: 'center',
          }}
        >
          <h2>
            Ready to Test Your
            Geography Knowledge?
          </h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.7,
              maxWidth: 620,
              margin:
                '0 auto 1.5rem',
            }}
          >
            Take 10 geography
            questions and see if you
            can score at least 8 out
            of 10.
          </p>

          <Link
            href="/puzzle/1?challenge=7"
            legacyBehavior
          >
            <a
              style={{
                display:
                  'inline-block',
                padding:
                  '12px 26px',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: 6,
                border:
                  '1px solid #000',
                background: '#111',
                color: '#fff',
                textDecoration:
                  'none',
              }}
            >
              Start the Geography Quiz
            </a>
          </Link>
        </section>

        {/* Practice questions */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '1rem 1rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              color: '#555',
              lineHeight: 1.7,
            }}
          >
            Want more to practise with?
            Browse our{' '}
            <Link
              href="/geography-trivia-questions-and-answers"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                80 Geography Trivia
                Questions &amp; Answers
              </a>
            </Link>
            , each with a short
            explanation.
          </p>
        </section>

        {/* Internal links */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '1rem 1rem 4rem',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              color: '#666',
              lineHeight: 1.7,
            }}
          >
            Explore more of Mind
            Sprint
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent:
                'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <Link
              href="/"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Daily Quiz
              </a>
            </Link>

            <Link
              href="/general-knowledge-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                General Knowledge Quiz
              </a>
            </Link>

            <Link
              href="/history-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                History Quiz
              </a>
            </Link>

            <Link
              href="/science-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Science Quiz
              </a>
            </Link>

            <Link
              href="/how-it-works"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                How It Works
              </a>
            </Link>

            <Link
              href="/brain-training"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Brain Training
              </a>
            </Link>

            <Link
              href="/faq"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                FAQ
              </a>
            </Link>
          </div>
        </section>
        {/* Added background section */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '1.5rem 1rem',
          }}
        >
          <h2>{"How Maps and Borders Shape Our View of the World"}</h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Every flat map is a compromise, because the Earth is roughly a sphere. The Mercator projection, created in 1569 for navigation, shows directions accurately but makes places near the poles look much larger than they really are. On many classroom maps, Greenland appears similar in size to Africa, even though Africa is about fourteen times bigger.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Borders change over time as well. New countries appear, old ones split or join, and capital cities sometimes move. Brasilia replaced Rio de Janeiro as Brazil&apos;s capital in 1960, and Kazakhstan moved its capital from Almaty to the city now called Astana in 1997. Keeping track of these changes is part of what makes geography interesting.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Place names also carry history. Many names describe features of the land, honour explorers or leaders, or come from the languages of the people who lived there first. Learning what a name means can make the place itself easier to remember.
          </p>
        </section>

        {/* Added background section */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '1.5rem 1rem 4rem',
          }}
        >
          <h2>{"Tips for Remembering Countries and Places"}</h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            A globe or atlas is a great tool for geography practice. Instead of learning capitals as a list, find each country on the map and notice its neighbours, coastline and major rivers. Knowing that a country is landlocked, or that it borders the sea on two sides, gives you extra clues to draw on.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Group places by region. Learning the countries of South America or South East Asia together helps you see patterns, such as which countries share a language or a mountain range. Comparing sizes and populations can also help, because record-holders such as the largest country or the longest river often appear in quizzes.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Travel programmes, maps in news reports and the locations mentioned in books and films can all add to your mental map. Each time you hear about a place, try to picture where it sits in the world.
          </p>
        </section>

      </main>
    </>
  )
}
