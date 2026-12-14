import { SchoolMedia } from '@/sanity/SchoolMedia'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { apiVersion, dataset, projectId } from '@/sanity/env'
import { schemaTypes } from '@/sanity/schemaTypes'

const singletons = new Set(['siteSettings', 'footerSettings', 'homePage', 'admissionPage', 'contactPage', 'galleryPage', 'documentsPage'])

export default defineConfig({
  name: 'gdis',
  title: 'G.D. International School CMS',
  projectId: projectId || 'your-project-id',
  dataset,
  apiVersion,
  basePath: '/studio',
  tools: [{ name: 'school-media', title: 'Import school photos', component: SchoolMedia }],
  plugins: [structureTool({
    structure: (S) => S.list().title('GDIS content').items([
      S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem().title('Footer settings').id('footerSettings').child(S.document().schemaType('footerSettings').documentId('footerSettings')),
      S.divider(),
      S.listItem().title('Home page').id('homePage').child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem().title('Admissions').id('admissionPage').child(S.document().schemaType('admissionPage').documentId('admissionPage')),
      S.listItem().title('Contact').id('contactPage').child(S.document().schemaType('contactPage').documentId('contactPage')),
      S.listItem().title('Gallery').id('galleryPage').child(S.document().schemaType('galleryPage').documentId('galleryPage')),
      S.listItem().title('Documents').id('documentsPage').child(S.document().schemaType('documentsPage').documentId('documentsPage')),
      S.documentTypeListItem('page').title('Website pages'),
      S.divider(),
      S.documentTypeListItem('notice').title('Notices, circulars & events'),
      S.documentTypeListItem('facultyMember').title('Faculty members'),
    ]),
  })],
  schema: {
    types: schemaTypes,
    templates: templates => templates.filter(template => !singletons.has(template.schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) => singletons.has(schemaType)
      ? actions.filter(({ action }) => action !== 'duplicate' && action !== 'delete')
      : actions,
  },
})
