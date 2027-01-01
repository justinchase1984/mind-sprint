// pages/how-it-works.tsx
import Head from 'next/head'
import Link from 'next/link'

const PAGE_URL =
  'https://www.dailymindsprint.com/how-it-works'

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
        'https://www.dailymindsprint.com/how-it-works#webpage',
      url: PAGE_URL,
      name:
        'How Mind Sprint Works | Free Daily Quiz & Brain Challenges',
      description:
        'Learn how Mind Sprint works: play 9 daily quiz challenges with 90 questions, track scores and streaks, unlock challenges and return for fresh question sets.',
      isPartOf: {
        '@id':
          'https://www.dailymindsprint.com/#website',
      },
      about: {
        '@id':
          'https://www.dailymindsprint.com/#organization',
      },
      dateModified:
        '2026-11-12',
    },
  ],
}

export default function HowItWorks() {
  return (
    <>
      <Head>
        <title>
          How Mind Sprint Works | Free Daily Quiz &amp; Brain Challenges
        </title>

        <meta
          name="description"
          content="Learn how Mind Sprint works: play 9 daily quiz challenges with 90 questions, track scores and streaks, unlock challenges and return for fresh question sets."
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
          content="How Mind Sprint Works | Free Daily Quiz & Brain Challenges"
        />

        <meta
          property="og:description"
          content="See how Mind Sprint's 9 daily quiz challenges, 90 questions, scores, streaks and fresh question sets work."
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
          content="How Mind Sprint Works | Free Daily Quiz & Brain Challenges"
        />

        <meta
          name="twitter:description"
          content="See how Mind Sprint's 9 daily quiz challenges, 90 questions, scores, streaks and fresh question sets work."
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
          maxWidth: 900,
          margin: '2.25rem auto',
          padding: '0 1rem',
          lineHeight: 1.7,
        }}
      >
        <h1
          style={{
            marginBottom: '0.5rem',
          }}
        >
          How Mind Sprint Works
        </h1>

        <p
          style={{
            color: '#777',
            fontSize: 14,
            marginTop: 0,
          }}
        >
          By Mind Sprint · Updated December 2026
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          Mind Sprint is a free daily trivia and brain-challenge experience.
          There are <strong>9 challenges</strong>, and each challenge contains{' '}
          <strong>10 questions</strong>, giving you up to{' '}
          <strong>90 questions</strong> across a complete Mind Sprint run.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          You can play one challenge when you have a few spare minutes or keep
          progressing through several challenges in the same session.
        </p>

        <figure style={{ margin: '1.5rem 0' }}>
          <img
            src="/images/mind-sprint-home-screen.jpg"
            width={900}
            height={640}
            loading="lazy"
            alt="Screenshot of the Mind Sprint home page showing the Start Today&apos;s Quiz button and cards for the 9 daily challenges, 90 questions and fresh daily sets"
            style={{
              width: '100%',
              height: 'auto',
              border: '1px solid #e6e6e6',
              borderRadius: 8,
            }}
          />
          <figcaption
            style={{ color: '#777', fontSize: 14, marginTop: 6 }}
          >
            The Mind Sprint home page, where each day&apos;s quiz starts.
          </figcaption>
        </figure>


        {/* AdSense-ready slot: top content */}
        <div
          id="adsense-slot-how-it-works-top"
          data-ad-position="how-it-works-top"
        />

        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          The Basic Flow
        </h2>

        <ol
          style={{
            color: '#222',
          }}
        >
          <li>
            Start with <strong>Challenge 1</strong>.
          </li>

          <li>
            Answer all <strong>10 questions</strong>, one question at a time.
          </li>

          <li>
            See your score when the challenge is complete.
          </li>

          <li>
            Score at least <strong>8 out of 10</strong> to pass and unlock the
            next challenge.
          </li>

          <li>
            Continue through the remaining challenges or come back another
            time.
          </li>
        </ol>

        <figure style={{ margin: '1.5rem 0' }}>
          <img
            src="/images/mind-sprint-question-screen.jpg"
            width={900}
            height={440}
            loading="lazy"
            alt="Screenshot of a Mind Sprint question screen showing the Challenge 1 heading, a Question 1 of 10 progress bar and four answer buttons, with the question and answers blurred"
            style={{
              width: '100%',
              height: 'auto',
              border: '1px solid #e6e6e6',
              borderRadius: 8,
            }}
          />
          <figcaption
            style={{ color: '#777', fontSize: 14, marginTop: 6 }}
          >
            A question screen. The question and answers are blurred here so this page never spoils the daily quiz.
          </figcaption>
        </figure>


        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          Scores and Feedback
        </h2>

        <p
          style={{
            color: '#555',
          }}
        >
          After choosing an answer, Mind Sprint shows whether you were correct
          before moving to the next question. At the end of the challenge,
          you&apos;ll see your total score out of 10.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          Questions also include a short &quot;Did You Know?&quot; fact after
          you answer, adding context or an interesting piece of information
          before you continue.
        </p>

        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          Streaks
        </h2>

        <p
          style={{
            color: '#555',
          }}
        >
          Your streak increases when you answer correctly and resets when you
          miss a question. Your best streak is saved locally on your device so
          you can keep track of your personal best.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          Because streak information is stored on your device, clearing browser
          data or switching devices may reset it.
        </p>

        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          Fresh Question Sets Every Day
        </h2>

        <p
          style={{
            color: '#555',
          }}
        >
          Mind Sprint rotates its question sets daily so returning players can
          encounter different material rather than seeing exactly the same
          group of questions every time.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          The nine quiz categories are General Knowledge, Word &amp; Language,
          Pop Culture, History, Smart Numbers, Science, Geography, Sports and
          Nature &amp; Animals.
        </p>

        {/* Quiz category links */}
        <div
          style={{
            marginTop: '1.5rem',
            padding: '1.5rem',
            border:
              '1px solid #e6e6e6',
            borderRadius: 10,
          }}
        >
          <h2
            style={{
              marginTop: 0,
              textAlign: 'center',
              fontSize: 22,
            }}
          >
            Explore the 9 Daily Quiz Challenges
          </h2>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent:
                'center',
              gap: '0.9rem 1.25rem',
            }}
          >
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
                General Knowledge
              </a>
            </Link>

            <Link
              href="/word-language-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Word &amp; Language
              </a>
            </Link>

            <Link
              href="/pop-culture-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Pop Culture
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
                History
              </a>
            </Link>

            <Link
              href="/smart-numbers-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Smart Numbers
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
                Science
              </a>
            </Link>

            <Link
              href="/geography-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Geography
              </a>
            </Link>

            <Link
              href="/sports-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Sports
              </a>
            </Link>

            <Link
              href="/nature-animals-quiz"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Nature &amp; Animals
              </a>
            </Link>
          </div>
        </div>

        {/* AdSense-ready slot: middle content */}
        <div
          id="adsense-slot-how-it-works-middle"
          data-ad-position="how-it-works-middle"
        />

        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          Weekly Prize Draw
        </h2>

        <p
          style={{
            color: '#555',
          }}
        >
          Mind Sprint runs a weekly promotional prize draw. Eligible players can
  choose to enter by providing an email address after scoring at least 8 out of 10 on a challenge.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          Each <strong>different challenge</strong> finished with a score of <strong>at least 8 out of 10</strong> during the weekly
          draw period earns <strong>1 entry</strong>. A score of 7 out of 10 or lower does not earn an entry. Because there are 9 challenges, the maximum is{' '} <strong>9 entries per week</strong>.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          Replaying the same challenge during the same weekly draw does not create another entry for that challenge, and a higher score does not earn more than 1 entry for that challenge.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          The weekly digital reward is worth approximately{' '}
          <strong>A$25 or the local-currency equivalent</strong>. One eligible entry is randomly selected after each weekly draw period closes.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          Entries are open every week. Each weekly draw period runs from Monday 12:00 am to Sunday 11:59:59 pm AEST (Queensland time), and the winning entry is normally drawn within 7 days after the period closes. If the selected entrant does not reply within 7 days of being contacted, or is not eligible, a replacement winner may be drawn from the remaining valid entries. Prize entries are never connected to viewing, clicking or interacting with advertisements.
        </p>

        <p>
          <Link
            href="/weekly-prize-draw-terms"
            legacyBehavior
          >
            <a
              style={{
                color: '#000',
                textDecoration:
                  'underline',
              }}
            >
              Read the Weekly Prize Draw Terms
            </a>
          </Link>
        </p>

        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          Do I Need an Account?
        </h2>

        <p
          style={{
            color: '#555',
          }}
        >
          No account or login is required to play Mind Sprint.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          An email address is only required if you choose to enter the weekly prize draw, so Mind Sprint can link your entries to you and contact you if your entry is selected.
        </p>

        <p
          style={{
            color: '#555',
          }}
        >
          When you enter the weekly prize draw, you&apos;ll also join the Mind Sprint email list for weekly prize draw reminders and new challenges. You can unsubscribe at any time using the unsubscribe link in any Mind Sprint email.
        </p>

        <p>
          <Link
            href="/privacy"
            legacyBehavior
          >
            <a
              style={{
                color: '#000',
                textDecoration:
                  'underline',
              }}
            >
              Read the Privacy Policy
            </a>
          </Link>
        </p>

        <h2
          style={{
            marginTop: '1.75rem',
          }}
        >
          A Few Tips
        </h2>

        <ul
          style={{
            color: '#222',
          }}
        >
          <li>
            Start with one challenge and play at your own pace.
          </li>

          <li>
            Score 8 out of 10 or higher on different challenges if you want to build up more weekly draw entries.
          </li>

          <li>
            Come back the next day as the question sets rotate if you want to
            try fresh material.
          </li>

          <li>
            If you spot an incorrect answer or technical issue, let Mind Sprint
            know through the Contact page.
          </li>
        </ul>

        <p>
          <Link
            href="/contact"
            legacyBehavior
          >
            <a
              style={{
                color: '#000',
                textDecoration:
                  'underline',
              }}
            >
              Contact Mind Sprint
            </a>
          </Link>
        </p>

        {/* AdSense-ready slot: lower content */}
        <div
          id="adsense-slot-how-it-works-bottom"
          data-ad-position="how-it-works-bottom"
        />

        <div
          style={{
            marginTop: '2rem',
            paddingTop: '1.5rem',
            borderTop:
              '1px solid #eee',
          }}
        >
          <h2
            style={{
              fontSize: 20,
            }}
          >
            Learn More
          </h2>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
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

            <Link
              href="/about"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                About Mind Sprint
              </a>
            </Link>

            <Link
              href="/contact"
              legacyBehavior
            >
              <a
                style={{
                  color: '#000',
                  textDecoration:
                    'underline',
                }}
              >
                Contact
              </a>
            </Link>
          </div>
        </div>

        <div
          style={{
            marginTop: '2.5rem',
            textAlign: 'center',
          }}
        >
          <Link
            href="/puzzle/1?challenge=1"
            legacyBehavior
          >
            <a
              style={{
                display:
                  'inline-block',
                padding:
                  '12px 24px',
                background: '#111',
                color: '#fff',
                borderRadius: 6,
                textDecoration:
                  'none',
                fontWeight: 600,
              }}
            >
              Start Today&apos;s Quiz
            </a>
          </Link>
        </div>
      </main>
    </>
  )
}
