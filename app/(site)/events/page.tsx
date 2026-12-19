import { permanentRedirect } from 'next/navigation'
import type { UpdateSearch } from '@/lib/notices'

export default async function EventsPage(props: { searchParams: Promise<UpdateSearch> }) {
  const params = await props?.searchParams ?? {}
  const query = new URLSearchParams({ tab: 'events' })
  for (const key of ['view', 'q', 'page', 'entry'] as const) {
    if (typeof params[key] === 'string') query.set(key, params[key])
  }
  permanentRedirect('/notices?' + query.toString())
}
