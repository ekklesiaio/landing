# Product screenshots

The page shows four staff-app screens, each in both languages, from `public/screens/{es,en}/`.
They are real screens with the `web` repo's local seed data (invented people, groups and places),
captioned "Example data" / "Datos de ejemplo" (spec decisions 5
and 9). Never draw or edit a mockup in their place. The Spanish screens show a Spanish-speaking example
church and the English screens an English-speaking one (see *English screens* below); each English
screen shows the same thing as its Spanish counterpart.

| File | Where | Account | Screen |
| --- | --- | --- | --- |
| `report-step-1.webp` | Hero (`hero.tsx`), the mobile LCP | leader | Phone, `/groups/reports/new?groupId=6`: step 1 of a new report for Primeros Pasos, dated Tuesday Dec 15 |
| `catch-up-prayer.webp` | Para líderes (`leaders.tsx`) | leader | Phone, `/groups/reports/new?groupId=6`, Tuesday Dec 22, *One person at a time* chosen, then *Ponte al día* / *Catch up*: item 5 of 6, the prayer request for Fátima’s mom, who is recovering from surgery |
| `prayer-follow-up.webp` | Para pastores, Wednesday | admin | Desktop, `/dashboard/prayer` (week of Dec 13–19), cropped to the Prayer requests card |
| `conversation.webp` | Para pastores, Thursday (hidden below 768px) | admin | Desktop, `/groups/reports/15?person=52`: the conversation about Ruth Silva Báez, cropped to the report and the panel |

The hero and the two Para pastores screens were retaken Dec 19, 2026, so nothing on them looks like a real
church, account or home: the church shows as "Ministerio de Ejemplo / Iglesia de Ejemplo", the admin as
"Admin Ejemplo", addresses use invented neighborhoods with no house numbers, Primeros Pasos meets on
Tuesday, and the prayer items are gentle ones (a wedding, a trip, exams). Those changes were local to the
seed and database used for the capture (not committed to members-api). The two desktop screens are
16:10 crops so their text reads at the frame's size: Prayer requests card at 1440 px wide, clip
1144×715 at 2×; conversation at a 1200×900 viewport, clip x 256, 944×590 at 2×; both resized to
1280×800. The hero stays on step 1 of a new report (*La reunión*), the step the hero's list
highlights (Luis, Dec 22, 2026).

The Spanish conversation screen was retaken again Dec 24, 2026, with the same framing: it is about Ruth
Silva Báez, and the seed's observation and comments used the masculine (*visitarlo*, *¿Lo pudieron
contactar?*, *Lo llamé*, *por él*). They were put in the feminine in the local seed only. Open the
conversation twice: the first visit shows a *Nuevo* divider above the comments.

Both conversation screens were retaken Dec 25, 2026, with the same framing and `web` on `main`: the elder
says Ruth (Rachel) wasn't at church on Sunday, but her attendance said *En la iglesia* / *At church*. It now
says *No fue a la iglesia* / *Not at church*, and the English screen's church count went from 6 to 5 of 9.
members-api's seed writes this by itself since its PR #115, the feminine texts included, so neither needs
fixing by hand once that PR is merged.

The Para líderes screen was retaken Dec 22, 2026, when the "update what's pending" step shipped as
*Ponte al día* (spec decision 11; workspace `docs/specs/report-catch-up.md`). It replaces the
attendance list. The seed has no prayer requests or care plans for Primeros Pasos, so for the capture
the local members DB got two `praying` requests by its leader (Fátima's mom recovering from surgery,
requested Nov 24; Sandra looking for a new job, Dec 1) and one past-due planned call to Hazel (Dec
19); their text was put in English for the English screen. In the seed of that day Primeros Pasos is led by member 18, Carlos Alberto López Blandón.
None of it was committed to members-api. Unused captures (the Ponte al día prompt, and a person item for
Mayra Solís Obando) are with the project's files.

## English screens

Retaken Dec 22, 2026 (Luis asked for English names, groups, addresses and comments on the `en` page).
They come from the same seed as the Spanish ones, with every id, date and relation kept, and the text
put in English afterwards in the local database only: people get English names (*Fátima Somarriba
Morales* → *Grace Sommers*, *Ruth Silva Báez* → *Rachel Stone*, the elder *Bayardo Gaitán Duarte* →
*Bernard Gaines*), the groups are *Group #1*–*#5*, *Next Steps* (Primeros Pasos) and *New Beginnings*
(Nuevos Comienzos), named so they sort in the same order as the Spanish ones; addresses read like
*Sample Street, near the Sample Bakery* (invented, no house numbers); prayer items, observations and
conversation comments are translated, with the conversation about Rachel using "she". The church shows as
"Example Church". None of it was committed to members-api; the translation script is with the project's
files (`ekklesiaio-landing-redesign/en-screenshots/tools/`).

| Screen | English example data |
| --- | --- |
| `report-step-1` | *Next Steps*, Tuesday Dec 15, meeting at *Sample Street, near the Sample Bakery* |
| `catch-up-prayer` | Item 5 of 6: "For *Grace Sommers*, whose mom is recovering from surgery", asked Nov 24 |
| `prayer-follow-up` | Group #1, Next Steps, Group #2, Group #4, New Beginnings, in that order, as in Spanish |
| `conversation` | *Rachel Stone*, Group #2, Dec 16: the elder *Bernard Gaines* and the leader *Kyle Gordon* |

## How to retake them

1. Start the local stack (`/servers start` in the workspace) and sign in to the staff app at
   `http://localhost:3001` with the seed accounts `sgla-leader@example.test` (leader screens)
   and `sgla-admin@example.test` (elder screens). If an agent takes the screenshots, a person
   signs in for it.
2. Set the browser to **light** color scheme (the app follows the system) and hide the Next.js
   dev badge: `document.querySelectorAll('nextjs-portal').forEach(e => e.style.display = 'none')`.
3. Phone screens: a 390×844 viewport, captured at 1.25× (488×1055). Desktop screens: 1440×900,
   captured at 1280×800. The frames on the page have exactly these ratios.
4. Switch languages from the account menu (it saves the account's setting): take every screen in
   Spanish with the Spanish seed, then put the seed's text in English (*English screens* above) and
   take every screen in English. Set the account back to English.
5. Opening a new report creates a draft that a later visit resumes instead of showing step 1.
   Discard it ("Discard draft") when done, or before retaking step 1. The *Ponte al día* prompt
   shows after a mode is chosen, only when something is open, and creates no draft by itself;
   *Skip for now* walks its items without saving anything.
6. Convert to WebP with `sharp` (a dependency here already): phone captures resized to 480×1039
   with `fit: "cover", position: "top"`, desktop to 1280×800, `webp({ quality: 80, effort: 6 })`.
   Keep the file names above; each file was 28–55 KB. The page serves them through the image
   optimizer at quality 60 (`images.qualities` in `next.config.ts`): the hero is ~24 KB on a
   phone and the Para líderes screen ~19 KB, and both load before the mobile LCP, so keep them small.
7. If a screen's content changes, update its alt text in `example.*Alt` in both message files.
