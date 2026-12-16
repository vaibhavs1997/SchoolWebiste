import { checkLink, pageSlugs } from '@/lib/site-links'
import { defineField, defineType } from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Website Page',
  type: 'document',
  fieldsets: [
    { name: 'eyebrowSection', title: 'Page banner', options: { collapsible: true, collapsed: true } },
    { name: 'introSection', title: 'Introduction', options: { collapsible: true, collapsed: true } },
    { name: 'resourcesSection', title: 'Useful links and documents', options: { collapsible: true, collapsed: true } },
    { name: 'teamSection', title: 'Faculty directory', options: { collapsible: true, collapsed: true } },
    { name: 'featureSection', title: 'Feature cards', options: { collapsible: true, collapsed: true } },
    { name: 'panelSection', title: 'Information panel', options: { collapsible: true, collapsed: true } },
    { name: 'ctaSection', title: 'Closing invitation', options: { collapsible: true, collapsed: true } },
    { name: 'seoSection', title: 'Search and sharing', options: { collapsible: true, collapsed: true } },
    { name: 'titleSection', title: 'Page details', options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: 'eyebrow', fieldset: 'eyebrowSection', title: 'Hero label', type: 'string' }),
    defineField({ name: 'heroTitle', fieldset: 'eyebrowSection', title: 'Hero title', description: 'Main heading shown at the top of the page.', type: 'string' }),
    defineField({ name: 'heroAccent', fieldset: 'eyebrowSection', title: 'Hero accent text', description: 'Second line of the hero heading, shown in the accent style.', type: 'string' }),
    defineField({ name: 'heroSummary', fieldset: 'eyebrowSection', title: 'Hero summary', description: 'Short introduction below the hero heading.', type: 'text', rows: 3 }),
    defineField({
      name: 'heroImage', fieldset: 'eyebrowSection',
      title: 'Hero image',
      description: 'Upload or replace the banner image for this page. Use the crop and hotspot controls to choose its focal point.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Alternative text', type: 'string', description: 'Describe the image for screen-reader users.' }),
      ],
    }),
    defineField({ name: 'introLabel', fieldset: 'introSection', title: 'Introduction label', type: 'string' }),
    defineField({ name: 'introTitle', fieldset: 'introSection', title: 'Introduction title', description: 'Main heading for the introduction section.', type: 'string' }),
    defineField({ name: 'introAccent', fieldset: 'introSection', title: 'Introduction accent text', description: 'Accent portion of the introduction heading.', type: 'string' }),
    defineField({ name: 'introBody', fieldset: 'introSection', title: 'Introduction paragraphs', description: 'Add one paragraph per item.', type: 'array', of: [{ type: 'text', rows: 4 }] }),
    defineField({
      name: 'resources', fieldset: 'resourcesSection', title: 'Useful links and documents', type: 'array',
      description: 'Add a page link or upload a public document for each item. This list replaces the default links.',
      of: [{ type: 'object', fields: [
        defineField({ name: 'label', title: 'Link text', type: 'string', validation: rule => rule.required() }),
        defineField({ name: 'href', title: 'Page or HTTPS address', type: 'string', validation: rule => rule.custom(checkLink) }),
        defineField({ name: 'file', title: 'Public PDF', type: 'file', options: { accept: 'application/pdf' } }),
      ], validation: rule => rule.custom(value => {
        const link = value as { href?: string; file?: { asset?: unknown } }
        return Boolean(link?.href) !== Boolean(link?.file?.asset) || 'Choose one destination, a link or a PDF.'
      }) }],
    }),
    defineField({ name: 'hideResources', fieldset: 'resourcesSection', title: 'Hide useful links and documents', type: 'boolean' }),
    defineField({ name: 'teamLabel', fieldset: 'teamSection', title: 'Directory label', type: 'string', hidden: ({ document }) => (document?.slug as { current?: string })?.current !== 'faculty' }),
    defineField({ name: 'teamTitle', fieldset: 'teamSection', title: 'Directory heading', type: 'string', hidden: ({ document }) => (document?.slug as { current?: string })?.current !== 'faculty' }),
    defineField({ name: 'teamAccent', fieldset: 'teamSection', title: 'Directory italic text', type: 'string', hidden: ({ document }) => (document?.slug as { current?: string })?.current !== 'faculty' }),
    defineField({ name: 'featureLabel', fieldset: 'featureSection', title: 'Feature section label', description: 'Small label above the feature cards.', type: 'string' }),
    defineField({ name: 'featureTitle', fieldset: 'featureSection', title: 'Feature section title', description: 'Feature cards section heading.', type: 'string' }),
    defineField({ name: 'featureAccent', fieldset: 'featureSection', title: 'Feature section accent', description: 'Accent portion of the feature cards heading.', type: 'string' }),
    defineField({ name: 'cards', fieldset: 'featureSection', title: 'Feature cards', description: 'Add up to 12 facilities or three cards on other pages. Drag to reorder.', type: 'array', of: [{ type: 'featureCard' }], validation: (rule) => rule.custom((cards, context) => (cards?.length ?? 0) <= ((context.document?.slug as { current?: string })?.current === 'facilities' ? 12 : 3) || 'Too many cards for this page.') }),
    defineField({ name: 'panelLabel', fieldset: 'panelSection', title: 'Detail section label', description: 'Small label above the detail panel.', type: 'string' }),
    defineField({ name: 'panelTitle', fieldset: 'panelSection', title: 'Detail section title', description: 'Detail panel heading.', type: 'string' }),
    defineField({ name: 'panelAccent', fieldset: 'panelSection', title: 'Detail section accent', description: 'Accent portion of the detail panel heading.', type: 'string' }),
    defineField({ name: 'panelHeading', fieldset: 'panelSection', title: 'Detail panel heading', description: 'Heading inside the bordered detail panel.', type: 'string' }),
    defineField({ name: 'panelBody', fieldset: 'panelSection', title: 'Detail panel description', description: 'Supporting text inside the detail panel.', type: 'text', rows: 4 }),
    defineField({ name: 'panelItems', fieldset: 'panelSection', title: 'Detail panel items', description: 'Short supporting items displayed inside the detail panel.', type: 'array', of: [{ type: 'featureCard' }] }),
    defineField({ name: 'cta', fieldset: 'ctaSection', title: 'Call-to-action title', description: 'Closing call-to-action heading.', type: 'string' }),
    defineField({ name: 'ctaAccent', fieldset: 'ctaSection', title: 'Call-to-action accent', description: 'Accent portion of the closing heading.', type: 'string' }),
    defineField({ name: 'ctaLabel', fieldset: 'ctaSection', title: 'Call-to-action label', description: 'Text shown on the closing button.', type: 'string' }),
    defineField({ validation: rule => rule.custom(checkLink), name: 'ctaHref', fieldset: 'ctaSection', title: 'Call-to-action link', description: 'Internal path or full URL opened by the closing button.', type: 'string' }),
    defineField({ name: 'seoTitle', fieldset: 'seoSection', title: 'SEO title', description: 'Optional browser and search-result title.', type: 'string' }),
    defineField({ name: 'seoDescription', fieldset: 'seoSection', title: 'SEO description', description: 'Optional search-result summary. Aim for one clear sentence of about 150 characters.', type: 'text', rows: 3 }),
    defineField({ name: 'seoImage', fieldset: 'seoSection', title: 'Social sharing image', description: 'Optional image shown when this page is shared on social media.', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alternative text', description: 'Describe the social image for accessibility.', type: 'string' })] }),
    defineField({ name: 'title', fieldset: 'titleSection', title: 'Internal title', description: 'Editor-facing name for this page. It may be used to generate the route slug.', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', fieldset: 'titleSection', title: 'Route', description: 'Use about-us, faculty, student, facilities or entrance-exam. Each route has one page.', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: rule => rule.required().custom(value => !value || pageSlugs.includes(value.current ?? '') || 'Choose an existing school page route.') }),
  ],
})
