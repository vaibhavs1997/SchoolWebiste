import { checkLink } from '@/lib/site-links'
import { defineField, defineType } from 'sanity'

export const contactPage = defineType({
  name: 'contactPage', title: 'Contact page', type: 'document',
  fieldsets: [
    { name: 'eyebrowSection', title: 'Page banner', options: { collapsible: true, collapsed: true } },
    { name: 'phoneSection', title: 'Contact details and visit labels', options: { collapsible: true, collapsed: true } },
    { name: 'ctaSection', title: 'Closing invitation', options: { collapsible: true, collapsed: true } },
    { name: 'seoSection', title: 'Search and sharing', options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: 'eyebrow', fieldset: 'eyebrowSection', title: 'Hero eyebrow', description: 'Small label above the contact heading.', type: 'string' }),
    defineField({ name: 'heroTitle', fieldset: 'eyebrowSection', title: 'Hero title', description: 'First part of the contact page heading.', type: 'string' }),
    defineField({ name: 'heroAccent', fieldset: 'eyebrowSection', title: 'Hero accent', description: 'Accent part of the contact page heading.', type: 'string' }),
    defineField({ name: 'heroSummary', fieldset: 'eyebrowSection', title: 'Hero summary', description: 'Short introductory text below the contact heading.', type: 'text', rows: 3 }),
    defineField({ name: 'phoneLabel', fieldset: 'phoneSection', title: 'Phone card label', description: 'Label above the phone number card.', type: 'string' }),
    defineField({ name: 'emailLabel', fieldset: 'phoneSection', title: 'Email card label', description: 'Label above the email card.', type: 'string' }),
    defineField({ name: 'directionsLabel', fieldset: 'phoneSection', title: 'Directions link label', type: 'string', description: 'The map destination comes from Site settings.' }),
    defineField({ name: 'visitLabel', fieldset: 'phoneSection', title: 'Visit card label', description: 'Label above the address card. Edit the address in Site settings.', type: 'string' }),
    defineField({ name: 'ctaLabel', fieldset: 'ctaSection', title: 'Button label', description: 'Text for the admissions enquiry button.', type: 'string' }),
    defineField({ validation: rule => rule.custom(checkLink), name: 'ctaHref', fieldset: 'ctaSection', title: 'Button link', description: 'Internal path or full URL opened by the button.', type: 'string' }),
    defineField({ name: 'seoTitle', fieldset: 'seoSection', title: 'SEO title', description: 'Optional browser and search-result title for the contact page.', type: 'string' }),
    defineField({ name: 'seoDescription', fieldset: 'seoSection', title: 'SEO description', description: 'Optional search-result summary. Aim for one clear sentence of about 150 characters.', type: 'text', rows: 3 }),
  ],
})
