import { test, expect } from '@playwright/test';

test.describe('Homepage Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('TC-HP-01 Homepage loads successfully', async ({ page }) => {
    await expect(page.locator('body')).toBeVisible();
  });

  test('TC-HP-02 Banner display', async ({ page }) => {
    await expect(page.locator('.banner')).toBeVisible();
  });

  test('TC-HP-03 Footer display', async ({ page }) => {
    await expect(page.locator('footer')).toBeVisible();
  });

});
