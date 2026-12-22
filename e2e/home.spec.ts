import { expect, test, type Page } from "@playwright/test";
import en from "../messages/en.json" with { type: "json" };
import es from "../messages/es.json" with { type: "json" };

// One smoke pass per locale (docs/DESIGN.md "Testing"; spec: both forms submit, header
// links land on real sections, /es and /en render). Copy comes from the message files, so
// a wording change doesn't break the tests.

const locales = { en, es } as const;
type Locale = keyof typeof locales;

/** A Resend test address: simulates delivery, so no real inbox gets mail. */
function testEmail(label: string) {
  return `delivered+smoke-${label}-${Date.now()}@resend.dev`;
}

async function form(page: Page, locale: string, source: "hero" | "cta") {
  const input = page.locator(`#${locale}-${source}-email`);
  await input.scrollIntoViewIfNeeded();
  return { input, form: page.locator("form").filter({ has: input }) };
}

for (const [locale, m] of Object.entries(locales) as [Locale, (typeof locales)[Locale]][]) {
  const other: Locale = locale === "en" ? "es" : "en";

  test.describe(`/${locale}`, () => {
    test("renders the page", async ({ page }) => {
      const response = await page.goto(`/${locale}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page).toHaveTitle(m.meta.title);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(m.hero.titleEm);
      for (const id of ["story", "leaders", "pastors", "waitlist"]) {
        await expect(page.locator(`#${id}`)).toHaveCount(1);
      }
      // The hero's screenshot actually loads (eager, the mobile LCP).
      const hero = page.getByAltText(m.example.catchUpAlt);
      await expect(hero).toBeVisible();
      expect(await hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    });

    test("switches language", async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.getByRole("link", { name: other === "en" ? "English" : "Español" }).click();
      await expect(page).toHaveURL(new RegExp(`/${other}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", other);
    });

    test("header links land on their sections", async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "Section links show from 1024px");
      await page.goto(`/${locale}`);
      const nav = page.getByRole("navigation", { name: m.nav.primaryLabel });
      for (const [key, id] of [
        ["story", "story"],
        ["leaders", "leaders"],
        ["pastors", "pastors"],
      ] as const) {
        await nav.getByRole("link", { name: m.header[key], exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`#${id}$`));
        await expect(page.locator(`#${id}`)).toBeInViewport();
      }
      await nav.getByRole("link", { name: m.nav.cta }).click();
      await expect(page.locator("#waitlist")).toBeInViewport();
    });

    for (const source of ["hero", "cta"] as const) {
      test(`${source} form: invalid, then valid`, async ({ page }, info) => {
        await page.goto(`/${locale}`);
        const { input, form: f } = await form(page, locale, source);
        const button = f.getByRole("button", {
          name: source === "hero" ? m.form.heroButton : m.form.ctaButton,
        });

        await button.click();
        await expect(f.getByText(m.form.invalidEmpty)).toBeVisible();
        await expect(input).toHaveAttribute("aria-invalid", "true");

        await input.fill("not-an-email");
        await button.click();
        await expect(f.getByText(m.form.invalid)).toBeVisible();

        // One signup per form and locale is enough: the phone pass checks only the errors.
        if (info.project.name !== "desktop") return;

        // A local `next start` is production without Upstash, so the rate limit fails
        // closed and every signup errors (src/server/ratelimit.ts). Sign up only against a
        // BASE_URL (a Vercel preview, or `npm run dev`).
        test.skip(!process.env.BASE_URL, "Signup needs a preview or the dev server");
        await input.fill(testEmail(`${locale}-${source}`));
        await button.click();
        // Turnstile (test keys outside production) and the server action can take a moment.
        await expect(page.getByRole("status").getByText(m.form.successTitle)).toBeVisible({
          timeout: 20_000,
        });
      });
    }
  });
}
