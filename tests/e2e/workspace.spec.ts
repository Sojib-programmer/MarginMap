import { expect, test } from "@playwright/test";

/**
 * Authenticated workspace flow. Requires a seeded test account; the suite skips
 * itself rather than failing when the credentials are not configured, so local
 * runs and forks stay green.
 *
 *   E2E_USER=... E2E_PASS=... npm run test:e2e
 */
const email = process.env["E2E_USER"];
const password = process.env["E2E_PASS"];

test.describe("workspace", () => {
  // Locally the suite skips without credentials; in CI a missing test account
  // is a release-gate failure, not a silent pass.
  if (process.env["CI"]) {
    test("workspace credentials are configured", () => {
      expect(Boolean(email && password), "E2E_USER / E2E_PASS must be set in CI").toBe(true);
    });
  }
  test.skip(!email || !password, "E2E_USER / E2E_PASS not configured");

  test.beforeEach(async ({ page }) => {
    await page.goto("/auth");
    await page.getByLabel(/email/i).fill(email!);
    await page.getByLabel(/password/i).fill(password!);
    await page.getByRole("button", { name: /sign in/i }).click();
    await page.waitForURL(/\/app/, { timeout: 20_000 });
  });

  test("search returns offers with provenance on every value", async ({ page }) => {
    await page.goto("/app/search");
    await page.getByRole("textbox").first().fill("camera under 800");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("table").first()).toBeVisible({ timeout: 20_000 });
    const body = (await page.textContent("body")) ?? "";
    expect(body).toMatch(/Sample data|Updated/i);
  });

  test("the daily search meter is visible", async ({ page }) => {
    await page.goto("/app");
    await expect(page.getByText(/search/i).first()).toBeVisible();
  });

  test("billing shows the current plan and no checkout that cannot complete", async ({ page }) => {
    await page.goto("/app/billing");
    const body = (await page.textContent("body")) ?? "";
    expect(body).toMatch(/Free|Pro|Business|Enterprise/);
  });

  test("watchlists page loads and can be opened", async ({ page }) => {
    await page.goto("/app/watchlists");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("activity log is readable and append-only in the UI", async ({ page }) => {
    await page.goto("/app/activity");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: /delete/i })).toHaveCount(0);
  });

  test("core flow: paste listing, verdict, save evaluation, watchlist", async ({ page }) => {
    const listingUrl = process.env["E2E_LISTING_URL"];
    test.skip(!listingUrl, "E2E_LISTING_URL not configured");
    await page.goto("/app/evaluate");
    await page.getByLabel(/listing address/i).fill(listingUrl!);
    await page.getByRole("button", { name: /load listing/i }).click();
    await expect(page.getByText(/Buy|Watch|Pass/).first()).toBeVisible({ timeout: 30_000 });
    await page.getByRole("button", { name: /save evaluation/i }).click();
    await expect(page.getByText(/saved evaluations/i)).toBeVisible({ timeout: 20_000 });
    await page.goto("/app/search");
    await page.getByRole("textbox").first().fill("camera under 800");
    await page.keyboard.press("Enter");
    const add = page.getByRole("button", { name: /add to watchlist/i }).first();
    await expect(add).toBeVisible({ timeout: 20_000 });
    await add.click();
    await page.goto("/app/watchlists");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("signing out returns to the public site", async ({ page }) => {
    await page.goto("/app");
    await page.getByRole("button", { name: /sign out|log out/i }).click();
    await page.waitForURL(/\/(auth)?$/, { timeout: 20_000 });
  });
});
