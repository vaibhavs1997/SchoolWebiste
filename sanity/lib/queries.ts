import { activityPhotos, pageBanners, schoolPhotos } from '@/lib/school-photos'
import { describeSlide, galleryDefaults, type GalleryContent } from '@/lib/gallery'
import { cache } from 'react'
import { downloadUrl, isActive, isPublicUpdate, nextUpdateChange, type Notice } from '@/lib/notices'
import type { MarketingPageContent } from '@/lib/site-content'
import { defaultHomeContent, homeSections, type HomeContent } from '@/lib/home-content'
import { defaultFooterSettings, defaultSiteSettings, documentLink, type FooterSettings, type SiteSettings } from '@/lib/site-settings'
import { defaultAdmissionContent, defaultContactContent, type AdmissionContent, type ContactContent } from '@/lib/secondary-content'
import { sanityClient } from '@/sanity/lib/client'
import { validLink, validProfile } from '@/lib/site-links'

export type FacultyMember = { name: string; role: string; photo?: ContentImage; qualifications?: string; bio?: string; displayOrder?: number }
export type ContentImage = { url: string; alt?: string }

const pageQuery = `*[_type == "page" && slug.current == $slug][0]{
  eyebrow, heroTitle, heroAccent, heroSummary, seoTitle, seoDescription, "seoImageUrl": seoImage.asset->url, "heroImage": select(defined(heroImage.asset) => { "url": heroImage.asset->url, "alt": heroImage.alt }),
  introLabel, introTitle, introAccent, introBody, teamLabel, teamTitle, teamAccent,
  hideResources, resources[]{label, "href": coalesce(file.asset->url, href)},
  featureLabel, featureTitle, featureAccent, cards[]{number, title, body, "image": select(defined(image.asset) => { "url": image.asset->url, "alt": image.alt })},
  panelLabel, panelTitle, panelAccent, panelHeading, panelBody, panelItems[]{number, title, body, "image": select(defined(image.asset) => { "url": image.asset->url, "alt": image.alt })},
  cta, ctaAccent, ctaHref, ctaLabel
}`

const siteSettingsQuery = `*[_id == "siteSettings"][0]{
  schoolName, tagline, "logoUrl": logo.asset->url, phone, email,
  announcement, announcementLinkLabel, announcementLinkHref,
  admissionPopup{enabled, title, message, linkLabel, linkHref, "poster": select(defined(poster.asset) => {"url": poster.asset->url, "alt": poster.alt})},
  navigation[]{label, href}, footerExplore[]{label, href}, footerResources[]{label, href},
  footerMotto, addressLineOne, addressLineTwo, directionsUrl, mapEmbedUrl,
  socialLinks[]{label, href, platform}
}`

const footerSettingsQuery = `*[_id == "footerSettings"][0]{
  schoolName, tagline, "logoUrl": logo.asset->url, motto,
  exploreTitle, exploreLinks[]{label, href}, resourcesTitle, resourceLinks[]{label, href},
  socialTitle, socialLinks[]{label, href, platform},
  visitTitle, addressLineOne, addressLineTwo, directionsLabel, directionsUrl, mapEmbedUrl,
  copyrightTemplate, closingMessage
}`

const homePageQuery = `*[_id == "homePage"][0]{
  seoTitle, seoDescription, heroEyebrow, scrollLabel,
  sectionOrder, parentLabel, parentLinks[]{label, action, href},
  explore{label, title, accent, linkLabel}, admissions{label, title, accent, body, buttonLabel, href},
  readLabel, closeLabel,
  heroSlides[]{"image": image.asset->url, "alt": image.alt, "heading": coalesce(heading, title + " " + accent), description},
  primaryCtaLabel, primaryCtaHref, secondaryCtaLabel, secondaryCtaHref,
  heroStats[]{label, value},
  leadership{summary, label, title, accent, "image": image.asset->url, "imageAlt": image.alt, paragraphs, signoff, name, role},
  principal{summary, label, title, accent, mission, quoteLead, quote, "image": image.asset->url, "imageAlt": image.alt, leftParagraphs, rightParagraphs, signoff, name, qualifications},
  notice{label, noticesTab, eventsTab, emptyNotices, emptyEvents, unavailable, downloadLabel, dateLabel, publishedLabel, viewMoreLabel},
  community{"image": image.asset->url, "imageAlt": image.alt, title, subtitle, gallery[]{"image": image.asset->url, "alt": image.alt, caption}},
  viewpoint{label, title, accent, lead, body, activities},
  highlights[]{title, body, href}
}`

