import { homeSections } from '@/lib/home-content'
import { checkLink } from '@/lib/site-links'
import { defineField, defineType } from 'sanity'

const headingFields = [
  defineField({ name: 'label', title: 'Section label', type: 'string' }),
  defineField({ name: 'title', title: 'Heading', type: 'string' }),
  defineField({ name: 'accent', title: 'Italic heading text', type: 'string' }),
]

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [
    { name: 'layout', title: 'Layout and parent links', default: true },
    { name: 'hero', title: 'Hero and quick facts' },
    { name: 'updates', title: 'Updates and gallery' },
    { name: 'school', title: 'School and admissions' },
    { name: 'messages', title: 'Leadership' },
    { name: 'seo', title: 'Search' },
  ],
  fields: [
    defineField({
      name: 'sectionOrder', group: 'layout', title: 'Sections below the hero', type: 'array',
      description: 'Drag sections into order. Remove a section to hide it without losing its content. An unset list uses the default order.',
      initialValue: Object.keys(homeSections),
      of: [{ type: 'string', options: { list: Object.entries(homeSections).map(([value, title]) => ({ value, title })) } }],
      validation: rule => rule.unique().min(1),
    }),
    defineField({ name: 'parentLabel', group: 'layout', title: 'Quick links heading', type: 'string' }),
    defineField({
      name: 'parentLinks', group: 'layout', title: 'Parent quick links', type: 'array',
      description: 'Add up to four shortcuts. Phone and directions follow Site settings. Hide this section through the section list.',
      validation: rule => rule.min(1).max(4),
      of: [{ type: 'object', fields: [
        defineField({ name: 'label', title: 'Link text', type: 'string', validation: rule => rule.required().max(48) }),
        defineField({
          name: 'action', title: 'Action', type: 'string', initialValue: 'page', validation: rule => rule.required(),
          options: { list: [
            { title: 'Open a page', value: 'page' }, { title: 'Call school', value: 'call' },
            { title: 'Open directions', value: 'directions' },
          ] },
        }),
        defineField({
          name: 'href', title: 'Page path or HTTPS address', type: 'string', hidden: ({ parent }) => parent?.action !== 'page',
          validation: rule => rule.custom((value, context) =>
            (context.parent as { action?: string })?.action !== 'page' || (value ? checkLink(value) : 'Enter a page such as /notices.')),
        }),
      ], preview: { select: { title: 'label', subtitle: 'action' } } }],
    }),
    defineField({ name: 'scrollLabel', group: 'hero', title: 'Desktop scroll hint', type: 'string' }),
    defineField({ name: 'explore', group: 'school', title: 'Explore heading and links', type: 'object', fields: [
      ...headingFields,
      defineField({ name: 'linkLabel', title: 'Card link text', type: 'string' }),
    ] }),
    defineField({ name: 'admissions', group: 'school', title: 'Admissions invitation', type: 'object', fields: [
      ...headingFields,
      defineField({ name: 'body', title: 'Invitation', type: 'text', rows: 3 }),
      defineField({ name: 'buttonLabel', title: 'Button text', type: 'string' }),
      defineField({ name: 'href', title: 'Button destination', type: 'string', validation: rule => rule.custom(checkLink) }),
    ] }),
    defineField({ name: 'readLabel', group: 'messages', title: 'Expand message text', type: 'string' }),
    defineField({ name: 'closeLabel', group: 'messages', title: 'Collapse message text', type: 'string' }),
    defineField({ name: 'seoTitle', group: 'seo', title: 'SEO title', description: 'Optional browser and search-result title for the homepage.', type: 'string' }),
    defineField({ name: 'seoDescription', group: 'seo', title: 'SEO description', description: 'Optional search-result summary. Aim for one clear sentence of about 150 characters.', type: 'text', rows: 3 }),
    defineField({ name: 'heroEyebrow', group: 'hero', title: 'Hero label', description: 'Small label shown above the main homepage hero heading.', type: 'string' }),
    defineField({
      name: 'heroSlides', group: 'hero', title: 'Hero slides', description: 'Upload 1–5 images in order. Only the first slide shows the welcome text, buttons and facts. All later slides show the full photo.', type: 'array', validation: (rule) => rule.min(1).max(5).custom(slides => !slides?.length || Boolean((slides[0] as { heading?: string })?.heading?.trim()) || 'Enter a heading on the first slide.'), of: [{ type: 'object', fields: [
        defineField({
          name: 'image', title: 'Background image', description: 'Upload a wide, high-quality image. Use the hotspot to choose the important area.', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required(),
          fields: [defineField({ name: 'alt', title: 'Alternative text', type: 'string', description: 'Describe the image for screen-reader users.' })],
        }),
        defineField({ name: 'heading', title: 'Heading', description: 'Required and displayed only on the first slide.', type: 'text', rows: 2 }),
        defineField({ name: 'description', title: 'Description', description: 'Displayed only on the first slide.', type: 'text', rows: 3 }),
      ] }],
    }),
    defineField({ name: 'primaryCtaLabel', group: 'hero', title: 'Primary button label', description: 'Text for the bright primary button in the hero.', type: 'string' }),
    defineField({ validation: rule => rule.custom(checkLink), name: 'primaryCtaHref', group: 'hero', title: 'Primary button link', description: 'Internal path such as /admission, or a full https:// URL.', type: 'string' }),
    defineField({ name: 'secondaryCtaLabel', group: 'hero', title: 'Secondary button label', description: 'Text for the secondary text link in the hero.', type: 'string' }),
    defineField({ validation: rule => rule.custom(checkLink), name: 'secondaryCtaHref', group: 'hero', title: 'Secondary button link', description: 'Internal path such as /about-us, or a full https:// URL.', type: 'string' }),
    defineField({
      name: 'heroStats', group: 'hero', title: 'Hero highlight items', description: 'Small facts shown at the bottom of every hero image. Add up to three.', type: 'array', validation: (rule) => rule.max(3), of: [{ type: 'object', fields: [
        defineField({ name: 'label', title: 'Label', description: 'Short highlighted fact, for example “Since 2020”.', type: 'string', validation: (rule) => rule.required() }),
        defineField({ name: 'value', title: 'Supporting text', description: 'Additional explanation shown below the label.', type: 'string' }),
      ] }],
    }),
    defineField({ name: 'leadership', group: 'messages', title: 'Leadership message', description: 'Content for the founder/director message section.', type: 'object', fields: [
      defineField({ name: 'summary', title: 'Short introduction', type: 'text', rows: 3, description: 'Shown above the expandable full message.', validation: rule => rule.max(280) }),
      defineField({ name: 'label', title: 'Section label', description: 'Small label above the section heading.', type: 'string' }),
      defineField({ name: 'title', title: 'Title', description: 'Main heading before the accent title.', type: 'string' }),
      defineField({ name: 'accent', title: 'Accent title', description: 'Heading text displayed in the accent style.', type: 'string' }),
      defineField({ name: 'image', title: 'Portrait', description: 'Portrait or leadership image for this section.', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alternative text', description: 'Describe the image for visitors using screen readers.', type: 'string' })] }),
      defineField({ name: 'paragraphs', title: 'Message paragraphs', description: 'Add one paragraph per item. Keep paragraphs readable on mobile.', type: 'array', of: [{ type: 'text', rows: 5 }] }),
      defineField({ name: 'signoff', title: 'Sign-off', description: 'Closing phrase before the person’s name.', type: 'string' }),
      defineField({ name: 'name', title: 'Name', description: 'Name displayed below the message.', type: 'string' }),
      defineField({ name: 'role', title: 'Role', description: 'Role or designation displayed below the name.', type: 'string' }),
    ] }),
    defineField({ name: 'principal', group: 'messages', title: 'Principal message', description: 'Content for the principal’s message section.', type: 'object', fields: [
      defineField({ name: 'summary', title: 'Short introduction', type: 'text', rows: 3, description: 'Shown above the expandable full message.', validation: rule => rule.max(280) }),
      defineField({ name: 'label', title: 'Section label', description: 'Small label above the section heading.', type: 'string' }),
      defineField({ name: 'title', title: 'Title', description: 'Main heading before the accent title.', type: 'string' }),
      defineField({ name: 'accent', title: 'Accent title', description: 'Heading text displayed in the accent style.', type: 'string' }),
      defineField({ name: 'mission', title: 'Mission statement', description: 'Short statement displayed prominently near the top.', type: 'text', rows: 3 }),
      defineField({ name: 'quoteLead', title: 'Quote lead-in', description: 'Short word or phrase shown immediately before the quote.', type: 'string' }),
      defineField({ name: 'quote', title: 'Quote', description: 'Principal quote shown in large type.', type: 'text', rows: 4 }),
      defineField({ name: 'image', title: 'Portrait', description: 'Principal portrait or related image.', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alternative text', description: 'Describe the image for visitors using screen readers.', type: 'string' })] }),
      defineField({ name: 'leftParagraphs', title: 'Opening paragraphs', description: 'The first part of the expanded message.', type: 'array', of: [{ type: 'text', rows: 4 }] }),
      defineField({ name: 'rightParagraphs', title: 'Remaining paragraphs', description: 'These follow the opening paragraphs in the expanded message.', type: 'array', of: [{ type: 'text', rows: 4 }] }),
      defineField({ name: 'signoff', title: 'Sign-off', description: 'Closing phrase before the principal’s name.', type: 'string' }),
      defineField({ name: 'name', title: 'Name', description: 'Principal’s name.', type: 'string' }),
      defineField({ name: 'qualifications', title: 'Qualifications', description: 'Degrees or qualifications shown below the name.', type: 'string' }),
    ] }),
    defineField({ name: 'notice', group: 'updates', title: 'Notice panel labels', description: 'Publish updates under Notices, circulars & events.', type: 'object', fields: [
      defineField({ name: 'label', title: 'Section heading', type: 'string' }),
      defineField({ name: 'noticesTab', title: 'Notices tab', type: 'string' }),
      defineField({ name: 'eventsTab', title: 'Events tab', type: 'string' }),
      defineField({ name: 'emptyNotices', title: 'No notices message', type: 'string' }),
      defineField({ name: 'emptyEvents', title: 'No events message', type: 'string' }),
      defineField({ name: 'unavailable', title: 'Loading failure message', type: 'string' }),
      defineField({ name: 'downloadLabel', title: 'Download link', type: 'string' }),
      defineField({ name: 'dateLabel', title: 'Event date label', type: 'string' }),
      defineField({ name: 'publishedLabel', title: 'Publication date label', type: 'string' }),
      defineField({ name: 'viewMoreLabel', title: 'View more label', description: 'Text for the link below the notice.', type: 'string' }),
    ] }),
    defineField({ name: 'community', group: 'updates', title: 'Community feature', description: 'Image, heading and carousel content for the community panel.', type: 'object', fields: [
      defineField({ name: 'image', title: 'Image', description: 'Fallback or feature image for the community panel.', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Alternative text', description: 'Describe the image for screen readers.', type: 'string' })] }),
      defineField({ name: 'title', title: 'Title', description: 'Community panel heading.', type: 'string' }),
      defineField({ name: 'subtitle', title: 'Subtitle', description: 'Short supporting line below the heading.', type: 'string' }),
      defineField({ name: 'gallery', title: 'Community carousel images', description: 'Upload and reorder the images shown in the community carousel. Add a useful alt text and optional caption to every slide.', type: 'array', validation: (rule) => rule.min(1).max(12), of: [{ type: 'object', fields: [
        defineField({ name: 'image', title: 'Image', description: 'Image for this carousel slide.', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required(), fields: [defineField({ name: 'alt', title: 'Alternative text', description: 'Describe what the image shows for screen-reader users.', type: 'string', validation: (rule) => rule.required() })] }),
        defineField({ name: 'caption', title: 'Caption', description: 'Optional short caption displayed with or near this slide.', type: 'string' }),
      ] }] }),
    ] }),
    defineField({ name: 'viewpoint', group: 'school', title: 'School introduction', description: 'Introduce the school and its approach to learning.', type: 'object', fields: [
      defineField({ name: 'label', title: 'Section label', description: 'Small label above the section heading.', type: 'string' }),
      defineField({ name: 'title', title: 'Title', description: 'Main heading before the accent text.', type: 'string' }),
      defineField({ name: 'accent', title: 'Accent title', description: 'Heading text displayed in the accent style.', type: 'string' }),
      defineField({ name: 'lead', title: 'Lead paragraph', description: 'Opening statement displayed with emphasis.', type: 'text', rows: 3 }),
      defineField({ name: 'body', title: 'Body paragraph', description: 'Supporting explanation for the section.', type: 'text', rows: 4 }),
      defineField({ name: 'activities', title: 'Beyond the classroom', type: 'text', rows: 4 }),
    ] }),
    defineField({ name: 'highlights', group: 'school', title: 'Explore cards', description: 'Cards linking visitors to key areas of the website. Keep link paths valid.', type: 'array', of: [{ type: 'object', fields: [
      defineField({ name: 'title', title: 'Title', description: 'Card heading.', type: 'string', validation: (rule) => rule.required() }),
      defineField({ name: 'body', title: 'Description', description: 'One or two sentences explaining the destination.', type: 'text', rows: 3 }),
      defineField({ validation: rule => rule.required().custom(checkLink), name: 'href', title: 'Link', description: 'Internal path such as /faculty or /admission.', type: 'string' }),
    ] }] }),
  ],
})
