# Landing page redesign: handoff

Landing side of the cross-repo spec `../docs/specs/landing-redesign.md` (in the `ekklesiaio`
workspace repo). The spec holds the decisions and the page, section by section; this file holds
the progress log, the critique that started it, and how to pick the work up.

- **Where the work lands:** `feature/landing-redesign` stays open until the redesign is done
  (Luis, 2026-12-18). Each stage is a small PR into that branch, with its own Vercel preview; the
  branch (PR #24) merges to `main` once, at the end. The live page on `main` doesn't change until
  then, so the plan files here (`PRODUCT.md`, this file) live on the branch too. Small fixes that
  can't wait (F14–F16) go to `main` separately and are merged into the branch.
- **Product truth:** `PRODUCT.md` (this repo) and `../web/PRODUCT.md`.
- **Chosen structure, first screen:** `docs/design/landing-redesign-hero-sketch.html`, a rough
  sketch in the current brand. It sets the composition only (three report steps beside a real
  report screen, the form as its own block below them, three header links, one italic in the
  H1), not final copy or spacing. Its group and address are
  example data, captioned as such.

## Progress

| Stage | Status | Commit |
| --- | --- | --- |
| 0. Critique, PRODUCT.md, plan; merge the spec; "under revision" line in web's BRAND.md | ✅ plan done (Dec 17, 2026; reviewed Dec 18) | see `git log` |
| 1. Copy, Spanish first, then English, beside the old keys; Luis approves before layout | ✅ merged into this branch (Dec 18, 2026; PR #25) | `c77961c`, `90645dc` |
| 2. Hero and header (check the header fits at 768px) | ✅ merged into this branch (Dec 18, 2026; PR #26). The header didn't fit at 768px (it wrapped to 108px in both languages), so the links show from 1024px and `scroll-padding-top` is one value (88px). Phone is a placeholder sized like the screenshot. The hero form's label is `hero.formLine` (one prompt). Header links `#leaders` and `#pastors` land once stage 3 adds those sections | `9972811`…`8c2736e` |
| 3. Sections 1–4 and the closing form, one PR each | ✅ merged into this branch (Dec 18, 2026). Section 1 (Nuestra historia) ✅ merged (Dec 18, 2026; PR #28): the letter replaces the old Problem and Story sections on the page (their files and keys go in stage 5); photo slot in `origin.tsx`, empty until a photo with permission arrives. Section 2 (Para líderes) ✅ merged (Dec 18, 2026; PR #29): one phone placeholder beside the four items, then the support block; replaces the old Features grid on the page. The "update what's pending" step isn't in production, so `leaders.pending` is off (`pendingStepShipped`, now in `src/lib/product-status.ts`) and it goes in section 4 as Próximamente. Section 3 (Para pastores) ✅ merged (Dec 18, 2026; PR #30): the spec's 4-step journey (Luis, Dec 18) in four bands, two desktop-ratio screen placeholders (Wednesday, Thursday; hidden below 768px, Luis, Dec 18), Francisco's quote under the Thursday band, the privacy line and the week block; replaces the old How it works band. Section 4 (Lo que viene) ✅ merged (Dec 18, 2026; PR #31): Próximamente for leaders (while `pendingStepShipped` is false) and for Guests, then the Planeado AI block with the three promises and the one example card; replaces the old AI insights and Philosophy sections. Closing form ✅ merged (Dec 18, 2026; PR #32): `closing.*` on navy, heading and honest line on the left, the second `WaitlistForm` (`source="cta"`, unchanged) in its own column, with room under it for a pilot signup; replaces the old centred closing CTA. **Over budget:** at 390px the finished page is 12.1 (EN) to 12.5 (ES) phone screens against ~8 (the old page was ~15); fixed in stage 5. (Earlier figures in this row were measured at 375px: the test frame's scrollbar took 15px.) | `74ed348`…`d087bb4` (section 1), `a4e8dd6` (section 2), `2460522`, `4ee75f0` (section 3), `35c906a` (section 4), `35f60a7` (closing form) |
| Form copy (F14–F16, F20) | ✅ merged into this branch (Dec 18, 2026; PR #33); copy approved by Luis (Dec 18). One phrase per locale ("Unirme a la lista" / "Join the waitlist") on all three buttons; the success box says to confirm (72-hour link, check spam) and that we'll write once at launch; `form.invalidEmpty` for an empty field, `form.invalid` for a malformed one, on the client check and the server's answer; placeholder in `text-muted`. Reaches the live page with the branch, not separately on `main` | `9a30862` |
| 4. Screenshots from the staff app (seed data, example captions), both languages, once the "update what's pending" step is in production | ✅ merged into this branch (Dec 18, 2026; PR #37). Taken from the flow in production that day instead of waiting for the pending step (spec decision 11; Luis, Dec 18). Four screens per language in `public/screens/{es,en}/` (WebP, 28–55 KB): hero, step 1 of a new report; Para líderes, the attendance list with "hasn't come to the last 6 meetings"; Para pastores, Prayer & follow-up (Wednesday) and an elder–leader conversation (Thursday). Translated alt text in `example.*Alt` (243 keys). Hero image eager with high fetch priority; the rest lazy, so the two desktop screens (hidden below 768px) aren't fetched on phones. `docs/SCREENS.md` lists them and how to retake them. Retake the hero and attendance screens once the pending step ships: done Dec 22, 2026 (PR #47): Para líderes shows one *Ponte al día* prayer item; the hero keeps step 1, which its list highlights (Luis, Dec 22). The review's one note (the alt text used "him" where the seed messages are masculine under the name Ruth) was applied: the alt text is gender-neutral | `1eddd63`, `60a61fc` |
| 5. Finish: acceptance checks in the spec, DESIGN.md, CLAUDE.md; merge the branch to `main` | 🚧 Cleanup ✅ merged (Dec 18, 2026; PR #34, with the review's notes: DESIGN.md's hero order and week span, 15 unused icons deleted). Deleted the old sections (Problem, Story, How it works, Features, AI insights, Philosophy, closing CTA), the two illustration cards, `Eyebrow` and `WithBrandName`, and their keys (`groups`, `mock`, `problem`, `story`, `how`, `features`, `ai`, `card`, `philosophy`, `cta`, `nav.how/features/ai`, `hero.tagline/p1/p2/howLink/noSpam`): 362 → 240 keys. DESIGN.md (sources, structure, §3, §4, form states) and CLAUDE.md describe the new page. Share image ✅ merged (Dec 18, 2026; PR #35): the badge is dropped (Luis, Dec 18), so `hero.badge` and the Figtree SemiBold TTF go too (239 keys). Email subject ✅ merged (Dec 18, 2026; PR #36): ES "Confirma tu lugar en la lista de EkklesiaIO" to match "Unirme a la lista" (F15; Luis, Dec 18); EN already says "waitlist" and stays. `send-confirmation.test.ts` expected the old subject and the formal *su* copy, which is why it had failed since before the redesign; it now matches and all 75 tests pass. Page height in review (Dec 18, 2026): branch `feature/landing-page-height`. Luis set the budget to about 9.5 phone screens at 390px (the spec said ~8; reaching 8 would cut the leaders' screenshot and Lo que viene's honest lines) and chose the cuts that repeat other parts: below 768px, the hero's steps, Para líderes' support block, Para pastores' two Tuesday bands and week block, and Lo que viene's example card; at every width, the letter's second paragraph (`origin.p2`; p3/p4 renumbered) and the `pastors.notify` line (241 keys); section padding 48px on phones. 12.55 → 9.59 (ES), 12.09 → 9.25 (EN). Still to do: web's social images (`web/docs/design/brand/social/`), the acceptance checks once stage 4's screenshots are in, and the merge to `main` | `af60328`, `04dad93` (cleanup), `74ff03f` (share image), `d660f0e` (email subject) |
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

- ~~Francisco Morraz's photo~~ and ~~Luis's photo~~: both sent Dec 18, 2026, and on the page as
  small round portraits beside each name (`src/components/portrait.tsx`, files in
  `public/people/`, 192px WebP, 3.5 and 4.8 KB, lazy). Francisco agreed to have his message
  shared with his name, lightly cleaned up and translated into English (Luis, 2026-12-18).
- Pastor Hamilton's testimonial, in his own words, and photos of him. Luis will get them after
  the redesign merges to `main`; they don't block it (Luis, Dec 18). He has agreed to being named
  in the letter and to naming Petra Carretera Sur.
- Other leaders' testimonials, with names, photos and written permission.
- Photos: a Petra group meeting (the slot in `origin.tsx`).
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
| F13 | P2 | — | hero.tsx:16,54 | At 1024px the card wraps, empty right half | Hero rebuild (stage 2) |
| F14 | P3 | 1 | form success | Only "check your inbox" | Say what happens next |
| F15 | P3 | 4 | form.* | "Join the waitlist" vs "Notify me"; ES drift | One phrase per locale |
| F16 | P3 | 9 | form.invalid | Same message for empty and malformed | Split the two cases |
| F17 | P2 | 8 | mobile /es | ~15 phone screens | Fewer, non-repeating sections |
| F18 | P3 | 2 | cta.* | Slogan triad closer | Honest close (maybe Matthew 9:37–38) |
| F19 | P2 | 8 | whole page | No people or photos | Photo and testimonial slots |
| F20 | P3 | 4 | waitlist-form-client.tsx:170 | Placeholder ignores `--field-placeholder` | `placeholder:text-ink-muted` |
| F21 | P3 | 8 | item descriptions | One-word last lines | `text-pretty` |

F14–F16, F20 and F21 are small and independent of the redesign; fix them in the stage that
touches those files. On the branch they reach the live page only when it merges; F16's split
message key and its `waitlist-form-client.tsx` change go in the same PR. The placeholder uses
`placeholder:text-muted`, the alias in `brand/theme.css` the rest of that file uses.

## Acceptance checks, Dec 18, 2026 (after stage 5's page-height cut, `5082147`)

| Check | Result |
| --- | --- |
| Critique ≥ 27/32, H2 and H8 ≥ 3 | ✅ **27/32**, one review (Claude), not two independent ones as on Dec 17; Impeccable isn't installed on this machine, so its detector's patterns were checked in the rendered DOM instead. H1 4 (the success message says what happens next), H2 3, H3 3, H4 4 (one join phrase per locale), H5 3, H6 3, H8 3, H9 4 (empty and malformed emails split). H2 stays at 3 because the English screenshots show the seed data's Spanish prayer requests and Lo que viene says "MCP connector" to pastors; H8 stays at 3 because Lo que viene is still dense |
| Detector: no eyebrows, no icon tiles, no italic but the H1's | ✅ At 1440 and 390, both languages: 0 eyebrows (was 6 of 6), 0 icon tiles (was 10), one italic (the H1's tail; was 4), 0 one-word last lines, placeholder contrast 5.87:1 (was 3.2:1) |
| At 390px, ≤ ~9.5 phone screens | ✅ 9.59 (ES), 9.25 (EN). (360px: 10.8 of its own 780px screens) |
| Lighthouse mobile ≥ 86, a11y and SEO 100 | ✅ after a fix (branch `feature/landing-mobile-lcp`). First run: ES 85, 85, 86; EN 86. Simulated LCP tracks the bytes requested before the observed first paint (~220 ms locally; `/privacy`, same fonts and JS without screenshots, scores 88), and fonts were half of them. Fix: screenshots through the optimizer at quality 60, the attendance screen at 384w instead of 640w (`sizes` 200px on phones), and no Newsreader Regular (56 KB; Luis, Dec 18: its three quote lines are now Medium). After: ES 88, 87, 89; EN 89. Desktop 99. Accessibility and SEO 100 everywhere; best practices 96 (the local analytics 404 only). Recheck on the Vercel preview with PageSpeed Insights |
| 360, 390, 768, 1024, 1440; keyboard; contrast | ✅ No horizontal scroll at any width (the only element past the edge at 360 is the honeypot inside `sr-only`). Keyboard: 16 stops in reading order (header, hero form, closing form, footer), each with a visible focus ring. Contrast: Lighthouse accessibility 100 |
| `check:messages`, no `[ES TODO]` | ✅ 241 keys, en and es match |
| Every product claim traces to `PRODUCT.md` | ✅ Checked against `web` where `PRODUCT.md` was vague: every person past the minimum streak shows "missed the last N meetings" and guests at 3+ get "Still coming?" (`person-step.tsx`); drafts save offline ("Saved on this device · will sync"); logging care marks the person in People to check on. Wording: the English journey says "shows as contacted" where the app says "checked on" (Spanish matches: *contactada*) |
| Example-data caption on every screen; permissions | ✅ All four screens, both languages. Francisco Morraz's permission is recorded in `PRODUCT.md`. Confirmed by Luis, Dec 18: Pastor Hamilton gave permission to be named in the letter (`origin.p3`), and the seed addresses on the screens ("Altagracia, de la iglesia de Altagracia 2 c. al sur…", "Altamira, de la farmacia Altamira…") are invented, not real homes |
| Playwright smoke test | ✅ `e2e/home.spec.ts` (Dec 18, 2026). Against the `feature/landing-redesign` preview: desktop 10 passed, including all four signups (both forms, both locales); phone 8 passed, 2 skipped (the header links, which show from 1024px). Local production build: 14 passed, 6 skipped (signups need `BASE_URL`). Getting there needed Cloudflare's Turnstile test keys and the Resend variables added to Vercel's Preview environment (previews couldn't take signups before), then a redeploy. The local `DATABASE_URL` is still rejected by Neon (stale after the branch clean-up), so signups on `npm run dev` fail |
| Signup baseline per source before the merge | ⏳ Luis, in the Neon console, the day the branch merges. The project stays on Vercel's Free plan (Luis, Dec 18), which doesn't record custom events, so the baseline comes from the `waitlist_signups` table instead of `waitlist_submit` (the `track()` call stays). Run the query below against production for the 4 weeks before the merge, then 4 weeks after with the window moved, and compare confirmed signups per source; Vercel Web Analytics page views (recorded on Free) give the conversion rate |

Baseline query (production database):

```sql
select source, status, count(*)
from waitlist_signups
where created_at >= now() - interval '4 weeks'
group by source, status
order by source, status;
```

`source` is `hero` or `cta` (the closing form). Rows from the smoke tests (`delivered+smoke-…@resend.dev`) only reach preview databases.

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
- **Small PRs into the branch.** Each stage is its own PR into `feature/landing-redesign`; the
  branch merges to `main` once at the end. (This replaces the hidden preview page decided earlier
  the same day.)
- **Screenshots after the pending step.** The "update what's pending" report step ships before
  the new page, so screenshots are taken once it is in production and the hero shows it.
- **Petra Carretera Sur can be named.** Pastor Hamilton agreed.
- **Hero form as its own block** below report steps 1 to 3, not as a fourth step; sections get
  their own titles, not the step names.
- **One italic, in the H1 only** (*del domingo.*, weight 400); every other heading plain.
- **Three header links:** Nuestra historia · Para líderes · Para pastores. With the logo, the
  EN/ES switcher and the button they are tight at 768px; stage 2 checks the fit, and if it fails
  the links show from 1024px and `scroll-padding-top` is rechecked.
- **The Petra line in the hero:** *Nació en la Iglesia Bíblica Petra Managua, donde se usa cada
  semana.* / *Born at Iglesia Bíblica Petra Managua, where it's used every week.* The church's
  full name on first mention (hero and founder story), then *Petra* (`PRODUCT.md`).