// Sanity projects unset nested fields as null, including paragraph arrays.
function clean(value: unknown, key = ''): unknown {
  if (value == null) return undefined
  const paragraphs = ['leftParagraphs', 'rightParagraphs', 'paragraphs', 'introParagraphs', 'introBody'].includes(key)
  if ((paragraphs || Object.hasOwn(requiredFields, key)) && !Array.isArray(value)) return undefined
  if (typeof value === 'string') {
    if (!value.trim() || (/href$/i.test(key) && !validLink(value))) return undefined
    if (['directionsUrl', 'mapEmbedUrl'].includes(key) && (!validLink(value) || !value.startsWith('https://'))) return undefined
    return value
  }
  if (Array.isArray(value)) {
    const fields = requiredFields[key] ?? []
    const items = value.map(item => clean(item)).filter(item => {
      if (!item) return false
      if (paragraphs) return typeof item === 'string'
      if (!fields.length) return true
      return typeof item === 'object' && fields.every(field => field in item)
    })
    return items.length ? items : undefined
  }
  if (typeof value !== 'object') return value
  const result: Record<string, unknown> = {}
  for (const [field, entry] of Object.entries(value)) {
    const cleaned = clean(entry, field)
    if (cleaned !== undefined) result[field] = cleaned
  }
  return result
}

const requiredFields: Record<string, string[]> = {
  quotes: ['quote', 'author'],
  photos: ['image'], resources: ['label', 'href'], sectionOrder: [], parentLinks: ['label', 'action'],
  navigation: ['label', 'href'], exploreLinks: ['label', 'href'], resourceLinks: ['label', 'href'],
  footerExplore: ['label', 'href'], footerResources: ['label', 'href'],
  socialLinks: ['label', 'href', 'platform'], highlights: ['title', 'href'],
  heroSlides: ['image'], gallery: ['image'], heroStats: ['label'],
  cards: ['title'], panelItems: ['title'], steps: ['title'],
}

async function read<T>(query: string, tag: string, params: Record<string, string> = {}): Promise<T | undefined> {
  if (!sanityClient) return
  try {
    const data = await sanityClient.fetch(query, params, { next: { revalidate: 60, tags: [tag] } })
    return clean(data) as T | undefined
  } catch {
    console.error(`Failed to load Sanity content for ${tag}. Check dataset access and query configuration.`)
  }
}

export async function getCmsPage(slug: string, fallback: MarketingPageContent): Promise<MarketingPageContent> {
  const page = await read<Partial<MarketingPageContent> & { hideResources?: boolean }>(pageQuery, 'cms-page-' + slug, { slug })
  // Once a page is created, its editor can also remove a photo.
  const banner = pageBanners.get(slug)
  if (!page && banner) {
    return {
      ...fallback,
      heroImage: { url: banner.image, alt: banner.alt },
      cards: slug === 'student' ? fallback.cards.map((card, index) => {
        const photo = activityPhotos[index]
        return photo ? { ...card, image: { url: photo.image, alt: photo.alt } } : card
      }) : fallback.cards,
    }
  }
  return { ...fallback, ...page, resources: page?.hideResources ? [] : page?.resources ?? fallback.resources }
}

type LegacyLinks = {
  footerExplore?: SiteSettings['navigation']
  footerResources?: SiteSettings['navigation']
  footerMotto?: string
}

