import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PhotoGallery } from '@/components/photo-gallery'
import { getGallery } from '@/sanity/lib/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription, photos } = await getGallery()
  return pageMetadata('/gallery', seoTitle, seoDescription, photos[0]?.image)
}

export default async function GalleryPage() {
  const content = await getGallery()
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="absolute -right-24 -bottom-60 size-[42rem] rounded-full border border-lime/20" />
        <div className="site-shell relative">
          <p className="eyebrow text-white/65">{content.eyebrow}</p>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.07em] sm:text-7xl lg:text-8xl">
            {content.heroTitle} <em className="font-serif font-normal text-lime">{content.heroAccent}</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{content.heroSummary}</p>
        </div>
      </section>
      <section className="bg-cream py-12 sm:py-20" aria-label={content.seoTitle}>
        <div className="site-shell">
          <PhotoGallery content={content} />
          <Link href={content.ctaHref} className="mt-10 inline-block rounded-full bg-lime px-6 py-4 text-sm font-bold text-ink">
            {content.ctaLabel} →
          </Link>
        </div>
      </section>
    </main>
  )
}
