'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { HomeContent } from '@/lib/home-content'

export function HomeHero({ content }: Readonly<{ content: Pick<HomeContent, 'heroSlides' | 'heroStats' | 'heroEyebrow' | 'primaryCtaHref' | 'primaryCtaLabel' | 'secondaryCtaHref' | 'secondaryCtaLabel' | 'scrollLabel'> }>) {
  const [activeSlide, setActiveSlide] = useState(0)
  const heroSlides = content.heroSlides?.length ? content.heroSlides : []
  const heroStats = content.heroStats ?? []
  const slide = heroSlides[activeSlide] ?? heroSlides[0]

  function changeSlide(direction: -1 | 1) {
    if (!heroSlides.length) return
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }

  if (!slide) return null

  const intro = activeSlide === 0 || !heroSlides[activeSlide]
  const arrowStyle = 'z-10 grid size-11 place-items-center rounded-full border border-lime/80 bg-ink/80 text-2xl text-lime shadow-lg transition hover:bg-ink min-[90rem]:absolute min-[90rem]:first:left-10 min-[90rem]:last:right-10 min-[90rem]:top-1/2 min-[90rem]:size-14 min-[90rem]:-translate-y-1/2'
  const controls = heroSlides.length > 1 && (
    <div className="mt-5 flex items-center justify-center gap-4" aria-label="Hero slides">
      <button type="button" onClick={() => changeSlide(-1)} aria-label="Show previous slide" className={arrowStyle}>←</button>
      <div className={`flex flex-wrap justify-center rounded-full ${intro ? '' : 'bg-black/55'}`}>
        {heroSlides.map((item, index) => (
          <button key={`${item.image}-${index}`} type="button" onClick={() => setActiveSlide(index)}
            aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide} className="grid h-11 w-7 place-items-center">
            <span className={`size-2.5 rounded-full transition ${index === activeSlide ? 'bg-lime' : 'bg-white/60 hover:bg-white'}`} />
          </button>
        ))}
      </div>
      <button type="button" onClick={() => changeSlide(1)} aria-label="Show next slide" className={arrowStyle}>→</button>
    </div>
  )

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-ink-deep text-white sm:min-h-[36rem] lg:min-h-[40rem]">
      {!intro && <>
        <h1 className="sr-only">{heroSlides[0].heading}</h1>
        <Image src={slide.image} alt="" fill sizes="100vw" quality={90} className="scale-110 object-cover blur-2xl" />
      </>}
      <Image src={slide.image} alt={intro ? '' : slide.alt ?? ''} fill preload={intro} sizes="100vw"
        quality={intro ? 75 : 90} className={intro ? 'object-cover' : 'object-contain'} />
      {intro && <div className="absolute inset-0 bg-ink-deep/45 sm:bg-transparent bg-[linear-gradient(90deg,rgba(8,39,35,.98)_0%,rgba(8,39,35,.9)_32%,rgba(8,39,35,.54)_62%,rgba(8,39,35,.26)_100%)]" />}
      <div className={`site-shell relative flex-1 py-8 sm:py-12 ${intro ? '' : 'invisible'}`}>
        <p className="eyebrow text-white/75">{content.heroEyebrow}</p>
        <h1 className="mt-6 max-w-6xl sm:mt-6 whitespace-pre-line font-display text-[clamp(2.35rem,11.5vw,3rem)] font-bold leading-[.94] tracking-[-0.075em] sm:text-7xl lg:text-[clamp(4.5rem,7vw,6.4rem)]">{heroSlides[0].heading}</h1>
        <p className="mt-5 max-w-xl sm:mt-5 text-lg leading-relaxed text-white/85 sm:text-xl">{heroSlides[0].description}</p>
        <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-4">
          {[
            { href: content.primaryCtaHref, label: content.primaryCtaLabel, style: 'border-lime bg-lime text-ink hover:border-white hover:bg-white' },
            { href: content.secondaryCtaHref, label: content.secondaryCtaLabel, style: 'border-white/75 bg-ink/40 text-white hover:border-white hover:bg-white hover:text-ink' },
          ].map(({ href, label, style }, index) => (
            <Link key={index} href={href}
              className={`group inline-flex min-h-13 items-center justify-center gap-3 rounded-full border px-6 py-3 text-center text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${style}`}>
              {label}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
      <div className={`z-10 pb-5 sm:pb-8 ${intro ? 'bg-gradient-to-t from-ink-deep/80 via-ink-deep/35 to-transparent' : ''}`}>
        <div className={`site-shell grid gap-2 border-t border-white/30 pt-5 text-sm sm:grid-cols-3 sm:gap-10 sm:pt-8 ${intro ? '' : 'invisible'}`}>
          {heroStats.map((item) => (
            <div key={item.label}>
              <strong className="mr-2 inline-block font-bold text-lime sm:block">{item.label}</strong>
              <span className="text-white/70">{item.value}</span>
            </div>
          ))}
        </div>
        {controls}
      </div>
      {intro && <span className="absolute bottom-11 right-5 hidden origin-bottom-right -rotate-90 text-[10px] font-bold tracking-[.24em] text-white/55 uppercase min-[90rem]:block">{content.scrollLabel}</span>}
    </section>
  )
}
