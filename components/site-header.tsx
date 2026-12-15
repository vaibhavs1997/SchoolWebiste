'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SiteSettings } from '@/lib/site-settings'

export function SiteHeader({ settings }: Readonly<{ settings: SiteSettings }>) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const logo = settings.logoUrl ?? '/assets/GDIS.png'
  const phoneHref = `tel:${settings.phone.replace(/[^+\d]/g, '')}`
  const showAnnouncement = Boolean(settings.announcement || settings.announcementLinkLabel)

  return <>
    {showAnnouncement && <div className="bg-ink-deep text-xs text-white">
      <div className="site-shell flex min-h-10 flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 text-center [overflow-wrap:anywhere]">
        {settings.announcement && <p className="flex items-center gap-3 font-normal"><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-lime shadow-[0_0_0_5px_rgba(220,240,122,.12)]" aria-hidden="true" />{settings.announcement}</p>}
        {settings.announcementLinkLabel && settings.announcementLinkHref && <Link href={settings.announcementLinkHref} className="shrink-0 font-normal text-lime hover:text-white">{settings.announcementLinkLabel}</Link>}
      </div>
    </div>}
    <header
      className="border-b border-ink/10 bg-paper [overflow-wrap:anywhere]"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="mx-auto flex w-[min(1810px,calc(100%-2rem))] flex-wrap items-center justify-between gap-3 py-3 sm:w-[min(1810px,calc(100%-3rem))] sm:py-4 min-[85rem]:min-h-32">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-w-0 max-w-[calc(100%-3.5rem)] items-center gap-2 sm:gap-3 min-[85rem]:max-w-[32%]" aria-label={`${settings.schoolName} home`}>
          <Image src={logo} quality={90} alt={`${settings.schoolName} emblem`} width={80} height={80} loading="eager" className="size-11 shrink-0 sm:size-14 min-[96rem]:size-[4.5rem] rounded-full border border-ink/15 object-contain bg-white" />
          <span className="flex flex-col"><strong className="font-display text-[clamp(1rem,5vw,1.75rem)] min-[85rem]:text-xl min-[90rem]:text-2xl min-[96rem]:text-[1.75rem] font-extrabold tracking-[-0.06em] text-brand">{settings.schoolName}</strong><small className="mt-1 text-[11px] sm:text-[13px] tracking-[0.02em] text-brand/70">{settings.tagline}</small></span>
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-full border border-ink/15 text-brand min-[85rem]:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M5 5L19 19M19 5L5 19' : 'M3 5H21M3 12H21M3 19H21'} />
          </svg>
        </button>
        <div id="site-navigation" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 border-t border-ink/10 pt-3 min-[85rem]:flex min-[85rem]:flex-1 min-[85rem]:flex-row min-[85rem]:items-center min-[85rem]:border-0 min-[85rem]:pt-0`}>
        <nav className="grid flex-1 sm:grid-cols-2 min-[85rem]:flex min-[85rem]:flex-wrap min-[85rem]:justify-center min-[85rem]:gap-2.5 min-[90rem]:gap-3 min-[104rem]:gap-5" aria-label="Primary navigation">
          {settings.navigation.map((item) => {
            const active = pathname === item.href
            return <Link key={`${item.href}-${item.label}`} href={item.href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className={`py-3 min-[85rem]:py-0 text-base min-[85rem]:text-[15px] min-[90rem]:text-base min-[104rem]:text-lg font-bold tracking-[-0.02em] ${active ? 'text-olive' : 'text-brand hover:underline'}`}>{item.label}</Link>
          })}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-3 border-ink/15 pb-2 min-[85rem]:border-l min-[85rem]:pb-0 min-[85rem]:pl-4">
          <a href={phoneHref} className="flex items-center gap-2 whitespace-nowrap text-base min-[85rem]:text-sm min-[90rem]:text-base font-bold text-brand"><span className="text-lg text-olive" aria-hidden="true">☎</span>{settings.phone}</a>
          <Link href="/contact" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-lime px-5 py-3.5 text-base min-[85rem]:px-4 min-[85rem]:text-sm min-[90rem]:px-5 min-[90rem]:text-base font-bold text-ink transition hover:-translate-y-0.5"><span className="text-lg leading-none" aria-hidden="true">✉</span>Let&apos;s Connect</Link>
        </div>
      </div>
      </div>
    </header>
  </>
}
