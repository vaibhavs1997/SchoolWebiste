import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getContactContent, getSettings } from '@/sanity/lib/queries'

export default async function ContactPage() {
  const [content, { settings }] = await Promise.all([getContactContent(), getSettings()])
  return <main id="main-content" tabIndex={-1}><section className="bg-ink py-20 text-white sm:py-28"><div className="site-shell"><p className="eyebrow text-white/65">{content.eyebrow}</p><h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.07em] sm:text-7xl">{content.heroTitle} <em className="font-serif font-normal text-lime">{content.heroAccent}</em></h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{content.heroSummary}</p></div></section><section className="bg-paper py-16 sm:py-24"><div className="site-shell grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"><a className="border border-ink/15 bg-[#fffdf7] p-8" href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}><p className="section-label">{content.phoneLabel}</p><p className="mt-5 text-xl font-bold">{settings.phone}</p></a><a className="border border-ink/15 bg-[#fffdf7] p-8" href={`mailto:${settings.email}`}><p className="section-label">{content.emailLabel}</p><p className="mt-5 text-lg xl:text-xl font-bold">{settings.email}</p></a><div className="sm:col-span-2 lg:col-span-1 border border-ink/15 bg-[#fffdf7] p-8"><p className="section-label">{content.visitLabel}</p><p className="mt-5 leading-relaxed">{[settings.addressLineOne, settings.addressLineTwo].map((line) => <span key={line} className="block">{line}</span>)}</p><a href={settings.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-bold text-brand hover:underline">{content.directionsLabel}</a></div></div><div className="site-shell mt-12 text-center"><Link href={content.ctaHref} className="inline-block rounded-full bg-lime px-6 py-4 text-sm font-bold text-ink">{content.ctaLabel}</Link></div></section></main>
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContactContent()
  return pageMetadata('/contact', content.seoTitle ?? 'Contact Us', content.seoDescription)
}
