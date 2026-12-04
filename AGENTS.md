# Bartow Awards & Gifts — project guide

## This is NOT the Next.js you know

This version (Next.js 16, React 19) has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## What this is

Marketing site for Bartow Awards & Gifts (a trophy/awards/engraving shop in Bartow, FL).

- **Frontend (this repo):** Next.js App Router + Tailwind 4, deployed on **Vercel**.
- **CMS:** a separate WordPress site at `https://bartowawards.com`, used **headless** (REST API only). Staff edit content in WordPress; this repo only reads it.
- **WordPress plugin `bartow-custom`** (not in this repo) adds the custom post types, custom page fields, and the `/wp-json/bartow/v1/config` endpoint. If a field or post type seems to be missing, the fix is in the WordPress plugin, not here.

## Commands

```bash
npm run dev     # local dev server on :3000
npm run build   # production build (also type-checks)
npm run lint
npx tsc --noEmit
```

There is no test suite.

## Layout

```
src/app/             Routes: / , /about, /catalog, /gallery, /contact, /api/contact, robots, sitemap
src/components/      home/ (hero, carousel, reveal), layout/ (Header, Footer, ContactCTA, Breadcrumbs), catalog/
src/lib/wordpress.ts Typed fetchers for WP REST: posts, gallery media, team, catalog items, trust items, features, media by slug
src/lib/content.ts   fetchPageContent(slug): WP page body + custom fields + Yoast SEO + featured image
src/lib/config.ts    getBusinessConfig(): phone/email/hours/address/CTA from WP, merged over fallback
src/config/business.ts  Hard-coded FALLBACK business info (see below)
src/data/gallery.ts  Static gallery data
```

## How content flows (read this before changing copy)

Almost all text comes from WordPress, not from the code:

- **Page copy** (home, about, gallery, contact) → WordPress *Pages*, fetched by slug via `fetchPageContent(slug)`. Custom fields include `hero_badge`, `heading_highlight`, `cta_primary_label`, `cta_secondary_label`, `sticky_bar_text`, `tip_title`, `tip_body`, `disclaimer`.
- **Business info** (phone, email, hours, address, CTA, footer, Facebook) → `GET /wp-json/bartow/v1/config`, read in `src/lib/config.ts`.
  - **WordPress wins.** Each field is `d.<field> || fallback.<field>`. `src/config/business.ts` is only used when WP is unreachable or the field is empty. **Editing `business.ts` will NOT change what visitors see** if WordPress has a value. To change the email/hours/phone on the live site, change it in WordPress. Keep the fallback in sync with WP anyway.
- **Custom post types** (`team_member`, `catalog_item`, `trust_item`, `feature`) → ordered by `menu_order` (the plugin makes REST respect it).
- **Gallery** → WP media library. Filter tabs include "Kitty's Corner" (`kittys_corner`); deep link with `?filter=kittys_corner`. The home page's Kitty's Corner image is fetched from WP media by slug.
- **About page hero** → WP featured image, falling back to `/images/storefront.jpg`.
- **Blog/feed** on the home page → WP posts (`RssFeed.tsx`, `PostsCarousel.tsx`).

**Caching:** all WP fetches use `next: { revalidate: 300 }` (5 minutes). A WP edit can take up to 5 minutes to appear; redeploy to force it. If WP is down, fetchers return `null`/`[]`/fallback instead of throwing, so the site silently degrades to fallback content — check the WP endpoints directly when something looks stale:

```bash
curl -s https://bartowawards.com/wp-json/bartow/v1/config
```

Remote images are allowed only from `bartowawards.com`, `images.unsplash.com`, `www.mmawards.com` (see `next.config.ts`).

## Contact form (`src/app/api/contact/route.ts`)

`POST /api/contact` sends the form submission as an email to `MAIL_TO`. The transport depends on `MAIL_USER`:

| `MAIL_USER` | Transport | Needs |
|---|---|---|
| `@gmail.com` / `@googlemail.com` | Gmail SMTP via `nodemailer` | `MAIL_PASSWORD` = a Gmail **App Password** (requires 2-Step Verification) |
| anything else | Microsoft Graph `users/{MAIL_USER}/sendMail` (MSAL app-only auth) | `MSAL_*` vars, and `MAIL_USER` must be a licensed Microsoft 365 mailbox in that tenant |

Both paths send the same subject/HTML/reply-to.

### Environment variables

Set in `.env.local` for local dev **and** in Vercel project settings for production (`.env*` is gitignored; `.env.local` does not affect production). Redeploy after changing Vercel vars.

| Var | Purpose |
|---|---|
| `MAIL_USER` | Sender address; chooses the transport (above) |
| `MAIL_TO` | Where form submissions are delivered (can be any address) |
| `MAIL_PASSWORD` | Gmail App Password (Gmail path only) |
| `MSAL_TENANT_ID` | Azure "Directory (tenant) ID" (Graph path only) |
| `MSAL_CLIENT_ID` | Azure "Application (client) ID" (Graph path only) |
| `MSAL_CLIENT_SECRET` | Azure client secret **Value** — not the Secret ID (Graph path only) |

Never commit or paste secret values.

### Troubleshooting

- `The requested user '<addr>' is invalid` → `MAIL_USER` is not a mailbox in the Azure tenant (e.g. a Gmail address on the Graph path).
- `invalid_client` / `AADSTS700016` → wrong `MSAL_CLIENT_ID` (commonly the Secret ID was pasted instead of the Application ID) or wrong/expired secret.
- Graph 403 on send → the app registration needs the `Mail.Send` **application** permission with admin consent (granted by the Microsoft 365 admin / MSP).
- Gmail `Invalid login` → `MAIL_PASSWORD` is not an App Password, or 2-Step Verification is off.

## Conventions

- App Router, server components by default; `"use client"` only for interactive pieces (`ContactForm`, `CatalogClient`, `GalleryGrid`, carousels, reveal animations).
- Business data should come through `getBusinessConfig()` in components, not by importing `src/config/business.ts` directly.
- Animation uses `framer-motion`; icons `lucide-react`; toasts `react-hot-toast`; catalog search `fuse.js`; the catalog tour uses `driver.js`.
- Prefer adding content fields in WordPress over hard-coding copy in components.

## Open items

- Confirm the final sender mailbox/transport for the contact form in production (Gmail + App Password vs. a Microsoft 365 mailbox with `Mail.Send` consent granted).
- The `bartow-custom` WordPress plugin source is not version-controlled here; keep a copy somewhere durable.
