'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { HomeContent } from '@/lib/home-content'

export function HomeHero({ content }: Readonly<{ content: HomeContent }>) {
  const [activeSlide, setActiveSlide] = useState(0)
  const heroSlides = content.heroSlides?.length ? content.heroSlides : []
  const heroStats = content.heroStats ?? []
  const slide = heroSlides[activeSlide] ?? heroSlides[0]
  const showSlideContent = activeSlide === 0

  function changeSlide(direction: -1 | 1) {
    if (!heroSlides.length) return
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }

  if (!slide) return null

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-ink-deep text-white sm:min-h-[760px]">
      <div className="absolute inset-0 bg-cover bg-center transition-opacity duration-500" style={{ backgroundImage: `url('${slide.image}')` }} aria-hidden="true" />
      {showSlideContent && <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,39,35,.98)_0%,rgba(8,39,35,.9)_32%,rgba(8,39,35,.54)_62%,rgba(8,39,35,.26)_100%)]" />}
      <div className={`site-shell relative flex-1 py-9 sm:py-14 ${showSlideContent ? '' : 'invisible'}`}>
        <p className="eyebrow text-white/75">{content.heroEyebrow}</p>
        <h1 className="mt-6 max-w-6xl sm:mt-10 whitespace-pre-line font-display text-[clamp(2.35rem,11.5vw,3rem)] font-bold leading-[.94] tracking-[-0.075em] sm:text-7xl lg:text-[6.4rem]">{heroSlides[0].heading}</h1>
        <p className="mt-5 max-w-xl sm:mt-8 text-lg leading-relaxed text-white/85 sm:text-xl">{heroSlides[0].description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-6"><Link href={content.primaryCtaHref} className="rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition hover:-translate-y-0.5">{content.primaryCtaLabel} <span aria-hidden="true">↗</span></Link><Link href={content.secondaryCtaHref} className="border-b border-white/60 pb-1 text-sm font-bold transition hover:text-lime">{content.secondaryCtaLabel} <span aria-hidden="true">↓</span></Link></div>
      </div>
      <div className="z-10 bg-gradient-to-t from-ink-deep/80 via-ink-deep/35 to-transparent pb-5 sm:pb-8">
        <div className="site-shell grid gap-4 border-t border-white/30 pt-5 text-sm sm:grid-cols-3 sm:gap-10 sm:pt-8">
          {heroStats.map((item) => (
            <div key={item.label}>
              <strong className="block font-bold text-lime">{item.label}</strong>
              <span className="text-white/70">{item.value}</span>
            </div>
          ))}
        </div>
        {heroSlides.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-4" aria-label="Hero slides">
            <button type="button" onClick={() => changeSlide(-1)} aria-label="Show previous slide" className="z-10 grid size-11 min-[90rem]:absolute min-[90rem]:left-10 min-[90rem]:top-1/2 min-[90rem]:size-14 min-[90rem]:-translate-y-1/2 place-items-center rounded-full border border-lime/80 bg-ink/80 text-2xl text-lime shadow-lg transition hover:bg-ink">←</button>
            <div className="flex flex-wrap justify-center">
              {heroSlides.map((item, index) => (
                <button key={`${item.image}-${index}`} type="button" onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide} className="grid h-11 w-7 place-items-center">
                  <span className={`size-2.5 rounded-full transition ${index === activeSlide ? 'bg-lime' : 'bg-white/45 hover:bg-white'}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => changeSlide(1)} aria-label="Show next slide" className="z-10 grid size-11 min-[90rem]:absolute min-[90rem]:right-10 min-[90rem]:top-1/2 min-[90rem]:size-14 min-[90rem]:-translate-y-1/2 place-items-center rounded-full border border-lime/80 bg-ink/80 text-2xl text-lime shadow-lg transition hover:bg-ink">→</button>
          </div>
        )}
      </div>
      {showSlideContent && <span className="absolute bottom-11 right-5 hidden origin-bottom-right -rotate-90 text-[10px] font-bold tracking-[.24em] text-white/55 min-[90rem]:block">SCROLL TO EXPLORE</span>}
    </section>
  )
}
