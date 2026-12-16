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
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="site-shell">
        <p className="eyebrow text-white/75">School updates</p>
        <h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.07em] sm:text-7xl">
          Notices, circulars <em className="font-serif font-normal text-lime">and events</em>
        </h1>
      </div>
    </section>
    <section className="bg-cream py-12 sm:py-20" aria-label="Current updates">
      <div className="site-shell space-y-6">
        {!items?.length && <p role="status">{items === null
          ? 'Updates are temporarily unavailable. Please try again shortly.'
          : 'There are no current notices, circulars or events.'}</p>}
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
  </main>
}
