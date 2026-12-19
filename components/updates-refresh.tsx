'use client'

import { createClient } from 'next-sanity'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { apiVersion, dataset, projectId } from '@/sanity/env'

export function UpdatesRefresh({ nextChange }: { nextChange: number | null }) {
  const router = useRouter()

  useEffect(() => {
    if (!projectId) return
    const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' })
    let timer: ReturnType<typeof setTimeout> | undefined
    let connected = false
    function refresh() {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => router.refresh(), 500)
    }
    const subscription = client.listen(
      '*[_type == "notice" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]',
      {}, { includeResult: false, includeMutations: false, visibility: 'query', events: ['mutation', 'welcome', 'reconnect'] },
    ).subscribe({
      next: event => {
        if (event.type === 'mutation') refresh()
        if (event.type === 'welcome') {
          if (connected) refresh()
          connected = true
        }
      },
      error: () => { /* The page remains usable if the live connection is unavailable. */ },
    })
    return () => {
      subscription.unsubscribe()
      if (timer) clearTimeout(timer)
    }
  }, [router])

  useEffect(() => {
    if (nextChange === null) return
    let timer: ReturnType<typeof setTimeout>
    function schedule() {
      const remaining = nextChange! - Date.now()
      if (remaining <= 0) {
        router.refresh()
        return
      }
      timer = setTimeout(schedule, Math.min(remaining, 2_147_483_647))
    }
    schedule()
    return () => clearTimeout(timer)
  }, [nextChange, router])

  return null
}
