# Landing page redesign: handoff

Landing side of the cross-repo spec `../docs/specs/landing-redesign.md` (in the `ekklesiaio`
workspace repo). The spec holds the decisions and the page, section by section; this file holds
the progress log, the critique that started it, and how to pick the work up.

- **Where the work lands:** this plan merges to `main` as docs from `feature/landing-redesign`.
  The build then happens on a hidden preview page, `/[locale]/preview` (`noindex`, left out of the
  sitemap), in small PRs to `main`, each with its own Vercel preview. The last PR moves the new
  page to `/[locale]` and deletes the old sections. Old and new message keys live side by side
  until then (Luis, 2026-12-18).
- **Product truth:** `PRODUCT.md` (this repo) and `../web/PRODUCT.md`.
- **Chosen structure, first screen:** `docs/design/landing-redesign-hero-sketch.html`, a rough
  sketch in the current brand. It sets the composition only (three report steps beside a real
  report screen, the form as its own block below them, three header links, one italic in the
  H1), not final copy or spacing. Its group and address are
  example data, captioned as such.

## Progress

| Stage | Status | Commit |
| --- | --- | --- |
| 0. Critique, PRODUCT.md, plan; merge the plan; "under revision" line in web's BRAND.md | ✅ plan done (Dec 17, 2026; reviewed Dec 18) | see `git log` |
| 1. Copy, Spanish first, then English, beside the old keys; Luis approves before layout | ⏳ next | |
| 2. Hidden `/[locale]/preview` page, hero and header | | |
| 3. Sections 1–4 and the closing form, one PR each | | |
| 4. Screenshots from the staff app (seed data, example captions), both languages, once the "update what's pending" step is in production | | |
| 5. Finish and swap: acceptance checks in the spec, DESIGN.md, CLAUDE.md, move to `/[locale]` | | |
| (web) Brand guide Marketing section | | |

## How to resume (next session)

1. Read, in order: the spec (`../docs/specs/landing-redesign.md`), `PRODUCT.md`, this file.
2. Stage 1 is copy. Before writing section 2 ("an assistant for each group leader"), check in the
   staff app what a leader is shown while filing a report today (people not coming, earlier
   prayer requests to update, care logging), so nothing planned reads as built. The staff app runs
   at http://localhost:3001 (`web`); Luis signs in himself in the browser pane. The local data
   is seed data, safe for screenshots.
3. Copy goes in `messages/es.json` first, then `messages/en.json`; keys identical
   (`npm run check:messages`). Old section keys go when their sections are removed.
4. With Impeccable: the build is code-led (no image generation), inside the existing brand.
   Read `reference/craft-floor.md` before any UI edit. The structure was chosen in a surface
   round (seed reference `seed:bf8664eef2a09d95`); there is no `DESIGN.md`-level change.

## Waiting on Luis (none blocks the release)

- Francisco Morraz agreed to have his message shared with his name (Luis, 2026-12-18). Still to
  ask him: a photo, if any, and his OK on any clean-up and the English translation. The text is
  in `PRODUCT.md`.
- Pastor Hamilton's quote, in his own words. (He has agreed to naming Petra Carretera Sur.)
- Other leaders' testimonials, with names, photos and written permission.
- Photos: Luis, and a Petra group meeting.
- Written permission from each person named or pictured (see `PRODUCT.md`, People and places).

## Critique, Dec 17, 2026 (before the redesign)

Method: two independent reviews (design review, and Impeccable's detector on the rendered page
at 1440×900 and 390×844). Score **22/32** (Nielsen heuristics 7 and 10 n/a), Acceptable.

**Verdict:** category-interchangeable. Swap "small groups" for "projects" and the page still
works: pill badge, serif H1 with italic tail, floating dashboard card, before/after panels, dark
01–04 band, 6-card icon grid, AI split section, Mission/Vision cards, centred dark CTA. The
specific material (Iglesia Petra, WhatsApp/Excel/Docs, Acts 6, real prayer requests) existed
only as prose inside the template. Detector: 27 findings at desktop, 26 at mobile; icon tile
above every card title (10), eyebrow above every section H2 (6 of 6), italic-serif headline tails
(4), single-word last lines, placeholder contrast 3.2:1. Source scans were clean (the patterns
only show in rendered output).

| Heuristic | Score |
| --- | --- |
| 1 Visibility of system status | 3 |
| 2 Match with the real world | 2 |
| 3 User control and freedom | 3 |
| 4 Consistency and standards | 3 |
| 5 Error prevention | 3 |
| 6 Recognition over recall | 3 |
| 8 Aesthetic and minimalist | 2 |
| 9 Error recovery | 3 |

