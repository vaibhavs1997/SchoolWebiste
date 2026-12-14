import { defineField, defineType } from 'sanity'
import { galleryDefaults } from '@/lib/gallery'
import { checkLink } from '@/lib/site-links'

export const galleryPage = defineType({
  name: 'galleryPage', title: 'Gallery', type: 'document',
  initialValue: galleryDefaults,
  fields: [
    defineField({ name: 'eyebrow', title: 'Section label', type: 'string' }),
    defineField({ name: 'heroTitle', title: 'Heading', type: 'string' }),
    defineField({ name: 'heroAccent', title: 'Italic heading', type: 'string' }),
    defineField({ name: 'heroSummary', title: 'Introduction', type: 'text', rows: 3 }),
    defineField({
      name: 'photos', title: 'Photos', type: 'array',
      description: 'Use photos approved for public display. Drag to reorder. Matching category names create a filter. Publishing an empty gallery hides the photos.',
      of: [{ type: 'image', options: { hotspot: true }, validation: rule => rule.required().assetRequired(),
        fields: [
          defineField({ name: 'alt', title: 'Describe the image for screen readers', type: 'string', validation: rule => rule.required().max(200) }),
          defineField({ name: 'caption', title: 'Caption', type: 'string', validation: rule => rule.max(180) }),
          defineField({ name: 'category', title: 'Category (e.g. Sports)', type: 'string', validation: rule => rule.max(40) }),
        ],
        preview: { select: { title: 'alt', subtitle: 'category', media: 'asset' } },
      }],
    }),
    defineField({ name: 'allLabel', title: 'All photos filter', type: 'string' }),
    defineField({ name: 'photoLabel', title: 'Photo number label', type: 'string' }),
    defineField({ name: 'previousLabel', title: 'Previous button', type: 'string' }),
    defineField({ name: 'nextLabel', title: 'Next button', type: 'string' }),
    defineField({ name: 'closeLabel', title: 'Close button', type: 'string' }),
    defineField({ name: 'emptyMessage', title: 'Message when no photos are available', type: 'text' }),
    defineField({ name: 'ctaLabel', title: 'Closing link label', type: 'string' }),
    defineField({ name: 'ctaHref', title: 'Closing link destination', type: 'string', validation: rule => rule.custom(checkLink) }),
    defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3 }),
  ],
})
