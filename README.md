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
5. Open **Site settings** for the school name, logo, contact details, address, map, social profiles and menu. **Footer settings** controls footer headings, links, motto and copyright.
6. Open **Home page**, **Admissions** and **Contact** directly in the sidebar. Each opens a single document. Where an older Admissions or Contact document exists, the latest legacy version remains visible until you publish the new fixed-ID document. Copy any desired legacy content before publishing.
7. Add content in **Website pages**, **Notices, circulars & events**, and **Faculty members**. Without a project ID the Studio opens a browser-only demo. Its changes are never published.

### Publishing changes

Published content is fetched with a short cache period. For immediate production updates, add a Sanity webhook in **Sanity → API → Webhooks**:

- URL: `https://your-domain.com/api/revalidate`
- Secret: the same value as `SANITY_REVALIDATE_SECRET`
- Trigger: create, update, and delete

The webhook verifies Sanity's signature and revalidates the site layout and its pages.

### Editor guide

- **Website pages** accepts one document per supported slug. Use `about-us`, `faculty`, `student` or `entrance-exam`. Links can use existing site paths or full HTTPS addresses.
- **Home page** controls the first slide's heading and buttons, leadership, notice panel labels, community gallery, viewpoint and explore cards. Use **Notices, circulars & events** to publish the updates themselves.
- **Notices, circulars & events** feeds `/notices`. Enter a headline, summary and publication time. Optionally add full text and an existing Sanity file upload. Only attach files intended for public download. Schedule visibility on the site with **Publish date** and **Hide after**. Published documents and files in a public dataset can still be read directly outside these times.
- On the homepage, circulars share the Notices tab. Each tab displays the newest featured update, falling back to the newest active one. Click its title to read the full item. Events expire at the end of their event date in India unless an explicit expiry overrides it. Other items remain until their expiry or unpublication. Time changes appear on cache refresh, normally after 60 seconds and a new request.
- **Faculty members** are ordered by display order. Publish the name and role to show each profile.

### Verification

Use Node 24 and run `npm ci`, `npm test`, `npm run lint` and `npm run build`. The tests evaluate the application queries against local fixtures and compile the Sanity schemas. They never publish to Sanity.

For an authenticated publishing check, use a staging dataset. Publish a test circular with an attachment, an event and a change to Admissions and Contact. Check both homepage tabs, the full notice, its download, and both updated pages. Confirm the circular disappears after expiry and cache refresh. Remove staging test content afterwards.
