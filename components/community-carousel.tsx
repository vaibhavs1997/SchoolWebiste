'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { CommunityGalleryItem } from '@/lib/home-content'

export function CommunityCarousel({ items }: Readonly<{ items: CommunityGalleryItem[] }>) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const activeItem = items[activeIndex] ?? items[0]

  useEffect(() => {
    if (items.length < 2 || isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isPaused, items.length])

  if (!activeItem) return null

  return <div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocus={() => setIsPaused(true)} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false)
  }}>
    <div className="relative h-[clamp(180px,22vw,300px)] overflow-hidden rounded-2xl bg-cream">
      <Image src={activeItem.image} alt={activeItem.alt ?? ''} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-center transition-opacity duration-500" />
      {items.length > 1 && <>
        <button type="button" onClick={() => setActiveIndex((current) => (current - 1 + items.length) % items.length)} aria-label="Show previous community image" className="absolute left-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ink/75 text-xl text-white transition hover:bg-ink">←</button>
        <button type="button" onClick={() => setActiveIndex((current) => (current + 1) % items.length)} aria-label="Show next community image" className="absolute right-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ink/75 text-xl text-white transition hover:bg-ink">→</button>
        <div className="absolute inset-x-2 bottom-3 z-10 flex flex-wrap justify-center gap-2" aria-label="Community gallery slides">
          {items.map((item, index) => <button key={`${item.image}-${index}`} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show community image ${index + 1}`} aria-current={index === activeIndex} className={`h-2.5 w-2.5 rounded-full transition ${index === activeIndex ? 'bg-lime' : 'bg-white/70 hover:bg-white'}`} />)}
        </div>
      </>}
    </div>
    {activeItem.caption && <p className="mt-3 text-sm font-medium text-ink-soft">{activeItem.caption}</p>}
  </div>
}
