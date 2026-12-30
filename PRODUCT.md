# Product

<!-- impeccable:product-schema 1 -->

This file covers the public site (ekklesiaio.com). The product it sells is described in
`../web/PRODUCT.md`, the source of truth for what the staff app does; when the two disagree about
the app, that file wins. The Guests product is planned in `../docs/specs/guests-product.md`.

## Platform

web

## Users

The page leads with small-group leaders and speaks to pastors and elders second; pastors and
elders are the ones who decide (Luis, 2026-12-18). Both are in Spanish-speaking churches in Latin
America with an active small-group ministry (Petra-like churches: dozens of groups meeting in homes
during the week), and read on a phone as often as on a laptop. English-speaking churches are a
second audience, served by a full English version, not a translation afterthought.

- **First on the page: small-group leaders.** Regular people, almost always volunteers who
  receive no pay, carrying their own burdens and doing their best. The report is their assistant
  before it is the elders' tool, and a pastor will only adopt something their leaders welcome, so
  the page tells the leader's side first.
- **The ones who decide: pastors, elders and small-group coordinators.** They decide whether the
  church joins the waitlist. The page shows them what reaches church leadership after showing what
  it gives their leaders.
- **Later: assimilation teams.** Volunteers who welcome first-time guests (Guests product, not
  built yet).

## Product Purpose

The site explains EkklesiaIO to churches before launch and collects a confirmed email waitlist
(double opt-in, EN/ES). EkklesiaIO itself helps a church see what is happening beyond Sunday and
act on it, at two levels. **For each group leader it is an assistant:** filing the weekly report
shows them who has stopped coming and the prayer requests they shared before, which prompts a
call to ask how things are going, and they log that care while reporting. **For church
leadership** it turns those records into pastoral action (care, prayer, a conversation with the
leader, a call to someone who stopped coming). Success for the product: nobody slips away
unnoticed, leaders feel helped in their own shepherding rather than audited, elders know where
they are needed without digging. Success for the site: the right church
leaders understand that and join.

## Positioning

- **Shepherding, not administration.** The weekly small-group report is the source; care, prayer,
  conversations, people to check on and leader activity are built from it.
- **The report helps the person filing it.** It is not only "information up to the elders so the
  elders can call": at Petra it proved most valuable as an assistant to each leader, reminding
  them of people and prayer requests at the moment they report (Luis, 2026-12-17). No giving, events or
  check-in management; not a general church management system.
- **Born in a real church.** Built by Luis Palacios, a small-group leader and elder for more than
  ten years at Iglesia Bíblica Petra Managua, and in use there today. Not a generic SaaS adapted to
  churches.
- **Made for Latin American churches first,** Spanish and English both complete.

## Operating Context

- Churches today run small-group reporting over WhatsApp messages, Excel sheets and Google Docs
  reports, each in a different format; pastors chase reports and people slip through.
- The leader's report (seen in the app, 2026-12-17) is a four-step flow that works on a phone:
  the meeting (date, met or no meeting, where they met, prefilled with the group's usual address
  in local style, e.g. "del parque 3 c. al lago"), then attendance either "one person
  at a time" (the meeting, church on Sunday, and a note if something needs care) or as a quick
  list, then what the group shared: prayer requests, praise, and "for the elders to follow up",
  then *Revisar* (review and submit).
  A report records attendance at the group *and* at church on Sunday.
