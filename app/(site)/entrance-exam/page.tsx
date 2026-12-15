import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { MarketingPage } from '@/components/marketing-page'
import { marketingPages } from '@/lib/site-content'
import { getCmsPage } from '@/sanity/lib/queries'

export default async function EntranceExamPage() {
  const content = await getCmsPage('entrance-exam', marketingPages['entrance-exam'])
  return <MarketingPage content={content} />
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getCmsPage('entrance-exam', marketingPages['entrance-exam'])
  return pageMetadata('/entrance-exam', content.seoTitle ?? 'Entrance Exam', content.seoDescription, content.seoImageUrl)
}
