import { pageMetadata } from '@/lib/seo'
import { SectionIllustration } from '@/components/section-illustration'
import Link from 'next/link'
import Image from 'next/image'
import type { HomeContent, HomeSection } from '@/lib/home-content'
import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { HomeHero } from '@/components/home-hero'
import { CommunityCarousel } from '@/components/community-carousel'
import { NoticePanel } from '@/components/notice-panel'
import { getHomeContent, getNoticeFeed, getSettings } from '@/sanity/lib/queries'
import { UpdatesRefresh } from '@/components/updates-refresh'
import { AdmissionsPopup } from '@/components/admissions-popup'

export const revalidate = 0

function Messages({ content }: { content: HomeContent }) {
  return (
    <section className="bg-paper py-10 sm:py-16">
      <div className="site-shell grid gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-0">
        {[content.leadership, content.principal].map(person => {
          const principal = 'mission' in person
          const paragraphs = principal ? [...person.leftParagraphs, ...person.rightParagraphs] : person.paragraphs
          const intro = person.summary || (principal ? person.mission : paragraphs[0])
          const excerpt = intro.length > 280 ? intro.slice(0, 277).replace(/\s+\S*$/, '') + '…' : intro
          return (
            <article key={principal ? 'principal' : 'founder'} className="lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:items-start">
              <p className="section-label">{person.label}</p>
              <div className="mt-6 flex items-center gap-5">
                <Image src={person.image} alt={person.imageAlt} width={116} height={145}
                  className="aspect-[4/5] w-20 shrink-0 bg-cream object-cover object-top sm:w-28" />
                <div>
                  <h2 className="font-display text-3xl font-bold leading-tight tracking-[-.05em] sm:text-4xl">
                    {person.title} <em className="font-serif font-normal text-[#6d9d8b]">{person.accent}</em>
                  </h2>
                  <p className="mt-3 font-bold text-brand">{person.name}</p>
                </div>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">{excerpt}</p>
              <details className="group mt-4 border-t border-ink/15">
                <summary className="cursor-pointer py-4 font-bold text-brand">
                  <span className="group-open:hidden">{content.readLabel}</span>
                  <span className="hidden group-open:inline">{content.closeLabel}</span>
                  <span className="sr-only"> · {person.name}</span>
                </summary>
                <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                  {principal && <>
                    {excerpt !== person.mission && <p>{person.mission}</p>}
                    <blockquote className="font-serif text-2xl text-ink">{person.quoteLead} {person.quote}</blockquote>
                  </>}
                  {paragraphs.slice(!principal && excerpt === paragraphs[0] ? 1 : 0).map((text, index) => <p key={index}>{text}</p>)}
                  <p className="font-serif text-xl">{person.signoff}</p>
                  <p className="font-bold text-ink">{person.name}<br />
                    <span className="text-sm font-normal">{principal ? person.qualifications : person.role}</span>
                  </p>
                </div>
              </details>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default async function HomePage() {
  const [content, { items: updates, nextChange }, { settings }] = await Promise.all([getHomeContent(), getNoticeFeed(true), getSettings()])
  const notices = updates?.filter(item => item.category !== 'Event')
  const events = updates?.filter(item => item.category === 'Event')
  const { community, viewpoint, explore, admissions, heroSlides, heroStats, heroEyebrow,
    primaryCtaHref, primaryCtaLabel, secondaryCtaHref, secondaryCtaLabel, scrollLabel } = content

  const sections: Record<HomeSection, ReactNode> = {
    shortcuts: (
      <nav aria-label={content.parentLabel} className="bg-cream py-5 sm:py-7">
        <div className="site-shell flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-10">
          <p className="eyebrow text-brand">{content.parentLabel}</p>
          <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-3 md:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
            {content.parentLinks.map((link, index) => {
              const href = link.action === 'page' ? link.href : link.action === 'directions'
                ? settings.directionsUrl : 'tel:' + settings.phone.replace(/[^+\d]/g, '')
              return <Link key={index} href={href}
                target={link.action === 'directions' ? '_blank' : undefined}
                rel={link.action === 'directions' ? 'noopener noreferrer' : undefined}
                className="flex min-h-16 items-center justify-between gap-2 rounded-xl border border-brand/15 bg-white p-3 text-sm font-bold leading-snug text-brand shadow-sm transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-4 sm:text-base">
                <span className="min-w-0 [overflow-wrap:anywhere]">{link.label}</span>
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-lime text-base text-ink sm:size-8">↗</span>
              </Link>
            })}
          </div>
        </div>
      </nav>
    ),
    updates: (
      <section className="bg-ink-deep py-6 text-ink sm:py-8">
        <div className="site-shell grid gap-5 lg:grid-cols-2">
          <NoticePanel labels={content.notice} unavailable={updates === null}
            notices={notices?.slice(0, 3) ?? []}
            events={events?.slice(0, 3) ?? []} />
          <article className="flex min-w-0 flex-col rounded-3xl border border-lime/40 bg-paper p-5 shadow-lg sm:p-6">
            <p className="eyebrow text-brand">Campus gallery</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink sm:text-4xl">{community.title}</h2>
            <p className="mt-2 text-lg text-ink-soft">{community.subtitle}</p>
            <div className="mt-4 flex-1">
              <CommunityCarousel items={community.gallery} />
            </div>
            <Link href="/gallery" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-brand hover:text-white">
              View gallery <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>
    ),
    viewpoint: (
      <section className="bg-paper py-8 sm:py-12">
        <div className="site-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="section-label">{viewpoint.label}</p>
            <h2 className="section-heading">{viewpoint.title} <em>{viewpoint.accent}</em></h2>
          </div>
          <div className="text-lg leading-relaxed text-ink-soft">
            <p className="text-xl text-ink">{viewpoint.lead}</p>
            <p className="mt-5">{viewpoint.body}</p>
            <p className="mt-5">{viewpoint.activities}</p>
          </div>
        </div>
      </section>
    ),
    explore: (
      <section className="bg-cream py-8 sm:py-12">
        <div className="site-shell">
          <p className="section-label">{explore.label}</p>
          <h2 className="section-heading mb-8">{explore.title} <em>{explore.accent}</em></h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.highlights.map((item, index) => (
              <Link key={index} href={item.href} className="group flex flex-col border border-ink/15 bg-white/45 p-6 transition hover:-translate-y-1 hover:bg-white">
                <SectionIllustration title={item.title} />
                <span className="text-xs font-extrabold tracking-[0.14em] text-ink-soft">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.04em]">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{item.body}</p>
                <span className="mt-5 font-bold text-brand transition group-hover:translate-x-1">{explore.linkLabel} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ),
    messages: <Messages content={content} />,
    admissions: (
      <section className="bg-brand py-12 text-white sm:py-16">
        <div className="site-shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="eyebrow text-white/75">{admissions.label}</p>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-[-.06em] sm:text-6xl">
              {admissions.title} <em className="font-serif font-normal text-lime">{admissions.accent}</em>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{admissions.body}</p>
          </div>
          <Link className="rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition hover:-translate-y-0.5" href={admissions.href}>
            {admissions.buttonLabel} ↗
          </Link>
        </div>
      </section>
    ),
  }

  return <main id="main-content" tabIndex={-1}>
    <AdmissionsPopup popup={settings.admissionPopup} />
    <UpdatesRefresh nextChange={nextChange} />
    <HomeHero content={{ heroSlides, heroStats, heroEyebrow, primaryCtaHref, primaryCtaLabel, secondaryCtaHref, secondaryCtaLabel, scrollLabel }} />
    {content.sectionOrder.map(key => <div key={key} data-section={key}>{sections[key]}</div>)}
  </main>
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomeContent()
  return {
    ...pageMetadata('/', content.seoTitle ?? 'Home', content.seoDescription, content.heroSlides[0]?.image),
    title: { absolute: 'G.D. International School' },
  }
}
