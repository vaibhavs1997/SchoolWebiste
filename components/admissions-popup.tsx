'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import type { AdmissionPopup } from '@/lib/site-settings'
import { validLink } from '@/lib/site-links'

// This module is reset on a full page load and retained during site navigation.
let shownOnInitialLoad = false

export function AdmissionsPopup({ popup }: { popup: AdmissionPopup }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const href = validLink(popup.linkHref) ? popup.linkHref : '/admission'

  useEffect(() => {
    if (!popup.enabled || !popup.title || !dialog.current || shownOnInitialLoad) return
    const navigation = performance.getEntriesByType('navigation')[0]
    if (!navigation || new URL(navigation.name).pathname !== '/') return
    if (!dialog.current.open) {
      dialog.current.showModal()
      shownOnInitialLoad = true
    }
  }, [popup.enabled, popup.title])

  if (!popup.enabled || !popup.title) return null

  const buttonClass = 'inline-flex items-center justify-center rounded-full bg-[#d8ed75] px-6 py-3 font-semibold text-[#18332e] transition hover:bg-[#e5f59a] focus-visible:outline-2 focus-visible:outline-offset-4'

  return <dialog
    ref={dialog}
    aria-labelledby="admissions-popup-title"
    aria-describedby={popup.message ? 'admissions-popup-description' : undefined}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
    className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-3xl border-0 bg-[#193a33] p-0 text-white shadow-2xl backdrop:bg-black/65"
  >
    <div className="relative flex max-h-[90dvh] flex-col overflow-hidden">
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close admissions popup" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-[#193a33] text-2xl text-white shadow-md hover:bg-[#285347] focus-visible:outline-2 focus-visible:outline-offset-2">×</button>
      {popup.poster?.url && <div className="relative h-[min(62dvh,34rem)] min-h-0 shrink bg-[#102a24]">
        <Image src={popup.poster.url} alt={popup.poster.alt || 'Admissions announcement poster'}
          fill sizes="(max-width: 600px) 90vw, 512px" className="object-contain" />
      </div>}
      <div className="relative shrink-0 p-4 sm:p-6 [@media(max-height:500px)]:p-3">
      {!popup.poster?.url && <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full border-[24px] border-white/5" />}
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d8ed75] sm:mb-3">Admissions</p>
      <h2 id="admissions-popup-title" className="relative pr-8 text-2xl font-semibold leading-tight sm:text-3xl">{popup.title}</h2>
      {popup.message && <p id="admissions-popup-description" className="relative mt-2 whitespace-pre-line text-base leading-relaxed text-white/85">{popup.message}</p>}
      <div className="relative mt-4 flex flex-wrap items-center gap-3">
        {popup.linkLabel && (href.startsWith('/')
          ? <Link href={href} onClick={() => dialog.current?.close()} className={buttonClass}>{popup.linkLabel} →</Link>
          : <a href={href} onClick={() => dialog.current?.close()} className={buttonClass}>{popup.linkLabel} →</a>)}
        <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4">Close</button>
      </div>
      </div>
    </div>
  </dialog>
}
