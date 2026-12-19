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
  if (item.expiresAt && !(Date.parse(item.expiresAt) > now)) return false
  if (item.category === 'Event' && item.eventDate) {
    return Date.parse(item.eventDate + 'T23:59:59.999+05:30') >= now
  }
  return true
}

export function isPublicUpdate(item: Notice, now: number) {
  return Boolean(item.title?.trim()) && Date.parse(item.publishedAt) <= now
}

export function nextUpdateChange(items: Notice[], now: number): number | null {
  const times = items.flatMap(item => {
    const published = Date.parse(item.publishedAt)
    if (!item.title?.trim() || !Number.isFinite(published)) return []
    if (published > now) return [published]
    if (!isActive(item, now)) return []
    return [
      item.expiresAt ? Date.parse(item.expiresAt) : NaN,
      item.category === 'Event' && item.eventDate
        ? Date.parse(item.eventDate + 'T00:00:00+05:30') + 86400000 : NaN,
    ]
  }).filter(time => Number.isFinite(time) && time > now)
  return times.length ? Math.min(...times) : null
}

export type UpdateSearch = { tab?: string; view?: string; q?: string; page?: string; entry?: string }

export function browseUpdates(items: Notice[], kind: 'notices' | 'events', params: UpdateSearch, now: number) {
  const past = params.view === 'past'
  const query = (typeof params.q === 'string' ? params.q : '').trim().slice(0, 120)
  const matches = items.filter(item => isPublicUpdate(item, now)
    && (item.category === 'Event') === (kind === 'events')
    && !isActive(item, now) === past
    && (!query || `${item.title} ${item.summary ?? ''}`.toLowerCase().includes(query.toLowerCase())))
  matches.sort((a, b) => {
    if (kind === 'events' && a.eventDate && b.eventDate && a.eventDate !== b.eventDate) {
      return past ? b.eventDate.localeCompare(a.eventDate) : a.eventDate.localeCompare(b.eventDate)
    }
    return Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  })
  const size = 10
  const pages = Math.max(1, Math.ceil(matches.length / size))
  const entryIndex = typeof params.entry === 'string' ? matches.findIndex(item => item._id === params.entry) : -1
  const requested = Number(params.page)
  const page = entryIndex >= 0 ? Math.floor(entryIndex / size) + 1
    : Math.min(pages, Math.max(1, Number.isInteger(requested) ? requested : 1))
  return { items: matches.slice((page - 1) * size, page * size), page, pages, total: matches.length, past, query }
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
