import { test, expect } from '@playwright/test';

test.describe('Galeri Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/galeri');
  });

  test('TC-GAL-03 Image preview', async ({ page }) => {
    await page.locator('.gallery-image').first().click();
    await expect(page.locator('.image-preview')).toBeVisible();
  });

});
