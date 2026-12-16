import type { SanityClient } from 'sanity'

export async function pageId(client: SanityClient, slug: string) {
  const ids = await client.fetch<string[]>(
    '*[_type == "page" && slug.current == $slug && !(_id in path("versions.**"))] | order(_id asc)[]._id',
    { slug },
  )
  // Prefer the published ID so Studio also opens its matching draft.
  return ids.find(id => !id.startsWith('drafts.')) ?? ids[0]?.replace(/^drafts\./, '') ?? 'page-' + slug
}
