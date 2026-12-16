import { downloadUrl } from '@/lib/notices'

type Props = { label: string; href: string; download?: boolean }

export function ResourceCard({ label, href, download = false }: Props) {
  const pdf = /\.pdf(?:[?#]|$)/i.test(href) || /\(pdf\)\s*$/i.test(label)
  const title = label.replace(/\s*\(pdf\)\s*$/i, '').trim() || label
  const file = pdf && !download ? downloadUrl({
    url: href, originalFilename: title.replace(/\.pdf$/i, '').replace(/[\\/]/g, '-') + '.pdf',
  }) : undefined
  const save = download || Boolean(file) || (pdf && href.startsWith('/'))
  const newTab = !save && !href.startsWith('/')
  const action = save ? (pdf ? 'Download PDF' : 'Download file') : pdf ? 'Open PDF' : 'Open link'

  return (
    <a href={file || href} download={save || undefined} target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      className="group flex w-full max-w-xl items-center gap-3 rounded-2xl border border-brand/20 bg-white p-4 text-brand shadow-sm transition hover:border-brand/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:gap-4 sm:p-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={pdf || save ? 'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h4' : 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7 M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'} />
        </svg>
      </span>
      <span className="min-w-0 flex-1 text-base leading-snug [overflow-wrap:anywhere]">
        <span className="block font-bold">{title}</span>
        <span className="mt-1 block text-sm font-medium text-ink-soft">{action}{newTab && <span className="sr-only"> in a new tab</span>}</span>
      </span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime text-ink transition-colors group-hover:bg-brand group-hover:text-white">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={save ? 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4' : newTab ? 'M14 4h6v6M20 4 10 14M10 5H4v15h15v-6' : 'm9 6 6 6-6 6'} />
        </svg>
      </span>
    </a>
  )
}
