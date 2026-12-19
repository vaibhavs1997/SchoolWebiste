import { UpdateListing } from '@/components/update-listing'
import { UpdatesRefresh } from '@/components/updates-refresh'
import { ResourceCard } from '@/components/resource-card'
import type { UpdateSearch } from '@/lib/notices'
import { pageMetadata } from '@/lib/seo'
import { getUpdateListingData } from '@/sanity/lib/queries'

export const metadata = pageMetadata('/notices', 'School updates',
  'Read school notices and circulars, and browse upcoming and past events at G.D. International School.')
export const revalidate = 60

export default async function NoticesPage(props: { searchParams: Promise<UpdateSearch> }) {
  const [{ items, now, nextChange }, params] = await Promise.all([getUpdateListingData(), props?.searchParams ?? {}])
  return <main id="main-content" tabIndex={-1}>
    <UpdatesRefresh nextChange={nextChange} />
    <section className="bg-ink py-12 text-white sm:py-16">
      <div className="site-shell">
        <p className="eyebrow text-white/75">School bulletin</p>
        <h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.07em] sm:text-7xl">
          School <em className="font-serif font-normal text-lime">updates</em>
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
          Browse notices, circulars and school events, including earlier updates in the archive.
        </p>
      </div>
    </section>
    <UpdateListing items={items} now={now} kind={params.tab === 'events' ? 'events' : 'notices'} params={params} />
    <nav className="site-shell pb-12" aria-label="Family resources">
      <h2 className="eyebrow mb-5 text-brand">Resources for families</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <ResourceCard href="/documents" label="School documents" />
        <ResourceCard href="/admission" label="Admission process" />
        <ResourceCard href="/entrance-exam" label="Entrance exam and syllabus" />
      </div>
    </nav>
  </main>
}
