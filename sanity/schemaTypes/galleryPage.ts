import { defineField, defineType } from 'sanity'
import { galleryDefaults } from '@/lib/gallery'
import { checkLink } from '@/lib/site-links'

export const galleryPage = defineType({
  name: 'galleryPage', title: 'Gallery', type: 'document',
  initialValue: galleryDefaults,
  fieldsets: [
    { name: 'eyebrowSection', title: 'Page banner', options: { collapsible: true, collapsed: true } },
    { name: 'photosSection', title: 'Gallery photos', options: { collapsible: true, collapsed: true } },
    { name: 'allLabelSection', title: 'Filters and photo viewer', options: { collapsible: true, collapsed: true } },
    { name: 'ctaSection', title: 'Closing invitation', options: { collapsible: true, collapsed: true } },
    { name: 'seoSection', title: 'Search and sharing', options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: 'eyebrow', fieldset: 'eyebrowSection', title: 'Section label', type: 'string' }),
    defineField({ name: 'heroTitle', fieldset: 'eyebrowSection', title: 'Heading', type: 'string' }),
    defineField({ name: 'heroAccent', fieldset: 'eyebrowSection', title: 'Italic heading', type: 'string' }),
    defineField({ name: 'heroSummary', fieldset: 'eyebrowSection', title: 'Introduction', type: 'text', rows: 3 }),
    defineField({
      name: 'photos', fieldset: 'photosSection', title: 'Photos', type: 'array',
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
    defineField({ name: 'allLabel', fieldset: 'allLabelSection', title: 'All photos filter', type: 'string' }),
    defineField({ name: 'photoLabel', fieldset: 'allLabelSection', title: 'Photo number label', type: 'string' }),
    defineField({ name: 'previousLabel', fieldset: 'allLabelSection', title: 'Previous button', type: 'string' }),
    defineField({ name: 'nextLabel', fieldset: 'allLabelSection', title: 'Next button', type: 'string' }),
    defineField({ name: 'closeLabel', fieldset: 'allLabelSection', title: 'Close button', type: 'string' }),
    defineField({ name: 'emptyMessage', fieldset: 'allLabelSection', title: 'Message when no photos are available', type: 'text' }),
    defineField({ name: 'ctaLabel', fieldset: 'ctaSection', title: 'Closing link label', type: 'string' }),
    defineField({ name: 'ctaHref', fieldset: 'ctaSection', title: 'Closing link destination', type: 'string', validation: rule => rule.custom(checkLink) }),
    defineField({ name: 'seoTitle', fieldset: 'seoSection', title: 'SEO title', type: 'string' }),
    defineField({ name: 'seoDescription', fieldset: 'seoSection', title: 'SEO description', type: 'text', rows: 3 }),
  ],
})
