// pages/guides/index.tsx
import Head from 'next/head'
import Link from 'next/link'

const PAGE_URL = 'https://www.dailymindsprint.com/guides'

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.dailymindsprint.com/#organization",
      "name": "Mind Sprint",
      "url": "https://www.dailymindsprint.com/"
    },
    {
      "@type": "WebSite",
      "@id": "https://www.dailymindsprint.com/#website",
      "url": "https://www.dailymindsprint.com/",
      "name": "Mind Sprint",
      "publisher": {
        "@id": "https://www.dailymindsprint.com/#organization"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://www.dailymindsprint.com/guides#webpage",
      "name": "Mind Sprint Guides | Trivia, Quizzes and Learning",
      "description": "Guides from Mind Sprint on hosting a trivia night, the history of trivia and quiz games, and the science of how testing yourself helps you remember.",
      "url": "https://www.dailymindsprint.com/guides",
      "isPartOf": {
        "@id": "https://www.dailymindsprint.com/#website"
      }
    }
  ]
}

export default function GuidesIndex() {
  return (
    <>
      <Head>
        <title>Mind Sprint Guides | Trivia, Quizzes and Learning</title>

        <meta
          name="description"
          content="Guides from Mind Sprint on hosting a trivia night, the history of trivia and quiz games, and the science of how testing yourself helps you remember."
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href={PAGE_URL}
        />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Mind Sprint" />
        <meta property="og:title" content="Mind Sprint Guides | Trivia, Quizzes and Learning" />
        <meta
          property="og:description"
          content="Guides from Mind Sprint on hosting a trivia night, the history of trivia and quiz games, and the science of how testing yourself helps you remember."
        />
        <meta property="og:url" content={PAGE_URL} />
        <meta name="twitter:card" content="summary" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </Head>

      <main
        style={{
          maxWidth: 800,
          margin: '0 auto',
          padding: '2rem 1rem',
          lineHeight: 1.7,
        }}
      >
        <h1>Mind Sprint Guides</h1>

        <p>
          Welcome to the Mind Sprint guides: short, original articles for
          anyone who enjoys trivia, quizzes and learning new things. Here you
          will find practical advice, background stories and plain-English
          explanations of how we remember what we learn.
        </p>

        <p>
          The guides are free to read and written for players around the
          world. When you have finished reading, you can put your knowledge to
          the test with today&apos;s{' '}
          <Link href="/" legacyBehavior>
            <a style={{ color: '#000', textDecoration: 'underline' }}>Mind Sprint daily quiz</a>
          </Link>
          .
        </p>

        <div
          style={{
            border: '1px solid #e6e6e6',
            borderRadius: 10,
            padding: '1.25rem',
            marginBottom: '1rem',
          }}
        >
          <h2 style={{ fontSize: 20, marginBottom: '0.5rem' }}>
            <Link href="/guides/how-to-host-a-trivia-night" legacyBehavior>
              <a style={{ color: '#000', textDecoration: 'none' }}>How to Host a Trivia Night: A Step-by-Step Guide</a>
            </Link>
          </h2>
          <p style={{ color: '#555', margin: '0 0 0.75rem' }}>Plan rounds and themes, write fair questions, keep score, manage the pace and host online, with a simple scoring table you can copy.</p>
          <Link href="/guides/how-to-host-a-trivia-night" legacyBehavior>
            <a style={{ color: '#000', textDecoration: 'underline' }}>Read the guide</a>
          </Link>
        </div>
        <div
          style={{
            border: '1px solid #e6e6e6',
            borderRadius: 10,
            padding: '1.25rem',
            marginBottom: '1rem',
          }}
        >
          <h2 style={{ fontSize: 20, marginBottom: '0.5rem' }}>
            <Link href="/guides/history-of-trivia" legacyBehavior>
              <a style={{ color: '#000', textDecoration: 'none' }}>A Short History of Trivia and Quiz Games</a>
            </Link>
          </h2>
          <p style={{ color: '#555', margin: '0 0 0.75rem' }}>From the Latin roots of the word and Victorian parlour games to radio and TV quiz shows, pub quizzes and daily online quizzes.</p>
          <Link href="/guides/history-of-trivia" legacyBehavior>
            <a style={{ color: '#000', textDecoration: 'underline' }}>Read the guide</a>
          </Link>
        </div>
        <div
          style={{
            border: '1px solid #e6e6e6',
            borderRadius: 10,
            padding: '1.25rem',
            marginBottom: '1rem',
          }}
        >
          <h2 style={{ fontSize: 20, marginBottom: '0.5rem' }}>
            <Link href="/guides/science-of-retrieval-practice" legacyBehavior>
              <a style={{ color: '#000', textDecoration: 'none' }}>Why Testing Yourself Helps You Remember: The Science of Retrieval Practice</a>
            </Link>
          </h2>
          <p style={{ color: '#555', margin: '0 0 0.75rem' }}>A plain-English look at why recalling information helps you remember it, why mistakes can be useful, and how spacing practice over time helps.</p>
          <Link href="/guides/science-of-retrieval-practice" legacyBehavior>
            <a style={{ color: '#000', textDecoration: 'underline' }}>Read the guide</a>
          </Link>
        </div>
      </main>
    </>
  )
}
