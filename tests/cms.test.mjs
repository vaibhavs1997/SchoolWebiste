import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup as renderReactMarkup } from 'react-dom/server'
import { createElement } from 'react'
import routerContext from 'next/dist/shared/lib/app-router-context.shared-runtime.js'
import ts from 'typescript'
import { registerHooks } from 'node:module'
import { evaluate, parse } from 'groq-js'
import { createSchema } from 'sanity'

function renderToStaticMarkup(element) {
  return renderReactMarkup(createElement(routerContext.AppRouterContext.Provider, { value: {} }, element))
}

// Resolve the application alias in Node's built-in TypeScript runner.
registerHooks({
  load(url, context, next) {
    // Node's native ESM loader wraps the CommonJS image component one extra time.
    if (url.endsWith('/next/image.js?esm')) return {
      format: 'module', shortCircuit: true, source: "import image from './image.js'; export default image.default",
    }
    if (!url.endsWith('.tsx')) return next(url, context)
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), 'utf8'), {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    })
    return { format: 'module', shortCircuit: true, source: outputText }
  },
  resolve(specifier, context, next) {
    if (specifier === 'next/link') return next('next/link.js', context)
    if (specifier === 'next/navigation') return next('next/navigation.js', context)
    if (specifier === 'next/image') return next('next/image.js?esm', context)
    if (specifier.startsWith('@/components/')) return next(new URL('../' + specifier.slice(2) + '.tsx', import.meta.url).href, context)
    if (!specifier.startsWith('@/')) return next(specifier, context)
    return next(new URL('../' + specifier.slice(2) + '.ts', import.meta.url).href, context)
  },
})

// Standalone server rendering runs outside the Next build and its image config.
process.env.NODE_ENV = 'test'
process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = 'test'
const { sanityClient } = await import('../sanity/lib/client.ts')
const cms = await import('../sanity/lib/queries.ts')
const { isActive, downloadUrl } = await import('../lib/notices.ts')
const { browseUpdates } = await import('../lib/notices.ts')
const { validLink } = await import('../lib/site-links.ts')
const { marketingPages } = await import('../lib/site-content.ts')
const { schemaTypes } = await import('../sanity/schemaTypes/index.ts')

function fixture(dataset) {
  sanityClient.fetch = async (query, params) => {
    const result = await evaluate(parse(query), { dataset, params })
    return result.get()
  }
}

test('Studio schemas compile and shared details have one owner', () => {
  const schema = createSchema({ name: 'school', types: schemaTypes })
  const errors = schema._validation.flatMap(issue => issue.problems.filter(p => p.severity === 'error'))
  assert.deepEqual(errors, [])
  assert.ok(schema.get('notice').fields.some(field => field.name === 'expiresAt'))
  assert.ok(!schema.get('footerSettings').fields.some(field => field.name === 'schoolName'))
})

test('page menu resolves existing publications, drafts and new routes', async () => {
  const { pageId } = await import('../sanity/lib/page-id.ts')
  const doc = (_id, current) => ({ _id, _type: 'page', slug: { current } })
  fixture([doc('drafts.old', 'about-us'), doc('live', 'about-us'), doc('drafts.original', 'student'),
    doc('versions.future.facilities', 'facilities')])
  assert.equal(await pageId(sanityClient, 'about-us'), 'live')
  assert.equal(await pageId(sanityClient, 'student'), 'original')
  assert.equal(await pageId(sanityClient, 'facilities'), 'page-facilities')
})

test('page editors group every field into expandable sections', () => {
  for (const name of ['homePage', 'page', 'contactPage', 'admissionPage', 'galleryPage', 'siteSettings']) {
    const type = schemaTypes.find(item => item.name === name)
    for (const field of type.fields) {
      const section = field.fieldset ? type.fieldsets.find(set => set.name === field.fieldset) : field
      assert.ok(section?.options?.collapsible, name + '.' + field.name)
    }
  }
})

test('legacy documents work until fixed IDs are published', async () => {
  for (const [type, load] of [['admissionPage', cms.getAdmissionContent], ['contactPage', cms.getContactContent]]) {
    const docs = [{ _id: 'legacy', _type: type, heroTitle: 'Legacy', _updatedAt: '2030-01-01' }]
    fixture(docs)
    assert.equal((await load()).heroTitle, 'Legacy')
    docs.push({ _id: type, _type: type, heroTitle: 'Current', _updatedAt: '2025-01-01' })
    assert.equal((await load()).heroTitle, 'Current')
  }
})

