import { useState } from 'react'
import { useClient } from 'sanity'
import { apiVersion } from '@/sanity/env'
import { schoolPhotos } from '@/lib/school-photos'
import { importSchoolMedia } from '@/sanity/lib/import-school-media'

export function SchoolMedia() {
  const client = useClient({ apiVersion })
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')

  async function prepare() {
    setBusy(true)
    try {
      await importSchoolMedia(client, setStatus)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Import failed. Check your Studio permissions.')
    } finally {
      setBusy(false)
    }
  }

  return <main style={{ maxWidth: 720, margin: 'auto', padding: 32, lineHeight: 1.6 }}>
    <h1>Import school photos</h1>
    <p>Prepare the gallery, community carousel, school logo and page photos for About, Student Life and Facilities.
      Existing drafts, website pages and populated image fields are skipped.</p>
    <p>Only continue if these seven school photos are approved for public use. Uploaded assets are publicly accessible even while pages are drafts.</p>
    <ul>{Object.values(schoolPhotos).map(p => <li key={p.key}><a href={p.image} target="_blank" rel="noreferrer">{p.caption}</a></li>)}</ul>
    <button type="button" style={{ padding: 12, cursor: 'pointer' }} disabled={busy} onClick={prepare}>Upload assets and create drafts</button>
    <p role="status">{status}</p>
  </main>
}
