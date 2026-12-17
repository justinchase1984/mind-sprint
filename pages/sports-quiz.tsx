// pages/sports-quiz.tsx
import Head from 'next/head'
import Link from 'next/link'
import SampleQuestions from '../components/SampleQuestions'
import { QUIZ_SAMPLES } from '../lib/content/quizSamples'

const PAGE_URL =
  'https://www.dailymindsprint.com/sports-quiz'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id':
        'https://www.dailymindsprint.com/#organization',
      name: 'Mind Sprint',
      url: 'https://www.dailymindsprint.com/',
    },
    {
      '@type': 'WebSite',
      '@id':
        'https://www.dailymindsprint.com/#website',
      url: 'https://www.dailymindsprint.com/',
      name: 'Mind Sprint',
      publisher: {
        '@id':
          'https://www.dailymindsprint.com/#organization',
      },
    },
    {
      '@type': 'WebPage',
      '@id':
        'https://www.dailymindsprint.com/sports-quiz#webpage',
      url: PAGE_URL,
      name:
        'Free Sports Quiz | Mind Sprint',
      description:
        'Test your sports knowledge with 10 multiple-choice questions covering athletes, teams, tournaments, records and sporting history.',
      isPartOf: {
        '@id':
          'https://www.dailymindsprint.com/#website',
      },
      about: {
        '@id':
          'https://www.dailymindsprint.com/#organization',
      },
    },
  ],
}

