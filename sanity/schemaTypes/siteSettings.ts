import { checkLink, validProfile } from '@/lib/site-links'
import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fieldsets: [
    { name: 'schoolNameSection', title: 'School identity', options: { collapsible: true, collapsed: true } },
    { name: 'announcementSection', title: 'Announcement bar', options: { collapsible: true, collapsed: true } },
    { name: 'admissionPopupSection', title: 'Admissions popup', options: { collapsible: true, collapsed: true } },
    { name: 'navigationSection', title: 'Header links', options: { collapsible: true, collapsed: true } },
    { name: 'phoneSection', title: 'Contact and location', options: { collapsible: true, collapsed: true } },
    { name: 'socialLinksSection', title: 'Social media', options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({
      name: 'admissionPopup', fieldset: 'admissionPopupSection', title: 'Admissions popup', type: 'object',
      description: 'Show the announcement when visitors load the homepage directly. It stays closed during site navigation.',
      fields: [
        defineField({ name: 'enabled', title: 'Enable popup', type: 'boolean', initialValue: false }),
        defineField({
          name: 'poster', title: 'Admissions poster', type: 'image',
          description: 'Optional. Upload the announcement artwork. The full image is shown without cropping.',
          fields: [defineField({ name: 'alt', title: 'Poster description', type: 'string', description: 'Describe the key information printed on the poster for screen readers.' })],
        }),
        defineField({ name: 'title', title: 'Heading', type: 'string', validation: rule => rule.required() }),
        defineField({ name: 'message', title: 'Admission details', type: 'text', rows: 4 }),
        defineField({ name: 'linkLabel', title: 'Button label', type: 'string' }),
        defineField({ name: 'linkHref', title: 'Button link', description: 'Use /admission or a complete https:// URL.', type: 'string', validation: rule => rule.custom(checkLink) }),
      ],
    }),
    defineField({ name: 'schoolName', fieldset: 'schoolNameSection', title: 'School name', description: 'Official school name shown in the header, footer, metadata, and accessibility labels.', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'tagline', fieldset: 'schoolNameSection', title: 'Tagline', description: 'Short phrase shown below the school name.', type: 'string' }),
    defineField({
      name: 'logo', fieldset: 'schoolNameSection', title: 'School logo', description: 'Upload the logo used in the site header and footer.', type: 'image', options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative text', description: 'Accessible description of the logo.', type: 'string', initialValue: 'G.D. International School logo' })],
    }),
    defineField({ name: 'announcement', fieldset: 'announcementSection', title: 'Admissions announcement', description: 'Short announcement shown in the top strip of every page.', type: 'string' }),
    defineField({ name: 'announcementLinkLabel', fieldset: 'announcementSection', title: 'Announcement link label', description: 'Text for the link beside the announcement.', type: 'string' }),
    defineField({ validation: rule => rule.custom(checkLink), name: 'announcementLinkHref', fieldset: 'announcementSection', title: 'Announcement link', type: 'string', description: 'Use a website path, for example /admission.' }),
    defineField({
      name: 'navigation', fieldset: 'navigationSection', title: 'Header navigation', description: 'Main menu items shown in order. Drag items to reorder them.', type: 'array', of: [{ type: 'object', fields: [
        defineField({ name: 'label', title: 'Label', description: 'Text shown in the main menu.', type: 'string', validation: (rule) => rule.required() }),
        defineField({ validation: rule => rule.required().custom(checkLink), name: 'href', title: 'Link', description: 'Internal path such as /about-us or a full https:// URL.', type: 'string' }),
      ] }],
    }),
    defineField({ name: 'phone', fieldset: 'phoneSection', title: 'Phone number', description: 'Public phone number shown in the header and contact information.', type: 'string' }),
    defineField({ name: 'email', fieldset: 'phoneSection', title: 'Email address', description: 'Public contact email. Use a valid email address.', type: 'string', validation: rule => rule.email() }),
    defineField({ name: 'addressLineOne', fieldset: 'phoneSection', title: 'Address, first line', description: 'First line of the public school address.', type: 'string' }),
    defineField({ name: 'addressLineTwo', fieldset: 'phoneSection', title: 'Address, second line', description: 'Second line of the public school address.', type: 'string' }),
    defineField({ name: 'directionsUrl', fieldset: 'phoneSection', title: 'Directions link', description: 'Full Google Maps or directions URL opened by the “Get directions” link.', type: 'url', validation: rule => rule.uri({ scheme: ['https'] }) }),
    defineField({ name: 'mapEmbedUrl', fieldset: 'phoneSection', title: 'Google Maps embed URL', description: 'Google Maps embed URL used in the footer map. Use the URL ending with output=embed.', type: 'url', validation: rule => rule.uri({ scheme: ['https'] }) }),
    defineField({
      name: 'socialLinks', fieldset: 'socialLinksSection', title: 'Social links', description: 'Optional. Only complete public profiles are shown in the footer.', type: 'array', of: [{ type: 'object', preview: {
        select: { label: 'label', platform: 'platform', href: 'href' },
        prepare: ({ label, platform, href }) => ({ title: label || platform || 'Optional social link', subtitle: href || 'No URL added' }),
      }, fields: [
        defineField({ name: 'label', title: 'Label', description: 'Name shown beside the social icon.', type: 'string' }),
        defineField({ name: 'href', title: 'URL', description: 'Full public profile URL, including https://.', type: 'url', validation: rule => rule.custom(value => !value || validProfile(value) || 'Use the complete school profile link.') }),
        defineField({ name: 'platform', title: 'Platform', description: 'Choose the icon that matches the profile URL.', type: 'string', options: { list: ['instagram', 'facebook', 'youtube', 'whatsapp'] } }),
      ] }],
    }),
  ],
})
