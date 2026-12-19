import { UpdateListing } from '@/components/update-listing'
import { UpdatesRefresh } from '@/components/updates-refresh'
import type { UpdateSearch } from '@/lib/notices'
import { pageMetadata } from '@/lib/seo'
import { getUpdateListingData } from '@/sanity/lib/queries'

export const metadata = pageMetadata('/events', 'School events', 'Explore upcoming and past events at G.D. International School.')
export const revalidate = 60

export default async function EventsPage(props: { searchParams: Promise<UpdateSearch> }) {
  const [{ items, now, nextChange }, params] = await Promise.all([getUpdateListingData(), props?.searchParams ?? {}])
  return <main id="main-content" tabIndex={-1}>
    <UpdatesRefresh nextChange={nextChange} />
    <section className="bg-ink py-14 text-white sm:py-20">
      <div className="site-shell">
        <p className="eyebrow text-white/75">School bulletin</p>
        <h1 className="section-heading text-white">School <em className="text-lime!">events</em></h1>
        <p className="mt-5 text-lg text-white/80">Find upcoming activities or browse past school events.</p>
      </div>
    </section>
    <UpdateListing items={items} now={now} kind="events" params={params} />
  </main>
}
