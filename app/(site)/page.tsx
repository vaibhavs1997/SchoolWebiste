import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { HomeHero } from '@/components/home-hero'
import { CommunityCarousel } from '@/components/community-carousel'
import { NoticePanel } from '@/components/notice-panel'
import { getHomeContent, getNotices } from '@/sanity/lib/queries'

export const revalidate = 60

export default async function HomePage() {
  const [content, updates] = await Promise.all([getHomeContent(), getNotices(true)])
  const notices = updates?.filter(item => item.category !== 'Event')
  const events = updates?.filter(item => item.category === 'Event')
  const leadership = content.leadership
  const principal = content.principal
  const notice = content.notice
  const community = content.community
  const viewpoint = content.viewpoint

  return <main>
    <HomeHero content={content} />
    <section className="bg-cream py-8 sm:py-12"><div className="site-shell grid gap-12 lg:grid-cols-[minmax(0,342px)_minmax(0,726px)] lg:gap-12 xl:gap-20"><div><p className="section-label">{leadership.label}</p><h2 className="mt-8 max-w-[342px] font-display text-4xl font-bold leading-[.95] tracking-[-.07em] text-ink sm:text-5xl lg:text-[2.85rem]">{leadership.title}<em className="mt-2 block font-serif text-[2.25rem] font-normal leading-[.9] tracking-[-.05em] text-[#6d9d8b] sm:text-4xl lg:text-[2.25rem]">{leadership.accent}</em></h2><div className="relative mt-12 aspect-[2/3] max-w-[37rem] overflow-hidden bg-paper"><Image src={leadership.image} alt={leadership.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-center" /></div></div><div className="max-w-4xl space-y-8 pt-1 text-lg leading-[1.75] text-ink-soft sm:text-xl">{leadership.paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 12)}`} className={index === 0 ? 'text-ink' : undefined}>{paragraph}</p>)}<div className="border-t border-ink/15 pt-7"><p className="font-serif text-2xl text-ink">{leadership.signoff}</p><p className="mt-4 font-display text-xl font-bold text-ink">{leadership.name}</p><p className="mt-1 text-sm font-semibold text-ink-soft">{leadership.role}</p></div></div></div></section>
    <section className="bg-paper py-8 sm:py-12"><div className="site-shell"><div className="grid items-stretch gap-10 lg:grid-cols-[1.35fr_.85fr] lg:gap-20"><div><p className="section-label">{principal.label}</p><h2 className="mt-8 font-display text-4xl font-bold leading-[.94] tracking-[-.07em] text-ink sm:text-5xl">{principal.title} <em className="font-serif font-normal text-lime">{principal.accent}</em></h2><p className="mt-10 max-w-3xl font-serif text-2xl leading-tight text-ink sm:text-3xl">{principal.mission}</p><p className="mt-10 font-serif text-2xl text-ink-soft">{principal.quoteLead}</p><blockquote className="mt-6 max-w-4xl font-serif text-3xl leading-[1.12] tracking-[-.045em] text-ink sm:text-4xl">{principal.quote}</blockquote></div><div className="relative min-h-[22rem] overflow-hidden bg-cream lg:min-h-0"><Image src={principal.image} alt={principal.imageAlt} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover object-center" /></div></div><div className="mt-10 grid gap-8 border-t border-ink/15 pt-8 text-lg leading-relaxed text-ink-soft md:grid-cols-2 md:gap-16"><div className="space-y-6">{principal.leftParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="space-y-6">{principal.rightParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="pt-2 text-ink"><p className="font-serif text-2xl">{principal.signoff}</p><p className="mt-4 font-display text-lg font-bold">{principal.name}</p><p className="mt-1 text-sm font-semibold text-ink-soft">{principal.qualifications}</p></div></div></div></div></section>
    <section className="bg-ink-deep py-10 text-ink sm:py-14"><div className="site-shell grid gap-5 lg:grid-cols-[1fr_.9fr] lg:gap-5"><NoticePanel labels={notice} unavailable={updates === null}
      notice={notices?.find(item => item.featured) ?? notices?.[0]}
      event={events?.find(item => item.featured) ?? events?.[0]} /><article className="overflow-hidden rounded-tr-[4rem] sm:rounded-tr-[6rem] border-[6px] border-[#bda372] bg-paper p-4 sm:p-10"><CommunityCarousel items={community.gallery} /><div className="bg-[#edf3ee] px-4 py-6 text-center sm:px-7"><h3 className="font-display text-3xl font-bold tracking-[-.05em] text-[#6f5931]">{community.title}</h3><p className="mt-2 text-lg font-medium text-ink-soft">{community.subtitle}</p></div></article></div></section>
    <section className="bg-paper py-8 sm:py-12"><div className="site-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><div><p className="section-label">{viewpoint.label}</p><h2 className="section-heading">{viewpoint.title} <em>{viewpoint.accent}</em></h2></div><div className="text-lg leading-relaxed text-ink-soft"><p className="text-xl text-ink">{viewpoint.lead}</p><p className="mt-5">{viewpoint.body}</p></div></div></section>
    <section className="bg-cream py-8 sm:py-12"><div className="site-shell"><p className="section-label">Explore GDIS</p><h2 className="section-heading mb-10">Every path starts with a <em>question.</em></h2><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{content.highlights.map((item, index) => <Link key={`${item.href}-${item.title}`} href={item.href} className="group min-h-58 border border-ink/15 bg-white/45 p-7 transition hover:-translate-y-1 hover:bg-white"><span className="text-xs font-extrabold tracking-[0.14em] text-ink-soft">0{index + 1}</span><h3 className="mt-12 font-display text-2xl font-bold tracking-[-0.04em]">{item.title}</h3><p className="mt-3 leading-relaxed text-ink-soft">{item.body}</p><span className="mt-5 inline-block font-bold text-olive transition group-hover:translate-x-1">Explore →</span></Link>)}</div></div></section>
  </main>
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomeContent()
  return { title: content.seoTitle ?? 'Home', description: content.seoDescription }
}
