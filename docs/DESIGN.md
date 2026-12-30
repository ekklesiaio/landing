# ekklesiaio landing page — build spec

Pre-launch landing page for **ekklesiaio** (small-group reporting for churches) at **https://ekklesiaio.com**.
Single job: build awareness and collect waitlist emails, in **English and Spanish**.

This spec was written alongside the approved design. When this file and the design reference disagree on **behavior**, this file wins. When they disagree on **visual values**, the design reference wins.

| Source | What it's for |
|---|---|
| `../docs/specs/landing-redesign.md`, `PRODUCT.md`, `docs/LANDING-REDESIGN.md` | **The home page since the Dec 2026 redesign:** section order, what each section says, the decisions behind it (numbered "decision N" in code comments), and the progress log. `docs/design/landing-redesign-hero-sketch.html` sets the first screen's composition. |
| `docs/design/landing-page.dc.html` | The **original** page (before the redesign). Still the reference for shared details the redesign kept: the form, footer, header bar, buttons and logo. Its sections, section order and copy are replaced. |
| `docs/design/waitlist-states.dc.html` | The six form states. |
| `docs/design/social-card.dc.html` | The 1200×630 share card. Rebuild it with `next/og`. |
| `brand/theme.css` | Tailwind v4 `@theme` tokens, **generated from `web/tokens/brand.json`** (change tokens there and run `pnpm tokens` in web). **Use these tokens; don't hard-code hex values in components.** |
| `messages/en.json`, `messages/es.json` | All copy. Keys mirror the design. **No user-facing string in components.** |
| `public/brand/*` | Logo files (see §3.4). |

---

## 1. Stack

Use the current stable versions at scaffold time, and check each library's current docs before using its API.

