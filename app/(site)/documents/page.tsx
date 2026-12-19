import { pageMetadata } from '@/lib/seo'
import { getDocuments } from '@/sanity/lib/queries'
import type { Metadata } from 'next'

export const metadata: Metadata = pageMetadata('/documents', 'School documents',
  'View or download school fees, the academic calendar, CBSE results, certificates and committee lists.')

export default async function DocumentsPage() {
  const files = await getDocuments()
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="bg-ink py-14 text-white sm:py-20">
        <div className="site-shell">
          <p className="eyebrow text-white/75">G.D. International School</p>
          <h1 className="section-heading">School <em className="text-lime!">documents</em></h1>
          <p className="mt-5 text-lg text-white/80">
            {files.length ? 'Select a title to open a document or link in a new tab. You can also download attached PDFs.' : 'No documents are available for download yet.'}
          </p>
        </div>
      </div>
      <div className="site-shell py-10 sm:py-14">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {files.map(({ key, category, name, href, download, linked }) => (
            <li key={key} className="flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border border-brand/15 bg-white p-4 sm:p-5 xl:gap-3">
              <a href={href} target="_blank" rel="noopener noreferrer"
                className="group flex min-w-0 flex-1 items-center gap-3 text-brand sm:gap-4 xl:basis-full xl:gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cream">
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 2.5h9l5 5v14H5z M14 3v5h5 M9 12h6 M9 16h5" />
                  </svg>
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="block text-sm text-ink-soft">{category}{linked && download && ' · Link'}</span>
                  <span className="block font-bold leading-snug underline-offset-4 group-hover:underline">{name}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                {!download && <span className="ml-auto shrink-0 rounded-full bg-cream px-3 py-2 text-sm font-semibold">Open link</span>}
              </a>
              {download && (
                <a href={download} download aria-label={`Download ${name} (PDF)`}
                  className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-lime px-3 text-sm font-bold text-ink hover:bg-brand hover:text-white">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
                  </svg>
                  <span className="hidden sm:inline">Download</span> PDF
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
