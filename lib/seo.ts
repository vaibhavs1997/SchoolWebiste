import type { Metadata } from 'next'
import type { SiteSettings } from '@/lib/site-settings'

export const siteUrl = new URL(process.env.SITE_URL || 'https://school-webiste-iota.vercel.app').origin

export function pageMetadata(path: string, title: string, description?: string, image?: string): Metadata {
  const url = new URL(path, siteUrl).href
  const images = [new URL(image || '/assets/GDIS.png', siteUrl).href]
  const heading = path === '/' && title === 'Home' ? 'CBSE school in Aliganj, Etah' : title
  return {
    title: heading, description, alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'en_IN', siteName: 'G.D. International School', title: heading, description, url, images },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: heading, description, images },
  }
}

export function schoolJson(settings: SiteSettings) {
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'School', '@id': siteUrl + '/#school',
    url: siteUrl + '/', name: settings.schoolName,
    logo: new URL(settings.logoUrl || '/assets/GDIS.png', siteUrl).href,
    telephone: settings.phone, email: settings.email,
    address: [settings.addressLineOne, settings.addressLineTwo, 'India'].filter(Boolean).join(', '),
  }).replace(/</g, '\\u003c')
}