| Concern | Choice | Notes |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript (strict)** | `src/` dir. Server Components by default. |
| Styling | **Tailwind CSS v4** | `@import "../brand/theme.css"` in `globals.css`. No CSS-in-JS. |
| i18n | **next-intl** | Locale-prefixed routing, `es` (default) and `en`. See §6. |
| Validation | **zod** | Shared schema for the form and the server action. |
| Database | **Postgres on Neon** via the Vercel Marketplace, using **Drizzle ORM** + `@neondatabase/serverless` | One table (§5.3). Migrations generated with drizzle-kit and applied at build time (§5.5). |
| Email | **Resend** (domain already verified on Luis's DNS) + **React Email** templates | Transactional double opt-in now; the same contacts can be synced to Resend for the launch broadcast later. |
| Bot protection | **Cloudflare Turnstile** (managed / invisible mode) + a honeypot field | Verified server-side in the action. |
| Rate limiting | **Upstash Redis + `@upstash/ratelimit`** via the Vercel Marketplace | 5 submissions per IP per 10 min. |
| Analytics | **@vercel/analytics** | Track a `waitlist_submit` custom event with `{ locale, source }`. No cookies, so no consent banner needed for this. On Vercel's Free plan (where the project stays) only page views are recorded; signup counts come from the `waitlist_signups` table. |
| Icons | Inline SVG components (paths are in the design file) | Don't add an icon library for the dozen icons used. |
| Hosting | **Vercel**; DNS on **Cloudflare** | Cloudflare records for Vercel should be **DNS only (grey cloud)**, not proxied. |

Don't add a component library (shadcn, etc.) for this page; the components are simple. Keep dependencies minimal.

## 2. Project structure

```
src/
  app/
    [locale]/
      layout.tsx            # <html lang>, fonts, NextIntlClientProvider, Analytics
      page.tsx              # the landing page (composes sections)
      confirm/page.tsx      # double opt-in landing (§5.4)
      unsubscribe/page.tsx
      privacy/page.tsx      # placeholder content, flagged as DRAFT (§9)
      opengraph-image.tsx   # per-locale share card via next/og (§7)
    globals.css
    sitemap.ts
    robots.ts
  components/
    site-header.tsx         # logo, nav, LanguageSwitcher, header CTA
    language-switcher.tsx
    waitlist-form.tsx       # "use client"; variant: "light" | "dark"; source: "hero" | "cta"
    phone-screen.tsx        # PhoneScreen / DesktopScreen frames for product screenshots
    sections/
      hero.tsx  origin.tsx  leaders.tsx  pastors.tsx
      next.tsx  closing.tsx  site-footer.tsx
    icons.tsx
    logo.tsx                # <Logo variant="light|dark" />, <LogoMark />
  i18n/
    routing.ts  request.ts  navigation.ts
  middleware.ts             # next-intl middleware (locale detection, §6)
  server/
    waitlist-action.ts      # "use server"
    db/schema.ts  db/client.ts
    email/confirm-email.tsx # React Email template
    turnstile.ts  ratelimit.ts  tokens.ts
    retention.ts            # 30-day purge of unconfirmed sign-ups (§5.6)
brand/theme.css
messages/en.json  messages/es.json
docs/DESIGN.md  docs/design/*
public/brand/*
```

## 3. Visual system

### 3.1 Tokens
Everything is in `brand/theme.css`, generated from the shared tokens in `web/tokens/` (don't edit it here). Key rules:

- **Gold never carries text on light backgrounds.** Use `gold-500` for fills, dots and underlines, and for buttons with **navy text** (8.6:1). For gold-looking text on light backgrounds, use `gold-800` (status labels, weekdays) or `gold-900` (on gold tints).
- Body text is `ink`, secondary text is `muted`. `subtle` is decorative only.
- On navy sections, use white headings, `on-dark` body text, and `gold-500` for accents.
- Page background is `paper`. White sections and cards are `surface`. Tinted sections are `navy-50`.

### 3.2 Fonts (`next/font/google`)
- **Newsreader** (variable, with optical size): Medium 500 for all Newsreader text, Italic 400, plus SemiBold 600 for the wordmark only → `--font-newsreader`. No Regular 400: its 56 KB loaded before the mobile LCP for three quote lines, now Medium (Luis, Dec 18, 2026), so Newsreader text needs `font-medium`. Used for all headings, the founder letter's signature and stewardship line, the quotes, and the weekday labels in Para pastores. *Italic 400* is the emphasis style, used once on the page: `hero.titleEm` in the H1 (spec decision 14).
- **Figtree**: 400, 500, 600, 700 → `--font-figtree`. Body and UI.
- **Wordmark:** "EkklesiaIO" in Newsreader SemiBold (600), 58px with letter-spacing -1 inside the logo SVG (see §3.4). Inter is no longer used.

### 3.3 Layout rules
- Content container: `max-w-[1200px] mx-auto px-6`.
- Section vertical padding: `py-[clamp(48px,9vw,120px)]` (`sectionPadding` in `typography.tsx`; closing form: `clamp(64px,9vw,112px)`).
- Columns are CSS grids that stack below `md` (768px) or `lg` (1024px); the hero's grid areas are in `globals.css` (`.hero-grid`). With Tailwind v4, `col-span-*` resets the start column: use `col-[a/b]` when a start is set.
- No eyebrows and no icon tiles (critique). Status labels in Lo que viene (*Próximamente*, *Planeado*) are plain `gold-800` text, not pills.
- Touch targets ≥ 44px. Inputs and buttons are 52px high.
- Header: sticky, `bg-paper/90 backdrop-blur border-b border-line`, one row at every width. The three section links show from 1024px (they don't fit at 768px), so `scroll-padding-top` is one value (88px).

### 3.4 Logo
`public/brand/`:
- `logo-horizontal.svg`: mark + wordmark for light backgrounds (cropped viewBox `46 28 354 54`). The mark is drawn at scale 1 with its bottom on the text baseline, its roof at the cap height and the cross tip at the ascenders.
- `logo-horizontal-on-dark.svg`: the same lockup for navy backgrounds (white mark and "Ekklesia" text, bright gold "IO").
- `icon.svg`: the navy rounded-square app icon. Use it for the **favicon** (`app/icon.svg`) and `apple-icon`.
- `icon-gold.svg`: the gold circle. Use it for social avatars.

The wordmark is **live `<text>` in Newsreader SemiBold**, not outlined paths: "Ekklesia" in navy (white on navy) and "IO" in `gold-800` on light backgrounds or `gold-500` on navy, because gold never carries text on a light ground. Render the logo **inline** (as a React component) so it uses the page's loaded Newsreader via `font-display`. Don't use `<img src="logo.svg">`, because an `<img>` can't use web fonts and falls back to Georgia. *TODO (Luis): export an outlined version of the wordmark from a vector editor; then `<img>`/`next/image` becomes fine everywhere.*

## 4. Page anatomy (top → bottom)

Every string below comes from `messages/*.json` (namespace in brackets). The why behind each section is in `../docs/specs/landing-redesign.md`; leaders come first.

1. **Header**: logo (links to `#top`), section links [`header.*` → `#story`, `#leaders`, `#pastors`; from 1024px], **LanguageSwitcher** (§6.3), header CTA [`nav.cta`] → `#waitlist` (navy button).
2. **Hero** (`#top`) [`hero`]: the origin line (Petra) above the H1; H1 = `hero.titleA` + `<em>` `hero.titleEm`; lead; an `<ol>` of the three report steps [`hero.steps`]; the **WaitlistForm** as its own block (`id="waitlist"`, variant light, source `hero`, label `hero.formLine`); a `PhoneScreen` with the *Datos de ejemplo* caption [`example.caption`]. Order by width (`.hero-grid` in `globals.css`): on phones, form → phone, with no steps (Para líderes repeats them); from 768px, the form, then the phone beside the steps; from 1024px, steps → form in the left column, with the phone in its own column on the right.
3. **Nuestra historia** (`#story`, surface band) [`origin`]: the founder's letter, signed, with Luis's 64px round portrait beside the signature (`Portrait`, decorative alt); the stewardship line with a gold rule; a slot for a group photo (`founderPhoto`, empty until there's one with permission). Francisco's quote in Para pastores has his 48px portrait beside his name.
4. **Para líderes** (`#leaders`) [`leaders`]: a phone screen (sticky from 768px) beside the four things a leader does, starting with *Ponte al día* (the catch-up step that opens a new report), then the support block on `navy-50` (hidden below 768px).
5. **Para pastores** (`#pastors`, surface band) [`pastors`]: the week in four bands (Tuesday night to the next Tuesday), weekday in `gold-800` Newsreader; two `DesktopScreen`s (hidden below 768px); Francisco's quote under the Thursday band; the privacy line and the week block. Below 768px the two Tuesday bands and the week block are hidden.
6. **Lo que viene** (`#next`) [`next`]: labelled, not built yet. a *Próximamente* card (Invitados), then the *Planeado* AI block on `navy-50` with three promises and the one example card (AI asks about someone whose latest notes speak of a hard time with no care logged since; its two buttons are `aria-hidden` pictures, not controls; the card is hidden below 768px).

Page budget (spec): at 390px, each language at most about 9.5 phone screens tall (Luis, Dec 18, 2026; the spec first said about 8). Everything hidden below 768px is hidden for that budget. Measured Dec 18, 2026: 9.59 (ES), 9.25 (EN).
7. **Closing form** (`#join`, navy) [`closing`]: heading and the honest line about what happens next on the left; the **WaitlistForm** (variant dark, source `cta`) on the right. A pilot signup can go under the form later.
8. **Footer** (navy-950): wordmark (HTML text in Newsreader SemiBold, "Ekklesia" white + "IO" gold), © year, links [`footer.privacy` → `/[locale]/privacy`, `footer.contact` → `mailto:` the `CONTACT_EMAIL` env var], then icon-only links to the Facebook, X and LinkedIn profiles (URLs in `src/lib/social.ts`; `aria-label` from `footer.social.*`; 20px glyph in a 44×44 hit area; new tab, `rel="me noopener noreferrer"`).

Product images are **real screenshots** from the staff app with seed data, captioned as example data (spec decisions 5 and 9). They live in `public/screens/{es,en}/` as WebP, shown with `ScreenImage` (`next/image`, lazy except the hero's, which is the mobile LCP), with translated alt text in `example.*Alt`. `docs/SCREENS.md` lists them and how to retake them. Don't draw mockups in their place.

## 5. Waitlist

### 5.1 Form (`waitlist-form.tsx`, client component)
- Uses `useActionState` with the server action. It's a real `<form action={…}>`, so it works without JavaScript.
- Fields: `email` (type email, `autocomplete="email"`, visible `<label>`), hidden `locale`, hidden `source`, the Turnstile token, and a **honeypot** text input (`name="company"`, visually hidden, `tabIndex={-1}`, `autoComplete="off"`, labelled `form.honeypotLabel`).
- Client-side zod check before submitting, so the error shows instantly. The server re-validates.
- The message area is `role="status"` / `aria-live="polite"`, and the input gets `aria-invalid` + `aria-describedby` on error.

### 5.2 States (see `docs/design/waitlist-states.dc.html`)
| State | UI |
|---|---|
| idle | Default |
| focused | Navy border + gold focus halo (`shadow-focus`). Use `focus-visible` on buttons and links too. |
| submitting | Input and button disabled, button shows a spinner + `form.loading` (hero) or `form.ctaLoading` (CTA). |
| invalid email | Red border (`danger`, or `danger-on-dark` in the CTA) + `form.invalidEmpty` for an empty field or `form.invalid` for a malformed address (client check and server answer alike) |
| success | The form is replaced by the success box [`form.successTitle`, `form.successBody`] |
| server error | `form.serverError`; the button reads `form.retry` |

**No enumeration:** a new email, a pending email and an already-confirmed email all show **the same success state**.

### 5.3 Server action (`server/waitlist-action.ts`)
1. Parse the `FormData` with zod. Normalize the email (`trim`, lowercase).
2. If the honeypot is filled → return `success` without doing anything.
3. Verify the Turnstile token (`TURNSTILE_SECRET_KEY`). On failure → `error`.
4. Rate limit by IP (`x-forwarded-for`), 5 per 10 min. If over the limit → `error`.
5. Upsert into `waitlist_signups`:
   - new → insert `pending` with a fresh confirm token (store **only its SHA-256 hash**), and send the confirmation email.
   - existing `pending` → rotate the token and resend the email, but at most once per 10 minutes.
   - existing `confirmed` → do nothing.
   - existing `unsubscribed` → set back to `pending` and send the confirmation email.
6. Track the `waitlist_submit` analytics event. Return `{ status: "success" }`.

```ts
// server/db/schema.ts (Drizzle)
waitlist_signups (
  id               uuid pk default gen_random_uuid(),
  email            text not null unique,          -- stored lowercase
  locale           text not null,                 -- 'en' | 'es'
  source           text not null,                 -- 'hero' | 'cta'
  status           text not null default 'pending', -- 'pending' | 'confirmed' | 'unsubscribed'
  confirm_token_hash text,
  confirm_sent_at  timestamptz,
  confirmed_at     timestamptz,
  unsubscribe_token text not null,                -- random, URL-safe, stable
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
)
```

### 5.4 Double opt-in
- Email (React Email, `server/email/confirm-email.tsx`), in the **signup's locale**, using the `email.*` keys. It's simple and on-brand: logo, heading, body, a navy button linking to `https://ekklesiaio.com/{locale}/confirm?token=…`, the ignore note, and an unsubscribe link. From: `EMAIL_FROM_NAME <EMAIL_FROM>` (e.g. `ekklesiaio` and `hello@ekklesiaio.com`; the name is optional). Include a `List-Unsubscribe` header.
- Tokens expire after **72 hours**.
- `/[locale]/confirm`: opening the link changes nothing; a valid token shows a "Confirm my email" button whose POST marks it `confirmed` and shows `confirm.title` / `confirm.body` (an already-confirmed link shows that too). Invalid or expired → `confirm.invalidTitle` / `confirm.invalidBody` with a link back to `/#waitlist`. Same visual shell as the landing page (header + a centered card on paper + footer).
- `/[locale]/unsubscribe?token=…` → set `unsubscribed` and show `unsubscribe.*`.
- Pages that use tokens must be `noindex`.

### 5.5 Database migrations
- **Generate** with `npm run db:generate` (drizzle-kit). Commit the SQL and `drizzle/meta/` together.
- **Applied at build time on Vercel.** The `vercel-build` script runs `scripts/migrate.mts` (Drizzle's programmatic migrator over the Neon WebSocket driver) before `next build`. It runs only when `VERCEL_ENV` is `production` or `preview`, uses `DATABASE_URL_UNPOOLED` (falling back to `DATABASE_URL`), and logs which migrations ran. A failed migration fails the build, so the deploy doesn't go out.
- **Locally**, run `npm run db:migrate` (drizzle-kit) against the Neon dev branch.
- **Never run `drizzle-kit push` against a shared database.** It bypasses the migration history.
- **Every migration must be backward-compatible with the code that's currently deployed.** Migrations run before the new code is live, and the old deployment keeps serving traffic until it's replaced (a rollback also puts old code on the new schema). Use **expand → deploy → contract**:
  1. *Expand:* add new tables or nullable/defaulted columns; don't rename or drop anything the live code uses.
  2. *Deploy* the code that uses the new shape (and, if needed, backfills).
  3. *Contract:* in a later deploy, once no running code depends on it, drop or rename the old columns.

### 5.6 Retention: unconfirmed sign-ups
The privacy policy (`docs/privacy-policy.md`) promises that sign-ups never confirmed are deleted after 30 days. A daily Vercel Cron enforces it.
- **Schedule:** `vercel.json` `crons` calls `GET /api/cron/purge-pending` daily at `0 6 * * *` (UTC). On Hobby, Vercel may run it any time within that hour. Crons run on the production deployment only.
- **Auth:** Vercel sends `Authorization: Bearer $CRON_SECRET`. The route compares it in constant time and answers 401 otherwise. If `CRON_SECRET` isn't set, every call is refused, so the route never runs unauthenticated. Set `CRON_SECRET` (a random string, 16+ characters) in the Vercel project's **Production** environment.
- **Rule** (`server/retention.ts` → `deleteStalePending` in `server/waitlist-repo.ts`): delete rows with `status = 'pending'` and `created_at` older than 30 days, **unless their confirm link is still valid** (`confirm_sent_at` within the 72-hour TTL, §5.4). A re-signup keeps the row's original `created_at` but sends a fresh link; without this guard, the cron could delete a row minutes after its new email went out. Such a row is deleted on the first run after its link expires. Confirmed and unsubscribed rows are never touched.
- **Result:** the route logs `[cron] purge-pending: deleted N unconfirmed signup(s)` and returns `{ "deleted": N }`. Errors log and return 500. Vercel doesn't retry, so a failed run is caught up by the next day's (the delete is idempotent; duplicate deliveries are harmless).
- **Run it by hand:** `curl -H "Authorization: Bearer $CRON_SECRET" https://ekklesiaio.com/api/cron/purge-pending`, or locally against the dev database with `CRON_SECRET` in `.env.local` (it really deletes rows).

## 6. Internationalization

### 6.1 Routing
- next-intl with `locales: ['en','es']`, `defaultLocale: 'es'`, `localePrefix: 'always'`, so URLs are `/en`, `/es`, `/es/confirm`, etc.
- `/` → middleware redirects to the best locale.

### 6.2 Detection order (handled by next-intl middleware)
1. The `NEXT_LOCALE` cookie (set when the user picks a language)
2. The `Accept-Language` header → the best match of `es` or `en` (any `es-*` maps to `es`, any `en-*` to `en`)
3. `es` as the fallback (most of our churches are Spanish-speaking)

### 6.3 Language switcher
- A segmented control: a globe icon followed by **EN | ES** buttons. The active one is a navy fill with white text; the other is transparent with `ink` text. Its container has a 1px `line-strong` border, a 10px radius and a white fill (see the design).
- Implement the options as **links** to the same path in the other locale (next-intl `Link` with `locale`), so it works without JavaScript and crawlers see both URLs. Give each link `lang`, `hrefLang`, and an `aria-label` of "English"/"Español", and mark the current one `aria-current="true"`.
- Choosing a language persists the `NEXT_LOCALE` cookie (next-intl does this).

### 6.4 SEO
- `<html lang>` = the current locale.
- `generateMetadata` per locale: `meta.title`, `meta.description`, `alternates.canonical`, and `alternates.languages` = `{ en: '/en', es: '/es', 'x-default': '/' }` (hreflang).
- `sitemap.ts` lists `/en`, `/es` and `/en|es/privacy` with alternates. `robots.ts` allows all and disallows `/*/confirm` and `/*/unsubscribe`.

## 7. Share image
`app/[locale]/opengraph-image.tsx` uses `ImageResponse` (1200×630) to rebuild `docs/design/social-card.dc.html` per locale:

- **Background:** navy.
- **Top row:** the gold circle icon and the "Ekklesia" + gold "IO" wordmark (Newsreader SemiBold) on the left. No badge (removed with the redesign, Dec 18, 2026, like the hero's).
- **Headline:** Newsreader 88px, with the italic tail in gold.
- **Subline:** `on-dark` 28px.
- **Decoration:** a large faint (8% white) logo mark in the bottom-right corner.

Load the fonts as ArrayBuffers for `ImageResponse`. Set `alt` from `meta.ogAlt`. The headline comes from `hero.titleA` + `hero.titleEm`, and the subline from `og.subline`.

## 8. Accessibility checklist
- Exactly one `h1` per page, with sections labelled by their `h2` (`aria-labelledby`).
- Real `<button>`, `<a>`, `<label>`. Focus is visible everywhere (gold halo or a 2px navy outline).
- Contrast: follow the token rules in §3.1; they're pre-checked.
- `prefers-reduced-motion`: no animations are required. If you add any, disable them under that setting.
- Decorative SVGs get `aria-hidden="true"`. Each screenshot gets translated alt text; an empty screen frame is `aria-hidden`.

## 9. Open items for Luis (don't invent these)
- [x] **Privacy policy text.** Done: approved text in `docs/privacy-policy.md` (2026-10-08).
  Original brief: Build `/[locale]/privacy` with a clearly marked DRAFT notice (`privacy.draftNotice`) and a short list of facts only: what is collected (email, language, signup source), why (launch updates), the provider list (Vercel, Neon, Resend, Cloudflare), how to unsubscribe, the contact email, and that reports and data are never used to train AI models. It must also **reference Cloudflare's [Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/)**, a condition of running Turnstile in Invisible mode (the addendum is English-only, so the Spanish page notes that). Luis reviews and finalizes it.
- [ ] `CONTACT_EMAIL` and `EMAIL_FROM` addresses.
- [ ] An outlined wordmark SVG (§3.4).
- [x] Real staff-app screenshots in the screen frames (redesign stage 4, Dec 18, 2026). Para líderes' phone screen was retaken with the *Ponte al día* step on Dec 22, 2026; the hero keeps step 1 (`docs/SCREENS.md`).

## 10. Environment variables
```
NEXT_PUBLIC_SITE_URL=https://ekklesiaio.com
DATABASE_URL=                      # Neon, pooled (Vercel Marketplace sets it)
DATABASE_URL_UNPOOLED=             # Neon, direct; used by build-time migrations (§5.5)
RESEND_API_KEY=
EMAIL_FROM=hello@ekklesiaio.com
EMAIL_FROM_NAME=ekklesiaio
CONTACT_EMAIL=hello@ekklesiaio.com
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
KV_REST_API_URL=                   # Upstash Redis (Vercel Marketplace sets it)
KV_REST_API_TOKEN=
CRON_SECRET=                       # random, 16+ chars; Vercel sends it to the cron route (§5.6)
```
Commit a `.env.example`. Never commit real values.

## 11. Suggested build order (one PR / commit series each)
1. **Scaffold:** Next.js + TS + Tailwind v4 + `brand/theme.css` + fonts + ESLint/Prettier; deploy an empty page to Vercel.
2. **i18n:** next-intl routing, middleware, messages, LanguageSwitcher, metadata and hreflang.
3. **Static page:** header, every section, footer, both illustrations, logo components. Match the design at 1440px and 390px.
4. **Waitlist:** DB schema + migration, server action, form states, Turnstile, rate limit.
5. **Email:** React Email template, Resend send, the confirm and unsubscribe pages.
6. **Polish:** OG images, sitemap/robots, analytics event, accessibility pass, Lighthouse (target ≥ 95 on every category).

Testing: unit-test the zod schema and the action's branches (new, pending, confirmed, unsubscribed, honeypot, rate-limited) with Vitest and a mocked DB and Resend. Add one Playwright smoke test per locale: the page loads, the language switch works, and invalid then valid email submission shows the right states.