export const getSettings = cache(async function getSettings() {
  const [site, footer] = await Promise.all([
    read<Partial<SiteSettings> & LegacyLinks>(siteSettingsQuery, 'site-settings'),
    read<Partial<FooterSettings>>(footerSettingsQuery, 'footer-settings'),
  ])
  // Retain older published documents until editors move shared values into Site settings.
  const { footerExplore, footerResources, footerMotto, ...current } = site ?? {}
  const profiles = (current.socialLinks ?? footer?.socialLinks ?? []).filter(link => validProfile(link.href))
  const settings: SiteSettings = {
    ...defaultSiteSettings,
    ...current,
    admissionPopup: {
      ...defaultSiteSettings.admissionPopup,
      ...current.admissionPopup,
      enabled: current.admissionPopup?.enabled === true,
    },
    schoolName: current.schoolName ?? footer?.schoolName ?? defaultSiteSettings.schoolName,
    tagline: current.tagline ?? footer?.tagline ?? defaultSiteSettings.tagline,
    logoUrl: current.logoUrl ?? footer?.logoUrl,
    addressLineOne: current.addressLineOne ?? footer?.addressLineOne ?? defaultSiteSettings.addressLineOne,
    addressLineTwo: current.addressLineTwo ?? footer?.addressLineTwo ?? defaultSiteSettings.addressLineTwo,
    directionsUrl: current.directionsUrl ?? footer?.directionsUrl ?? defaultSiteSettings.directionsUrl,
    mapEmbedUrl: current.mapEmbedUrl ?? footer?.mapEmbedUrl ?? defaultSiteSettings.mapEmbedUrl,
    socialLinks: [
      ...profiles,
      ...defaultSiteSettings.socialLinks.filter(link => !profiles.some(p => p.platform === link.platform)),
    ],
  }
  // Older published menus predate the document library.
  if (!settings.navigation.some(item => item.href.replace(/\/$/, '') === documentLink.href)) {
    settings.navigation = [...settings.navigation, documentLink]
  }
  const { schoolName, tagline, logoUrl, addressLineOne, addressLineTwo, directionsUrl, mapEmbedUrl, socialLinks } = settings
  const footerSettings: FooterSettings = {
    ...defaultFooterSettings, ...footer,
    schoolName, tagline, logoUrl, addressLineOne, addressLineTwo, directionsUrl, mapEmbedUrl, socialLinks,
    motto: footer?.motto ?? footerMotto ?? defaultFooterSettings.motto,
    exploreLinks: footer?.exploreLinks ?? footerExplore ?? defaultFooterSettings.exploreLinks,
    resourceLinks: footer?.resourceLinks ?? footerResources ?? defaultFooterSettings.resourceLinks,
  }
  // Move older CMS menu entries too, preserving custom footer labels and order.
  const footerOnly = new Set(['/student', '/facilities', '/gallery'])
  const route = (href: string) => href.replace(/\/$/, '')
  const placed = new Set(footerSettings.exploreLinks.map(link => route(link.href)))
  if (!placed.has(documentLink.href) && !footerSettings.resourceLinks.some(link => route(link.href) === documentLink.href)) {
    footerSettings.resourceLinks = [...footerSettings.resourceLinks, documentLink]
  }
  const missing = [...settings.navigation, ...defaultFooterSettings.exploreLinks].filter(link => {
    const path = route(link.href)
    if (!footerOnly.has(path) || placed.has(path)) return false
    placed.add(path)
    return true
  })
  settings.navigation = settings.navigation.filter(link => !footerOnly.has(route(link.href)))
  footerSettings.exploreLinks = [...footerSettings.exploreLinks, ...missing]
  return { settings, footerSettings }
})

export const getHomeContent = cache(async function getHomeContent(): Promise<HomeContent> {
  const content = await read<Partial<HomeContent>>(homePageQuery, 'home-page')
  const base = defaultHomeContent
  if (!content) return base
  const slides = content.heroSlides ?? base.heroSlides
  const order = [...new Set(content.sectionOrder?.filter(key => Object.hasOwn(homeSections, key)))]
  const links = content.parentLinks?.filter(link =>
    link.action === 'call' || link.action === 'directions' || (link.action === 'page' && validLink(link.href)))
  const community = content.community
  return {
    ...base, ...content,
    sectionOrder: order.length ? order : base.sectionOrder,
    parentLinks: links?.length ? links : base.parentLinks,
    explore: { ...base.explore, ...content.explore },
    admissions: { ...base.admissions, ...content.admissions },
    heroSlides: [{ ...base.heroSlides[0], ...slides[0] }, ...slides.slice(1)],
    leadership: {
      ...base.leadership, ...content.leadership,
      summary: content.leadership?.summary ?? (content.leadership?.paragraphs ? undefined : base.leadership.summary),
    },
    principal: { ...base.principal, ...content.principal },
    notice: { ...base.notice, ...content.notice },
    community: {
      ...base.community, ...community,
      gallery: community?.gallery ?? (community?.image
        ? [{ image: community.image, alt: community.imageAlt ?? '', caption: '' }]
        : base.community.gallery),
    },
    viewpoint: { ...base.viewpoint, ...content.viewpoint },
  }
})

export async function getFacultyMembers(): Promise<FacultyMember[]> {
  const members = await read<FacultyMember[]>(`*[_type == "facultyMember"] | order(displayOrder asc){
    name, role, qualifications, bio, displayOrder,
    "photo": select(defined(photo.asset) => { "url": photo.asset->url, "alt": photo.alt })
  }`, 'faculty-members')
  return members?.filter(member => member.name && member.role) ?? []
}

// Prefer the fixed ID, retaining the newest legacy document until the singleton is published.
const singletonQuery = `*[_type == $type] | order((_id == $type) desc, _updatedAt desc)[0]`

export async function getAdmissionContent(): Promise<AdmissionContent> {
  const data = await read<Partial<AdmissionContent>>(singletonQuery, 'admission-page', { type: 'admissionPage' })
  return { ...defaultAdmissionContent, ...data }
}

export async function getContactContent(): Promise<ContactContent> {
  const data = await read<Partial<ContactContent>>(singletonQuery, 'contact-page', { type: 'contactPage' })
  return { ...defaultContactContent, ...data }
}

