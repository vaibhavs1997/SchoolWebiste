import { defineField, defineType } from 'sanity'

export const testimonials = defineType({
  name: 'testimonials',
  type: 'document',
  title: 'Testimonials',
  fields: [
    defineField({
      name: 'quotes', title: 'Testimonials', type: 'array',
      description: 'Shown above the footer on every public page. Add only quotes and names approved for publication. Drag to reorder. The first entry appears first.',
      of: [{
        type: 'object', title: 'Testimonial',
        fields: [
          defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 5,
            validation: rule => rule.required().max(600) }),
          defineField({ name: 'author', title: 'Display name', type: 'string',
            description: 'Use a name, initials or a description such as “Parent of a Class 5 student”.',
            validation: rule => rule.required().max(100) }),
          defineField({ name: 'role', title: 'Role or class (optional)', type: 'string' }),
        ],
        preview: { select: { title: 'author', subtitle: 'quote' } },
      }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Testimonials' }) },
})
