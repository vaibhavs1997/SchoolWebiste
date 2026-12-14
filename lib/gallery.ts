export type GalleryPhoto = {
  image: string
  alt?: string
  caption?: string
  category?: string
  hotspot?: { x: number; y: number }
}

export const galleryDefaults = {
  seoTitle: 'School photo gallery',
  seoDescription: 'Browse photographs of G.D. International School in Aliganj, Etah.',
  eyebrow: 'GDIS in pictures',
  heroTitle: 'School life',
  heroAccent: 'in pictures.',
  heroSummary: 'Take a look around G.D. International School. Select a photograph to see it in full.',
  allLabel: 'All photos',
  photoLabel: 'Photo',
  previousLabel: 'Previous photo',
  nextLabel: 'Next photo',
  closeLabel: 'Close gallery',
  emptyMessage: 'There are no photos to display right now. Explore our facilities or contact us to arrange a visit.',
  ctaLabel: 'Explore facilities',
  ctaHref: '/facilities',
}

export type GalleryContent = typeof galleryDefaults & { photos: GalleryPhoto[] }

// Match published homepage assets by ID so reordering slides cannot mislabel a new image.
const slideDescriptions: Record<string, { category: string; caption: string; alt: string }> = {
  c407610ef1248e25a1903f83919ec55c57d40be5: {
    category: 'Campus', caption: 'School entrance · architectural rendering',
    alt: 'Front view of the school building and its main entrance',
  },
  bae49823fb09fe41639ee41ef334c0cd021a4f3b: {
    category: 'Campus', caption: 'Campus view · architectural rendering',
    alt: 'Angled view of the school building with buses beside the boundary wall',
  },
  '3b25515a131deb6053b0a3fa946e5fac7f5f30b2': {
    category: 'Events', caption: 'Hindustan Olympiad awards',
    alt: 'Students receive certificates on stage at the Hindustan Olympiad ceremony',
  },
  c8b1f2f3c84f4340fdb99f4ce020427f00ea9dc9: {
    category: 'Events', caption: 'Student project presentation',
    alt: 'A student and two adults present a model on stage',
  },
}

export function describeSlide(photo: GalleryPhoto): GalleryPhoto {
  const id = photo.image.split('/').pop()?.split('-')[0]
  const details = id && slideDescriptions[id]
  return details ? { ...details, ...photo } : photo
}
