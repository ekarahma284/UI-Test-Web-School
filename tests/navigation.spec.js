import { test, expect } from '@playwright/test';

test.describe('Header & Navigation Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('TC-NAV-01 Menu clickable', async ({ page }) => {
    await page.locator('nav a').first().click();
  });

  test('TC-NAV-02 Correct redirect', async ({ page }) => {
    await page.click('a[href="/profil"]');
    await expect(page).toHaveURL(/profil/);
  });

  test('TC-NAV-05 Mobile menu UI', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.locator('.hamburger-menu')).toBeVisible();
  });

});
