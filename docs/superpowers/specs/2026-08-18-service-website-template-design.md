# Service website template

A Next.js service-business site shell for a future decking company. This pass is layout, tokens, and placeholder content only. Real brand copy and a fuller design system come later.

## Goal

Ship a clickable six-page template: shared chrome, a small token/primitive layer, Unsplash images, dummy copy, and Contact/Quote forms that POST to a stub API. Swapping tokens later should restyle the site without rewriting pages.

## Non-goals

- Real company name, copy, logo, or photography
- A full component library or visual design system
- CMS, database, auth, or email delivery
- Dark mode, blog, lightbox, service-area pages, or analytics
- Individual real service offerings (one placeholder detail route only)

## Stack

- Next.js App Router, TypeScript, `src/` directory
- Tailwind CSS with design tokens as CSS variables mapped into the Tailwind theme
- `next/image` with Unsplash (`images.unsplash.com`) as a remote host
- No CMS. No UI kit beyond the primitives listed below.

## Information architecture

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/services` | Service listing |
| `/services/placeholder-service` | Reusable service-detail template (only seeded slug) |
| `/about` | About |
| `/gallery` | Image grid |
| `/contact` | Contact form |
| `/quote` | Request-a-quote form |
| `POST /api/leads` | Stub lead intake |

Unknown paths and unknown `[slug]` values render `not-found`. `app/layout.tsx` wraps every page with Header and Footer.

## Tokens

Neutral starter, light theme only. Defined in `src/styles/tokens.css` as CSS variables, consumed by Tailwind so utilities stay the source of visual truth.

| Token | Role | Starter value |
| --- | --- | --- |
| `--color-background` | Page background | `#ffffff` |
| `--color-foreground` | Body text | `#0f172a` (slate-900) |
| `--color-muted` | Secondary text / borders | `#64748b` (slate-500) |
| `--color-accent` | Primary actions and focus | `#1e3a5f` (deep navy) |
| `--color-accent-foreground` | Text on accent | `#ffffff` |
| `--font-sans` | UI and body | system UI stack |
| `--radius` | Controls and cards | `0.375rem` |
| `--space-*` | Spacing scale | Tailwind default scale; no custom steps in this pass |

No dark-theme variables. No extra semantic colors (success/danger) beyond native form/browser defaults and a simple error-banner class using accent/foreground.

## File map

```
src/app/layout.tsx
src/app/page.tsx
src/app/not-found.tsx
src/app/error.tsx
src/app/services/page.tsx
src/app/services/[slug]/page.tsx
src/app/about/page.tsx
src/app/gallery/page.tsx
src/app/contact/page.tsx
src/app/quote/page.tsx
src/app/api/leads/route.ts
src/components/Header.tsx
src/components/Footer.tsx
src/components/PageHero.tsx
src/components/LeadForm.tsx
src/components/ui/Button.tsx
src/components/ui/Container.tsx
src/components/ui/Section.tsx
src/components/ui/Input.tsx
src/components/ui/Textarea.tsx
src/components/ui/Label.tsx
src/lib/placeholder-content.ts
src/lib/leads.ts
src/styles/tokens.css
```

`placeholder-content.ts` holds nav, page blurbs, service teasers, gallery URLs, and Unsplash IDs. Pages do not inline random image URLs. `leads.ts` holds the lead payload type and `parseLeadPayload()` used by the API route (and tests).

## Components

### App shell

- **Header:** text logo placeholder (“Service Co.”), links to all six primary pages, Quote styled as the primary `Button`. Below `md`, a simple open/close menu (no animation library).
- **Footer:** repeated nav, placeholder phone/email line, copyright placeholder.

### Primitives (`src/components/ui`)

The only token-facing layer. Later design-system work should start here.

- `Button` — `variant`: `primary` | `secondary`; optional `href` (renders `<Link>` or `<button>`)
- `Container` — max-width wrapper with horizontal padding
- `Section` — vertical rhythm wrapper
- `Input`, `Textarea`, `Label` — form controls using token colors and radius

### Page-level (not the design system)

- `PageHero` — title, short placeholder blurb, optional Unsplash image
- `LeadForm` — client component; `variant`: `contact` | `quote`

### Page composition (all copy is placeholder)

- **Home:** hero; three service teaser cards linking to `/services`; short about strip; a row of gallery images linking to `/gallery`; CTA to `/quote`
- **Services:** cards from placeholder data; each links to `/services/placeholder-service` until real slugs exist
- **Service detail:** `generateStaticParams` returns `[{ slug: "placeholder-service" }]`. Hero, body paragraphs, one image, CTA to `/quote`. Other slugs → `notFound()`
- **About:** hero plus two text/image sections
- **Gallery:** responsive grid of Unsplash images; no lightbox
- **Contact / Quote:** hero plus `LeadForm`

## Data flow

No database. Pages import `placeholder-content.ts`.

`LeadForm` submits JSON to `POST /api/leads`.

**Contact payload**

```ts
{
  source: "contact";
  name: string;
  email: string;
  phone: string;
  message: string;
}
```

**Quote payload** — same fields plus:

```ts
{
  source: "quote";
  projectType: string;
  timeframe: string;
}
```

`phone`, `projectType`, and `timeframe` may be empty strings. `name`, `email`, and `message` are required.

Route behavior:

1. Parse JSON; if invalid shape or missing required fields, respond `400` with `{ ok: false, error: string }`
2. `console.log` a safe summary (`source`, `email`, no full message dump required)
3. Respond `200` with `{ ok: true }`

The form stays on the page: success replaces the fields with a short confirmation; failure keeps values and shows one error banner. No redirect. No persistence. No email.

Client-side: do not call the API until `name`, `email` (basic `includes("@")` check), and `message` are non-empty.

## Error handling

- **Unknown route / unknown service slug:** `not-found.tsx` inside the site chrome, placeholder message, link home
- **Render error:** `error.tsx` with retry and home link
- **Form validation (client):** inline required-field messages
- **API 400 or network error:** error banner “Could not send — try again.” Fields preserved
- **Images:** `next/image` with explicit `width`/`height` or `fill` + aspect box so a broken Unsplash URL does not collapse the layout

No Sentry or other monitoring in this pass.

## Testing

Keep this pass light.

- `npm run typecheck` (`tsc --noEmit`) must pass
- Unit tests for `parseLeadPayload()`: valid contact, valid quote, missing name, missing email, invalid JSON-equivalent object
- Manual check: every route renders; mobile nav opens; both forms show success after a 200 and the error banner when the API is forced to fail (invalid payload or stopped server)

No E2E framework, visual regression, or accessibility audit suite in this pass.

## Success criteria

- All listed routes render with placeholder text and Unsplash images
- Visual style comes from CSS-variable tokens via Tailwind, not scattered hex in components
- Quote is reachable from Header, Home CTA, and service detail
- Contact and Quote share `LeadForm` and `POST /api/leads`
- `placeholder-service` is the only valid service slug
- A later design-system pass can replace tokens and `components/ui` without changing page routes
