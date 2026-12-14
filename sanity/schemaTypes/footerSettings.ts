import { checkLink } from '@/lib/site-links'
import { defineField, defineType } from 'sanity'

const linkFields = [
  defineField({ name: 'label', validation: rule => rule.required(), title: 'Link label', type: 'string', description: 'Short text visitors will see in the footer.' }),
  defineField({ validation: rule => rule.required().custom(checkLink), name: 'href', title: 'Destination', type: 'string', description: 'Use an internal path such as /admission or a full URL.' }),
]

export const footerSettings = defineType({
  name: 'footerSettings',
  title: 'Footer settings',
  type: 'document',
  fieldsets: [
    { name: 'identity', title: 'Footer identity', description: 'Edit the motto here. Manage the logo and name in Site settings.', options: { collapsible: true, collapsed: false } },
    { name: 'linkColumns', title: 'Footer link columns', description: 'Manage the two groups of navigation links shown in the footer.', options: { collapsible: true, collapsed: false } },
    { name: 'social', title: 'Social links', description: 'Manage profiles in Site settings.', options: { collapsible: true, collapsed: false } },
    { name: 'visit', title: 'Visit us details', description: 'Edit the address and map in Site settings.', options: { collapsible: true, collapsed: false } },
    { name: 'bottomBar', title: 'Bottom bar', description: 'Edit the small copyright and closing message at the bottom of the footer.', options: { collapsible: true, collapsed: false } },
  ],
  fields: [
    defineField({ name: 'motto', title: 'Footer motto', type: 'text', rows: 3, fieldset: 'identity', description: 'The larger statement shown below the school identity.' }),
    defineField({ name: 'exploreTitle', title: 'First link-column heading', type: 'string', fieldset: 'linkColumns', initialValue: 'Explore', description: 'Heading above the first group of links.' }),
    defineField({ name: 'exploreLinks', title: 'First link column', type: 'array', fieldset: 'linkColumns', description: 'Add, remove, or reorder links in the first footer column.', of: [{ type: 'object', fields: linkFields }] }),
    defineField({ name: 'resourcesTitle', title: 'Second link-column heading', type: 'string', fieldset: 'linkColumns', initialValue: 'Resources', description: 'Heading above the second group of links.' }),
    defineField({ name: 'resourceLinks', title: 'Second link column', type: 'array', fieldset: 'linkColumns', description: 'Add, remove, or reorder links in the second footer column.', of: [{ type: 'object', fields: linkFields }] }),
    defineField({ name: 'socialTitle', title: 'Social-column heading', type: 'string', fieldset: 'social', initialValue: 'Follow along' }),
    defineField({ name: 'visitTitle', title: 'Visit-column heading', type: 'string', fieldset: 'visit', initialValue: 'Visit us' }),
    defineField({ name: 'directionsLabel', title: 'Directions link label', type: 'string', fieldset: 'visit', initialValue: 'Get directions', description: 'Text for the link that opens the map directions.' }),
    defineField({ name: 'copyrightTemplate', title: 'Copyright text', type: 'string', fieldset: 'bottomBar', initialValue: '{year} {schoolName}. All rights reserved.', description: 'Use {year} and {schoolName} as placeholders; they are filled automatically.' }),
    defineField({ name: 'closingMessage', title: 'Closing message', type: 'string', fieldset: 'bottomBar', initialValue: 'Made for curious minds', description: 'Short message shown on the right side of the bottom bar.' }),
  ],
})
