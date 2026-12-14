'use client'

import Image, { type ImageLoaderProps } from 'next/image'
import { useRef, useState } from 'react'
import type { GalleryContent } from '@/lib/gallery'

function sanityImage({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('fit', 'max')
  url.searchParams.set('auto', 'format')
  url.searchParams.set('q', String(quality ?? 80))
  return url.toString()
}

export function PhotoGallery({ content }: { content: GalleryContent }) {
  const [category, setCategory] = useState('')
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const categories = [...new Set(content.photos.map(photo => photo.category?.trim()).filter((value): value is string => !!value))]
  const photos = category ? content.photos.filter(photo => photo.category?.trim() === category) : content.photos
  const current = photos[index] ?? photos[0]

  if (!current) return <p role="status" className="text-lg text-ink-soft">{content.emptyMessage}</p>

  function step(direction: number) {
    setIndex(previous => (previous + direction + photos.length) % photos.length)
  }

  return <>
    {categories.length > 0 && (
      <div className="mb-8 flex flex-wrap gap-3">
        {['', ...categories].map(value => (
          <button key={value} type="button" aria-pressed={category === value}
            onClick={() => { setIndex(0); setCategory(value) }}
            className="min-h-11 cursor-pointer rounded-full border border-brand/25 px-5 py-2 text-sm font-bold text-brand hover:border-brand aria-pressed:bg-brand aria-pressed:text-white">
            {value || content.allLabel}
          </button>
        ))}
      </div>
    )}
    <div className={`grid gap-6 sm:grid-cols-2 ${photos.length > 4 ? 'lg:grid-cols-3' : ''}`}>
      {photos.map((photo, position) => (
        <button type="button" key={photo.image + position}
          onClick={() => { setIndex(position); dialog.current?.showModal() }}
          className="group flex cursor-zoom-in flex-col overflow-hidden border border-ink/15 bg-paper text-left focus-visible:outline-2 focus-visible:outline-brand">
          <span className="relative aspect-[16/10] w-full overflow-hidden">
            <Image loader={photo.image.startsWith('/') ? undefined : sanityImage} src={photo.image} alt={photo.alt || photo.caption || ''} fill
              style={{ objectPosition: photo.hotspot ? `${photo.hotspot.x * 100}% ${photo.hotspot.y * 100}%` : 'center' }}
              sizes={photos.length > 4 ? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 1220px) 580px, (min-width: 640px) 50vw, 100vw'}
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
          </span>
          <span className="flex w-full items-center justify-between gap-4 p-5 font-bold text-brand">
            <span>{photo.caption || photo.alt || `${content.photoLabel} ${position + 1}`}</span>
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-lime text-ink">↗</span>
          </span>
        </button>
      ))}
    </div>
    <dialog ref={dialog} aria-label={content.seoTitle}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
      className="m-auto w-[min(70rem,96vw)] bg-ink-deep p-4 text-white backdrop:bg-ink/90 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-bold text-lime">{content.photoLabel} {index + 1} / {photos.length}</p>
        <button type="button" onClick={() => dialog.current?.close()} aria-label={content.closeLabel}
          className="size-11 cursor-pointer rounded-full border border-white/40 text-2xl hover:text-lime">×</button>
      </div>
      <div className="relative h-[min(62dvh,45rem)]">
        <Image loader={current.image.startsWith('/') ? undefined : sanityImage} src={current.image} quality={90} fill sizes="(min-width: 1120px) 1080px, 96vw"
          alt={current.alt || current.caption || ''} className="object-contain" />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        {photos.length > 1 && <button type="button" className="size-11 shrink-0 cursor-pointer rounded-full bg-lime text-xl text-ink"
          aria-label={content.previousLabel} onClick={() => step(-1)}>←</button>}
        <p aria-live="polite" className="flex-1 text-center">{current.caption || current.alt}</p>
        {photos.length > 1 && <button type="button" className="size-11 shrink-0 cursor-pointer rounded-full bg-lime text-xl text-ink"
          aria-label={content.nextLabel} onClick={() => step(1)}>→</button>}
      </div>
    </dialog>
  </>
}
