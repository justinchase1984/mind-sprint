// components/SampleQuestions.tsx
// Static sample questions shown on the quiz category pages.
// These are written separately from the daily quiz bank and never
// overlap it (checked with the private duplicate checker before adding).
import React from 'react'
import Link from 'next/link'
import type { SampleQuestion } from '../lib/content/quizSamples'

interface Props {
  heading: string
  intro: string
  questions: SampleQuestion[]
  variant: 'reveal' | 'list'
  playHref: string
  playLabel: string
}

export default function SampleQuestions({
  heading,
  intro,
  questions,
  variant,
  playHref,
  playLabel,
}: Props) {
  return (
    <section
      style={{
        maxWidth: 760,
        margin: '0 auto',
        padding: '1.5rem 1rem',
      }}
    >
      <h2 style={{ textAlign: 'center' }}>{heading}</h2>
      <p style={{ color: '#555', lineHeight: 1.8 }}>{intro}</p>

      <ol style={{ paddingLeft: '1.25rem', lineHeight: 1.7 }}>
        {questions.map((q) => (
          <li key={q.question} style={{ marginBottom: '1rem' }}>
            <strong>{q.question}</strong>
            {variant === 'reveal' ? (
              <details style={{ marginTop: 4, color: '#444' }}>
                <summary style={{ cursor: 'pointer', color: '#000' }}>
                  Show the answer
                </summary>
                <p style={{ margin: '0.4rem 0 0' }}>
                  <strong>Answer:</strong> {q.answer}. {q.explanation}
                </p>
                {q.detail && (
                  <p style={{ margin: '0.4rem 0 0' }}>{q.detail}</p>
                )}
              </details>
            ) : (
              <p style={{ margin: '0.3rem 0 0', color: '#444' }}>
                <strong>Answer:</strong> {q.answer}. {q.explanation}
              </p>
            )}
            {variant !== 'reveal' && q.detail && (
              <p style={{ margin: '0.3rem 0 0', color: '#444' }}>{q.detail}</p>
            )}
          </li>
        ))}
      </ol>

      <p style={{ color: '#555', lineHeight: 1.7 }}>
        These practice questions stay on this page and are not part of
        the daily challenge, so trying them will not spoil today&apos;s
        quiz.{' '}
        <Link href={playHref} legacyBehavior>
          <a style={{ color: '#000', textDecoration: 'underline' }}>
            {playLabel}
          </a>
        </Link>
      </p>
    </section>
  )
}