- While filing (built today), the form lists the group's open prayer requests so the leader can
  update them, and asks about a guest who has missed 3 or more meetings ("¿Sigue viniendo?").
  Luis also saw people who have not been coming shown as they file (2026-12-17); stage 1
  confirms in the app exactly what shows today. This prompts calls to see how someone is doing, and
  leaders add care log entries as they report (for example on noticing someone didn't come).
  Asking for prayer-request updates at report time proved especially helpful at Petra.
- In the product: leaders report after their weekly meeting, nudged by email and push reminders.
  Submitting a report, sharing a care log entry with the elders, or posting in a report or
  care-log conversation notifies the other side (in-app, push and email), so follow-up keeps
  moving between them. Editing a submitted report or a care entry notifies nobody. Elders check *For you*
  daily and *Report status* weekly.
- Visitors reach the site through social profiles, word of mouth between churches and the shared
  link; the waitlist form appears in the hero and at the end of the page.

## Capabilities and Constraints

- **Built and in production (Members product):** weekly small-group reports with auto-saved drafts,
  `@` tags and a timeline per person, no-meeting and church-wide no-meeting weeks; For you; Report
  status; People to check on; Leader activity and My activity (for encouragement, never a ranking);
  report conversations between elders and leaders; prayer requests and prayer & follow-up (with
  copy-to-WhatsApp); care and the care log; notifications (bell, Web Push, email); reminder and
  report-submitted emails; members, guests in guest small groups, small groups and rosters; roles
  per church; several churches per ministry with switching. Installable PWA, phone and desktop.
- **Ponte al día / Catch up (built, Dec 22, 2026):** a skippable step at the start of a new
  report, after the group, date and mode: the leader's own care that is due, up to 4 people who
  may need a call, and up to 5 prayer requests waiting for news, one item per screen. It replaces
  the *Still praying for* list at the end of the report; an answered request becomes a praise in
  the report. Never call it "check-in". Spec: `docs/specs/report-catch-up.md` (workspace).
- **Next: the Guests product** (sold separately, same sign-in): registering first-time guests at a
  welcome table, Sunday attendance, attendance reports for the assimilation team, a follow-up log,
  membership-process events, and an online membership application. Present it as coming, never as
  available.
- **Planned AI features (not built):** a gentle notice when something may be getting missed (the
  latest notes about someone speak of discouragement or a hard time and no care was logged after
  them), asking whether there is an update or suggesting a contact; report summaries; suggested
  actions and people to contact based on the church's data; and an MCP connector so churches can
  connect their own agents to EkklesiaIO. AI does not suggest prayer requests: that is too
  sensitive for many people (Luis, Dec 30, 2026). Present AI as planned, optional and reviewed by people; not the core of the pitch.
- **Terminology:** small group / grupo pequeño (never *célula*); For you / Para ti; People to check
  on / Personas para contactar; Report status / Estado de reportes; Prayer & follow-up / Oración y
  seguimiento; care / cuidado (care log / registro de cuidado); Leader activity / Actividad de
  líderes; My activity / Mi actividad; leader / líder, co-leader / colíder, elder / anciano,
  deacon / diácono; guest / invitado (not a member yet). Spanish uses *tú*.
- **Site constraints:** Next.js 16 on Vercel, next-intl with `/es` (default) and `/en`; all copy in
  `messages/en.json` and `messages/es.json` with identical keys; Turnstile, rate limit and double
  opt-in on the waitlist (`CLAUDE.md`, `docs/DESIGN.md`).
- **Undecided:** launch date, what happens after joining (pilot invitation, open signup or
  onboarding), pricing, and whether Members and Guests are priced separately. The page promises
  only a launch email until these are decided.

## Brand Commitments

- Name and wordmark **EkklesiaIO**; ministry and church names shown as given, never translated.
- Brand tokens come from `web/packages/ui/tokens/brand.json` through the generated
  `brand/theme.css`; the brand guide is `../web/docs/design/BRAND.md`.
- **The brand stays** (navy, gold, Newsreader, Figtree), shared by the landing page and the app.
  Adjusting colours or type is allowed when there is a clear reason, as a change in web's tokens;
  replacing the visual identity is not wanted (Luis, 2026-12-17).
- **Voice:** warm, plain, pastoral; honest about weakness, with mercy. The page may name what
  really happens (reports arrive late or not at all, follow-up slips, someone goes unnoticed),
  always as the reality of volunteers doing their best with their own burdens, never as blame.
  The product's answer is help, not supervision (Luis, 2026-12-17).
- **The reality behind the voice: the harvest is plentiful, the laborers are few** (Matthew
  9:36–38). There is a lot of work and a lot of need, and few people willing to step in. Jesus
  saw the crowds "harassed and helpless, like sheep without a shepherd" and had compassion. The
  page speaks from that compassion: for the people in the groups, and for the few leaders
  carrying them. EkklesiaIO exists to help those few laborers, not to demand more of them.
  Scripture is quoted from a published translation (Spanish: a standard Latin American one such
  as RVR1960), short and with its reference. Name the English translation too, and show each
  translation's copyright notice wherever the page quotes it.
- The privacy policy (`docs/privacy-policy.md`) is approved by Luis; any change needs his approval.

## Evidence on Hand

Approved for public use (Luis, 2026-12-17):
- **Church names:** Ministerio Cristiano Petra, Petra Managua (live in production) and Petra
  Carretera Sur (set up as a second church). Pastor Hamilton agreed to naming Carretera Sur on the
  page before its own onboarding (Luis, 2026-12-18).
- **How to name the church:** its full name, *Iglesia Bíblica Petra Managua* (as its own site,
  iglesiapetra.org, gives it), the first time it appears on a page: the hero line and the founder
  story. After that, *Petra* is enough. In English the name stays in Spanish (Luis, 2026-12-18).
- **Pastor Hamilton** can be named (in the founder letter), with his permission (Luis,
  2026-12-18). His testimonial, in his own words, and his photos come later, after the redesign
  merges; never draft one for him.
- **Screenshots of the staff app** with made-up names and data. The local dev database is seed
  data, not Petra's real data (Luis, 2026-12-17), so screenshots can be taken from it. Names,
  groups and places on every product screen are invented, so none matches a real Petra group,
  person or home, and each screen carries a small *Datos de ejemplo* / *Example data* caption
  (Luis, 2026-12-18). Never frame a screen as a real church's report.
- **Real photos** of Luis, Petra leaders or a group meeting, with permission. On the page since
  Dec 18, 2026: Luis's and Francisco Morraz's portraits (`public/people/`), small and round beside
  their names. Still wanted: a Petra group meeting.
- **The founder story:** `messages/*.json` `story.*`.

- **Testimonials from small-group leaders** with real names and photos, with each person's
  permission. Never draft one.
- **First leader testimonial on hand** (Francisco Morraz, a small-group leader at Petra Managua,
  in the Petra leaders' WhatsApp group, replying to Luis's post announcing EkklesiaIO's email and
  push notifications on elders' comments on a report, and on the leader's replies. Not a private
  message to Luis. The page's note says only "Sobre las notificaciones de EkklesiaIO" / "On
  EkklesiaIO's notifications. Translated from Spanish." (Luis, 2026-12-18). His original message,
  in Spanish:
  > Gracias @Luis PALACIOS me ha ayudado mucho el seguimiento que han estado dando los ancianos,
  > las conversaciones son mas fluidas y a tiempo.

  Francisco agreed to have his comments shared with his name, to a light clean-up for the page
  ("Luis" without the @ mention, accents) and to the English translation, which the English
  page marks as such (Luis, 2026-12-18). He also approved his photo, which Luis sent the same day;
  it's beside his name.

**People and places on a public page.** Naming pastors, leaders and where groups meet is more
sensitive in Nicaragua than elsewhere, so:
- Each person named or pictured gives written permission, knowing the page is public and found by
  search engines. Keep the permissions privately, not in this repo.
- No children in photos; no house exteriors, street signs or anything that shows where a group
  meets.
- Example addresses and group names are invented, never a real meeting place. Luis confirmed
  the seed addresses on the current screenshots are fake (2026-12-18).

Not on hand, never invent: any quote or testimonial not actually given, usage numbers, other
churches, press, prices, launch dates.

## Product Principles

1. **Every record should lead to care.** Show how a report becomes someone being noticed, not
   features for their own sake.
2. **Help the leader shepherd.** The report gives back to the person filing it: reminders of
   people and prayer requests, a place to log care. Speak honestly about what slips, with mercy;
   never grade or blame.
3. **Truth over pitch.** Say what is built, what is next and what is planned, and label each; use
   real evidence or none.
4. **Spanish first, English equal.** Latin American churches are the first audience; both languages
   are complete and first-class.
5. **People decide, tools help.** Any AI suggests; a person reviews before anything is shared or
   acted on, and church data is never used to train models.

## Accessibility & Inclusion

- WCAG 2.1 AA (DESIGN.md §3.1 and §8): text 4.5:1, status never by colour alone, visible focus,
  44px tap targets.
- Full EN and ES with typographic punctuation; language switcher on every page.
- *Inferred, not confirmed:* visitors range widely in age and technical comfort (pastors,
  volunteer leaders), often on mid-range phones and slow connections.
