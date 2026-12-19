import { defineConfig, devices } from "@playwright/test";

// Smoke tests (docs/DESIGN.md "Testing"): one pass per locale over the home page.
// - Local: `npm run build` first; this starts `next start` on port 3100.
// - A Vercel preview: BASE_URL=https://<preview-url> npm run test:e2e. If the preview has
//   Deployment Protection on, also set VERCEL_AUTOMATION_BYPASS_SECRET.
// The signup test creates real waitlist rows in that environment's database, with
// Resend's test addresses (delivered+…@resend.dev), so no real inbox gets mail.
const baseURL = process.env.BASE_URL ?? "http://localhost:3100";
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    extraHTTPHeaders: bypass ? { "x-vercel-protection-bypass": bypass } : undefined,
  },
  projects: [
    // Desktop shows the header's section links (they appear from 1024px).
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npx next start -p 3100",
        url: `${baseURL}/en`,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