Findings, and where the plan answers each (P = priority, H = heuristic):

| ID | P | H | Where | What | Answered by |
|---|---|---|---|---|---|
| F1 | P1 | 2 | page.tsx order | Section order and shapes are the SaaS template | New structure (spec) |
| F2 | P1 | 8 | typography.tsx Eyebrow | Eyebrow + serif H2 on every section | Eyebrows on 2 sections at most |
| F3 | P1 | 2 | hero.tsx, reports-card.tsx | Made-up admin dashboard; leader invisible | Real report screen in the hero |
| F4 | P1 | 8 | features.tsx | 6 icon cards repeating How it works | Removed; leader section instead |
| F5 | P2 | 2 | problem.* | Stock cadence, six "And…" bullets | Rewritten with mercy, into the story |
| F6 | P2 | 8 | ai-insights.tsx, site-header.tsx:8 | Unbuilt AI is the tallest section, in the nav | Small "planned" block, no nav link |
| F7 | P2 | 2 | story.tsx | Best asset placed third, no photo, slogan H2 | Second, signed letter, photo slot |
| F8 | P2 | 2 | how-it-works.tsx | 01–04 template, abstract nouns | One prayer request's journey |
| F9 | P2 | 8 | philosophy.tsx | Mission/Vision cards, "X, not Y" H2 | Removed |
| F10 | P2 | 8 | en.json | "chase" ×4, "simple" ×5, "visibility" ×4 | Copy rewrite (stage 1) |
| F11 | P2 | 2 | en.json / es.json | Em-dash asides, triads, antitheses | Copy rewrite (stage 1) |
| F12 | P3 | 4 | hero.badge | Pill badge, "pilot churches" unnamed | Plain line naming Iglesia Bíblica Petra Managua |
| F13 | P2 | — | hero.tsx:16,54 | At 1024px the card wraps, empty right half | Hero rebuild (stage 3) |
| F14 | P3 | 1 | form success | Only "check your inbox" | Say what happens next |
| F15 | P3 | 4 | form.* | "Join the waitlist" vs "Notify me"; ES drift | One phrase per locale |
| F16 | P3 | 9 | form.invalid | Same message for empty and malformed | Split the two cases |
| F17 | P2 | 8 | mobile /es | ~15 phone screens | Fewer, non-repeating sections |
| F18 | P3 | 2 | cta.* | Slogan triad closer | Honest close (maybe Matthew 9:37–38) |
| F19 | P2 | 8 | whole page | No people or photos | Photo and testimonial slots |
| F20 | P3 | 4 | waitlist-form-client.tsx:170 | Placeholder ignores `--field-placeholder` | `placeholder:text-ink-muted` |
| F21 | P3 | 8 | item descriptions | One-word last lines | `text-pretty` |

F14–F16, F20 and F21 are small and independent of the redesign; fix them in the stage that
touches those files.

## Decisions taken while planning (Dec 17, 2026)

- A new visual identity was considered and **declined**: the brand stays; small token
  adjustments only with a reason, in `web`. (The look round's sketches were not kept.)
- Of three structures (the report as the page, one person's story, voices first), Luis chose
  **the report as the page**.
- Voice: honest about weakness, with mercy; Matthew 9:36–38 (the harvest is plentiful, the
  laborers few). The product helps leaders first, then elders.

## Decisions taken in the review (Dec 18, 2026)

- **Leaders first, pastors decide.** The page leads with small-group leaders; pastors and elders
  are the ones who decide (`PRODUCT.md`, Users).
- **Example data, labelled.** Names, groups and places on product screens are invented and carry
  a *Datos de ejemplo* / *Example data* caption; never framed as Petra's report.
- **Hidden preview page.** The build lands in small PRs to `main` at `/[locale]/preview`; the last
  PR swaps it in.
- **Screenshots after the pending step.** The "update what's pending" report step ships before
  the new page, so screenshots are taken once it is in production and the hero shows it.
- **Petra Carretera Sur can be named.** Pastor Hamilton agreed.
- **Hero form as its own block** below report steps 1 to 3, not as a fourth step; sections get
  their own titles, not the step names.
- **One italic, in the H1 only** (*del domingo.*, weight 400); every other heading plain.
- **Three header links:** Nuestra historia · Para líderes · Para pastores.
- **The Petra line in the hero:** *Nació en la Iglesia Bíblica Petra Managua, donde se usa cada
  semana.* / *Born at Iglesia Bíblica Petra Managua, where it's used every week.* The church's
  full name on first mention (hero and founder story), then *Petra* (`PRODUCT.md`).
