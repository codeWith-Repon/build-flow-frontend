# marketing-site — module readme

## Summary

The BuildFlow public marketing site. Premium, conversion-focused
landing + product pages built on Next.js 16 (App Router), React 19,
and Tailwind v4. Static-feeling, mostly-RSC, no third-party scripts.

It is the first impression for the BuildFlow product and is
intentionally separate from the authenticated dashboard app. All
"Log in" and "Get started" CTAs point at `NEXT_PUBLIC_APP_URL` (default
`http://localhost:3001`).

### What's in here

- **Landing page** with hero, product mock, deep-dives, social proof,
  pricing teaser, FAQ, CTA band.
- **Features** overview + per-feature deep-dive pages
  (`/features/[slug]`).
- **Pricing** with monthly/annual toggle, full compare table, FAQ.
- **About** (mission, vision, values, manifesto, team).
- **Customers** (case study cards, placeholder copy).
- **Security** page (auth, audit, rate limits, vuln reporting).
- **Changelog** + **Blog** with typed structured content
  (`content/blog.ts`, `content/changelog.ts`).
- **Contact** with backend-or-mailto fallback.
- **Docs** stub.
- **Legal** privacy / terms templates.
- **404** branded.
- **Invite preview** (`/invite?token=…`) — the only API-backed page.
- Dynamic **OG image** and **favicon** generated via `next/og`.
- **Sitemap** + **robots** via App Router `sitemap.ts` / `robots.ts`.

### Stack

- Next.js 16 (App Router) + React 19, fully RSC by default
- Tailwind CSS v4 with CSS-variable design tokens, dark mode via class
- Radix primitives wrapped in a slim shadcn-style component layer
- `framer-motion` for scroll/hover reveals (respects reduced motion)
- `lucide-react` icons (brand icons are local SVG, since lucide
  dropped brand marks)
- `next-themes` for class-strategy dark mode with system default
- `react-hook-form` + `zod` for newsletter & contact validation
- `sonner` for toasts
- No paid services. No analytics scripts. No telemetry SDKs.

## API integration summary

The marketing site is intentionally not chatty. It calls three
endpoints, all optional except the first.

### 1. `GET /invitations/:token` (required for `/invite`)

The only hard dependency on the backend. The `/invite` page reads
`?token=…` from the URL and resolves it server-side.

- **Caller:** `app/invite/page.tsx` via `fetchInvitation()` in
  `lib/api.ts`.
- **Cache:** `no-store` — invitation state is mutable.
- **Failure mode:** renders a branded error card; never crashes the
  page.

**Expected response envelope:**

```jsonc
{
  "statusCode": 200,
  "success": true,
  "message": "ok",
  "data": {
    "token": "string",
    "email": "string",
    "role": "owner | admin | billing | member | guest",
    "status": "pending | accepted | revoked | expired",
    "expiresAt": "2026-06-01T12:00:00Z",
    "orgName": "string",              // preferred
    "organizationName": "string"      // fallback (also accepted)
  }
}
```

**Status handling (UI):**

- `pending` → "Accept invitation" CTA → forwards to
  `${APP_URL}/invite?token=…`. Plus secondary Log in / Create account
  CTAs.
- `accepted` → green check, "Open your workspace" → app dashboard.
- `revoked` → red, "This invitation was revoked."
- `expired` → amber, "This invitation has expired."
- HTTP 404 / 410 → "Invitation not found or invalid."
- Any other non-`success: true` → "Couldn't load invitation" with the
  upstream `message` surfaced.

**No-token case** (`/invite` opened with no token query param) → the
page renders a friendly "No invitation token" card with a contact CTA.

### 2. `POST /contact` (optional)

`/contact` posts a JSON body:

```jsonc
{
  "name": "string",
  "email": "string",
  "company": "string?",            // optional
  "intent": "sales | support | press | other",
  "message": "string"
}
```

- **Caller:** `components/marketing/contact-form.tsx` via
  `postContact()`.
- **Validation:** Zod on the client; the server should still validate
  and return `validationErrors: [{ field, message }]` on 400 — these
  are surfaced as inline field errors when possible.
- **Failure mode:** if the endpoint is unreachable or returns a
  non-2xx, the form falls back to opening a `mailto:` link to
  `contact@buildflow.io` populated with the user's message. The user
  is never stranded.

### 3. `POST /newsletter` (optional)

Footer newsletter signup. Payload: `{ email: string }`.

- **Caller:** `components/marketing/newsletter-form.tsx` via
  `postNewsletter()`.
- **Failure mode:** falls back to `mailto:hello@buildflow.io`.
- **Spam guards (client-side):** honeypot field (`hp_field`) and a
  minimum-time-on-page check before allowing submit. The server is
  expected to enforce real rate limits.

### Response envelope (all endpoints)

```jsonc
{
  "statusCode": number,
  "success": boolean,
  "message": "string",
  "data": object?,
  "errorType": "string?",
  "validationErrors": [{ "field": "string", "message": "string" }]?
}
```

`message` is surfaced as toast / error copy. `validationErrors` are
mapped to form fields when fields match the schema.

### URLs

| Env var               | Used for                                           |
| --------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | All three endpoints above                          |
| `NEXT_PUBLIC_APP_URL` | All Log in / Get started / accept-invitation links |
| `NEXT_PUBLIC_SITE_URL`| OG `metadataBase`, canonical URLs, sitemap         |

### What the marketing site explicitly does NOT do

- No auth — all login / signup happens on the app subdomain.
- No billing / Stripe / checkout — also on the app subdomain.
- No telemetry / analytics scripts.
- No prefilled forms based on the API (other than the invitation
  email/role/org).
- No fabricated endpoints. If something isn't listed here, the
  marketing site doesn't call it.
