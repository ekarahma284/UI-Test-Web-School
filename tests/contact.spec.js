import { test, expect } from '@playwright/test';

test.describe('Kontak Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/kontak');
  });

  test('TC-CON-02 Map display', async ({ page }) => {
    await expect(page.locator('iframe')).toBeVisible();
  });

});
