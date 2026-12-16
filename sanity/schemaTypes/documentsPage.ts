import { checkLink } from '@/lib/site-links'
import { defineField, defineType } from 'sanity'

// Preserve the original group indexes for existing document keys.
const documentGroups = [
  {
    files: [
      'Fee chart 2026–27',
      'Annual calendar 2026–27',
      'CBSE board results for Classes X and XII',
    ],
  },
  {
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
    files: [
      'Building safety certificate',
      'Fire safety NOC',
      'Drinking water and sanitation certificate',
      'Land certificate',
      'PWD certificate',
    ],
  },
  {
    files: [
      'Primary teachers (PRT)',
      'Trained graduate teachers (TGT)',
      'Postgraduate teachers (PGT)',
    ],
  },
  {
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
    entries: documentGroups.flatMap(({ files }, group) => files.map((name, index) => ({
      _key: `pdf-${group}-${index}`, _type: 'object', name,
    }))),
  },
  fields: [
    defineField({
      name: 'entries', title: 'School documents', type: 'array',
      description: 'Upload only PDFs cleared for public access. File URLs can be public even in drafts. The 2026–27 calendar is included. Upload a replacement or delete its entry to hide it. Other entries need a PDF or a link to appear. Drag to reorder and publish when ready.',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'name', title: 'Document title', type: 'string', validation: rule => rule.required() }),
          defineField({ name: 'category', title: 'Category (optional)', type: 'string',
            description: 'Enter a custom heading or leave blank to use General documents.' }),
          defineField({ name: 'href', title: 'Destination link (optional)', type: 'string',
            description: 'Enter a school path such as /admission or an https:// address. The title opens this link. An attached PDF remains available for download.',
            validation: rule => rule.custom(checkLink) }),
          defineField({ name: 'pdf', title: 'Public PDF', type: 'file', options: { accept: 'application/pdf' },
            validation: rule => rule.custom(value => !value?.asset?._ref || value.asset._ref.endsWith('-pdf') || 'Choose a PDF file.') }),
        ],
        preview: {
          select: { title: 'name', category: 'category', href: 'href', asset: 'pdf.asset._ref', key: '_key' },
          prepare: ({ title, category, href, asset, key }) => ({ title, subtitle: [category?.trim(), href || (!asset && key !== 'pdf-0-1' && 'Add a PDF or link')].filter(Boolean).join(' · ') }),
        },
      }],
    }),
  ],
  preview: { prepare: () => ({ title: 'School documents' }) },
})
