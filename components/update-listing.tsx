import Link from 'next/link'
import { PortableText } from 'next-sanity'
import { ResourceCard } from '@/components/resource-card'
import { browseUpdates, downloadUrl, noticeDate, type Notice, type UpdateSearch } from '@/lib/notices'

export function UpdateListing({ items, kind, params, now }: { items: Notice[] | null; kind: 'notices' | 'events'; params: UpdateSearch; now: number }) {
  const result = browseUpdates(items ?? [], kind, params, now)
  const { past, query, page, pages, total } = result
  function href(view: string, pageNumber = 1, search = query) {
    const values = new URLSearchParams()
    if (kind === 'events') values.set('tab', 'events')
    if (view === 'past') values.set('view', 'past')
    if (search) values.set('q', search)
    if (pageNumber > 1) values.set('page', String(pageNumber))
    const suffix = values.toString()
    return `/notices${suffix ? '?' + suffix : ''}#bulletin`
  }
  const views = kind === 'events' ? ['Upcoming events', 'Past events'] : ['Active notices', 'Archived notices']
  return <section id="bulletin" className="site-shell scroll-mt-6 py-10 sm:py-14" aria-label={kind === 'events' ? 'School events' : 'School notices'}>
    <nav aria-label="School updates" className="mb-6 flex flex-wrap gap-3 border-b border-brand/20 pb-5">
      {(['notices', 'events'] as const).map(tab => <Link key={tab} href={tab === 'events' ? '/notices?tab=events#bulletin' : '/notices#bulletin'}
        aria-current={kind === tab ? 'page' : undefined}
        className={`rounded-xl px-5 py-3 font-bold ${kind === tab ? 'bg-brand text-white' : 'bg-cream text-brand hover:bg-lime'}`}>
        {tab === 'events' ? 'Events' : 'Notices & circulars'}
      </Link>)}
    </nav>
    <nav aria-label="Update period" className="flex flex-wrap gap-2">
      {views.map((label, index) => <Link key={label} href={href(index ? 'past' : 'current')} aria-current={past === Boolean(index) ? 'page' : undefined}
        className={`rounded-full px-5 py-3 font-bold ${past === Boolean(index) ? 'bg-brand text-white' : 'bg-cream text-brand hover:bg-lime'}`}>{label}</Link>)}
    </nav>
    <form action="/notices#bulletin" method="get" className="mt-5 flex flex-wrap gap-3">
      {kind === 'events' && <input type="hidden" name="tab" value="events" />}
      {past && <input type="hidden" name="view" value="past" />}
      <label className="min-w-0 flex-1">
        <span className="sr-only">Search titles and summaries</span>
        <input name="q" defaultValue={query} maxLength={120} placeholder="Search titles and summaries"
          className="w-full rounded-xl border border-brand/25 bg-white px-4 py-3 text-ink" />
      </label>
      <button className="rounded-xl bg-lime px-5 py-3 font-bold text-ink">Search</button>
      {query && <Link href={href(past ? 'past' : 'current', 1, '')} className="self-center font-bold text-brand underline">Clear</Link>}
    </form>
    <p className="my-5 text-sm text-ink-soft" role="status">{items === null ? 'Updates are temporarily unavailable.' : `${total} ${kind === 'events' ? 'events' : 'notices and circulars'} found`}</p>
    <div className="grid gap-4">
      {!result.items.length && items !== null && <div className="rounded-2xl bg-cream p-6">
        <p>{query ? 'No entries match your search.' : past ? 'No archived entries yet.' : kind === 'events' ? 'No upcoming events.' : 'No current notices or events.'}</p>
        {!query && <Link href="/contact" className="mt-3 inline-block font-bold text-brand underline">Contact the school office</Link>}
      </div>}
      {result.items.map(item => {
        const attachment = downloadUrl(item.attachment)
        return <article key={item._id} id={item._id} className="scroll-mt-6 rounded-2xl border border-brand/20 bg-paper p-5 target:border-brand sm:p-8">
          <p className="eyebrow text-brand">{item.category} · {noticeDate(item.eventDate || item.publishedAt)}</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h2>
          {item.summary && <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-soft">{item.summary}</p>}
          {item.body?.length ? <div className="mt-4 max-w-3xl space-y-4 leading-relaxed [&_a]:underline [&_li]:ml-6 [&_ol]:list-decimal [&_ul]:list-disc"><PortableText value={item.body} /></div> : null}
          {attachment && <div className="mt-5"><ResourceCard href={attachment} download label={item.attachment?.originalFilename || item.title} /></div>}
        </article>
      })}
    </div>
    {pages > 1 && <nav aria-label="Pagination" className="mt-6 flex items-center justify-between gap-3">
      {page > 1 ? <Link href={href(past ? 'past' : 'current', page - 1)} className="rounded-full bg-cream px-5 py-3 font-bold text-brand">← Previous</Link> : <span />}
      <span className="text-sm font-semibold">Page {page} of {pages}</span>
      {page < pages ? <Link href={href(past ? 'past' : 'current', page + 1)} className="rounded-full bg-lime px-5 py-3 font-bold text-ink">Next →</Link> : <span />}
    </nav>}
  </section>
}
