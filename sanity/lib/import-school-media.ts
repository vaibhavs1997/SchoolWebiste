import type { SanityClient } from 'sanity'
import { activityPhotos, communityPhotos, pageBanners, schoolPhotos } from '@/lib/school-photos'
import { marketingPages } from '@/lib/site-content'
import { describeSlide, galleryDefaults } from '@/lib/gallery'

type Photo = typeof schoolPhotos.stage
type Asset = { _ref: string; _type: 'reference' }
type Slide = { _key: string; image?: { asset?: Asset; alt?: string } }

export async function importSchoolMedia(client: SanityClient, setStatus: (message: string) => void) {
  const docs = await client.withConfig({ perspective: 'raw', useCdn: false }).fetch(
    '*[_id in $ids || (_type == "page" && slug.current in $slugs && !(_id in path("versions.**")))]',
    { ids: ['homePage', 'galleryPage', 'siteSettings'].flatMap(id => [id, 'drafts.' + id]), slugs: [...pageBanners.keys()] },
  ) as Array<{ _id: string; _type: string; slug?: { current: string }; logo?: unknown; community?: { gallery?: unknown; image?: unknown }; heroSlides?: Slide[] }>
  const exists = (id: string) => docs.some(doc => doc._id === id)
  const home = docs.find(doc => doc._id === 'homePage')
  const site = docs.find(doc => doc._id === 'siteSettings')
  const pages = [...pageBanners].filter(([slug]) => !docs.some(doc => doc.slug?.current === slug) &&
    !exists('page-' + slug) && !exists('drafts.page-' + slug))
  const gallery = !exists('galleryPage') && !exists('drafts.galleryPage')
  const carousel = home && !home.community?.gallery && !home.community?.image && !exists('drafts.homePage')
  const logo = site && !site.logo && !exists('drafts.siteSettings')
  if (!pages.length && !gallery && !carousel && !logo) {
    setStatus('No empty destinations found. Existing drafts and photos were kept.')
    return
  }

  const assets = new Map<string, Asset>()
  async function upload(path: string) {
    if (assets.has(path)) return
    setStatus('Uploading ' + path.split('/').pop())
    const response = await fetch(path)
    if (!response.ok) throw new Error('Could not load ' + path)
    const file = await response.blob()
    if (!file.type.startsWith('image/')) throw new Error('Invalid image at ' + path)
    const asset = await client.assets.upload('image', file, { filename: path.split('/').pop() })
    assets.set(path, { _type: 'reference', _ref: asset._id })
  }
  const image = (photo: Photo) => ({ _type: 'image', asset: assets.get(photo.image), alt: photo.alt })
  const tx = client.transaction()
  const names: string[] = []
  if (gallery) {
    const photos = Object.values(schoolPhotos)
    for (const photo of photos) await upload(photo.image)
    const slides = (home?.heroSlides ?? []).flatMap(slide => {
      const asset = slide.image?.asset
      if (!asset) return []
      const details = describeSlide({ image: asset._ref.replace(/^image-/, '') })
      return [{ _key: slide._key, _type: 'image', asset, category: details.category, caption: details.caption,
        alt: slide.image?.alt || details.alt || 'G.D. International School' }]
    })
    tx.create({ _id: 'drafts.galleryPage', _type: 'galleryPage', ...galleryDefaults, photos: [
      ...photos.map(p => ({ ...image(p), _key: p.key, category: p.category, caption: p.caption })), ...slides,
    ] })
    names.push('Gallery')
  }
  for (const [slug, banner] of pages) {
    await upload(banner.image)
    if (slug === 'student') for (const photo of activityPhotos) await upload(photo.image)
    const title = marketingPages[slug].seoTitle || slug
    tx.create({ _id: 'drafts.page-' + slug, _type: 'page', slug: { _type: 'slug', current: slug },
      title, heroImage: image(banner), ...(slug === 'student' && {
        cards: marketingPages.student.cards.map((card, i) => ({
          ...card, _type: 'featureCard', _key: activityPhotos[i].key, image: image(activityPhotos[i]),
        })),
      }),
    })
    names.push(title)
  }
  // Copy the published document without server-managed metadata. create fails safely if a draft appeared.
  const fields = (doc: object) => Object.fromEntries(Object.entries(doc).filter(([key]) => !key.startsWith('_')))
  if (carousel && home) {
    for (const photo of communityPhotos) await upload(photo.image)
    tx.create({ ...fields(home), _id: 'drafts.homePage', _type: 'homePage', community: {
      ...home.community, gallery: communityPhotos.map(p => ({ _key: p.key, _type: 'object', image: image(p), caption: p.caption })),
    } })
    names.push('Home page')
  }
  if (logo && site) {
    await upload('/assets/GDIS.png')
    tx.create({ ...fields(site), _id: 'drafts.siteSettings', _type: 'siteSettings',
      logo: { _type: 'image', asset: assets.get('/assets/GDIS.png'), alt: 'G.D. International School emblem' } })
    names.push('Site settings')
  }
  await tx.commit()
  setStatus('Review these drafts in Structure before publishing — ' + names.join(', '))
}