export default function SportsQuiz() {
  return (
    <>
      <Head>
        <title>
          Free Sports Quiz | Mind Sprint
        </title>

        <meta
          name="description"
          content="Test your sports knowledge with 10 multiple-choice questions covering athletes, teams, tournaments, records and sporting history."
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
          property="og:site_name"
          content="Mind Sprint"
        />

        <meta
          property="og:title"
          content="Free Sports Quiz | Mind Sprint"
        />

        <meta
          property="og:description"
          content="Test your knowledge of athletes, teams, tournaments, records and sporting history with the Mind Sprint Sports Challenge."
        />

        <meta
          property="og:url"
          content={PAGE_URL}
        />

        <meta
          name="twitter:card"
          content="summary"
        />

        <meta
          name="twitter:title"
          content="Free Sports Quiz | Mind Sprint"
        />

        <meta
          name="twitter:description"
          content="Take the Mind Sprint Sports Challenge and test your knowledge with 10 multiple-choice questions."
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

      <main
        style={{
          maxWidth: 850,
          margin: '0 auto',
          padding:
            '3rem 1rem 4rem',
          lineHeight: 1.7,
        }}
      >
        {/* Hero */}
        <section
          style={{
            textAlign: 'center',
            maxWidth: 720,
            margin: '0 auto',
          }}
        >
          <div
            style={{
              fontSize: 42,
              marginBottom:
                '0.5rem',
            }}
          >
            🏅
          </div>

          <h1
            style={{
              marginBottom:
                '0.75rem',
            }}
          >
            Free Sports Quiz
          </h1>

          <p
            style={{
              fontSize: 18,
              color: '#555',
              maxWidth: 650,
              margin:
                '0 auto 1.5rem',
            }}
          >
            Test your knowledge of
            athletes, teams,
            tournaments, records and
            sporting history with Mind
            Sprint&apos;s Sports
            Challenge.
          </p>

          <Link
            href="/puzzle/1?challenge=8"
            legacyBehavior
          >
            <a
              style={{
                display:
                  'inline-block',
                padding:
                  '12px 26px',
                background: '#111',
                color: '#fff',
                borderRadius: 6,
                textDecoration:
                  'none',
                fontWeight: 600,
              }}
            >
              Start Sports Quiz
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

        {/* Intro */}
        <section
          style={{
            marginTop: '3rem',
          }}
        >
          <h2>
            Test Your Sports Knowledge
          </h2>

          <p
            style={{
              color: '#555',
            }}
          >
            Sport brings together
            athletes, teams,
            competitions, records and
            memorable moments from
            around the world.
          </p>

          <p
            style={{
              color: '#555',
            }}
          >
            Mind Sprint&apos;s Sports
            Challenge mixes questions
            from different sports and
            eras. One question might
            test a famous athlete,
            while the next could cover
            a major tournament, team,
            rule or sporting record.
          </p>
        </section>


        {/* Sample questions */}
        <SampleQuestions
          heading={"Sample Sports Questions"}
          intro={"Five questions from basketball, athletics, badminton, bowling and rugby, each with the answer and a quick explanation."}
          questions={QUIZ_SAMPLES["sports"]}
          variant="list"
          playHref="/puzzle/1?challenge=8"
          playLabel="Ready for the real thing? Start today’s challenge."
        />
        {/* Topics */}
        <section
          style={{
            marginTop: '2.5rem',
          }}
        >
          <h2
            style={{
              textAlign: 'center',
              marginBottom:
                '1.5rem',
            }}
          >
            Sports Covered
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
              <h3>
                🏆 Competitions &amp;
                Tournaments
              </h3>

              <p
                style={{
                  color: '#555',
                  marginBottom: 0,
                }}
              >
                Major championships,
                international events,
                leagues, tournaments
                and famous sporting
                competitions.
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
              <h3>
                🥇 Athletes &amp;
                Records
              </h3>

              <p
                style={{
                  color: '#555',
                  marginBottom: 0,
                }}
              >
                Famous athletes,
                achievements, records,
                medals and memorable
                sporting performances.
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
              <h3>
                ⚽ Teams &amp; Sports
              </h3>

              <p
                style={{
                  color: '#555',
                  marginBottom: 0,
                }}
              >
                Teams, rules,
                traditions and facts
                from sports played
                around the world.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          style={{
            marginTop: '3rem',
          }}
        >
          <h2>
            How the Sports Challenge
            Works
          </h2>

          <p
            style={{
              color: '#555',
            }}
          >
            The Sports Challenge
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
            }}
          >
            After answering, Mind
            Sprint also shows a short
            &quot;Did You Know?&quot;
            fact connected to the
            question, giving you an
            extra piece of sporting
            information as you play.
          </p>

          <p
            style={{
              color: '#555',
            }}
          >
            Score at least{' '}
            <strong>
              8 out of 10
            </strong>{' '}
            to pass the Sports
            Challenge and unlock the
            final Mind Sprint
            challenge.
          </p>
        </section>

        {/* CTA */}
        <section
          style={{
            marginTop: '3rem',
            textAlign: 'center',
          }}
        >
          <h2>
            Ready to Test Your Sports
            Knowledge?
          </h2>

          <p
            style={{
              color: '#555',
              marginBottom:
                '1.5rem',
            }}
          >
            Take 10 sports questions
            and see if you can score
            at least 8 out of 10.
          </p>

          <Link
            href="/puzzle/1?challenge=8"
            legacyBehavior
          >
            <a
              style={{
                display:
                  'inline-block',
                padding:
                  '12px 26px',
                background: '#111',
                color: '#fff',
                borderRadius: 6,
                textDecoration:
                  'none',
                fontWeight: 600,
              }}
            >
              Start the Sports Quiz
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
              href="/sports-trivia-questions-and-answers"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                80 Sports Trivia
                Questions &amp; Answers
              </a>
            </Link>
            , each with a short
            explanation.
          </p>
        </section>

        {/* Added background section */}
        <section
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '1.5rem 1rem',
          }}
        >
          <h2>{"Where Many Popular Sports Began"}</h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Many sports played around the world today took their modern form in the 19th century, when rules were written down and clubs and associations were founded. Football&apos;s rules were standardised in England in 1863, and tennis developed from earlier racket games before the first Wimbledon championship in 1877.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Other sports have much older roots. A ball game was played in ancient Mesoamerica thousands of years ago, wrestling appears in ancient art from several civilisations, and polo has a long history in Persia and Central Asia. These early games show that people have enjoyed organised sport for a very long time.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            The modern Olympic Games, revived in Athens in 1896, helped spread sports internationally. Today, events such as the FIFA World Cup, the Rugby World Cup, the Cricket World Cup and the Olympics bring together athletes and fans from almost every country.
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
          <h2>{"Getting Better at Sports Quizzes"}</h2>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Sports trivia often mixes three kinds of knowledge: rules, records and famous moments. If you understand the basic rules of a sport, such as how points are scored or how long a match lasts, questions about that sport become much easier to follow.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Records are easier to remember when you know the story behind them. A record set in unusual conditions, or by an athlete who overcame difficulties, tends to stick in the memory better than a bare number.
          </p>

          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Following major tournaments is a natural way to keep up to date. Host countries, winners and standout performances from recent events often appear in quizzes, and comparing them with earlier editions helps you build a sense of sporting history.
          </p>
        
          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Many sports also have their own famous venues and traditions, from the All England Club in London to the Maracanã stadium in Rio de Janeiro, and learning these landmarks adds another enjoyable layer to sports knowledge.
          </p>
        
          <p
            style={{
              color: '#555',
              lineHeight: 1.8,
            }}
          >
            Team sports and individual sports also reward different skills, and comparing them, from relay races in athletics to doubles matches in tennis, shows how varied competition can be. Knowing a sport&apos;s scoring terms, such as a birdie in golf or a home run in baseball, is another useful shortcut.
          </p>
        </section>

      </main>
    </>
  )
}
