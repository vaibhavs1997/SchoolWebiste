# G.D. International School Website

This site now uses Next.js App Router, TypeScript, Tailwind CSS and Sanity CMS.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Sanity CMS

1. Create a Sanity project at [sanity.io](https://www.sanity.io).
2. Create a `production` dataset and copy `.env.example` to `.env.local`.
3. Add the Sanity project ID, dataset, a read token (only needed for a private dataset), and a strong revalidation secret.
4. Run `npm.cmd run dev` and open `http://localhost:3000/studio`.
5. Open **Site-wide settings → Header and school details** for the school name, logo, contact details, address, map, social profiles and menu. **Footer** controls footer headings, links, motto and copyright.
6. Open **Home page**, **Admissions** and **Contact** directly in the sidebar. Each opens a single document. Where an older Admissions or Contact document exists, the latest legacy version remains visible until you publish the new fixed-ID document. Copy any desired legacy content before publishing.
7. Select a page by name and expand the section you want to change. Shared records are in **Notices and events**, and **Faculty members**. Without a project ID the Studio opens a browser-only demo. Its changes are never published.

### Publishing changes

Published content is fetched with a short cache period. For immediate production updates, add a Sanity webhook in **Sanity → API → Webhooks**:

- URL: `https://your-domain.com/api/revalidate`
- Secret: the same value as `SANITY_REVALIDATE_SECRET`
- Trigger: create, update, and delete

The webhook verifies Sanity's signature and revalidates the site layout and its pages.

### Editor guide

- **Website pages** opens each page directly, including existing drafts. New pages receive their route automatically. Links can use existing site paths or full HTTPS addresses.
- **Home page** controls the parent experience. See the homepage guide below. Use **Notices and events** to publish updates.
- **Notices and events** feeds `/notices`. Enter a headline, summary and publication time. Optionally add full text and an existing Sanity file upload. Only attach files intended for public download. Schedule visibility on the site with **Publish date** and **Hide after**. Published documents and files in a public dataset can still be read directly outside these times.
- On the homepage, circulars share the Notices tab. Each tab displays the newest featured update, falling back to the newest active one. Click its title to read the full item. Events expire at the end of their event date in India unless an explicit expiry overrides it. Other items remain until their expiry or unpublication. Time changes appear on cache refresh, normally after 60 seconds and a new request.
- **Faculty members** are ordered by display order. Publish the name and role to show each profile.

### Facilities, documents and photos

- **Facilities** opens directly from the page menu. Edit the introduction, add up to 12 feature cards with optional images, and adjust the visit instructions and closing action. A published list replaces the default cards. Check the campus figures against the [school disclosure](https://gdinternationalschoolaliganj.in/index.php/mandatory-disclosure/document/25) when updating them.
- **Useful links and documents** on Website pages accepts one page path, HTTPS link or public PDF per entry. The list replaces the defaults. Use **Hide useful links and documents** to remove the whole list. Before changing domains, replace legacy school links with permanent destinations or upload approved PDFs. Review the [2026–27 syllabus](https://gdinternationalschoolaliganj.in/assets/pdf/Entrance-Syllabus-2026-27.pdf) and its session label each year.
- **Gallery** is a single Studio document. Select photos approved for public use, add alt text, optional captions and a category, then drag to reorder. Use the same spelling for each category. The hotspot sets the thumbnail focus. The viewer shows the full image. Until a Gallery document is published, the page displays published homepage slides and the seven bundled school photos. Publish an empty Gallery to hide them. Without Sanity data, the gallery shows an empty message.
- The standard menu and footer include both new routes. For custom menus, add `/facilities` and `/gallery` in Site settings and Footer settings.

### Managing the homepage

In Studio, open **Website pages → Home page**. Expand a section, edit its fields and publish the page. For example, open **About GDIS** to edit the introduction. Publishing includes all pending edits on that page. Existing pages work with the default layout until you save a custom order.

- **Section order and visibility** controls the order after the hero. The default sequence is parent shortcuts, leadership messages, updates and gallery, school introduction, explore cards and the admissions invitation. Add the sections you want to show, then drag them into order. Removing a section keeps its content. Unsetting the whole list restores the default layout.
- **Parent quick links** accepts up to four shortcuts. Choose **Open a page** and enter a supported route or HTTPS URL, or choose **Call school** or **Open directions** to use Site settings. Saving a custom list replaces the default shortcuts.
- **Welcome banner and slides** controls the headline, supporting text, images, both buttons and up to three facts. Only the first slide shows the text, buttons, facts and tinted background. Later slides show the full photo with blurred edges where needed. Navigation stays in place.
- **School updates** and **Campus gallery** control the panel labels, empty states and gallery captions. The single community image is used when a gallery has not been supplied.
- **About GDIS**, **Explore cards** and **Admissions invitation** control the introduction, explore cards and closing invitation. The invitation currently links to Contact so parents can reach the office directly.
- **Founder and Director**, **Principal’s message** and **Message buttons** control portraits, short introductions, the expand and collapse labels, and both full messages. Keep summaries under 280 characters. Check mobile wrapping before publishing.

### Verification

Use Node 24 and run `npm ci`, `npm test`, `npm run lint` and `npm run build`. The tests evaluate the application queries against local fixtures and compile the Sanity schemas. They never publish to Sanity.

For an authenticated publishing check, use a staging dataset. Publish a test circular with an attachment, an event and a change to Admissions and Contact. Check both homepage tabs, the full notice, its download, and both updated pages. Confirm the circular disappears after expiry and cache refresh. Remove staging test content afterwards.

### Import school photos

The seven WebP files in `public/assets/school` and the original emblem in `public/assets/GDIS.png` are public on deployment. Confirm publication approval before deploying. The site uses these images as defaults for the community carousel, About, Student Life, Facilities and Gallery. A published website page controls its own photos, including omitted images.

In Studio, open **Import school photos**. Review the linked images and choose **Upload assets and create drafts**. The tool uploads the web copies (up to 2400 pixels wide) and full-resolution logo to the configured Sanity dataset. Uploaded assets have public URLs immediately. The tool skips existing drafts and existing website pages, keeps the current homepage slides in a new gallery, and fills only missing homepage carousel and site logo fields. Review each new draft in Structure and publish individually. The original camera files remain outside the repository.

### Documents

Open **Studio → Structure → Documents**. The first draft includes 20 editable titles. Category is optional. Type a custom heading or leave it blank to group the PDF under **General documents**. Attach an approved PDF, enter a school path or HTTPS destination, or supply both. The title opens the destination when provided. The download button always downloads the attached PDF. The 2026–27 annual calendar is bundled. Upload a replacement in its existing entry, or delete that entry to hide it. Other entries without a PDF or link stay hidden. Drag entries to change the display order. Remove a file and republish to hide its link.

Sanity asset URLs can be public as soon as a file is uploaded. Redact private details before uploading. Removing a link does not revoke the asset URL. Keep other PDFs outside Git and the public folder.

### Search and accessibility

The canonical origin defaults to `https://school-webiste-iota.vercel.app`. When the school moves to its own domain, set `SITE_URL` to the full HTTPS origin and rebuild. Check `/robots.txt` and `/sitemap.xml` before submitting the sitemap to search engines. Add new public pages to `publicPaths` in `lib/site-links.ts`. Studio requests no indexing and stays outside the sitemap.

School structured data uses the published Site settings. Keep the name, address, telephone, email and logo current. Test the first Tab key and Enter on each page to verify the skip link reaches the main content.

### Admission enquiries

The form posts to `/api/admissions`. It saves parent contact details, enquiry type, school stage, message and consent in Neon PostgreSQL. The database supplies the record ID, timestamp and initial status. The public website has no read endpoint. Email and WhatsApp notifications are not enabled.

1. Create a Neon Free database for the school and connect it to the production project. Keep previews and local testing on separate databases with synthetic records.
2. Run [the schema](db/admissions.sql) in the Neon SQL editor on the selected database before enabling submissions. The script can be run again without deleting records.
3. Set the server-only `DATABASE_URL` to the pooled Neon connection string in Vercel and redeploy. Use a role with only schema usage and insert permission for the application where possible. Keep credentials out of Git, browser variables and Sanity. Without the variable the page shows an office contact link.
4. In the Neon console, authorised staff can open **Tables → public → admission_enquiries**, sort by `received_at` and change `status` from `new` to `contacted` or `closed`. Review access regularly and remove old records according to school policy.
5. Configure rate limits for POST requests to `/api/admissions` before opening the form to the public. The app validates the request origin, size, form fields and consent and checks a hidden spam field. Test with synthetic details and delete the test record afterwards.
