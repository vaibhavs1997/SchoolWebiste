'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { enquiryTypes, parseEnquiry, schoolStages } from '@/lib/admission-enquiry'

export function AdmissionForm({ enabled, general = false }: { enabled: boolean; general?: boolean }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const contact = <Link href={general ? '#office' : '/contact'} className="font-bold text-lime underline underline-offset-4">Contact the school office</Link>
  if (!enabled) return <p className="text-center">Online enquiries are currently unavailable. {contact}</p>

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = Object.fromEntries(new FormData(event.currentTarget))
    if (general && !String(data.message ?? '').trim()) {
      setError('Please enter a message for the school office.')
      return
    }
    if (!parseEnquiry(data)) {
      setError('Check your name, email address and phone number. Use 10 to 15 digits for your phone number.')
      return
    }
    setPending(true)
    setError('')
    try {
      const response = await fetch('/api/admissions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data), signal: AbortSignal.timeout(20000),
      })
      if (response.status === 201 && (await response.json()).saved === true) setSubmitted(true)
      else setError('We couldn’t save your enquiry. Please try again or contact us.')
    } catch {
      setError('We couldn’t confirm delivery. Contact us to check whether your enquiry arrived.')
    } finally {
      setPending(false)
    }
  }

  if (submitted) {
    if (general) return <p role="status" className="rounded-2xl bg-paper p-8 text-center text-lg font-semibold text-brand">Thank you. The school office has received your enquiry.</p>
    return <div className="mx-auto max-w-2xl border border-white/15 bg-paper p-10 text-center sm:p-14" role="status" aria-live="polite"><p className="section-label justify-center">Thank you</p><h3 className="mt-5 font-display text-4xl font-bold tracking-[-0.06em] text-ink">Your admission enquiry has been received.</h3><p className="mt-5 text-lg leading-relaxed text-ink-soft">Thank you for your interest in G.D. International School. Our admission team will review your details and contact you shortly to guide you through the next steps.</p></div>
  }

  return <form method="post" action="/api/admissions" className="grid gap-5 md:grid-cols-2" onSubmit={submit} aria-busy={pending}>
    <fieldset disabled={pending} className="grid min-w-0 gap-5 md:col-span-2 md:grid-cols-2 [&_.form-control]:mt-2">
      <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="md:col-span-2">{general ? 'Your name' : 'Parent or guardian name'}
        <input required name="name" maxLength={100} autoComplete="name" className="form-control" />
      </label>
      {general ? <input type="hidden" name="source" value="contact" /> : <>
      <label>Enquiry type
        <select required name="enquiry" className="form-control">
          <option value="">Choose an enquiry</option>
          {enquiryTypes.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label>School stage
        <select required name="class" className="form-control">
          <option value="">Choose a stage</option>
          {schoolStages.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      </>}
      <label>Email address<input required type="email" name="email" maxLength={254} autoComplete="email" className="form-control" /></label>
      <label>Contact number<input required type="tel" name="phone" maxLength={25} autoComplete="tel" className="form-control" /></label>
      <label className="md:col-span-2">{general ? 'Message' : 'Message (optional)'}
        <textarea required={general} name="message" placeholder="Please leave out student IDs and medical details." maxLength={1500} rows={4} className="form-control resize-y" />
      </label>
      <label className="flex items-start gap-3 md:col-span-2">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 size-5 shrink-0" />
        I agree that GDIS may store these details and contact me about this enquiry.
      </label>
      <div className="text-center md:col-span-2">
        <button type="submit" className="rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink disabled:opacity-60">
          {pending ? 'Sending…' : 'Submit enquiry →'}
        </button>
      </div>
    </fieldset>
    {error && <p role="alert" className="text-center md:col-span-2">{error} {contact}</p>}
  </form>
}
