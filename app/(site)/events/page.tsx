import { PortableText } from 'next-sanity'
import { ResourceCard } from '@/components/resource-card'
import { downloadUrl, noticeDate } from '@/lib/notices'
import { pageMetadata } from '@/lib/seo'
import { getNotices } from '@/sanity/lib/queries'

export const metadata = pageMetadata('/events', 'School events', 'Explore upcoming and recent events at G.D. International School.')
export const revalidate = 60

export default async function EventsPage() {
  const updates = await getNotices()
  const events = updates?.filter(item => item.category === 'Event') ?? []
  return <main id="main-content" tabIndex={-1}>
    <section className="bg-ink py-14 text-white sm:py-20">
      <div className="site-shell">
        <p className="eyebrow text-white/75">School bulletin</p>
        <h1 className="section-heading text-white">School <em className="text-lime!">events</em></h1>
        <p className="mt-5 text-lg text-white/80">Find details of upcoming activities and read about recent school events.</p>
      </div>
    </section>
    <section className="site-shell grid gap-5 py-12" aria-label="School events">
      {!events.length && <p role="status" className="rounded-2xl border border-brand/20 bg-paper p-6">
        {updates === null ? 'Events are temporarily unavailable. Please try again shortly.' : 'No events have been published yet.'}
      </p>}
      {events.map(item => {
        const attachment = downloadUrl(item.attachment)
        return <article key={item._id} id={item._id} className="scroll-mt-6 rounded-2xl border border-brand/20 bg-paper p-6 target:border-brand sm:p-10">
          <p className="eyebrow text-brand">{item.eventDate ? noticeDate(item.eventDate) : noticeDate(item.publishedAt)}</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">{item.title}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{item.summary}</p>
          {item.body?.length ? <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink-soft [&_a]:underline [&_li]:ml-6 [&_ol]:list-decimal [&_ul]:list-disc"><PortableText value={item.body} /></div> : null}
          {attachment && <div className="mt-6"><ResourceCard href={attachment} download label={item.attachment?.originalFilename || item.title} /></div>}
        </article>
      })}
    </section>
  </main>
}
