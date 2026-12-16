import { pageId } from '@/sanity/lib/page-id'
import { SchoolMedia } from '@/sanity/SchoolMedia'
import { defineConfig } from 'sanity'
import { structureTool, type StructureResolver } from 'sanity/structure'
import { apiVersion, dataset, projectId } from '@/sanity/env'
import { schemaTypes } from '@/sanity/schemaTypes'

const singletons = new Set(['siteSettings', 'footerSettings', 'homePage', 'admissionPage', 'contactPage', 'galleryPage', 'documentsPage', 'testimonials'])

const routes = [
  ['about-us', 'About us'],
  ['faculty', 'Faculty'],
  ['student', 'Student life'],
  ['facilities', 'Facilities'],
  ['entrance-exam', 'Entrance exam'],
]

const structure: StructureResolver = (S, context) => {
  const single = (id: string, title: string) => S.listItem().id(id).title(title)
    .child(S.document().title(title).schemaType(id).documentId(id))

  const pages = routes.map(([slug, title]) =>
    S.listItem().id(slug).title(title).child(async () => {
      // Preserve pages created with arbitrary IDs before the page menu existed.
      const client = context.getClient({ apiVersion }).withConfig({ useCdn: false, perspective: 'raw' })
      return S.document().schemaType('page').title(title)
        .documentId(await pageId(client, slug))
        .initialValueTemplate('school-page', { slug, title })
    }),
  )

  return S.list().title('Website pages').items([
    single('homePage', 'Home page'),
    single('admissionPage', 'Admissions'),
    ...pages,
    single('galleryPage', 'Gallery'),
    single('documentsPage', 'Documents'),
    single('contactPage', 'Contact'),
    S.documentTypeListItem('notice').title('Notices and events'),
    S.divider(),
    S.documentTypeListItem('facultyMember').title('Faculty members'),
    single('testimonials', 'Testimonials'),
    S.listItem().id('shared').title('Site-wide settings').child(
      S.list().title('Site-wide settings').items([
        single('siteSettings', 'Header and school details'),
        single('footerSettings', 'Footer'),
      ]),
    ),
  ])
}

export default defineConfig({
  name: 'gdis',
  title: 'G.D. International School CMS',
  projectId: projectId || 'your-project-id',
  dataset,
  apiVersion,
  basePath: '/studio',
  tools: [{ name: 'school-media', title: 'Import school photos', component: SchoolMedia }],
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: templates => [
      ...templates.filter(template => !singletons.has(template.schemaType) && template.schemaType !== 'page'),
      {
        id: 'school-page', title: 'School page', schemaType: 'page',
        parameters: [{ name: 'slug', type: 'string' }, { name: 'title', type: 'string' }],
        value: ({ slug, title }: { slug: string; title: string }) => ({ title, slug: { _type: 'slug', current: slug } }),
      },
    ],
  },
  document: {
    newDocumentOptions: options => options.filter(option => option.templateId !== 'school-page'),
    actions: (actions, { schemaType }) => singletons.has(schemaType)
      ? actions.filter(({ action }) => action !== 'duplicate' && action !== 'delete')
      : actions,
  },
})
