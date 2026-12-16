import type { SanityClient } from 'sanity'

export async function pageId(client: SanityClient, slug: string) {
  const id = await client.fetch<string | null>(
    '*[_type == "page" && slug.current == $slug && !(_id in path("versions.**"))] | order(_id in path("drafts.**") asc, _id asc)[0]._id',
    { slug },
  )
  return id?.replace(/^drafts\./, '') ?? 'page-' + slug
}