test('incomplete sections, image references, invalid buttons and cards use safe defaults', async () => {
  fixture([{ _id: 'homePage', leadership: { name: 'Director', paragraphs: null },
    principal: { leftParagraphs: [null, 'Good'], rightParagraphs: [] },
    community: { gallery: [{}] }, heroSlides: [{}], highlights: [{ href: '/missing' }],
    primaryCtaHref: '/broken' },
    { _type: 'page', slug: { current: 'faculty' }, cards: [null, {}, { title: 'Kept' }] },
    { _type: 'facultyMember', name: 'Incomplete' },
    { _type: 'admissionPage', steps: [{}] }])
  const home = await cms.getHomeContent()
  assert.equal(home.leadership.name, 'Director')
  assert.ok(home.leadership.paragraphs.length)
  assert.deepEqual(home.principal.leftParagraphs, ['Good'])
  assert.ok(home.principal.rightParagraphs.length)
  assert.ok(home.community.gallery[0].image && home.heroSlides[0].image)
  assert.equal(home.primaryCtaHref, '/admission')
  assert.ok(home.highlights.every(item => validLink(item.href)))
  assert.deepEqual((await cms.getCmsPage('faculty', marketingPages.faculty)).cards, [{ title: 'Kept' }])
  assert.deepEqual(await cms.getFacultyMembers(), [])
  assert.ok((await cms.getAdmissionContent()).steps[0].title)
})

test('header, contact and footer share identity, address and working links', async () => {
  fixture([{ _id: 'siteSettings', schoolName: 'Test', addressLineOne: 'Shared address',
    navigation: [{ label: 'Missing', href: '/wrong' }, { label: 'OK', href: '/notices' }] },
    { _id: 'footerSettings', schoolName: 'Old', addressLineOne: 'Old', resourceLinks: [{}] }])
  const { settings, footerSettings } = await cms.getSettings()
  assert.equal(footerSettings.schoolName, 'Test')
  assert.equal(footerSettings.socialLinks.find(link => link.platform === 'instagram')?.href, 'https://www.instagram.com/gdisaliganj2020/')
  assert.equal(footerSettings.addressLineOne, settings.addressLineOne)
  assert.deepEqual(settings.navigation.map(item => item.href), ['/notices', '/documents'])
  assert.ok(footerSettings.resourceLinks.some(link => link.href === '/notices'))
  for (const link of ['/student#gallery', '/about-us#documents', '//other.example', 'javascript:void(0)']) {
    assert.equal(validLink(link), false)
  }
})

test('scheduled publication, expiry boundaries and end of event day in India', () => {
  const event = { title: 'Meet', category: 'Event', publishedAt: '2026-02-01', eventDate: '2026-02-08' }
  assert.equal(isActive(event, Date.parse('2026-01-31')), false)
  assert.equal(isActive(event, Date.parse('2026-02-08T18:29:59Z')), true)
  assert.equal(isActive(event, Date.parse('2026-02-08T18:30:00Z')), false)
  assert.equal(isActive({ ...event, expiresAt: '2026-02-05' }, Date.parse('2026-02-05')), false)
})

test('archive browsing filters, sorts, searches and paginates without deleting entries', () => {
  const now = Date.parse('2026-06-15T12:00:00Z')
  const items = Array.from({ length: 23 }, (_, index) => ({
    _id: String(index), title: 'Circular ' + index, category: 'Circular',
    publishedAt: '2026-01-01', expiresAt: '2026-05-01',
  }))
  const result = browseUpdates(items, 'notices', { view: 'past', page: '3' }, now)
  assert.equal(result.items.length, 3)
  assert.equal(result.pages, 3)
  assert.equal(browseUpdates(items, 'notices', { view: 'past', q: 'Circular 22' }, now).total, 1)
  assert.equal(browseUpdates(items, 'notices', {}, now).total, 0)
  assert.equal(browseUpdates(items, 'notices', { view: 'past', entry: '22' }, now).page, 3)
  const event = { ...items[0], category: 'Event', eventDate: '2026-06-01', expiresAt: '2027-01-01' }
  assert.equal(browseUpdates([event], 'events', { view: 'past' }, now).total, 1)
})

