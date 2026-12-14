import { defineField, defineType } from 'sanity'

const categories = [
  {
    title: 'Academics & fees',
    files: [
      'Fee chart 2026–27',
      'Annual calendar 2026–27',
      'CBSE board results for Classes X and XII',
    ],
  },
  {
    title: 'Affiliation & recognition',
    files: [
      'CBSE affiliation extension letter',
      'CBSE no objection certificate',
      'State no objection certificate',
      'Self-certification proforma',
      'Society registration renewal',
      'Recognition for Classes 1 to 8',
    ],
  },
  {
    title: 'Campus & safety',
    files: [
      'Building safety certificate',
      'Fire safety NOC',
      'Drinking water and sanitation certificate',
      'Land certificate',
      'PWD certificate',
    ],
  },
  {
    title: 'Teaching staff',
    files: [
      'Primary teachers (PRT)',
      'Trained graduate teachers (TGT)',
      'Postgraduate teachers (PGT)',
    ],
  },
  {
    title: 'Committees & clubs',
    files: [
      'School management committee',
      'Parent–teacher association (PTA)',
      'Road safety club members 2023–24',
    ],
  },
]

export const documentsPage = defineType({
  name: 'documentsPage',
  title: 'Documents',
  type: 'document',
  initialValue: {
    entries: categories.flatMap(({ title, files }, group) => files.map((name, index) => ({
      _key: `pdf-${group}-${index}`, _type: 'object', name, category: title,
    }))),
  },
  fields: [
    defineField({
      name: 'entries', title: 'School documents', type: 'array',
      description: 'Upload only PDFs cleared for public access. File URLs can be public even in drafts. The 2026–27 calendar is included. Upload a replacement or delete its entry to hide it. Other entries without PDFs stay hidden. Drag to reorder and publish when ready.',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'name', title: 'Document title', type: 'string', validation: rule => rule.required() }),
          defineField({ name: 'category', type: 'string', options: { list: categories.map(item => item.title) }, validation: rule => rule.required() }),
          defineField({ name: 'pdf', title: 'Public PDF', type: 'file', options: { accept: 'application/pdf' },
            validation: rule => rule.custom(value => !value?.asset?._ref || value.asset._ref.endsWith('-pdf') || 'Choose a PDF file.') }),
        ],
        preview: {
          select: { title: 'name', category: 'category', asset: 'pdf.asset._ref', key: '_key' },
          prepare: ({ title, category, asset, key }) => ({ title, subtitle: asset || key === 'pdf-0-1' ? category : category + ' · No PDF yet' }),
        },
      }],
    }),
  ],
  preview: { prepare: () => ({ title: 'School documents' }) },
})
