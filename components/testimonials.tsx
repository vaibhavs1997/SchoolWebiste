'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Testimonial } from '@/sanity/lib/queries'

function CampusIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 300" className="h-full w-full" fill="none">
      <circle cx="150" cy="147" r="118" fill="#366257" />
      <circle cx="183" cy="118" r="68" fill="#dcf07a" />
      <g stroke="#fbfaf7" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M68 94q8-3 14 5 4-9 13-8m-2-21q7-2 11 4 4-7 10-6" />
        <path fill="#1f4039" d="M45 225v-78h210v78zM99 225V119h102v106" />
        <path fill="#1f4039" d="m87 124 63-37 63 37zM93 132h114M150 87V53" />
        <path fill="#dcf07a" stroke="none" d="M151 53q10-7 26 0v15q-12-6-26 0z" />
        <circle cx="150" cy="111" r="7" />
        <path d="M150 107v4l3 1M133 225v-28a17 17 0 0 1 34 0v28M150 181v44M113 141v84m74-84v84" />
        {[58, 78, 125, 145, 165, 212, 232].map(x => (
          <path key={x} d={`M${x} 158h10v14h-10z`} fill="#91b5a5" />
        ))}
        {[35, 265].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <ellipse cy="182" rx="19" ry="34" fill="#517f70" />
            <path d="M0 182v46m0-34 9-10m-9 19-10-9" />
          </g>
        ))}
        <path d="M12 228h276M109 236h82m-93 8h104m-115 8h126" />
      </g>
    </svg>
  )
}

export function Testimonials({ quotes }: { quotes: Testimonial[] }) {
  const [position, setPosition] = useState(0)
  const [direction, setDirection] = useState(0)
  const [failedPhoto, setFailedPhoto] = useState('')
  const count = quotes.length
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const rotating = count > 1 && playing && !hovered

  useEffect(() => {
    if (count < 2) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setPlaying(!motion.matches)
    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => motion.removeEventListener('change', syncMotion)
  }, [count])

  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => {
      setDirection(1)
      setPosition(i => i + 1)
    }, 10_000)
    return () => window.clearTimeout(timer)
  }, [rotating, count, position])

  if (!count) return null
  const current = ((position % count) + count) % count
  const slide = direction === 0 ? '' : direction > 0 ? 'testimonial-next' : 'testimonial-previous'
  const { quote, author, role, portrait } = quotes[current]
  const focus = portrait?.hotspot
  const photo = portrait?.url
  const showPhoto = photo && photo !== failedPhoto && photo.startsWith('https://cdn.sanity.io/images/')

  return (
    <section aria-labelledby="testimonials-title" className="bg-cream py-4 sm:py-12">
      <div className="site-shell"
        onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }}
        onPointerLeave={() => setHovered(false)}
        onFocus={event => { if (event.target.matches(':focus-visible')) setPlaying(false) }}>
        <figure className="grid overflow-hidden rounded-[2rem] border border-brand/10 bg-white shadow-[0_16px_50px_-28px_rgba(31,64,57,.35)] md:grid-cols-[35%_1fr]">
          <div className="relative isolate grid place-items-center overflow-hidden bg-brand px-5 py-3 md:py-5">
            <div aria-hidden="true" className="absolute -z-10 aspect-square w-[116%] rounded-full border border-white/15 shadow-[0_0_0_28px_#ffffff08,0_0_0_56px_#ffffff08,0_0_0_84px_#ffffff08]" />
            <div key={position} className={`grid w-full place-items-center ${slide}`}>
            {showPhoto ? (
              <div className="relative aspect-[4/5] w-20 overflow-hidden rounded-t-full rounded-b-[6rem] border-4 border-white/80 shadow-[8px_8px_0_#dcf07a] md:w-full md:max-w-48">
                <Image src={photo} alt={portrait?.alt || ''} fill sizes="(min-width: 768px) 192px, 80px"
                  className="object-cover" style={{ objectPosition: focus ? `${focus.x * 100}% ${focus.y * 100}%` : '50% 35%' }}
                  onError={() => setFailedPhoto(photo)} />
              </div>
            ) : <div className="w-23 md:w-full md:max-w-56"><CampusIllustration /></div>}
            </div>
          </div>
          <figcaption className="min-w-0 self-center p-4 sm:px-8 sm:py-6 lg:px-10">
            <h2 id="testimonials-title" className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-brand">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-lime pt-1 font-serif text-3xl leading-none">“</span>
              Testimonials
            </h2>
            <div aria-live={rotating ? 'off' : 'polite'} aria-atomic="true" className="overflow-hidden [overflow-wrap:anywhere]">
              <div key={position} className={slide}>
              <blockquote className="my-3 whitespace-pre-line font-serif text-lg leading-normal text-brand lg:text-xl lg:leading-normal">
                {quote.trim().replace(/^(?:“([\s\S]+)”|"([\s\S]+)")$/, '$1$2')}
              </blockquote>
              <div className="flex items-center gap-4 border-t border-brand/15 pt-3">
                <div className="min-w-0 flex-1 border-l-4 border-lime pl-3">
                  <p className="text-lg font-bold text-ink">{author}</p>
                  {role && <p className="text-sm text-ink-soft">{role}</p>}
                </div>
                {count > 1 && <span className="text-sm font-semibold tabular-nums text-ink-soft">{current + 1} of {count}</span>}
              </div>
              </div>
            </div>
            {count > 1 && (
              <div className="mt-3 flex items-center gap-3">
                <div aria-hidden="true" className="mr-auto h-1 w-1/3 overflow-hidden rounded-full bg-cream">
                  <div className="h-full bg-brand motion-safe:transition-all" style={{ width: `${100 * (current + 1) / count}%` }} />
                </div>
                <button type="button" aria-label={playing ? 'Pause testimonials' : 'Play testimonials'}
                  onClick={() => setPlaying(value => !value)}
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-lime text-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
                    <path d={playing ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 3v14l12-7z'} />
                  </svg>
                </button>
                {[-1, 1].map(step => (
                  <button key={step} type="button" aria-label={step < 0 ? 'Previous testimonial' : 'Next testimonial'}
                    onClick={() => {
                      setDirection(step)
                      setPosition(i => i + step)
                    }}
                    className="grid size-11 cursor-pointer place-items-center rounded-full border border-brand/30 text-xl text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
                    {step < 0 ? '←' : '→'}
                  </button>
                ))}
              </div>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
