# Product screenshots

The page shows four staff-app screens, each in both languages, from `public/screens/{es,en}/`.
They are real screens with the `web` repo's local seed data (invented people, groups and places;
the church is Petra Managua), captioned "Example data" / "Datos de ejemplo" (spec decisions 5
and 9). Never draw or edit a mockup in their place.

| File | Where | Account | Screen |
| --- | --- | --- | --- |
| `report-step-1.webp` | Hero (`hero.tsx`), the mobile LCP | leader | Phone, `/groups/reports/new?groupId=6`: step 1 of a new report for Primeros Pasos |
| `attendance.webp` | Para líderes (`leaders.tsx`) | leader | Phone, the same report's review step, scrolled to Mayra Solís Obando's "Hasn't come to the last 6 meetings" note |
| `prayer-follow-up.webp` | Para pastores, Wednesday | admin | Desktop, `/dashboard/prayer?week=2026-11-29` (the current week has no reports in the seed) |
| `conversation.webp` | Para pastores, Thursday (hidden below 768px) | admin | Desktop, `/groups/reports/15?person=52`: the conversation about Ruth Silva Báez |

Taken Dec 18, 2026, from the flow in production that day, before the "update what's pending"
step shipped (spec decision 11 allowed this). Retake the hero and attendance screens once that
step is in production, so the report shows it.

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
   English and in Spanish, then set the account back to English.
5. Opening a new report creates a draft that a later visit resumes instead of showing step 1.
   Discard it ("Discard draft") when done, or before retaking step 1.
6. Convert to WebP with `sharp` (a dependency here already): phone captures resized to 480×1039
   with `fit: "cover", position: "top"`, desktop to 1280×800, `webp({ quality: 80, effort: 6 })`.
   Keep the file names above; each file was 28–55 KB. The page serves them through the image
   optimizer at quality 60 (`images.qualities` in `next.config.ts`): the hero is ~24 KB on a
   phone and the attendance screen ~19 KB, and both load before the mobile LCP, so keep them small.
7. If a screen's content changes, update its alt text in `example.*Alt` in both message files.
