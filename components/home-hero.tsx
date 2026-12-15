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
  const arrowStyle = `z-10 grid size-11 place-items-center rounded-full border text-2xl transition ${intro
    ? 'min-[90rem]:absolute min-[90rem]:first:left-10 min-[90rem]:last:right-10 min-[90rem]:top-1/2 min-[90rem]:size-14 min-[90rem]:-translate-y-1/2 border-lime/80 bg-ink/80 text-lime shadow-lg hover:bg-ink'
    : 'border-black/20 text-black hover:bg-black/10'}`
  const controls = heroSlides.length > 1 && (
    <div className={`flex items-center justify-center gap-4 ${intro ? 'mt-5' : 'py-2'}`} aria-label="Hero slides">
      <button type="button" onClick={() => changeSlide(-1)} aria-label="Show previous slide" className={arrowStyle}>←</button>
      <div className="flex flex-wrap justify-center">
        {heroSlides.map((item, index) => (
          <button key={`${item.image}-${index}`} type="button" onClick={() => setActiveSlide(index)}
            aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide} className="grid h-11 w-7 place-items-center">
            <span className={`size-2.5 rounded-full transition ${index === activeSlide
              ? (intro ? 'bg-lime' : 'bg-black')
              : (intro ? 'bg-white/45 hover:bg-white' : 'bg-black/35 hover:bg-black')}`} />
          </button>
        ))}
      </div>
      <button type="button" onClick={() => changeSlide(1)} aria-label="Show next slide" className={arrowStyle}>→</button>
    </div>
  )

  if (!intro) {
    return (
      <section className="bg-white">
        <h1 className="sr-only">{heroSlides[0].heading}</h1>
        <Image src={slide.image} alt={slide.alt ?? ''} width={1600} height={900} sizes="100vw"
          loading="eager" quality={90} className="h-auto max-h-[80svh] w-full object-contain" />
        {controls}
      </section>
    )
  }

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-ink-deep text-white sm:min-h-[36rem] lg:min-h-[40rem]">
      <Image src={slide.image} alt="" fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-ink-deep/45 sm:bg-transparent bg-[linear-gradient(90deg,rgba(8,39,35,.98)_0%,rgba(8,39,35,.9)_32%,rgba(8,39,35,.54)_62%,rgba(8,39,35,.26)_100%)]" />
      <div className="site-shell relative flex-1 py-8 sm:py-12">
        <p className="eyebrow text-white/75">{content.heroEyebrow}</p>
        <h1 className="mt-6 max-w-6xl sm:mt-6 whitespace-pre-line font-display text-[clamp(2.35rem,11.5vw,3rem)] font-bold leading-[.94] tracking-[-0.075em] sm:text-7xl lg:text-[clamp(4.5rem,7vw,6.4rem)]">{slide.heading}</h1>
        <p className="mt-5 max-w-xl sm:mt-5 text-lg leading-relaxed text-white/85 sm:text-xl">{slide.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-6"><Link href={content.primaryCtaHref} className="rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition hover:-translate-y-0.5">{content.primaryCtaLabel} <span aria-hidden="true">↗</span></Link><Link href={content.secondaryCtaHref} className="border-b border-white/60 pb-1 text-sm font-bold transition hover:text-lime">{content.secondaryCtaLabel} <span aria-hidden="true">→</span></Link></div>
      </div>
      <div className="z-10 bg-gradient-to-t from-ink-deep/80 via-ink-deep/35 to-transparent pb-5 sm:pb-8">
        <div className="site-shell grid gap-2 border-t border-white/30 pt-5 text-sm sm:grid-cols-3 sm:gap-10 sm:pt-8">
          {heroStats.map((item) => (
            <div key={item.label}>
              <strong className="mr-2 inline-block font-bold text-lime sm:block">{item.label}</strong>
              <span className="text-white/70">{item.value}</span>
            </div>
          ))}
        </div>
        {controls}
      </div>
      <span className="absolute bottom-11 right-5 hidden origin-bottom-right -rotate-90 text-[10px] font-bold tracking-[.24em] text-white/55 uppercase min-[90rem]:block">{content.scrollLabel}</span>
    </section>
  )
}