export async function getUpdateListingData() {
  const { items, nextChange } = await getNoticeFeed()
  return { items, nextChange, now: Date.now() }
}

export async function getNotices(preview = false): Promise<Notice[] | null> {
  return (await getNoticeFeed(preview)).items
}

export async function getNoticeFeed(preview = false): Promise<{ items: Notice[] | null; nextChange: number | null }> {
  if (!sanityClient) return { items: [], nextChange: null }
  // Keep rich text intact, including empty mark arrays. Never send the full body to the homepage.
  const query = `*[_type == "notice" && defined(title)] | order(coalesce(publishedAt, _createdAt) desc){
    _id, title, summary, featured, eventDate, expiresAt,
    "category": coalesce(category, "Notice"), "publishedAt": coalesce(publishedAt, _createdAt),
    "attachment": attachment.asset->{url, originalFilename}
    ${preview ? '' : ', body'}
  }`
  try {
    const items = await sanityClient.fetch<Notice[]>(query, {}, { cache: 'no-store' })
    const now = Date.now()
    return {
      items: items.filter(item => preview ? isActive(item, now) : isPublicUpdate(item, now)),
      nextChange: nextUpdateChange(items, now),
    }
  } catch {
    console.error('Could not load Sanity notices.')
    return { items: null, nextChange: null }
  }
}

export const getGallery = cache(async function getGallery(): Promise<GalleryContent> {
  // A published gallery owns its photo selection, including an intentionally empty one.
  const data = await read<Partial<GalleryContent> & { fromHome?: boolean }>(`coalesce(
    *[_id == "galleryPage"][0]{
      seoTitle, seoDescription, eyebrow, heroTitle, heroAccent, heroSummary, allLabel, photoLabel,
      previousLabel, nextLabel, closeLabel, emptyMessage, ctaLabel, ctaHref,
      photos[]{"image": asset->url, alt, caption, category, hotspot}
    },
    *[_id == "homePage"][0]{
      "fromHome": true, "photos": heroSlides[]{"image": image.asset->url, "alt": image.alt, "hotspot": image.hotspot}
    }
  )`, 'gallery')
  const photos = data?.photos?.filter(photo => photo.image.startsWith('https://cdn.sanity.io/images/')) ?? []
  return { ...galleryDefaults, ...data, photos: data?.fromHome ? [...photos.map(describeSlide), ...Object.values(schoolPhotos)] : photos }
})

export type Testimonial = {
  quote: string
  author: string
  role?: string
  portrait?: { url?: string; alt?: string; hotspot?: { x: number; y: number } }
}

export async function getTestimonials() {
  const data = await read<{ quotes?: Testimonial[] }>(
    '*[_id == "testimonials"][0]{quotes[]{quote, author, role, portrait{"url": asset->url, alt, hotspot{x,y}}}}', 'testimonials',
  )
  return data?.quotes ?? []
}

type DocumentFile = { key: string; name: string; href: string; category: string; download?: string; linked: boolean }

export async function getDocuments() {
  // The first Studio template assigns this stable key to the calendar.
  const calendar = { _key: 'pdf-0-1', name: 'Annual calendar 2026–27', category: 'Academics & fees' }
  const calendarPath = '/documents/GDIS_Annual_Calendar_2026-27.pdf'
  type Entry = { _key: string; name: string; category?: string | null; href?: string; uploaded?: boolean; asset?: { url: string; mimeType: string } }
  const page = await read<{ entries?: Entry[] }>(`*[_id == "documentsPage"][0]{
    entries[]{_key, name, category, href, "uploaded": defined(pdf.asset), "asset": pdf.asset->{url, mimeType}}
  }`, 'documents')
  const entries: Entry[] = page ? page.entries ?? [] : [calendar]
  const files: DocumentFile[] = []
  for (const { _key, name, category, href, asset, uploaded } of entries) {
    if (!name?.trim()) continue
    const link = validLink(href) ? href : undefined
    const bundled = _key === calendar._key && !uploaded && !link
    const pdf = bundled ? calendarPath
      : asset?.mimeType === 'application/pdf' && asset.url?.endsWith('.pdf') ? asset.url : undefined
    const download = bundled ? calendarPath : pdf ? downloadUrl({
      url: pdf, originalFilename: name.replace(/[^\p{L}\p{N} ._-]/gu, '_') + '.pdf',
    }) : undefined
    const destination = link || (download && pdf)
    if (!destination) continue
    files.push({ key: _key, name, category: category?.trim() || 'General documents',
      href: destination, linked: Boolean(link), download: download || undefined })
  }
  return files
}
