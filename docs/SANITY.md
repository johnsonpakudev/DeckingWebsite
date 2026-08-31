# Sanity CMS for Valour Construction

Eugene can edit website copy, services, gallery photos, and contact details without touching code.

## One-time setup (developer)

1. Create a free project at [sanity.io/manage](https://www.sanity.io/manage) named **Valour Construction**.
2. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` — from the Sanity project dashboard
   - `SANITY_API_WRITE_TOKEN` — create under **API → Tokens** with **Editor** permissions
3. Sync the live site copy into Sanity:
   ```bash
   npm run sync:sanity
   ```
4. Invite Eugene: **Project → Members → Invite** with the **Editor** role.

Re-run `npm run sync:sanity` any time you change `placeholder-content.ts` and want to push those defaults back into the CMS.

## How sync works

| Direction | Command | What happens |
|-----------|---------|--------------|
| **Site → CMS** | `npm run sync:sanity` | Writes all page copy, services, and gallery entries from code into Sanity (`createOrReplace`) |
| **CMS → Site** | automatic | Next.js reads Sanity on each request; publish in Studio updates the site after refresh/redeploy |

## Daily use (Eugene)

1. Run the site locally (`npm run dev`) or open your deployed `/studio` URL.
2. Go to **`/studio`** in the browser.
3. Edit content in the sidebar under **Pages** — each site page is listed once; you cannot add new pages:
   - **Site settings** — phone, hours, Instagram, Eugene’s details
   - **Home / About / Services / Gallery / Contact / Get a quote** — page copy only
   - **Services** and **Gallery photos** — project content (add/edit/remove photos and service cards)
4. Click **Publish** on each document after saving.

**Adding a gallery photo:** use **Gallery photos** in the sidebar (not **Pages → Gallery**, which is only the page headline). Upload a photo, click it, fill in **Alt text**, then **Publish**. If Publish stays disabled, open the **Validation** panel — it will show what’s missing.

To remove a service or gallery photo, open it in Studio, click the **⋯** menu (top right), and choose **Delete**. Page copy under **Pages** cannot be deleted — only edited.

Changes appear on the live site after the next deploy (or immediately in dev).

## Fallback behaviour

If Sanity env vars are missing, the site uses built-in default content from `src/lib/placeholder-content.ts` so builds never break.

## Studio URL

| Environment | CMS URL |
|-------------|---------|
| Local dev   | http://localhost:3000/studio |
| Production  | https://your-domain.com/studio |

Protect `/studio` in production with Sanity login (default) — only invited editors can access it.
