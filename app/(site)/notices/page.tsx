import { pageMetadata } from '@/lib/seo'
import { ResourceCard } from '@/components/resource-card'
import { PortableText } from 'next-sanity'
import { downloadUrl, noticeDate } from '@/lib/notices'
import { getNotices } from '@/sanity/lib/queries'

export const metadata = pageMetadata('/notices', 'Notices, circulars and events',
  'Read school updates, check upcoming events and download circulars from G.D. International School.')

export const revalidate = 60

export default async function NoticesPage() {
  const items = await getNotices()

  return <main id="main-content" tabIndex={-1}>
    <section className="bg-ink py-12 text-white sm:py-16">
      <div className="site-shell">
        <p className="eyebrow text-white/75">School updates</p>
        <h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.07em] sm:text-7xl">
          Notices, circulars <em className="font-serif font-normal text-lime">and events</em>
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
          Check here for changes to school timings, class announcements and upcoming events.
          Before an event, check the reporting time, venue and whether your child needs to bring a signed consent form.
        </p>
      </div>
    </section>
    <section className="bg-cream py-10 sm:py-12" aria-label="Current updates">
      <div className="site-shell space-y-6">
        {!items?.length && <div className="flex flex-col gap-6 rounded-2xl border border-brand/20 bg-paper p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div role="status">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {items === null ? 'Updates are temporarily unavailable' : 'No current notices or events'}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
              {items === null
                ? 'Please try again shortly. If you need to confirm a date or time today, contact the school office.'
                : 'Looking for an earlier circular? Tell the school office your child’s class, the topic and the approximate date so they can help you find it.'}
            </p>
          </div>
          <a href="/contact" className="w-fit shrink-0 rounded-full bg-lime px-6 py-4 font-bold text-ink hover:underline">Contact the school office</a>
        </div>}
        {items?.map(item => {
          const download = downloadUrl(item.attachment)
          return <article key={item._id} id={item._id} className="scroll-mt-6 border border-ink/15 bg-paper p-6 target:border-brand sm:p-10">
            <p className="eyebrow text-brand">{item.category} · {noticeDate(item.eventDate || item.publishedAt)}</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{item.title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed">{item.summary}</p>
            {item.body?.length ? <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink-soft [&_a]:underline [&_li]:ml-6 [&_ol]:list-decimal [&_ul]:list-disc [&_h2]:text-2xl [&_h3]:text-xl">
              <PortableText value={item.body} />
            </div> : null}
            {download && <div className="mt-6">
              <ResourceCard href={download} download label={item.attachment?.originalFilename || item.title} />
            </div>}
          </article>
        })}
      </div>
    </section>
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
