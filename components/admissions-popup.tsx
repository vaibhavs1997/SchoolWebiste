'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import type { AdmissionPopup } from '@/lib/site-settings'
import { validLink } from '@/lib/site-links'

export function AdmissionsPopup({ popup }: { popup: AdmissionPopup }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const storageKey = `admissions-popup:${JSON.stringify([popup.title, popup.message, popup.linkLabel, popup.linkHref])}`
  const href = validLink(popup.linkHref) ? popup.linkHref : '/admission'

  useEffect(() => {
    if (!popup.enabled || !popup.title || !dialog.current) return
    try {
      if (sessionStorage.getItem(storageKey)) return
    } catch {
      // The popup still works when browser storage is unavailable.
    }
    if (!dialog.current.open) dialog.current.showModal()
  }, [popup.enabled, popup.title, storageKey])

  function rememberDismissal() {
    try {
      sessionStorage.setItem(storageKey, 'dismissed')
    } catch {
      // Closing the dialog remains available without storage.
    }
  }

  if (!popup.enabled || !popup.title) return null

  const buttonClass = 'inline-flex items-center justify-center rounded-full bg-[#d8ed75] px-6 py-3 font-semibold text-[#18332e] transition hover:bg-[#e5f59a] focus-visible:outline-2 focus-visible:outline-offset-4'

  return <dialog
    ref={dialog}
    aria-labelledby="admissions-popup-title"
    aria-describedby={popup.message ? 'admissions-popup-description' : undefined}
    onClose={rememberDismissal}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
    className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-3xl border-0 bg-[#193a33] p-0 text-white shadow-2xl backdrop:bg-black/60"
  >
    <div className="relative overflow-hidden p-7 sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full border-[24px] border-white/5" />
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close admissions popup" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-2xl hover:bg-white/10 focus-visible:outline-2">×</button>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#d8ed75]">Admissions</p>
      <h2 id="admissions-popup-title" className="relative pr-8 text-3xl font-semibold leading-tight sm:text-4xl">{popup.title}</h2>
      {popup.message && <p id="admissions-popup-description" className="relative mt-4 whitespace-pre-line text-base leading-relaxed text-white/85">{popup.message}</p>}
      {popup.linkLabel && <div className="relative mt-6">
        {href.startsWith('/')
          ? <Link href={href} onClick={() => dialog.current?.close()} className={buttonClass}>{popup.linkLabel} →</Link>
          : <a href={href} onClick={() => dialog.current?.close()} className={buttonClass}>{popup.linkLabel} →</a>}
      </div>}
    </div>
  </dialog>
}
