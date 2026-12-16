'use client'

import { useState } from 'react'
import type { Testimonial } from '@/sanity/lib/queries'

export function Testimonials({ quotes }: { quotes: Testimonial[] }) {
  const [index, setIndex] = useState(0)
  const count = quotes.length
  if (!count) return null
  const current = index % count
  const { quote, author, role } = quotes[current]

  return (
    <section aria-labelledby="testimonials-title" className="border-t border-brand/10 bg-cream py-12 sm:py-20">
      <div className="site-shell grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 id="testimonials-title" className="section-label">Testimonials</h2>
          <span aria-hidden="true" className="mt-8 hidden font-serif text-[10rem] leading-none text-brand lg:block">“</span>
        </div>
        <div className="min-w-0">
          <figure aria-live="polite" aria-atomic="true" className="[overflow-wrap:anywhere]">
            <blockquote className="whitespace-pre-line font-serif text-2xl leading-snug text-brand sm:text-4xl">
              <span className="lg:hidden">“</span>{quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-xl font-bold text-brand">
                {Array.from(author.trim())[0]?.toUpperCase()}
              </span>
              <div>
                <p className="font-bold text-brand">{author}</p>
                {role && <p className="text-sm text-ink-soft">{role}</p>}
              </div>
            </figcaption>
          </figure>
          {count > 1 && (
            <div className="mt-6 flex items-center gap-3 border-t border-brand/15 pt-5">
              <span className="mr-auto text-sm font-semibold tabular-nums text-ink-soft">{current + 1} of {count}</span>
              {[-1, 1].map(step => (
                <button key={step} type="button" aria-label={step < 0 ? 'Previous testimonial' : 'Next testimonial'}
                  onClick={() => setIndex(i => (i + step + count) % count)}
                  className="grid size-12 place-items-center rounded-full border border-brand/40 text-xl text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
                  {step < 0 ? '←' : '→'}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
