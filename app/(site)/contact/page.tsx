import { AdmissionForm } from '@/components/admission-form'
import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactLabel } from '@/components/contact-label'
import { getContactContent, getSettings } from '@/sanity/lib/queries'

export default async function ContactPage() {
  const [content, { settings }] = await Promise.all([getContactContent(), getSettings()])
  return <main id="main-content" tabIndex={-1}><section className="bg-ink py-20 text-white sm:py-28"><div className="site-shell"><p className="eyebrow text-white/65">{content.eyebrow}</p><h1 className="mt-6 font-display text-5xl font-bold tracking-[-0.07em] sm:text-7xl">{content.heroTitle} <em className="font-serif font-normal text-lime">{content.heroAccent}</em></h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{content.heroSummary}</p></div></section><section id="office" className="bg-paper py-16 sm:py-24"><div className="site-shell grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"><a className="border border-ink/15 bg-[#fffdf7] p-8" href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}><ContactLabel icon="phone">{content.phoneLabel}</ContactLabel><p className="mt-5 text-xl font-bold">{settings.phone}</p></a><a className="border border-ink/15 bg-[#fffdf7] p-8" href={`mailto:${settings.email}`}><ContactLabel icon="email">{content.emailLabel}</ContactLabel><p className="mt-5 text-lg xl:text-xl font-bold">{settings.email}</p></a><div className="sm:col-span-2 lg:col-span-1 border border-ink/15 bg-[#fffdf7] p-8"><ContactLabel icon="visit">{content.visitLabel}</ContactLabel><p className="mt-5 leading-relaxed">{[settings.addressLineOne, settings.addressLineTwo].map((line) => <span key={line} className="block">{line}</span>)}</p><a href={settings.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="2.5" /></svg>{content.directionsLabel.replace(/\s*[↗→]+\s*$/, '')}<span className="sr-only"> (opens in a new tab)</span></a></div></div><div className="site-shell mt-12 text-center"><Link href={content.ctaHref} className="inline-block rounded-full bg-lime px-6 py-4 text-sm font-bold text-ink">{content.ctaLabel}</Link></div></section>
    <section id="contact-form" className="bg-ink py-12 text-white sm:py-16">
      <div className="site-shell grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <p className="eyebrow text-lime">School office</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.05em] sm:text-5xl">Send an <em className="font-serif font-normal text-lime">enquiry</em></h2>
          <p className="mt-4 max-w-md leading-relaxed text-white/80">Ask a question, arrange a visit or request a meeting. Include the class if it’s relevant to your question.</p>
        </div>
        <AdmissionForm general enabled={Boolean(process.env.DATABASE_URL)} />
      </div>
    </section>
  </main>
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContactContent()
  return pageMetadata('/contact', content.seoTitle ?? 'Contact Us', content.seoDescription)
}
