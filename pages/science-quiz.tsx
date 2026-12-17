// pages/science-quiz.tsx
import Head from 'next/head'
import Link from 'next/link'
import SampleQuestions from '../components/SampleQuestions'
import { QUIZ_SAMPLES } from '../lib/content/quizSamples'

const PAGE_URL =
  'https://www.dailymindsprint.com/science-quiz'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Free Science Quiz | Mind Sprint',
  url: PAGE_URL,
  description:
    'Test your science knowledge with a free quiz covering biology, chemistry, physics, Earth science, space and the human body.',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Mind Sprint',
    url: 'https://www.dailymindsprint.com/',
  },
}

export default function ScienceQuizPage() {
  return (
    <>
      <Head>
        <title>
          Free Science Quiz | Mind Sprint
        </title>

        <meta
          name="description"
          content="Take a free science quiz covering biology, chemistry, physics, Earth science, space and the human body with 10 multiple-choice questions."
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
          content="Free Science Quiz | Mind Sprint"
        />

        <meta
          property="og:description"
          content="Test your science knowledge with questions covering biology, chemistry, physics, Earth science and space."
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
            🔬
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
            Free Science Quiz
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
            biology, chemistry,
            physics, Earth science,
            space and the human body
            with Mind Sprint&apos;s
            Science Challenge.
          </p>

          <Link
            href="/puzzle/1?challenge=6"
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
              Start Science Quiz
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
            Test Your Science Knowledge
          </h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Science helps explain how
            the natural world works,
            from the smallest parts of
            matter to planets, stars,
            living organisms and the
            forces that shape our
            environment.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Mind Sprint&apos;s Science
            Challenge mixes questions
            from several areas of
            science rather than
            focusing on a single
            subject. One question may
            test biology while the
            next moves into chemistry,
            physics, Earth science or
            astronomy.
          </p>
        </section>


        {/* Sample questions */}
        <SampleQuestions
          heading={"Example Science Questions"}
          intro={"A small sample from biology, physics and the human body, with the answer and a one-line explanation for each."}
          questions={QUIZ_SAMPLES["science"]}
          variant="list"
          playHref="/puzzle/1?challenge=6"
          playLabel="Ready for the real thing? Start today’s challenge."
        />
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
            Branches of Science Covered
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
                🧬 Biology &amp; Human Body
              </h3>

              <p
                style={{
                  color: '#666',
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                Cells, organs, plants,
                genetics and the
                systems that keep
                living things
                functioning.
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
                ⚛️ Chemistry &amp; Physics
              </h3>

              <p
                style={{
                  color: '#666',
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                Elements, molecules,
                forces, energy, light
                and other fundamental
                science concepts.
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
                🌍 Earth &amp; Space
              </h3>

              <p
                style={{
                  color: '#666',
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                Earth&apos;s structure,
                geology, weather,
                planets, galaxies and
                our place in the Solar
                System.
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
            How the Science Challenge
            Works
          </h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            The Science Challenge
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
            fact connected to the
            question, giving you an
            extra piece of information
            as you play.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Score at least 8 out of 10
            to pass the challenge and
            continue through the rest
            of the Mind Sprint daily
            quiz.
          </p>
        </section>

        {/* Daily rotation */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding:
              '2rem 1rem',
          }}
        >
          <h2
            style={{
              textAlign: 'center',
            }}
          >
            Rotating Science Sets
          </h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Mind Sprint uses rotating
            question sets, so the
            Science Challenge changes
            from day to day. Returning
            players can test
            themselves again without
            always receiving the same
            group of questions.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Science is one of nine
            Mind Sprint categories,
            alongside General
            Knowledge, Word &amp;
            Language, Pop Culture,
            History, Smart Numbers,
            Geography, Sports and
            Nature &amp; Animals.
          </p>
        </section>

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
            Ready to Test Your Science
            Knowledge?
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
            Take 10 science questions
            and see if you can score
            at least 8 out of 10.
          </p>

          <Link
            href="/puzzle/1?challenge=6"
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
              Start the Science Quiz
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
              href="/science-trivia-questions-and-answers"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                80 Science Trivia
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
          <h2>{"How Scientific Discoveries Happen"}</h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Science moves forward by asking questions, making observations and testing ideas. Sometimes progress comes from careful, planned experiments, and sometimes it comes from unexpected accidents. In 1928, Alexander Fleming noticed that a mould had killed bacteria in a dish left in his laboratory, a chance observation that led to the discovery of penicillin.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            New tools often open up new discoveries. The telescope revealed moons around Jupiter and helped change ideas about the Solar System, while the microscope showed that living things are made of cells. More recently, powerful particle accelerators and space telescopes have allowed scientists to study things far too small or too distant to see directly.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Scientific ideas are also tested by other scientists, who repeat experiments and check results. When new evidence appears, accepted explanations can be refined or replaced, which is why science is often described as a process rather than a fixed list of facts.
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
          <h2>{"Making Sense of Science Questions"}</h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Science questions often test whether you understand an idea, not just whether you remember a term. If you know why something happens, such as why ice floats or why the sky looks blue, the answer is usually easier to recall and harder to confuse with a similar-sounding option.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Units and symbols can offer clues. A question mentioning volts is about electricity, one mentioning newtons is about force, and chemical symbols such as O, Fe or Na point to particular elements. Learning the meanings of common units and symbols can make unfamiliar questions less daunting.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Everyday experiences are useful memory hooks too. Cooking, weather, magnets on a fridge and the phases of the Moon all connect to scientific ideas. Linking a fact to something you have seen yourself makes it easier to remember later.
          </p>
        </section>

      </main>
    </>
  )
}