test('notice feed preserves archived updates and resolves file references', async () => {
  const item = { _type: 'notice', _id: 'active', title: 'Exam', publishedAt: '2020-01-01',
    body: [{ _type: 'block', children: [], markDefs: [] }], attachment: { asset: { _ref: 'file' } } }
  fixture([item, { ...item, _id: 'old', expiresAt: '2021-01-01' },
    { ...item, _id: 'future', publishedAt: '2099-01-01' },
    { _id: 'file', url: 'https://cdn.sanity.io/files/test/production/sample.pdf', originalFilename: 'Exam dates.pdf' }])
  const items = await cms.getNotices()
  assert.deepEqual(items.map(i => i._id).sort(), ['active', 'old'])
  assert.deepEqual(items[0].body, item.body)
  assert.equal(new URL(downloadUrl(items[0].attachment)).searchParams.get('dl'), 'Exam dates.pdf')
  assert.equal((await cms.getNotices(true))[0].body, undefined)
})

test('published events remain available on the events page after the event date', async () => {
  fixture([{ _id: 'past-event', _type: 'notice', title: 'School exhibition', category: 'Event',
    summary: 'Student projects', publishedAt: '2020-01-01', eventDate: '2020-01-10' }])
  const { default: NoticesPage } = await import('../app/(site)/notices/page.tsx')
  assert.match(renderToStaticMarkup(await NoticesPage({ searchParams: Promise.resolve({ tab: 'events', view: 'past' }) })), /id="past-event"/)
  const { default: EventsPage } = await import('../app/(site)/events/page.tsx')
  await assert.rejects(EventsPage({ searchParams: Promise.resolve({ view: 'past' }) }),
    error => error.digest?.includes('/notices?tab=events&view=past'))
  assert.deepEqual(await cms.getNotices(true), [])
})

