import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getSettings } from '@/sanity/lib/queries'

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { settings, footerSettings } = await getSettings()
  return <><SiteHeader settings={settings} />{children}<SiteFooter settings={footerSettings} /></>
}
