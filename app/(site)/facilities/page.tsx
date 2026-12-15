import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { MarketingPage } from '@/components/marketing-page'
import { marketingPages } from '@/lib/site-content'
import { getCmsPage } from '@/sanity/lib/queries'

const loadFacilities = () => getCmsPage('facilities', marketingPages.facilities)

export default async function FacilitiesPage() {
  return <MarketingPage content={await loadFacilities()} />
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await loadFacilities()
  return pageMetadata('/facilities', content.seoTitle ?? 'Campus facilities', content.seoDescription, content.seoImageUrl)
}
