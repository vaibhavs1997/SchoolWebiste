'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { HomeNoticeContent } from '@/lib/home-content'
import { noticeDate, downloadUrl, type Notice } from '@/lib/notices'

type Props = { labels: HomeNoticeContent; notice?: Notice; event?: Notice; unavailable: boolean }

export function NoticePanel({ labels, notice, event, unavailable }: Props) {
  const [events, setEvents] = useState(!notice && !!event)
  const item = events ? event : notice
  const download = downloadUrl(item?.attachment)

  return (
    <article className="min-h-[31rem] border-[6px] border-[#bda372] bg-paper p-4 sm:p-12 lg:p-8 xl:p-12">
      <h2 className="section-heading !mt-0 text-[#8b713e]">{labels.label}</h2>
      <div className="mt-7 flex flex-wrap border-b border-[#d2b97e]" role="group" aria-label="Update type">
        {['Notices', 'Events'].map((label, index) => (
          <button key={label} type="button" aria-pressed={events === Boolean(index)}
            onClick={() => setEvents(Boolean(index))}
            className="cursor-pointer rounded-t-[2rem] bg-[#cdb68c] px-5 py-3 font-medium text-ink aria-pressed:bg-[#bda372] aria-pressed:underline sm:px-9 sm:py-4 sm:text-lg">
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="relative mt-10 border-l-4 border-ink/40 pl-5 sm:pl-10">
        <span className="absolute -left-[13px] top-0 size-6 rounded-full border-[5px] border-white bg-sky-400 ring-2 ring-sky-400" aria-hidden="true" />
        {item ? <>
          <h3 className="text-2xl font-bold"><Link className="hover:underline" href={`/notices#${item._id}`}>{item.title}</Link></h3>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{item.summary}</p>
          <p className="mt-4 text-sm text-[#9a5db4]">{item.eventDate ? 'Date' : 'Published'} · {noticeDate(item.eventDate || item.publishedAt)}</p>
          {download && <a className="mt-4 inline-block font-bold text-brand underline" href={download} download>Download attachment ↓</a>}
        </> : <p>{unavailable ? 'Updates are temporarily unavailable.' : events ? 'No upcoming events.' : 'No current notices or circulars.'}</p>}
      </div>
      <Link href="/notices" className="mt-8 inline-flex rounded-r-full rounded-l-md bg-[#bda372] px-8 py-4 text-lg font-medium text-ink hover:bg-[#a88b57]">{labels.viewMoreLabel} →</Link>
    </article>
  )
}
