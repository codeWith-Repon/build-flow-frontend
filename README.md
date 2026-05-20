# BuildFlow — Marketing Website

The public marketing site for BuildFlow. Premium, conversion-oriented,
fast. Built on Next.js 16 (App Router), React 19, Tailwind v4, and
shadcn-style Radix primitives. All-free, all-OSS stack.

The authenticated dashboard lives in a separate project on a separate
subdomain (`app.buildflow.io` by default). This site links out to it
via `Log in` and `Get started` CTAs.

## Quick start

```bash
npm install
cp .env.example .env.local   # edit as needed
npm run dev                  # http://localhost:3000
```

For a production build:

```bash
npm run build
npm start
```

## Environment variables

| Variable               | Default                            | Purpose                                                              |
| ---------------------- | ---------------------------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000`            | Canonical URL, used in OG metadata and sitemap.                      |
| `NEXT_PUBLIC_APP_URL`  | `http://localhost:3001`            | Dashboard app — destination for Log in / Get started / invite flow.  |
| `NEXT_PUBLIC_API_URL`  | `http://localhost:5000/api/v1`     | Backend API. Only `/invite`, `/contact`, and `/newsletter` call it.  |

Swap the URLs in `.env.local` for any environment (staging, prod,
self-hosted). No code changes needed.

## Project layout

```
app/
  (marketing)/                       Public marketing routes group
    layout.tsx                       Navbar + footer
    page.tsx                         Landing
    features/                        Features overview + deep-dives
    pricing/                         Pricing + compare + FAQ
    about/                           Mission / vision / values / team
    customers/                       Case study cards (stub copy)
    changelog/                       Release notes
    blog/                            Blog index + [slug]
    docs/                            Docs landing (stub)
    contact/                         Contact form (API or mailto fallback)
    security/                        Security posture page
    legal/{privacy,terms}/           Legal templates
  invite/                            The ONE API-backed page
    page.tsx                         GET /invitations/:token
  opengraph-image.tsx                Dynamic OG image
  icon.tsx                           Favicon
  not-found.tsx                      Branded 404
  sitemap.ts / robots.ts             SEO basics
  layout.tsx                         Root: Inter font, theme provider, toaster
  globals.css                        Tailwind v4 tokens, dark mode, utilities

components/
  ui/                                Slim shadcn-style primitives
  marketing/                         Landing + page sections
  theme-provider.tsx                 next-themes wrapper (class strategy)

content/
  blog.ts                            Blog posts (typed structured content)
  changelog.ts                       Changelog entries (typed)

lib/
  api.ts                             Fetch wrapper for /invitations + /contact
  cn.ts                              clsx + tailwind-merge helper
  seo.ts                             buildMetadata() helper
  site.ts                            siteConfig + appHref()
```

## Backend integration

The marketing site is mostly static. Three (and only three) endpoints
are called:

| Endpoint                        | Where it's used        | Fallback                                |
| ------------------------------- | ---------------------- | --------------------------------------- |
| `GET /invitations/:token`       | `/invite?token=…`      | Renders an error card; no other surface |
| `POST /contact` *(optional)*    | `/contact`             | Falls back to `mailto:contact@…`        |
| `POST /newsletter` *(optional)* | Footer newsletter form | Falls back to `mailto:hello@…`          |

If `/contact` or `/newsletter` don't exist on the backend, the form
will quietly open the user's mail client. No endpoint is hard-required
to ship the marketing site.

The full integration contract lives in
[`api-readme/marketing-site.md`](api-readme/marketing-site.md).

## Design system

- Light + dark, system default. Theme is class-based via `next-themes`.
  Tokens are CSS variables, mapped into Tailwind via `@theme inline` in
  `globals.css`.
- Typography: Inter (variable), via `next/font`. Headings are tracked
  tight (-0.02em).
- Radius: 12px cards, 8px controls.
- Motion: 150ms ease-out hover, 400ms ease-out scroll reveals.
  `prefers-reduced-motion` short-circuits all animations globally.

## Accessibility

- Skip link at the top of every page.
- Visible focus rings (outline-2, offset-2, ring-primary).
- Semantic landmarks (`header`, `main`, `nav`, `section`, `footer`).
- `aria-label` on icon-only buttons, `aria-current="page"` on the
  active nav link.

## What's intentionally NOT here

- No client-side analytics. No third-party scripts. Add Plausible
  (self-hosted) later if you need pageview data.
- No Stripe / Segment / Intercom / Crisp. Contact / newsletter route
  to the backend or to `mailto:`.
- No paid AI SDKs.

## License

MIT for the site code. Brand assets (BuildFlow wordmark and logomark)
are reserved.
# build-flow-frontend
