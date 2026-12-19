import type { PortableTextBlock } from 'next-sanity'

export type Notice = {
  _id: string
  title: string
  category: 'Notice' | 'Circular' | 'Event'
  summary?: string
  body?: PortableTextBlock[]
  publishedAt: string
  eventDate?: string
  expiresAt?: string
  featured?: boolean
  attachment?: { url: string; originalFilename: string }
}

export function isActive(item: Notice, now: number) {
  if (!item.title?.trim() || !(Date.parse(item.publishedAt) <= now)) return false
  if (item.expiresAt) return Date.parse(item.expiresAt) > now
  if (item.category === 'Event' && item.eventDate) {
    return Date.parse(item.eventDate + 'T23:59:59.999+05:30') >= now
  }
  return true
}

export function isPublicUpdate(item: Notice, now: number) {
  if (!item.title?.trim() || !(Date.parse(item.publishedAt) <= now)) return false
  if (item.expiresAt) return Date.parse(item.expiresAt) > now
  return item.category === 'Event' || isActive(item, now)
}

export function noticeDate(value: string) {
  return new Date(value).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
  })
}

export function downloadUrl(attachment: Notice['attachment']) {
  if (!attachment?.url?.startsWith('https://cdn.sanity.io/files/')) return
  const url = new URL(attachment.url)
  url.searchParams.set('dl', attachment.originalFilename || 'circular')
  return url.toString()
}