test('notice page renders current circulars, body, stable anchor and named download', async () => {
  const { default: NoticesPage } = await import('../app/(site)/notices/page.tsx')
  const circular = {
    _id: 'circular-1', _type: 'notice', category: 'Circular', publishedAt: '2025-01-02',
    title: 'Holiday dates', summary: 'Calendar update', attachment: { asset: { _ref: 'attachment' } },
    body: [{ _type: 'block', _key: 'a', style: 'normal', markDefs: [],
      children: [{ _type: 'span', _key: 'b', marks: ['strong'], text: 'Term dates' }] }],
  }
  fixture([circular, { ...circular, _id: 'expired', title: 'Old update', expiresAt: '2025-01-03' },
    { _id: 'attachment', url: 'https://cdn.sanity.io/files/test/production/dates.pdf', originalFilename: 'calendar.pdf' }])
  const html = renderToStaticMarkup(await NoticesPage())
  assert.match(html, /id="circular-1"/)
  assert.match(html, /<strong>Term dates<\/strong>/)
  assert.match(html, /dates.pdf"/)
  assert.doesNotMatch(html, /Old update/)
})

test('empty notice board directs families to the office and school resources', async () => {
  fixture([])
  const { default: NoticesPage } = await import('../app/(site)/notices/page.tsx')
  const html = renderToStaticMarkup(await NoticesPage())
  assert.match(html, /No current notices or events/)
  for (const path of ['/contact', '/documents', '/admission', '/entrance-exam']) {
    assert.ok(html.includes(`href="${path}"`))
  }
})

test('CMS outage returns page fallbacks and a distinct unavailable feed', async t => {
  t.mock.method(console, 'error', () => {})
  sanityClient.fetch = async () => { throw new Error('Offline') }
  assert.ok((await cms.getHomeContent()).heroSlides.length)
  assert.equal(await cms.getNotices(), null)
})

test('homepage defaults prioritise parent actions and updates with both messages accessible', async () => {
  fixture([])
  const { default: renderHome } = await import('../app/(site)/page.tsx')
  const html = renderToStaticMarkup(await renderHome())
  assert.deepEqual([...html.matchAll(/data-section="(\w+)"/g)].map(m => m[1]),
    ['shortcuts', 'messages', 'updates', 'viewpoint', 'explore', 'admissions'])
  assert.match(html, /Hatsari Road in Aliganj/)
  assert.match(html, /planning a rangoli design/)
  assert.equal(html.match(/<details/g).length, 2)
  assert.match(html, /href="\/notices"/)
  assert.match(html, /Explore admissions/)
})

test('editable homepage order, hidden sections, shared shortcuts and partial custom content', async () => {
  fixture([
    { _id: 'siteSettings', phone: '+91 123 456', directionsUrl: 'https://example.org/map' },
    { _id: 'homePage', sectionOrder: ['admissions', 'missing', 'shortcuts', 'shortcuts', 'messages'],
      parentLabel: 'Family resources', parentLinks: [
        { action: 'page', label: 'Bad link', href: '/missing' }, { action: 'call', label: 'Call us' },
        { action: 'page', label: 'Our team', href: '/faculty' }, { action: 'directions', label: 'Visit' },
      ],
      admissions: { title: 'Open morning', href: '/invalid' },
      leadership: { summary: 'An introduction', paragraphs: ['Full message'] },
      readLabel: 'Read on', closeLabel: 'Collapse',
    },
  ])
  const { default: renderHome } = await import('../app/(site)/page.tsx')
  const html = renderToStaticMarkup(await renderHome())
  assert.deepEqual([...html.matchAll(/data-section="(\w+)"/g)].map(m => m[1]), ['admissions', 'shortcuts', 'messages'])
  for (const text of ['tel:+91123456', 'https://example.org/map', 'Family resources', 'Our team',
    'Open morning', 'An introduction', 'Full message', 'Read on', 'Collapse']) assert.ok(html.includes(text), text)
  assert.doesNotMatch(html, /Bad link|\/invalid|School updates/)
  assert.equal((await cms.getHomeContent()).admissions.href, '/contact')
})

test('homepage preserves editable labels, uses the gallery fallback and ignores unusable lists', async () => {
  fixture([{ _id: 'homePage', sectionOrder: ['broken'], parentLinks: [{}],
    notice: { eventsTab: 'Calendar' }, explore: { linkLabel: 'Learn more' },
    community: { image: { asset: { _ref: 'cover' }, alt: 'Library' } } },
    { _id: 'cover', url: 'https://cdn.sanity.io/images/test/production/library.jpg' }])
  const home = await cms.getHomeContent()
  assert.equal(home.sectionOrder[0], 'shortcuts')
  assert.equal(home.parentLinks.length, 4)
  assert.equal(home.explore.linkLabel, 'Learn more')
  assert.equal(home.notice.eventsTab, 'Calendar')
  assert.equal(home.community.gallery[0].alt, 'Library')
})

test('facilities accepts ordered CMS cards, images and replaceable public documents', async () => {
  const page = { _type: 'page', slug: { current: 'facilities' }, heroTitle: 'Our grounds',
    cards: [{ title: 'Science', image: { asset: { _ref: 'photo' }, alt: 'Experiment' } }, { title: 'Computing' }],
    resources: [{ label: 'Plan', file: { asset: { _ref: 'plan' } } }, { label: 'Invalid', href: '/mystery' }] }
  fixture([page, { _id: 'photo', url: 'https://cdn.sanity.io/images/test/production/lab.jpg' },
    { _id: 'plan', url: 'https://cdn.sanity.io/files/test/production/plan.pdf' }])
  const content = await cms.getCmsPage('facilities', marketingPages.facilities)
  assert.equal(content.heroTitle, 'Our grounds')
  assert.deepEqual(content.cards.map(item => item.title), ['Science', 'Computing'])
  assert.equal(content.cards[0].image.alt, 'Experiment')
  assert.deepEqual(content.resources, [{ label: 'Plan', href: 'https://cdn.sanity.io/files/test/production/plan.pdf' }])
  page.hideResources = true
  assert.deepEqual((await cms.getCmsPage('facilities', marketingPages.facilities)).resources, [])
  assert.ok(validLink('/gallery') && validLink('/facilities'))
})

test('gallery uses published hero assets until a gallery exists, including an intentionally empty gallery', async () => {
  const docs = [{ _id: 'homePage', heroSlides: [{ image: { asset: { _ref: 'photo' }, alt: 'Entrance' } }] },
    { _id: 'photo', url: 'https://cdn.sanity.io/images/test/production/entrance.jpg' }]
  fixture(docs)
  assert.equal((await cms.getGallery()).photos[0].alt, 'Entrance')
  docs.push({ _id: 'galleryPage', photos: [] })
  assert.deepEqual((await cms.getGallery()).photos, [])
  fixture([])
  assert.deepEqual((await cms.getGallery()).photos, [])
})

test('gallery keeps valid photos, filter names and captions in editorial order', async () => {
  fixture([{ _id: 'galleryPage', heroTitle: 'GDIS photos', ctaHref: '/no-page',
    photos: [{ asset: { _ref: 'x' }, alt: 'School gate', category: 'Campus', caption: 'Entrance' },
      { asset: { _ref: 'missing' } }, null, { asset: { _ref: 'y' }, category: 'Sport', alt: 'Team' }] },
    { _id: 'x', url: 'https://cdn.sanity.io/images/test/production/gate.jpg' },
    { _id: 'y', url: 'https://cdn.sanity.io/images/test/production/team.jpg' }])
  const gallery = await cms.getGallery()
  assert.deepEqual(gallery.photos.map(item => item.alt), ['School gate', 'Team'])
  assert.equal(gallery.ctaHref, '/facilities')
  const { default: renderGallery } = await import('../app/(site)/gallery/page.tsx')
  const html = renderToStaticMarkup(await renderGallery())
  for (const text of ['GDIS photos', 'Campus', 'Sport', 'Entrance', 'School gate']) assert.ok(html.includes(text), text)
})

test('new pages render without a project and published image labels follow the asset', async () => {
  fixture([])
  const { default: facilities } = await import('../app/(site)/facilities/page.tsx')
  const { default: gallery } = await import('../app/(site)/gallery/page.tsx')
  assert.match(renderToStaticMarkup(await facilities()), /38 classrooms/)
  assert.match(renderToStaticMarkup(await gallery()), /no photos to display/)
  const { describeSlide } = await import('../lib/gallery.ts')
  const slide = { image: 'https://cdn.sanity.io/images/project/production/bae49823fb09fe41639ee41ef334c0cd021a4f3b-800x450.jpg', alt: 'Editor description' }
  assert.equal(describeSlide(slide).category, 'Campus')
  assert.equal(describeSlide(slide).alt, 'Editor description')
  assert.equal(describeSlide({ image: 'https://cdn.sanity.io/images/project/production/new.jpg' }).category, undefined)
})

test('resource cards distinguish external PDFs, hosted downloads and page links', async () => {
  const { ResourceCard } = await import('../components/resource-card.tsx')
  const render = (href, label = 'School guide') => renderToStaticMarkup(ResourceCard({ href, label }))
  const syllabus = render('https://example.org/syllabus.pdf', 'Entrance syllabus (PDF)')
  assert.match(syllabus, /Open PDF/)
  assert.match(syllabus, /target="_blank"/)
  assert.match(render('https://example.org/document/25', 'Facilities (PDF)'), /Open PDF/)
  const hosted = render('https://cdn.sanity.io/files/test/production/guide.pdf')
  assert.match(hosted, /guide.pdf"/)
  assert.match(hosted, /Open PDF/)
  assert.match(hosted, /target="_blank"/)
  assert.doesNotMatch(render('https://cdn.sanity.io/files/test/production/guide.pdf?dl=guide.pdf'), /download=|\?dl=/)
  assert.doesNotMatch(render('/gallery'), /download|_blank|PDF/)
})

test('all default marketing page calls to action and resources have supported destinations', async () => {
  fixture([])
  for (const page of Object.values(marketingPages)) {
    assert.ok(validLink('/' + page.slug))
    assert.ok(validLink(page.ctaHref))
    for (const resource of page.resources ?? []) assert.ok(validLink(resource.href))
  }
  const { settings, footerSettings } = await cms.getSettings()
  for (const route of ['/gallery', '/facilities', '/student']) {
    assert.ok(!settings.navigation.some(link => link.href === route))
    assert.ok(footerSettings.exploreLinks.some(link => link.href === route))
  }
})

test('footer includes the document library once and preserves custom labels', async () => {
  for (const label of ['Document', 'School PDFs']) {
    const resourceLinks = [{ href: '/contact', label: 'Contact' }]
    if (label === 'School PDFs') resourceLinks.push({ href: '/documents/', label })
    fixture([{ _id: 'footerSettings', resourceLinks }])
    const { footerSettings } = await cms.getSettings()
    assert.deepEqual(footerSettings.resourceLinks.map(link => link.label), ['Contact', label])
  }
})

test('older CMS menus move school life links to the footer without duplicates', async () => {
  fixture([
    { _id: 'siteSettings', navigation: [{ href: '/gallery/', label: 'Gallery' }, { href: '/student', label: 'Life' }, { href: '/faculty', label: 'Faculty' }] },
    { _id: 'footerSettings', exploreLinks: [{ href: '/gallery', label: 'Photos' }] },
  ])
  const { settings, footerSettings } = await cms.getSettings()
  assert.deepEqual(settings.navigation.map(link => link.href), ['/faculty', '/documents'])
  assert.deepEqual(footerSettings.exploreLinks.map(link => link.label), ['Photos', 'Life', 'Facilities'])
})

test('school media import reuses photos, preserves editorial work and creates drafts only once', async t => {
  const { importSchoolMedia } = await import('../sanity/lib/import-school-media.ts')
  const docs = [
    { _id: 'homePage', _type: 'homePage', _rev: 'previous', community: { title: 'Welcome' },
      heroSlides: [{ _key: 'front', image: { asset: { _ref: 'image-c407610ef1248e25a1903f83919ec55c57d40be5-800x450-jpg' } } }] },
    { _id: 'siteSettings', _type: 'siteSettings', schoolName: 'GDIS' },
    { _id: 'drafts.about', _type: 'page', slug: { current: 'about-us' } },
  ]
  const uploads = []
  t.mock.method(globalThis, 'fetch', async path => new Response(readFileSync('public' + path), {
    headers: { 'Content-Type': path.endsWith('.png') ? 'image/png' : 'image/webp' },
  }))
  const client = {
    withConfig: () => client,
    fetch: async (query, params) => (await evaluate(parse(query), { dataset: docs, params })).get(),
    assets: { upload: async (_, file, { filename }) => {
      assert.ok(file.size)
      uploads.push(filename)
      return { _id: filename }
    } },
    transaction: () => ({ create: doc => docs.push(doc), commit: async () => {} }),
  }
  await importSchoolMedia(client, () => {})
  const draft = id => docs.find(doc => doc._id === 'drafts.' + id)
  assert.equal(draft('galleryPage').photos.length, 8)
  assert.equal(draft('galleryPage').photos.at(-1).category, 'Campus')
  assert.equal(draft('homePage').community.title, 'Welcome')
  assert.equal(draft('homePage').community.gallery.length, 3)
  assert.equal(draft('homePage')._rev, undefined)
  assert.equal(draft('siteSettings').logo.asset._ref, 'GDIS.png')
  assert.equal(draft('page-student').cards[1].image.asset._ref, 'rangoli.webp')
  assert.equal(draft('page-about-us'), undefined)
  await importSchoolMedia(client, () => {})
  assert.equal(docs.length, 8)
  assert.equal(uploads.length, 8)
  assert.ok(docs.slice(3).every(doc => doc._id.startsWith('drafts.')))
})

test('Document appears once and the reviewed calendar supports CMS replacement and removal', async () => {
  assert.ok(validLink('/documents'))
  for (const dataset of [[], [{ _id: 'siteSettings', navigation: [{ href: '/documents', label: 'Document' }] }]]) {
    fixture(dataset)
    const { settings } = await cms.getSettings()
    assert.deepEqual(settings.navigation.filter(item => item.href === '/documents'), [{ href: '/documents', label: 'Document' }])
  }
  const { default: DocumentsPage } = await import('../app/(site)/documents/page.tsx')
  const defaults = schemaTypes.find(type => type.name === 'documentsPage').initialValue.entries
  assert.equal(defaults.length, 20)
  assert.ok(defaults.every(entry => !entry.category))
  const fields = schemaTypes.find(type => type.name === 'documentsPage').fields[0].of[0].fields
  const category = fields.find(field => field.name === 'category')
  assert.equal(category.options?.list, undefined)
  assert.equal(category.validation, undefined)
  const page = { _id: 'documentsPage', entries: structuredClone(defaults) }
  const calendar = '/documents/GDIS_Annual_Calendar_2026-27.pdf'
  assert.equal(readFileSync('public' + calendar).subarray(0, 5).toString(), '%PDF-')
  for (const dataset of [[], [page]]) {
    fixture(dataset)
    const output = renderToStaticMarkup(await DocumentsPage())
    assert.equal(output.match(/aria-label="Download /g)?.length, 1)
    assert.ok(output.includes(`href="${calendar}" download`))
  }
  fixture([{ ...page, entries: [] }])
  assert.match(renderToStaticMarkup(await DocumentsPage()), /No documents are available/)
  const url = 'https://cdn.sanity.io/files/test/production/test.pdf'
  page.entries[1].pdf = { asset: { _ref: 'file-test-pdf' } }
  page.entries[2].pdf = { asset: { _ref: 'missing' } }
  page.entries[3].pdf = { asset: { _ref: 'wrong' } }
  fixture([page, { _id: 'file-test-pdf', url, mimeType: 'application/pdf' },
    { _id: 'wrong', url, mimeType: 'text/plain' }])
  const html = renderToStaticMarkup(await DocumentsPage())
  assert.equal(html.match(/aria-label="Download /g)?.length, 1)
  assert.ok(html.includes(`href="${url}" target="_blank"`))
  assert.ok(html.includes(`href="${url}?dl=Annual+calendar+2026_27.pdf"`))
  assert.ok(!html.includes(calendar))
  assert.match(html, /General documents/)
  for (const [input, heading] of [['   ', 'General documents'], ['  Campus notices  ', 'Campus notices']]) {
    page.entries[1].category = input
    assert.equal((await cms.getDocuments())[0].category, heading)
  }
  assert.doesNotMatch(html, /Fee chart|Teaching staff/)
})

test('documents support 20 ordered entries with links, downloads or both', async () => {
  const { default: DocumentsPage } = await import('../app/(site)/documents/page.tsx')
  const entries = Array.from({ length: 20 }, (_, i) => ({
    _key: 'item-' + i, name: 'Resource ' + i, href: 'https://example.org/' + i,
    category: i % 2 ? 'Office' : 'Academics',
  }))
  entries[0].href = '/admission'
  entries[0].pdf = { asset: { _ref: 'attached' } }
  fixture([{ _id: 'documentsPage', entries }, {
    _id: 'attached', url: 'https://cdn.sanity.io/files/test/production/test.pdf', mimeType: 'application/pdf',
  }])
  const files = await cms.getDocuments()
  assert.deepEqual(files.map(file => file.href), entries.map(entry => entry.href))
  const html = renderToStaticMarkup(await DocumentsPage())
  assert.equal(html.match(/<li /g)?.length, 20)
  assert.equal(html.match(/Open link/g)?.length, 19)
  assert.match(html, /Download Resource 0/)
  assert.match(html, /xl:grid-cols-3/)
  fixture([{ _id: 'documentsPage', entries: [{ name: 'Unsafe', href: 'javascript:alert(1)' }] }])
  assert.deepEqual(await cms.getDocuments(), [])
})

test('shared testimonials appear before the footer in CMS order and skip incomplete entries', async () => {
  const { default: Layout } = await import('../app/(site)/layout.tsx')
  const renderLayout = async () => renderToStaticMarkup(await Layout({ children: 'Page content' }))
  const render = async quotes => {
    fixture([{ _id: 'testimonials', quotes }])
    return renderLayout()
  }
  assert.doesNotMatch(await render([]), /testimonials-title/)
  const first = { author: 'A', quote: 'First response', role: 'Parent' }
  const single = await render([first])
  assert.match(single, /Page content.*testimonials-title.*First response.*Parent.*<footer/s)
  assert.doesNotMatch(single, /Next testimonial/)
  assert.doesNotMatch(single, /Play testimonials/)
  assert.match(single, /viewBox="0 0 300 300"/)
  const photo = { _id: 'portrait', url: 'https://cdn.sanity.io/images/test/production/author-400x500.jpg' }
  fixture([{ _id: 'testimonials', quotes: [{ ...first, quote: '"First response"',
    portrait: { asset: { _ref: photo._id }, alt: 'Portrait of A', hotspot: { x: 0.3, y: 0.4 } },
  }] }, photo])
  const portrait = await renderLayout()
  assert.match(portrait, /alt="Portrait of A"/)
  assert.match(portrait, /object-position:30% 40%/)
  assert.doesNotMatch(portrait, /&quot;First response|viewBox="0 0 300 300"/)
  const second = { author: 'B', quote: 'Second response' }
  const multiple = await render([{ author: 'Missing quote' }, second, first])
  assert.deepEqual(await cms.getTestimonials(), [second, first])
  assert.match(multiple, /Second response.*Previous testimonial.*Next testimonial/s)
  assert.match(multiple, /Play testimonials/)
})

test('public routes have unique canonical URLs and social previews', async () => {
  fixture([])
  const { default: sitemap } = await import('../app/sitemap.ts')
  const { default: robots } = await import('../app/robots.ts')
  const { siteUrl } = await import('../lib/seo.ts')
  const urls = sitemap().map(entry => entry.url)
  assert.equal(new Set(urls).size, 11)
  assert.equal(robots().sitemap, siteUrl + '/sitemap.xml')
  for (const url of urls) {
    const path = new URL(url).pathname
    assert.ok(validLink(path))
    const page = await import('../app/(site)' + (path === '/' ? '' : path) + '/page.tsx')
    const meta = page.metadata ?? await page.generateMetadata()
    assert.equal(meta.alternates.canonical, url)
    assert.equal(meta.openGraph.url, url)
    assert.ok(meta.description && meta.title && meta.twitter.images[0].startsWith('https://'))
  }
})

test('structured school data safely preserves CMS text', async () => {
  const { schoolJson } = await import('../lib/seo.ts')
  const { defaultSiteSettings } = await import('../lib/site-settings.ts')
  const schoolName = 'School </script><script>'
  const json = schoolJson({ ...defaultSiteSettings, schoolName })
  assert.ok(!json.includes('<'))
  assert.equal(JSON.parse(json).name, schoolName)
  assert.equal(JSON.parse(json)['@type'], 'School')
})

test('admissions validates requests, writes privately and confirms only completed saves', async t => {
  const { handleEnquiry } = await import('../lib/save-enquiry.ts')
  const original = process.env.DATABASE_URL
  t.after(() => {
    if (original === undefined) delete process.env.DATABASE_URL
    else process.env.DATABASE_URL = original
  })
  delete process.env.DATABASE_URL
  const data = { name: 'Test Parent', email: 'test@example.org', phone: '+91 00000 00000',
    class: 'Primary', enquiry: 'Campus visit', consent: 'yes', message: '  Test  ', extra: 'ignore' }
  const request = (payload, origin = 'https://school.test') => new Request('https://school.test/api/admissions', {
    method: 'POST', headers: { 'Content-Type': 'application/json', origin }, body: JSON.stringify(payload),
  })
  const write = t.mock.fn(async () => ({}))
  assert.equal((await handleEnquiry(request(data), write)).status, 503)
  process.env.DATABASE_URL = 'postgresql://example.invalid/test'
  for (const invalid of [{ consent: '' }, { phone: '123' }, { name: ' ' }, { website: 'spam' },
    { class: 'unknown' }, { email: 'invalid' }, { enquiry: 'other' }, { message: 'x'.repeat(1501) }]) {
    assert.equal((await handleEnquiry(request({ ...data, ...invalid }), write)).status, 400)
  }
  assert.equal((await handleEnquiry(request(data, 'https://other.test'), write)).status, 403)
  assert.equal((await handleEnquiry(request('x'.repeat(17000)), write)).status, 413)
  assert.equal(write.mock.callCount(), 0)
  const failed = await handleEnquiry(request(data), async () => { throw Error('private error') })
  assert.equal(failed.status, 503)
  assert.deepEqual(await failed.json(), { saved: false })
  const saved = await handleEnquiry(request(data), write)
  assert.equal(saved.status, 201)
  assert.deepEqual(await saved.json(), { saved: true })
  const [url, row] = write.mock.calls[0].arguments
  assert.equal(url, process.env.DATABASE_URL)
  assert.deepEqual(row, { name: data.name, phone: '+910000000000', email: data.email,
    enquiry: data.enquiry, stage: data.class, message: 'Test', consent: true })
  const general = { ...data, source: 'contact', class: undefined, enquiry: undefined }
  assert.equal((await handleEnquiry(request({ ...general, message: ' ' }), write)).status, 400)
  assert.equal((await handleEnquiry(request({ ...data, class: undefined }), write)).status, 400)
  assert.equal((await handleEnquiry(request(general), write)).status, 201)
  assert.equal(write.mock.calls[1].arguments[1].enquiry, 'Contact page')
})

test('unconfigured admissions offers office contact without collecting details', async () => {
  const { AdmissionForm } = await import('../components/admission-form.tsx')
  const { createElement } = await import('react')
  const html = renderToStaticMarkup(createElement(AdmissionForm, { enabled: false }))
  assert.match(html, /href="\/contact"/)
  assert.doesNotMatch(html, /<form|<input|received/)
})
