import { defineField, defineType } from 'sanity'

export const notice = defineType({
  name: 'notice',
  title: 'Notice, circular or event',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', description: 'Short headline for the notice or event.', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'category', title: 'Category', description: 'Circulars appear alongside notices. Events use the Events tab.', type: 'string', options: { list: ['Notice', 'Circular', 'Event'] }, initialValue: 'Notice', validation: rule => rule.required() }),
    defineField({ name: 'summary', title: 'Summary', description: 'Short text used in cards and the homepage preview.', type: 'text', rows: 4, validation: rule => rule.required().max(350) }),
    defineField({ name: 'body', title: 'Full notice', description: 'Complete rich-text content for the detail view.', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'eventDate', title: 'Event or notice date', description: 'Date associated with the event or notice.', type: 'date', validation: rule => rule.custom((date, context) => context.document?.category !== 'Event' || !!date || 'Enter the event date.') }),
    defineField({ name: 'attachment', title: 'Attachment', description: 'Optional file visitors may download, such as a circular or schedule.', type: 'file' }),
    defineField({ name: 'publishedAt', title: 'Publish date', description: 'Appears on the website from this time. Publish the document to schedule it.', type: 'datetime', validation: rule => rule.required(), initialValue: () => new Date().toISOString() }),
    defineField({
      name: 'expiresAt', title: 'Hide after', type: 'datetime',
      description: 'Optional. Events disappear after the event day in India by default. Set this for time-limited notices.',
      validation: rule => rule.custom((value, context) => {
        const start = context.document?.publishedAt
        return !value || typeof start !== 'string' || Date.parse(value) > Date.parse(start) || 'Expiry must be later than publication.'
      }),
    }),
    defineField({ name: 'featured', title: 'Show on home page', description: 'Prioritise this update in its homepage tab. The newest featured update wins.', type: 'boolean', initialValue: false }),
  ],
  orderings: [{ title: 'Newest first', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
})
