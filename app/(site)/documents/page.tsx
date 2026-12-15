import { pageMetadata } from '@/lib/seo'
import { getDocuments } from '@/sanity/lib/queries'
import type { Metadata } from 'next'

export const metadata: Metadata = pageMetadata('/documents', 'School documents',
  'View or download school fees, the academic calendar, CBSE results, certificates and committee lists.')

export default async function DocumentsPage() {
  const groups = await getDocuments()
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="bg-ink py-14 text-white sm:py-20">
        <div className="site-shell">
          <p className="eyebrow text-white/75">G.D. International School</p>
          <h1 className="section-heading">School <em className="text-lime!">documents</em></h1>
          <p className="mt-5 text-lg text-white/80">
            {groups.length ? 'Select a title to open the PDF in a new tab, or download a copy.' : 'No documents are available for download yet.'}
          </p>
        </div>
      </div>
      <div className="site-shell divide-y divide-brand/25 pb-12">
        {groups.map(({ title, files }, index) => (
          <section key={title} className="grid gap-4 py-9 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:py-12">
            <div>
              <div className="eyebrow text-ink-soft">0{index + 1}</div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-brand">{title}</h2>
            </div>
            <ul className="divide-y divide-brand/15">
              {files.map(({ key, name, href, download }) => (
                  <li key={key} className="flex items-center justify-between gap-3 py-3">
                    <a href={href} target="_blank" rel="noopener" className="py-3 font-semibold text-brand underline-offset-4 hover:underline sm:text-lg">
                      {name} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (PDF, opens in a new tab)</span>
                    </a>
                    <a href={download} download aria-label={`Download ${name} (PDF)`}
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-lime px-3 text-sm font-bold text-ink hover:bg-brand hover:text-white sm:px-5">
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
                      </svg>
                      Download<span className="hidden sm:inline">PDF</span>
                    </a>
                  </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
