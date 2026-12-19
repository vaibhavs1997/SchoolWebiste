'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { HomeNoticeContent } from '@/lib/home-content'
import { noticeDate, type Notice } from '@/lib/notices'

type Props = { labels: HomeNoticeContent; notices: Notice[]; events: Notice[]; unavailable: boolean }

export function NoticePanel({ labels, notices, events, unavailable }: Props) {
  const [showEvents, setShowEvents] = useState(!notices.length && !!events.length)
  const items = showEvents ? events : notices

  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-lime/40 bg-paper p-5 shadow-lg sm:p-6">
      <p className="eyebrow text-brand">School bulletin</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.06em] text-ink sm:text-4xl">{labels.label}</h2>
      <div className="mt-4 flex gap-1 rounded-xl bg-cream p-1" role="group" aria-label="Update type">
        {[labels.noticesTab, labels.eventsTab].map((label, index) => (
          <button key={label} type="button" aria-pressed={showEvents === Boolean(index)}
            onClick={() => setShowEvents(Boolean(index))}
            className="min-h-11 flex-1 cursor-pointer rounded-lg px-4 py-2 font-bold text-brand transition-colors aria-pressed:bg-brand aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2">
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-3 flex-1">
        {items.length ? <ul className="divide-y divide-brand/15">
          {items.slice(0, 3).map(item => (
            <li key={item._id}>
              <Link href={`/notices?${showEvents ? 'tab=events&' : ''}entry=${encodeURIComponent(item._id)}#${item._id}`}
                className="group flex items-start gap-3 rounded-xl px-2 py-4 transition-colors hover:bg-brand/5 focus-visible:outline-2">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime/60 text-brand">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={showEvents ? 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5M8 14h3' : 'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h5'} />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wide text-brand">{item.category} · {noticeDate(item.eventDate || item.publishedAt)}</span>
                  <span className="mt-1 block text-lg font-bold leading-snug text-ink group-hover:underline">{item.title}</span>
                  {item.summary && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-ink-soft">{item.summary}</span>}
                </span>
                <span aria-hidden="true" className="text-brand">→</span>
              </Link>
            </li>
          ))}
        </ul> : <p className="rounded-xl bg-cream p-5 text-ink-soft">{unavailable ? labels.unavailable : showEvents ? labels.emptyEvents : labels.emptyNotices}</p>}
      </div>
      <Link href={showEvents ? '/notices?tab=events' : '/notices'} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-brand hover:text-white">
        {showEvents ? 'View all events' : labels.viewMoreLabel} <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
