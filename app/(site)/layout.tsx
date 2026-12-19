import { schoolJson } from '@/lib/seo'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Testimonials } from '@/components/testimonials'
import { AdmissionsPopup } from '@/components/admissions-popup'
import { getSettings, getTestimonials } from '@/sanity/lib/queries'

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [{ settings, footerSettings }, quotes] = await Promise.all([getSettings(), getTestimonials()])
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schoolJson(settings) }} />
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-4">Skip to main content</a>
    <SiteHeader settings={settings} />
    <AdmissionsPopup popup={settings.admissionPopup} />
    {children}
    <Testimonials quotes={quotes} />
    <SiteFooter settings={footerSettings} />
  </>
}
