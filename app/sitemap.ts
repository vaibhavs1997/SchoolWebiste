import type { MetadataRoute } from 'next'
import { publicPaths } from '@/lib/site-links'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map(path => ({ url: new URL(path, siteUrl).href }))
}
