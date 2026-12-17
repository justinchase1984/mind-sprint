// components/Layout.tsx
import React, { ReactNode } from 'react'
import Link from 'next/link'

interface LayoutProps {
  children: ReactNode
  hideHeader?: boolean
}

export default function Layout({ children, hideHeader = false }: LayoutProps) {
  return (
    <>
      {!hideHeader && (
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.75rem 1rem',
            borderBottom: '1px solid #e8e8e8',
            fontSize: '0.9rem',
          }}
        >
          <div>
            <Link href="/" passHref legacyBehavior>
              <a
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  color: '#000',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: '1rem' }}>🧠</span> Mind Sprint
              </a>
            </Link>
          </div>

          <nav
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
              gap: '1rem',
            }}
          >
            <Link href="/how-it-works" legacyBehavior>
              <a className="ms-navlink" style={{ color: '#000' }}>
                How it works
              </a>
            </Link>

            <Link href="/brain-training" legacyBehavior>
              <a className="ms-navlink" style={{ color: '#000' }}>
                Brain Training
              </a>
            </Link>

            <Link href="/faq" legacyBehavior>
              <a className="ms-navlink" style={{ color: '#000' }}>
                FAQ
              </a>
            </Link>

            <Link href="/about" legacyBehavior>
              <a className="ms-navlink" style={{ color: '#000' }}>
                About
              </a>
            </Link>

            <Link href="/contact" legacyBehavior>
              <a className="ms-navlink" style={{ color: '#000' }}>
                Contact
              </a>
            </Link>

            <Link href="/privacy" legacyBehavior>
              <a className="ms-navlink" style={{ color: '#000' }}>
                Privacy
              </a>
            </Link>
          </nav>
        </header>
      )}

      <main style={{ minHeight: '80vh' }}>{children}</main>

      <footer
        style={{
          borderTop: '1px solid #eee',
          textAlign: 'center',
          padding: '2rem 1rem',
          fontSize: '0.9rem',
        }}
      >
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
          }}
        >
          <Link href="/how-it-works" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              How it works
            </a>
          </Link>

          <Link href="/brain-training" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Brain Training
            </a>
          </Link>

          <Link href="/guides" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Guides
            </a>
          </Link>

          <Link href="/general-knowledge-questions-and-answers" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Questions &amp; Answers
            </a>
          </Link>

          <Link href="/history-trivia-questions-and-answers" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              History Q&amp;A
            </a>
          </Link>

          <Link href="/geography-trivia-questions-and-answers" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Geography Q&amp;A
            </a>
          </Link>

          <Link href="/science-trivia-questions-and-answers" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Science Q&amp;A
            </a>
          </Link>

          <Link href="/sports-trivia-questions-and-answers" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Sports Q&amp;A
            </a>
          </Link>

          <Link href="/faq" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              FAQ
            </a>
          </Link>

          <Link href="/about" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              About
            </a>
          </Link>

          <Link href="/contact" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Contact
            </a>
          </Link>

          <Link href="/privacy" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Privacy Policy
            </a>
          </Link>

          <Link href="/terms" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Terms
            </a>
          </Link>

          <Link href="/weekly-prize-draw-terms" legacyBehavior>
            <a className="ms-navlink" style={{ color: '#000' }}>
              Prize Draw Terms
            </a>
          </Link>
        </div>

        <p
          style={{
            textAlign: 'center',
            color: '#777',
            fontSize: '0.8rem',
            margin: '1rem 0 0',
          }}
        >
          © {new Date().getFullYear()} Mind Sprint, operated by Chase Group
          Industries Pty Ltd.
        </p>
      </footer>
    </>
  )
}
